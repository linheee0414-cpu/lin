import type { Scent, UserMemory } from "../types";

export function MemoryCard({
  memory,
  scent,
  compact = false,
}: {
  memory: UserMemory;
  scent: Scent;
  compact?: boolean;
}) {
  return (
    <article
      className={`memory-archive-card ${compact ? "memory-archive-card--compact" : ""}`}
      style={{ "--card-color": scent.color, "--card-ink": scent.ink } as React.CSSProperties}
    >
      <div className="memory-archive-card__halo" />
      <header>
        <p>百花公园共闻档案 · {memory.id.slice(-6).toUpperCase()}</p>
        <span>{new Date(memory.createdAt).toLocaleDateString("zh-CN")}</span>
      </header>
      <div className="memory-archive-card__title">
        <small>我的气味档案</small>
        <h2>{scent.name}</h2>
      </div>
      <dl>
        <div>
          <dt>地点</dt>
          <dd>{memory.location}</dd>
        </div>
        <div>
          <dt>记忆</dt>
          <dd>{memory.memory}</dd>
        </div>
        {!compact && (
          <>
            <div>
              <dt>颜色</dt>
              <dd>{memory.colorText}</dd>
            </div>
            <div>
              <dt>身体</dt>
              <dd>{memory.emotions.join("、")}</dd>
            </div>
            <div>
              <dt>留给</dt>
              <dd>{memory.leaveTo}</dd>
            </div>
          </>
        )}
      </dl>
      <footer>
        <span>这阵气味也经过我</span>
        <span className="hand-line" />
      </footer>
    </article>
  );
}
