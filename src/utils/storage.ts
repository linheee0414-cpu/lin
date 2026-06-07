import type { UserMemory } from "../types";

const STORAGE_KEY = "same-breeze-user-memories";

type RemoteMemoryRow = {
  id: string;
  scent_id: string;
  location: string;
  memory: string;
  color_text: string;
  emotions: string[];
  leave_to: string;
  created_at: string;
};

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.replace(/\/$/, "");
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const hasSharedArchive = Boolean(supabaseUrl && supabaseAnonKey);

function toRow(memory: UserMemory): RemoteMemoryRow {
  return {
    id: memory.id,
    scent_id: memory.scentId,
    location: memory.location,
    memory: memory.memory,
    color_text: memory.colorText,
    emotions: memory.emotions,
    leave_to: memory.leaveTo,
    created_at: memory.createdAt,
  };
}

function fromRow(row: RemoteMemoryRow): UserMemory {
  return {
    id: row.id,
    scentId: row.scent_id,
    location: row.location,
    memory: row.memory,
    colorText: row.color_text,
    emotions: row.emotions ?? [],
    leaveTo: row.leave_to,
    createdAt: row.created_at,
  };
}

export function isSharedArchiveEnabled() {
  return hasSharedArchive;
}

export function readLocalMemories(): UserMemory[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as UserMemory[]) : [];
  } catch {
    return [];
  }
}

function writeLocalMemory(memory: UserMemory) {
  const memories = readLocalMemories();
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify([memory, ...memories]));
}

async function readRemoteMemories(): Promise<UserMemory[]> {
  if (!hasSharedArchive) return [];

  const response = await fetch(
    `${supabaseUrl}/rest/v1/memories?select=*&order=created_at.desc`,
    {
      headers: {
        apikey: supabaseAnonKey,
        Authorization: `Bearer ${supabaseAnonKey}`,
      },
    },
  );

  if (!response.ok) {
    throw new Error("无法读取公共气味档案");
  }

  const rows = (await response.json()) as RemoteMemoryRow[];
  return rows.map(fromRow);
}

async function writeRemoteMemory(memory: UserMemory) {
  if (!hasSharedArchive) return;

  const response = await fetch(`${supabaseUrl}/rest/v1/memories`, {
    method: "POST",
    headers: {
      apikey: supabaseAnonKey,
      Authorization: `Bearer ${supabaseAnonKey}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify(toRow(memory)),
  });

  if (!response.ok) {
    throw new Error("无法写入公共气味档案");
  }
}

export async function readUserMemories(): Promise<UserMemory[]> {
  if (!hasSharedArchive) return readLocalMemories();

  try {
    const remoteMemories = await readRemoteMemories();
    return remoteMemories;
  } catch {
    return readLocalMemories();
  }
}

export async function saveUserMemory(memory: UserMemory) {
  writeLocalMemory(memory);

  if (!hasSharedArchive) return;
  await writeRemoteMemory(memory);
}
