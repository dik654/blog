import { useState } from "react";
import ChoiceButtons from "@/components/viz/ChoiceButtons";
import VizFrame from "@/components/viz/VizFrame";

/**
 * 본문 대응: metrics의 셋째 지표(연결). 같은 큐비트 여섯 개에서 A와 F 사이 2큐비트 게이트가 어떤 길을 타는지 세 방식으로 비교한다.
 * 격자(초전도)는 이웃끼리만, 한 그릇(이온)은 모든 쌍, 광 핀셋(중성 원자)은 원자를 옮겨 와서 짝짓는다.
 */
const W = 320;
const H = 180;
const BLUE = "#2563eb";
const AMBER = "#d97706";

const NAMES = ["A", "B", "C", "D", "E", "F"] as const;
type Mode = "grid" | "all" | "move";

const OPTIONS = [
  { value: "grid", label: "격자 (초전도)" },
  { value: "all", label: "한 그릇 (이온)" },
  { value: "move", label: "옮기기 (중성 원자)" },
] as const;

/** 격자 위치: 3열 2행 */
const GRID = NAMES.map((_, i) => ({ x: 70 + (i % 3) * 90, y: 55 + Math.floor(i / 3) * 70 }));
/** 한 그릇 위치: 원 위에 여섯 개 */
const RING = NAMES.map((_, i) => {
  const a = (Math.PI * 2 * i) / 6 - Math.PI / 2 - Math.PI / 6;
  return { x: 160 + 62 * Math.cos(a), y: 90 + 62 * Math.sin(a) };
});

const GRID_EDGES: readonly (readonly [number, number])[] = [[0, 1], [1, 2], [3, 4], [4, 5], [0, 3], [1, 4], [2, 5]];
const CAPTION: Record<Mode, string> = {
  grid: "A와 F는 이웃이 아니어서 B와 C(또는 D와 E)를 거쳐 상태를 옮겨야 합니다. 거치는 큐비트가 하나 늘 때마다 오류가 한 번씩 쌓입니다.",
  all: "한 그릇 안의 이온은 어느 쌍이든 바로 게이트를 걸 수 있어 A와 F 사이에 거칠 큐비트가 없습니다. 대신 그릇 하나에 넣을 수 있는 이온 수가 한계입니다.",
  move: "A를 광 핀셋으로 F 옆까지 옮긴 뒤 게이트를 겁니다. 거쳐 가는 큐비트는 없지만 옮기는 시간이 들고, 이 시간이 한 주기의 길이에 더해집니다.",
};

export default function ConnectivityViz() {
  const [mode, setMode] = useState<Mode>("grid");
  const pos = mode === "all" ? RING : GRID;

  return (
    <VizFrame
      eyebrow="연결의 세 모양"
      title="같은 여섯 큐비트라도 A와 F를 잇는 길이 방식마다 다릅니다"
      description="파랑이 A와 F 사이 게이트가 지나는 길입니다. 회색 선은 게이트를 걸 수 있는 쌍입니다."
    >
      <div className="space-y-3">
        <ChoiceButtons options={OPTIONS} value={mode} onChange={setMode} ariaLabel="방식 고르기" />
        <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[420px] text-foreground" role="img" aria-label={`${OPTIONS.find((o) => o.value === mode)?.label}: A와 F 사이 연결`}>
          {mode === "grid" &&
            GRID_EDGES.map(([a, b]) => (
              <line key={`${a}-${b}`} x1={pos[a].x} y1={pos[a].y} x2={pos[b].x} y2={pos[b].y} stroke="currentColor" strokeOpacity={0.35} strokeWidth={1.25} />
            ))}
          {mode === "grid" && <polyline points={`${pos[0].x},${pos[0].y} ${pos[1].x},${pos[1].y} ${pos[2].x},${pos[2].y} ${pos[5].x},${pos[5].y}`} fill="none" stroke={BLUE} strokeWidth={1.25} />}
          {mode === "all" &&
            NAMES.flatMap((_, a) =>
              NAMES.slice(a + 1).map((__, k) => {
                const b = a + 1 + k;
                const hot = a === 0 && b === 5;
                return <line key={`${a}-${b}`} x1={pos[a].x} y1={pos[a].y} x2={pos[b].x} y2={pos[b].y} stroke={hot ? BLUE : "currentColor"} strokeOpacity={hot ? 1 : 0.2} strokeWidth={1.25} />;
              }),
            )}
          {mode === "move" && (
            <>
              <circle cx={pos[0].x} cy={pos[0].y} r={14} fill="none" stroke={AMBER} strokeWidth={1.25} strokeDasharray="3 3" />
              <path d={`M ${pos[0].x + 14} ${pos[0].y - 4} C ${pos[0].x + 90} ${pos[0].y - 44} ${pos[5].x - 60} ${pos[5].y - 56} ${pos[5].x - 22} ${pos[5].y - 18}`} fill="none" stroke={BLUE} strokeWidth={1.25} strokeDasharray="4 3" />
              <circle cx={pos[5].x - 26} cy={pos[5].y - 22} r={14} fill={BLUE} fillOpacity={0.18} stroke={BLUE} strokeWidth={1.25} />
              <text x={pos[5].x - 26} y={pos[5].y - 18} textAnchor="middle" fontSize={12} fontWeight={700} fill="currentColor">A</text>
            </>
          )}
          {NAMES.map((name, i) => {
            if (mode === "move" && i === 0) return null;
            const hot = i === 5 || (mode !== "move" && i === 0) || (mode === "grid" && (i === 1 || i === 2));
            return (
              <g key={name}>
                <circle cx={pos[i].x} cy={pos[i].y} r={14} className="fill-background" stroke={hot ? BLUE : "currentColor"} strokeOpacity={hot ? 1 : 0.5} strokeWidth={1.25} />
                <text x={pos[i].x} y={pos[i].y + 4} textAnchor="middle" fontSize={12} fontWeight={hot ? 700 : 400} fill="currentColor">{name}</text>
              </g>
            );
          })}
        </svg>
        <p className="min-h-[5.5rem] text-sm leading-6 text-muted-foreground sm:min-h-[4rem]" aria-live="polite">{CAPTION[mode]}</p>
      </div>
    </VizFrame>
  );
}
