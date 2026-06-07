import { useState } from "react";
import { ArchiveMap } from "../components/ArchiveMap";
import { MemoryCloud } from "../components/MemoryCloud";
import { SiteHeader } from "../components/SiteHeader";
import type { UserMemory } from "../types";
import { navigate } from "../utils/navigation";

export function Archive({ memories }: { memories: UserMemory[] }) {
  const [view, setView] = useState<"map" | "cloud">("map");
  return (
    <main className="inner-page archive-page page-enter">
      <SiteHeader />
      <section className="archive-heading">
        <div>
          <p className="eyebrow">THE SHARED SCENT ARCHIVE</p>
          <h1>{view === "map" ? "共闻地图" : "共闻云图"}</h1>
        </div>
        <p>
          每一个点都不是地点的精确坐标，
          <br />
          而是一阵气味曾与人相遇的证据。
        </p>
      </section>
      <div className="view-switch" role="tablist">
        <button className={view === "map" ? "is-active" : ""} onClick={() => setView("map")}>
          抽象地图
        </button>
        <button className={view === "cloud" ? "is-active" : ""} onClick={() => setView("cloud")}>
          记忆云图
        </button>
      </div>
      {view === "map" ? <ArchiveMap memories={memories} /> : <MemoryCloud memories={memories} />}
      <footer className="archive-footer">
        <p>你的记忆也可以成为地图上的一点光。</p>
        <button className="primary-button" onClick={() => navigate("/scents")}>
          <span>选择一阵气味</span><i>→</i>
        </button>
      </footer>
    </main>
  );
}
