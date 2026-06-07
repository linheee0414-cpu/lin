export type Echo = {
  type: "literary" | "ordinary";
  author?: string;
  quote?: string;
  text: string;
  note?: string;
};

export type Scent = {
  id: string;
  name: string;
  color: string;
  ink: string;
  keywords: string[];
  description: string;
  echoes: Echo[];
  mapPosition: { x: number; y: number };
};

export type UserMemory = {
  id: string;
  scentId: string;
  location: string;
  memory: string;
  colorText: string;
  emotions: string[];
  leaveTo: string;
  createdAt: string;
};
