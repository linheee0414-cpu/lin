import { useState } from "react";
import { MemoryCard } from "../components/MemoryCard";
import { SiteHeader } from "../components/SiteHeader";
import { getScent } from "../data/scents";
import type { UserMemory } from "../types";
import { navigate } from "../utils/navigation";

export function GeneratedCard({
  memoryId,
  memories,
}: {
  memoryId: string;
  memories: UserMemory[];
}) {
  const [copied, setCopied] = useState(false);
  const memory = memories.find((item) => item.id === memoryId);
  const scent = memory ? getScent(memory.scentId) : undefined;
  if (!memory || !scent) return null;
  const archivedMemory = memory;
  const archivedScent = scent;

  async function copyCard() {
    const text = [
      "我的气味档案",
      `气味：${archivedScent.name}`,
      `地点：${archivedMemory.location}`,
      `记忆：${archivedMemory.memory}`,
      `颜色：${archivedMemory.colorText}`,
      `情绪：${archivedMemory.emotions.join("、")}`,
      `留给：${archivedMemory.leaveTo}`,
      "",
      "同一阵风里 · 百花公园共闻档案",
    ].join("\n");
    await navigator.clipboard.writeText(text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <main className="inner-page generated-page page-enter">
      <SiteHeader backTo={`/scent/${scent.id}`} />
      <section className="generated-intro">
        <p className="eyebrow">ARCHIVED · 已收录</p>
        <h1>你也成为了<br />后来者的过去</h1>
        <p>这份记忆已经进入共闻档案。它会在地图上，让这阵气味变得更亮一点。</p>
      </section>
      <div className="generated-card-wrap">
        <MemoryCard memory={memory} scent={scent} />
      </div>
      <section className="generated-actions">
        <button className="primary-button" onClick={() => navigate("/scents")}>
          <span>返回气味档案</span><i>←</i>
        </button>
        <button className="secondary-button" onClick={() => navigate("/archive")}>
          查看共闻地图
        </button>
        <button className="text-action" onClick={copyCard}>
          {copied ? "已复制到剪贴板 ✓" : "复制卡片文字"}
        </button>
      </section>
    </main>
  );
}
