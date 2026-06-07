import { useState, type FormEvent } from "react";
import { SiteHeader } from "../components/SiteHeader";
import { getScent } from "../data/scents";
import type { UserMemory } from "../types";
import { navigate } from "../utils/navigation";

const emotionOptions = [
  "安心",
  "想家",
  "柔软",
  "潮湿",
  "刺痛",
  "温暖",
  "孤独",
  "自由",
  "干净",
  "陌生",
];

export function SubmitMemory({
  scentId,
  onSubmit,
}: {
  scentId: string;
  onSubmit: (memory: UserMemory) => void | Promise<void>;
}) {
  const scent = getScent(scentId);
  const [location, setLocation] = useState("");
  const [memory, setMemory] = useState("");
  const [colorText, setColorText] = useState("");
  const [emotions, setEmotions] = useState<string[]>([]);
  const [leaveTo, setLeaveTo] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!scent) return null;

  function toggleEmotion(emotion: string) {
    setEmotions((current) =>
      current.includes(emotion)
        ? current.filter((item) => item !== emotion)
        : [...current, emotion],
    );
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const entry: UserMemory = {
      id: `memory-${Date.now().toString(36)}`,
      scentId,
      location: location.trim(),
      memory: memory.trim(),
      colorText: colorText.trim(),
      emotions,
      leaveTo: leaveTo.trim(),
      createdAt: new Date().toISOString(),
    };
    setSubmitted(true);
    await onSubmit(entry);
    window.setTimeout(() => navigate(`/card/${entry.id}`), 1250);
  }

  return (
    <main className="inner-page submit-page page-enter">
      <SiteHeader backTo={`/scent/${scent.id}`} />
      {submitted && (
        <div className="generating-overlay" aria-live="polite">
          <div className="generating-rings" style={{ "--ring-color": scent.color } as React.CSSProperties}>
            <span />
            <span />
            <span />
          </div>
          <p>正在把你的感受留在风里…</p>
        </div>
      )}
      <section className="form-intro">
        <p className="eyebrow">气味采集单 · {scent.name}</p>
        <h1>留下一小段<br />只有你知道的过去</h1>
        <p>没有标准答案。写下一句话，也足够让后来的人与你相遇。</p>
      </section>
      <form className="memory-form" onSubmit={handleSubmit}>
        <label className="form-field">
          <span><i>01</i>你在哪里闻到它？</span>
          <input
            required
            value={location}
            onChange={(event) => setLocation(event.target.value)}
            placeholder="例如：百花公园草坪、回家路上…"
          />
        </label>
        <label className="form-field">
          <span><i>02</i>它让你想起谁，或哪一刻？</span>
          <textarea
            required
            rows={4}
            value={memory}
            onChange={(event) => setMemory(event.target.value)}
            placeholder="写下一段不必完整的记忆…"
          />
          <small>{memory.length} / 180</small>
        </label>
        <label className="form-field">
          <span><i>03</i>它像什么颜色？</span>
          <input
            required
            value={colorText}
            onChange={(event) => setColorText(event.target.value)}
            placeholder="例如：晒旧的白、雨后的灰绿色"
          />
        </label>
        <fieldset className="form-field">
          <legend><i>04</i>它让身体有什么感觉？<small>可多选</small></legend>
          <div className="emotion-grid">
            {emotionOptions.map((emotion) => (
              <button
                type="button"
                key={emotion}
                className={emotions.includes(emotion) ? "is-selected" : ""}
                onClick={() => toggleEmotion(emotion)}
              >
                <span>{emotions.includes(emotion) ? "✓" : "+"}</span>
                {emotion}
              </button>
            ))}
          </div>
        </fieldset>
        <label className="form-field">
          <span><i>05</i>你想把这段气味留给谁？</span>
          <input
            required
            value={leaveTo}
            onChange={(event) => setLeaveTo(event.target.value)}
            placeholder="例如：后来经过这里的人"
          />
        </label>
        <button className="primary-button form-submit" disabled={emotions.length === 0}>
          <span>生成我的气味档案</span>
          <i>→</i>
        </button>
      </form>
    </main>
  );
}
