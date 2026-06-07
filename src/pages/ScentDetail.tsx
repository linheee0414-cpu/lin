import { SiteHeader } from "../components/SiteHeader";
import { getScent } from "../data/scents";
import type { UserMemory } from "../types";
import { navigate } from "../utils/navigation";

export function ScentDetail({ scentId, memories }: { scentId: string; memories: UserMemory[] }) {
  const scent = getScent(scentId);
  if (!scent) return null;
  const userEchoes = memories.filter((memory) => memory.scentId === scent.id);
  const literary = scent.echoes.filter((echo) => echo.type === "literary");
  const ordinary = scent.echoes.filter((echo) => echo.type === "ordinary");

  return (
    <main className="inner-page detail-page page-enter">
      <SiteHeader />
      <section
        className="detail-hero"
        style={{ "--scent-color": scent.color, "--scent-ink": scent.ink } as React.CSSProperties}
      >
        <div className="detail-hero__mist" />
        <p className="eyebrow">气味档案 · {scent.keywords.join(" / ")}</p>
        <h1>{scent.name}</h1>
        <p>{scent.description}</p>
        <div className="detail-hero__keywords">
          {scent.keywords.map((keyword) => (
            <span key={keyword}>{keyword}</span>
          ))}
        </div>
      </section>

      <section className="echo-section">
        <header className="section-heading">
          <span>A</span>
          <div>
            <p>Literary echoes</p>
            <h2>文学回声</h2>
          </div>
        </header>
        <div className="echo-list">
          {literary.map((echo, index) => (
            <article className="echo-card echo-card--literary" key={`${echo.author}-${index}`}>
              <span className="echo-card__index">0{index + 1}</span>
              {echo.quote && <blockquote>“{echo.quote}”</blockquote>}
              <h3>{echo.author}</h3>
              <p>{echo.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="echo-section">
        <header className="section-heading">
          <span>B</span>
          <div>
            <p>Everyday echoes</p>
            <h2>城市 / 日常回声</h2>
          </div>
        </header>
        <div className="ordinary-stream">
          {ordinary.map((echo, index) => (
            <article key={`${echo.note}-${index}`}>
              <span className="ordinary-stream__dot" />
              <blockquote>“{echo.text}”</blockquote>
              <p>{echo.note}</p>
            </article>
          ))}
          {userEchoes.slice(0, 3).map((memory) => (
            <article className="is-new" key={memory.id}>
              <span className="ordinary-stream__dot" />
              <blockquote>“{memory.memory}”</blockquote>
              <p>此刻的共闻者 · {memory.location}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="now-section"
        style={{ "--scent-color": scent.color, "--scent-ink": scent.ink } as React.CSSProperties}
      >
        <div>
          <p className="eyebrow">C · NOW / 此刻的我</p>
          <h2>现在，这阵气味经过你。</h2>
          <p>你的感受不需要完整，也不需要像谁。它将成为后来者可以遇见的一小段过去。</p>
        </div>
        <button className="primary-button" onClick={() => navigate(`/submit/${scent.id}`)}>
          <span>留下我的气味记忆</span>
          <i>→</i>
        </button>
      </section>
    </main>
  );
}
