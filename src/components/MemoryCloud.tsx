import { scents } from "../data/scents";
import type { UserMemory } from "../types";

const baseWords = [
  "外婆",
  "夏天",
  "草地",
  "雨",
  "洗衣粉",
  "拥抱",
  "回家",
  "潮湿",
  "太阳",
  "黄昏",
  "济南",
  "衣袖",
  "花开",
  "旧房子",
];

export function MemoryCloud({ memories }: { memories: UserMemory[] }) {
  const memoryWords = memories.flatMap((memory) => [
    ...memory.emotions,
    ...memory.location.split(/[，、\s]/).filter((word) => word.length >= 2 && word.length <= 6),
    ...memory.leaveTo
      .replace(/[，。、“”]/g, " ")
      .split(/\s/)
      .filter((word) => word.length >= 2 && word.length <= 6),
  ]);
  const words = Array.from(
    new Set([...baseWords, ...scents.flatMap((scent) => scent.keywords), ...memoryWords]),
  ).slice(0, 34);

  return (
    <div className="memory-cloud" aria-label="共闻记忆关键词云">
      <div className="cloud-orbit cloud-orbit--one" />
      <div className="cloud-orbit cloud-orbit--two" />
      {words.map((word, index) => {
        const angle = (index / words.length) * Math.PI * 2;
        const ring = 25 + (index % 4) * 13;
        const x = 50 + Math.cos(angle * 1.7) * ring;
        const y = 50 + Math.sin(angle * 1.3) * Math.min(ring, 40);
        const size = 0.72 + ((word.length + index) % 5) * 0.15;
        return (
          <span
            key={word}
            className="cloud-word"
            style={
              {
                left: `${Math.max(6, Math.min(88, x))}%`,
                top: `${Math.max(8, Math.min(88, y))}%`,
                fontSize: `${size}rem`,
                "--cloud-delay": `${index * -0.38}s`,
                "--cloud-color": scents[index % scents.length].ink,
              } as React.CSSProperties
            }
          >
            {word}
          </span>
        );
      })}
      <p className="cloud-center">
        <span>{memories.length}</span>
        份记忆<br />仍在风里
      </p>
    </div>
  );
}
