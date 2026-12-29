import SceneShell from "./SceneShell";

/**
 * 본문 대응: #data-path 마지막 문단 — 느린 peer가 소비하는 속도보다 메시지가 빨리 쌓이면
 * drop·timeout·disconnect 같은 정책으로 자원을 제한해야 한다.
 * 숫자는 모두 그림용 가정이다(본문은 구체적인 숫자를 release와 설정에 귀속한다).
 * 유입 3개/틱, 소비 1개/틱 → 틱마다 +2 → 2틱 4개, 4틱 8개, 6틱 12개. 상한 8칸(가정).
 */
const CELLS = 12;
const CAP = 8;
const SLOW_IN = 3;
const SLOW_OUT = 1;
const MAX_TICK = 6;

type Mode = "balanced" | "slow" | "unbounded" | "bounded";

const SCENES: readonly { label: string; summary: string; note: string; mode: Mode; tick: number }[] = [
  {
    label: "소비가 따라올 때",
    summary: "유입 2 = 소비 2 → 쌓이지 않음",
    note: "상대가 받는 만큼만 보내면 대기열에 남는 메시지가 없다. 한 틱은 같은 길이로 나눈 시간 한 칸이다. 틱당 개수는 모두 예시다.",
    mode: "balanced",
    tick: MAX_TICK,
  },
  {
    label: "느린 이웃 · 2틱 뒤",
    summary: "틱마다 3 − 1 = 2개 → 4개",
    note: "한 틱에 메시지를 3개 넣고 이웃이 1개를 가져간다. 매번 2개가 더 남아 두 틱 뒤에는 4개가 쌓인다.",
    mode: "slow",
    tick: 2,
  },
  {
    label: "느린 이웃 · 4틱 뒤",
    summary: "2 × 4 = 8개 → 상한(가정)에 닿음",
    note: "차이가 줄지 않아 대기열이 같은 폭으로 늘어난다. 점선은 설정으로 정할 수 있는 상한이다. 여기서는 8칸이라고 가정한다.",
    mode: "slow",
    tick: 4,
  },
  {
    label: "제한이 없다면 · 6틱 뒤",
    summary: "2 × 6 = 12개 → 계속 증가",
    note: "상한이 없으면 보내려는 양과 상대가 받는 양의 차이만큼 메시지를 더 보관해야 한다. 한 이웃 때문에 쓰는 메모리가 계속 늘어난다.",
    mode: "unbounded",
    tick: MAX_TICK,
  },
  {
    label: "상한 정책이 있을 때",
    summary: "8개에서 멈춤 · 넘치는 부분은 정책 처리",
    note: "상한을 넘으면 일부 메시지를 버리거나 대기 시간을 제한하거나 연결을 닫는다. 구체적인 방침과 숫자는 버전과 설정에 따라 다르다.",
    mode: "bounded",
    tick: MAX_TICK,
  },
];

const queueAt = (mode: Mode, tick: number) => {
  if (mode === "balanced") return 0;
  const grown = (SLOW_IN - SLOW_OUT) * tick;
  return mode === "bounded" ? Math.min(grown, CAP) : grown;
};

const W = 360;
const CELL_W = 24;
const CELL_GAP = 4;
const CELL_X0 = (W - (CELLS * CELL_W + (CELLS - 1) * CELL_GAP)) / 2;
const CELL_Y = 44;
const CELL_H = 26;
const cellX = (index: number) => CELL_X0 + index * (CELL_W + CELL_GAP);
const CAP_X = cellX(CAP) - CELL_GAP / 2;

const CH_LEFT = 44;
const CH_RIGHT = W - 16;
const CH_TOP = 124;
const CH_BOTTOM = 206;
const tx = (tick: number) => CH_LEFT + (tick / MAX_TICK) * (CH_RIGHT - CH_LEFT);
const qy = (count: number) => CH_BOTTOM - (count / CELLS) * (CH_BOTTOM - CH_TOP);
const H = 236;

export default function PeerQueuePressureViz() {
  return (
    <SceneShell
      eyebrow="이웃 노드에 보낼 메시지"
      title="상대가 받는 양보다 많이 넣으면 대기열이 늘어난다"
      description="한 칸이 남은 메시지 하나다. 아래 선은 같은 시간이 흐를 때마다 몇 개가 남았는지를 나타낸다. 틱당 개수와 상한 8칸은 가정이다."
      ariaLabel="매 틱마다 메시지가 둘씩 쌓이다가 상한에 닿은 뒤 멈추는 과정"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const count = queueAt(scene.mode, scene.tick);
        const inRate = scene.mode === "balanced" ? 2 : SLOW_IN;
        const outRate = scene.mode === "balanced" ? 2 : SLOW_OUT;
        // 제한이 없는 장면에는 상한 점선·초과 표시를 그리지 않는다.
        const showCap = scene.mode !== "unbounded";
        const over = showCap && count > CAP;
        const ticks = Array.from({ length: scene.tick + 1 }, (_, tick) => tick);
        const path = ticks.map((tick, index) => `${index === 0 ? "M" : "L"}${tx(tick)},${qy(queueAt(scene.mode, tick))}`).join(" ");
        return (
          <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[460px]" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
            <text x={CELL_X0} y={22} fontSize={11} fontWeight={700} fill="#2563eb">{`들어옴 ${inRate}개/틱`}</text>
            <text x={W - CELL_X0} y={22} fontSize={11} fontWeight={700} fill="#64748b" textAnchor="end">{`상대가 받음 ${outRate}개/틱`}</text>
            <text x={W / 2} y={22} fontSize={11} fill="#64748b" textAnchor="middle">{`${scene.tick}틱 · ${count}개`}</text>
            {Array.from({ length: CELLS }, (_, index) => {
              const filled = index < count;
              const beyond = showCap && index >= CAP;
              return (
                <rect
                  key={index}
                  x={cellX(index)}
                  y={CELL_Y}
                  width={CELL_W}
                  height={CELL_H}
                  rx={3}
                  fill={filled ? (beyond ? "#dc2626" : "#2563eb") : "none"}
                  fillOpacity={filled ? 0.8 : 0}
                  stroke={filled ? (beyond ? "#dc2626" : "#2563eb") : "#cbd5e1"}
                  strokeWidth={1}
                />
              );
            })}
            {showCap && (
              <>
                <line x1={CAP_X} x2={CAP_X} y1={CELL_Y - 8} y2={CELL_Y + CELL_H + 8} stroke="#d97706" strokeWidth={1.25} strokeDasharray="3 3" />
                <text x={CAP_X} y={CELL_Y + CELL_H + 22} fontSize={10} fill="#b45309" textAnchor="middle">상한(가정)</text>
              </>
            )}
            {over && (
              <text x={cellX(CELLS - 1) + CELL_W} y={CELL_Y + CELL_H + 22} fontSize={10} fontWeight={700} fill="#dc2626" textAnchor="end">상한 초과</text>
            )}
            {scene.mode === "bounded" && (
              <text x={cellX(CELLS - 1) + CELL_W} y={CELL_Y + CELL_H + 36} fontSize={10} fontWeight={700} fill="#b45309" textAnchor="end">넘치면 버리거나 대기를 끝내거나 연결을 닫음</text>
            )}

            <line x1={CH_LEFT} x2={CH_RIGHT} y1={CH_BOTTOM} y2={CH_BOTTOM} stroke="#94a3b8" strokeWidth={1} />
            <line x1={CH_LEFT} x2={CH_LEFT} y1={CH_TOP} y2={CH_BOTTOM} stroke="#94a3b8" strokeWidth={1} />
            {showCap && <line x1={CH_LEFT} x2={CH_RIGHT} y1={qy(CAP)} y2={qy(CAP)} stroke="#d97706" strokeWidth={1} strokeDasharray="3 3" />}
            {[0, CAP, CELLS].map((value) => (
              <text key={value} x={CH_LEFT - 6} y={qy(value) + 4} fontSize={10} fill="#64748b" textAnchor="end">{value}</text>
            ))}
            {Array.from({ length: MAX_TICK + 1 }, (_, tick) => (
              <text key={tick} x={tx(tick)} y={CH_BOTTOM + 14} fontSize={10} fill="#64748b" textAnchor="middle">{tick}</text>
            ))}
            <text x={CH_RIGHT} y={CH_BOTTOM + 28} fontSize={10} fill="#64748b" textAnchor="end">틱</text>
            <text x={CH_LEFT - 6} y={CH_TOP - 6} fontSize={10} fill="#64748b" textAnchor="end">개수</text>
            <path d={path} fill="none" stroke={over ? "#dc2626" : "#2563eb"} strokeWidth={1.25} />
            {ticks.map((tick) => {
              const value = queueAt(scene.mode, tick);
              return <circle key={tick} cx={tx(tick)} cy={qy(value)} r={3} fill={showCap && value > CAP ? "#dc2626" : "#2563eb"} />;
            })}
          </svg>
        );
      }}
    />
  );
}
