import { navigate } from "../utils/navigation";

export function SiteHeader({ backTo = "/scents" }: { backTo?: string }) {
  return (
    <header className="site-header">
      <button className="text-button" onClick={() => navigate(backTo)} aria-label="返回">
        ← 返回
      </button>
      <button className="site-mark" onClick={() => navigate("/")}>
        <span>同一阵风里</span>
        <small>百花公园共闻档案</small>
      </button>
      <button className="text-button" onClick={() => navigate("/archive")}>
        共闻地图
      </button>
    </header>
  );
}
