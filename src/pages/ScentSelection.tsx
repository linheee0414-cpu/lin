import { ScentCard } from "../components/ScentCard";
import { SiteHeader } from "../components/SiteHeader";
import { scents } from "../data/scents";
import { navigate } from "../utils/navigation";

export function ScentSelection() {
  return (
    <main className="inner-page page-enter">
      <SiteHeader backTo="/" />
      <section className="selection-intro">
        <div>
          <p className="eyebrow">01 · 选择一阵经过你的气味</p>
          <h1>你刚刚闻到了什么？</h1>
        </div>
        <p>
          不必急着说出准确的名字。
          <br />
          先靠近一团颜色，看看它是否认识你。
        </p>
      </section>
      <section className="scent-grid">
        {scents.map((scent, index) => (
          <ScentCard scent={scent} index={index} key={scent.id} />
        ))}
      </section>
      <footer className="page-footer">
        <p>没有找到那阵气味？也可以先看看别人留下的痕迹。</p>
        <button className="secondary-button" onClick={() => navigate("/archive")}>
          查看共闻地图
        </button>
      </footer>
    </main>
  );
}
