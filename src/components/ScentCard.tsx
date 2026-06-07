import type { Scent } from "../types";
import { navigate } from "../utils/navigation";

export function ScentCard({ scent, index }: { scent: Scent; index: number }) {
  return (
    <button
      className="scent-card"
      style={
        {
          "--scent-color": scent.color,
          "--scent-ink": scent.ink,
          "--delay": `${index * 0.08}s`,
        } as React.CSSProperties
      }
      onClick={() => navigate(`/scent/${scent.id}`)}
    >
      <span className="scent-card__number">{String(index + 1).padStart(2, "0")}</span>
      <span className="scent-card__mist" />
      <strong>{scent.name}</strong>
      <span className="scent-card__keywords">{scent.keywords.join(" · ")}</span>
      <span className="scent-card__description">{scent.description}</span>
      <span className="scent-card__arrow">进入这阵气味 ↗</span>
    </button>
  );
}
