import { useMemo, useState } from "react";
import { scents } from "../data/scents";
import type { UserMemory } from "../types";
import { getScent } from "../data/scents";

export function ArchiveMap({ memories }: { memories: UserMemory[] }) {
  const [activeId, setActiveId] = useState(scents[3].id);
  const active = getScent(activeId) ?? scents[0];
  const activeMemories = memories.filter((memory) => memory.scentId === active.id);
  const counts = useMemo(
    () =>
      Object.fromEntries(
        scents.map((scent) => [
          scent.id,
          memories.filter((memory) => memory.scentId === scent.id).length,
        ]),
      ),
    [memories],
  );

  return (
    <div className="archive-layout">
      <section className="abstract-map" aria-label="百花公园抽象气味地图">
        <svg className="map-lines" viewBox="0 0 100 100" aria-hidden="true">
          <path d="M4 34C18 23 29 39 41 29S64 10 96 20" />
          <path d="M7 74C25 57 34 66 51 55S75 39 94 47" />
          <path d="M43 5C46 24 38 38 46 52S59 73 51 96" />
          <ellipse cx="72" cy="62" rx="13" ry="9" />
        </svg>
        <span className="map-label map-label--north">北侧小路</span>
        <span className="map-label map-label--water">水面</span>
        <span className="map-label map-label--lawn">草坪</span>
        {scents.map((scent, index) => {
          const count = counts[scent.id] ?? 0;
          const size = 52 + Math.min(count, 8) * 7;
          return (
            <button
              key={scent.id}
              className={`map-scent ${activeId === scent.id ? "is-active" : ""}`}
              style={
                {
                  left: `${scent.mapPosition.x}%`,
                  top: `${scent.mapPosition.y}%`,
                  width: size,
                  height: size,
                  "--point-color": scent.color,
                  "--point-ink": scent.ink,
                  "--float-delay": `${index * -0.7}s`,
                } as React.CSSProperties
              }
              onClick={() => setActiveId(scent.id)}
            >
              <span>{scent.name}</span>
              <small>{count}</small>
            </button>
          );
        })}
        <div className="map-compass">风向<br />↗</div>
      </section>

      <aside className="map-drawer" style={{ "--drawer-color": active.color } as React.CSSProperties}>
        <p className="eyebrow">此处正在扩散</p>
        <h2>{active.name}</h2>
        <p className="map-drawer__description">{active.description}</p>
        <div className="map-drawer__echo">
          <small>最早的回声</small>
          <p>{active.echoes[0].quote ?? active.echoes[0].text}</p>
          {active.echoes[0].author && <span>— {active.echoes[0].author}</span>}
        </div>
        <div className="map-drawer__memories">
          <small>{activeMemories.length} 份共闻记忆</small>
          {activeMemories.slice(0, 3).map((memory) => (
            <blockquote key={memory.id}>
              “{memory.memory}”
              <span>{memory.location}</span>
            </blockquote>
          ))}
          {activeMemories.length === 0 && <p className="empty-note">这阵气味还在等第一份记忆。</p>}
        </div>
      </aside>
    </div>
  );
}
