import { Bubble } from "../components/Bubble";
import { navigate } from "../utils/navigation";

export function Home() {
  return (
    <main className="home page-enter">
      <div className="home__ambient" aria-hidden="true">
        <Bubble color="#c5dce7" className="ambient-bubble ambient-bubble--one" />
        <Bubble color="#cedcc4" className="ambient-bubble ambient-bubble--two" />
        <Bubble color="#ead3d7" className="ambient-bubble ambient-bubble--three" />
        <span className="iridescent-veil iridescent-veil--left" />
        <span className="iridescent-veil iridescent-veil--right" />
      </div>
      <nav className="home__nav">
        <span>公共艺术节 · 气味的归途</span>
        <button onClick={() => navigate("/archive")}>共闻地图 ↗</button>
      </nav>
      <section className="home__content">
        <p className="home__kicker">BAIHUA PARK · SHARED SCENT ARCHIVE</p>
        <h1>
          同一阵
          <span>风</span>
          里
        </h1>
        <p className="home__subtitle">百花公园共闻档案</p>
        <div className="home__line" />
        <p className="home__intro">
          在这里，气味不是独属于某个人的记忆。
          <br />
          它穿过文学、城市、日常生活，
          <br />
          也穿过此刻的你。
        </p>
        <button className="primary-button primary-button--large" onClick={() => navigate("/scents")}>
          <span>进入气味档案</span>
          <i>↗</i>
        </button>
      </section>
      <p className="home__core">
        这阵气味曾经经过很多人。现在也经过我。
        <br />
        我留下我的感受，成为后来人的过去。
      </p>
      <div className="home__wind-line" aria-hidden="true">
        <svg viewBox="0 0 500 90">
          <path d="M2 62C90 5 142 82 225 35S371 15 498 45" />
          <path d="M62 75C145 34 211 77 292 46S412 38 468 22" />
        </svg>
      </div>
    </main>
  );
}
