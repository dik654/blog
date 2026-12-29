import SceneShell from "./SceneShell";

/**
 * 본문 대응: #work-plan — ℓ=13, c=4이면 W=⌈13/4⌉=4. 마지막 window에는 1비트만 남는다.
 * 비트 값은 그리지 않고 자리(0…12)만 그린다. window j의 자리값은 2^(cj): 1, 16, 256, 4096.
 */
const ELL = 13;
const C = 4;
const WIN = Math.ceil(ELL / C);
const SLOTS = WIN * C; // 16칸: 13칸은 scalar, 3칸은 범위 밖

const SCENES = [
  {
    label: "스칼라 하나에 13비트",
    summary: "ℓ = 13",
    note: "정한 표현에서 한 스칼라가 쓰는 비트 수 ℓ은 13이다. 칸 하나는 한 비트의 위치다. 맨 오른쪽이 0번이다. 각 비트의 값은 정하지 않았다.",
  },
  {
    label: "네 비트씩 나누기",
    summary: "W = ⌈13 / 4⌉ = 4",
    note: "비트를 c개씩 나눈 구간을 윈도라고 한다. 13을 4로 나눈 몫은 3이고 하나가 남는다. 모두 담으려면 윈도 네 개가 필요하다. j번 윈도의 가중치는 2의 4j제곱이다.",
  },
  {
    label: "마지막 윈도에는 한 비트",
    summary: "유효 1비트 + 범위 밖 3칸",
    note: "3번 윈도에서 유효한 자리는 12번뿐이다. 값 네 비트를 그대로 읽으면 범위 밖 세 칸도 들어간다. 값을 읽고 통을 고를 때 세 칸을 가린다.",
  },
] as const;

const W = 360;
const CELL = 19;
const GAP_IN = 1;
const GAP_WIN = 8;
const LEFT = (W - (SLOTS * CELL + (SLOTS - WIN) * GAP_IN + (WIN - 1) * GAP_WIN)) / 2;
// 왼쪽이 높은 자리. 화면 순서 k=0…15 → 비트 자리 15−k
const slotX = (k: number) => LEFT + k * (CELL + GAP_IN) + Math.floor(k / C) * (GAP_WIN - GAP_IN);
const WEIGHTS = ["2¹² = 4096", "2⁸ = 256", "2⁴ = 16", "2⁰ = 1"] as const;

export default function WindowSplitViz() {
  return (
    <SceneShell
      eyebrow="윈도 분할"
      title="13비트를 네 비트씩 자르면 마지막에 한 비트가 남는다"
      description="한 칸은 한 비트의 위치다. 전체 길이는 13비트, 윈도 폭은 4비트다. 실제 구현은 부스 방식으로 부호를 정한다. 이 그림에서는 자리의 범위만 본다."
      ariaLabel="13비트를 네 구간으로 나누고 마지막 윈도에서 범위 밖 세 칸을 가리는 과정"
      scenes={SCENES}
      render={(active) => {
        const cut = active >= 1;
        const mask = active >= 2;
        return (
          <svg viewBox={`0 0 ${W} 132`} className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            {Array.from({ length: SLOTS }, (_, k) => {
              const bit = SLOTS - 1 - k;
              const inRange = bit < ELL;
              if (!inRange && !mask) return null;
              const x = slotX(k);
              const top = bit === ELL - 1 && mask;
              return (
                <g key={k}>
                  <rect
                    x={x}
                    y={44}
                    width={CELL}
                    height={26}
                    rx={3}
                    fill={inRange ? (top ? "#fde68a" : "#dbeafe") : "none"}
                    stroke={inRange ? "#2563eb" : "#dc2626"}
                    strokeWidth={1}
                    strokeDasharray={inRange ? undefined : "3 2"}
                  />
                  {!inRange && <line x1={x + 3} y1={67} x2={x + CELL - 3} y2={47} stroke="#dc2626" strokeWidth={1} />}
                  <text x={x + CELL / 2} y={92} textAnchor="middle" fontSize={12} fill={inRange ? "#475569" : "#dc2626"}>{bit}</text>
                </g>
              );
            })}
            {cut &&
              Array.from({ length: WIN }, (_, i) => {
                const j = WIN - 1 - i;
                const x0 = slotX(i * C) - 3;
                const x1 = slotX(i * C + C - 1) + CELL + 3;
                return (
                  <g key={j}>
                    <rect x={x0} y={36} width={x1 - x0} height={42} rx={6} fill="none" stroke={j === WIN - 1 && mask ? "#d97706" : "#64748b"} strokeWidth={1} />
                    <text x={(x0 + x1) / 2} y={28} textAnchor="middle" fontSize={13} fontWeight={700} fill="#334155">윈도 {j}</text>
                    <text x={(x0 + x1) / 2} y={108} textAnchor="middle" fontSize={13} fill="#64748b">{WEIGHTS[i]}</text>
                  </g>
                );
              })}
            {!cut && (
              <text x={W / 2} y={28} textAnchor="middle" fontSize={13} fontWeight={700} fill="#334155">높은 자리 12 ← … → 낮은 자리 0</text>
            )}
            {mask && (
              <text x={slotX(0)} y={124} fontSize={13} fontWeight={700} fill="#dc2626">사선으로 가린 세 칸은 13, 14, 15번이다.</text>
            )}
          </svg>
        );
      }}
    />
  );
}
