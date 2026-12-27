import SceneShell, { type ShellScene } from "./SceneShell";

/**
 * 본문 대응: #geth-lookup — round 장벽 없이 응답 하나마다 slot을 채운다.
 * 응답 순서 A → (B timeout) → C → D → E·F·G. B의 timeout 시점만 글에 없어 A 다음으로 둔 가정이다.
 * result: [40,52,77] → [11,40,52,65] → 그대로 → [11,18,40,52] → [3,11,18,40].
 */
const ACTIVE = "#0284c7";
const FOUND = "#059669";
const WARN = "#dc2626";
const QUIET = "#94a3b8";
const TEXT = "#64748b";

const W = 360;
const LEFT = 44;
const STEP = (W - LEFT - 12) / 5;
const tick = (index: number) => LEFT + index * STEP;
const LANE_Y = 26;
const LANE_GAP = 28;
const BAR_H = 22;
const ROUND_Y = LANE_Y + 3 * LANE_GAP + 6;
const RESULT_Y = ROUND_Y + BAR_H + 26;
const CHIP_W = 60;
const CHIP_H = 40;
const chipX = (index: number) => 10 + index * (CHIP_W + 6);

const TICKS = ["시작", "A 답", "B timeout", "C 답", "D 답", "E·F·G 답"];

const BARS: readonly { slot: number; id: string; from: number; to: number; timeout?: boolean }[] = [
  { slot: 0, id: "A", from: 0, to: 1 },
  { slot: 0, id: "D", from: 1, to: 4 },
  { slot: 0, id: "G", from: 4, to: 5 },
  { slot: 1, id: "B", from: 0, to: 2, timeout: true },
  { slot: 1, id: "E", from: 2, to: 5 },
  { slot: 2, id: "C", from: 0, to: 3 },
  { slot: 2, id: "F", from: 3, to: 5 },
];

type Chip = { id: string; d: number; state: string };
const STATES: readonly { result: readonly Chip[]; out: readonly string[]; stat: string }[] = [
  {
    result: [
      { id: "A", d: 40, state: "질의 중" },
      { id: "B", d: 52, state: "질의 중" },
      { id: "C", d: 77, state: "질의 중" },
    ],
    out: [],
    stat: "seen 3 · asked 3 · queries 3",
  },
  {
    result: [
      { id: "D", d: 11, state: "질의 중" },
      { id: "A", d: 40, state: "끝남" },
      { id: "B", d: 52, state: "질의 중" },
      { id: "E", d: 65, state: "미조회" },
    ],
    out: ["C 밀려남", "요청 진행 중"],
    stat: "seen 5 · asked 4 · queries 3→2→3",
  },
  {
    result: [
      { id: "D", d: 11, state: "질의 중" },
      { id: "A", d: 40, state: "끝남" },
      { id: "B", d: 52, state: "timeout" },
      { id: "E", d: 65, state: "질의 중" },
    ],
    out: ["C 밀려남", "요청 진행 중"],
    stat: "seen 5 · asked 5 · queries 3→2→3",
  },
  {
    result: [
      { id: "D", d: 11, state: "질의 중" },
      { id: "F", d: 18, state: "질의 중" },
      { id: "A", d: 40, state: "끝남" },
      { id: "B", d: 52, state: "timeout" },
    ],
    out: ["E 밀려남", "요청 진행 중"],
    stat: "seen 6 · asked 6 · queries 3→2→3",
  },
  {
    result: [
      { id: "G", d: 3, state: "질의 중" },
      { id: "D", d: 11, state: "끝남" },
      { id: "F", d: 18, state: "질의 중" },
      { id: "A", d: 40, state: "끝남" },
    ],
    out: ["B 밀려남", "거리 때문"],
    stat: "seen 7 · asked 7 · queries 3→2→3",
  },
  {
    result: [
      { id: "G", d: 3, state: "끝남" },
      { id: "D", d: 11, state: "끝남" },
      { id: "F", d: 18, state: "끝남" },
      { id: "A", d: 40, state: "끝남" },
    ],
    out: [],
    stat: "seen 7 · asked 7 · queries 0 · 미조회 0",
  },
];

const SCENES: readonly ShellScene[] = [
  {
    label: "요청 세 개를 보낸다",
    summary: "queries 3",
    note: "α=3이므로 A·B·C에 동시에 묻는다. 여기까지는 한 묶음씩 처리할 때와 같다.",
  },
  {
    label: "A가 답하면 한 자리가 빈다",
    summary: "D에 요청",
    note: "응답 하나가 오면 진행 중인 요청 수(queries)가 하나 줄어든다. 미조회 후보 중 가장 가까운 D에 바로 묻는다. 세 답을 다 기다린다면 이 자리는 비어 있게 된다.",
  },
  {
    label: "응답 기한이 지난 B도 남는다",
    summary: "E에 요청",
    note: "응답 기한이 지나도 한 자리가 비므로 남은 미조회 후보 E에 묻는다. B를 곧바로 지우는 규칙은 없어서 B도 목록에 남는다.",
  },
  {
    label: "C까지 답하면 첫 묶음이 끝난다",
    summary: "F에 요청",
    note: "한 묶음씩 기다렸다면 이제야 다음 묶음을 시작했을 때다. Geth는 D와 E에 이미 물었다. F=18이 들어와 E가 목록에서 빠져도 E에 보낸 요청은 계속된다.",
  },
  {
    label: "B보다 가까운 곳이 네 개가 된다",
    summary: "G에 요청",
    note: "G=3이 들어오면 다섯째로 밀린 B=52가 빠진다. k=4이기 때문이다. B가 더 가까웠다면 기한이 지나도 남았을 것이다. 목록에 남은 노드가 모두 응답했다고 볼 수 없다.",
  },
  {
    label: "미조회·진행 0이면 끝",
    summary: "queries 0 · 미조회 0",
    note: "E·F·G의 답에는 새 후보가 없다고 가정했다. 아직 묻지 않은 후보와 진행 중인 요청이 모두 0이어서 탐색을 끝낸다.",
  },
];

export default function SlotTimelineViz() {
  return (
    <SceneShell
      eyebrow="진행 중인 요청"
      title="한 자리씩 바로 채우면 무엇이 달라질까?"
      description="동시에 진행할 수 있는 요청은 α=3개다. 막대 하나가 요청 하나다. 길이는 순서만 나타낸다. round 줄은 세 답을 한꺼번에 기다린 경우다. 예시에서는 k=4로 두고 A가 답한 뒤 B의 기한이 지난다고 가정한다. 실제 상한은 16이다."
      ariaLabel="응답마다 요청 세 자리를 다시 채우는 순서와 거리순 후보의 변화"
      scenes={SCENES}
      render={(active) => {
        const state = STATES[active];
        return (
          <svg viewBox={`0 0 ${W} ${RESULT_Y + CHIP_H + 26}`} className="mx-auto h-auto w-full max-w-[480px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            {TICKS.map((label, index) => (
              <text
                key={label}
                x={index === 0 ? tick(0) : index === TICKS.length - 1 ? W - 2 : tick(index)}
                y={14}
                textAnchor={index === 0 ? "start" : index === TICKS.length - 1 ? "end" : "middle"}
                fontSize={10.5}
                fontWeight={index === active ? 800 : 500}
                fill={index === active ? ACTIVE : TEXT}
              >
                {label}
              </text>
            ))}
            <line x1={tick(active)} x2={tick(active)} y1={19} y2={ROUND_Y + BAR_H + 3} stroke={ACTIVE} strokeWidth={1} />
            {[0, 1, 2].map((slot) => (
              <g key={slot}>
                <text x={2} y={LANE_Y + slot * LANE_GAP + 15} fontSize={10.5} fontWeight={700} fill={TEXT}>slot {slot + 1}</text>
                <line x1={LEFT} x2={W - 12} y1={LANE_Y + slot * LANE_GAP + BAR_H / 2} y2={LANE_Y + slot * LANE_GAP + BAR_H / 2} stroke={QUIET} strokeWidth={1} strokeOpacity={0.35} />
              </g>
            ))}
            {BARS.filter((bar) => bar.from <= active).map((bar) => {
              const done = bar.to <= active;
              const end = done ? bar.to : Math.min(active + 0.5, bar.to);
              const color = done && bar.timeout ? WARN : done ? FOUND : ACTIVE;
              const x = tick(bar.from) + 2;
              const width = tick(end) - tick(bar.from) - 4;
              return (
                <g key={`${bar.id}-${bar.slot}`}>
                  <rect x={x} y={LANE_Y + bar.slot * LANE_GAP} width={width} height={BAR_H} rx={5} fill={`${color}14`} stroke={color} strokeWidth={1} strokeDasharray={done && bar.timeout ? "4 3" : undefined} />
                  <text x={x + width / 2} y={LANE_Y + bar.slot * LANE_GAP + 15} textAnchor="middle" fontSize={11} fontWeight={800} fill={color}>
                    {done && bar.timeout ? "B 무응답" : bar.id}
                  </text>
                </g>
              );
            })}
            <line x1={2} x2={W - 2} y1={ROUND_Y - 3} y2={ROUND_Y - 3} stroke={QUIET} strokeWidth={1} strokeOpacity={0.5} />
            <text x={2} y={ROUND_Y + 15} fontSize={10.5} fontWeight={700} fill={TEXT}>round</text>
            <rect x={tick(0) + 2} y={ROUND_Y} width={tick(Math.min(active + (active < 3 ? 0.5 : 0), 3)) - tick(0) - 4} height={BAR_H} rx={5} fill="none" stroke={TEXT} strokeWidth={1} />
            <text x={active === 0 ? tick(0.5) + 4 : tick(0) + 8} y={ROUND_Y + 15} fontSize={10.5} fontWeight={700} fill={TEXT}>{active === 0 ? "A·B·C" : "세 답 대기"}</text>
            {active >= 3 && (
              <>
                <rect x={tick(3) + 2} y={ROUND_Y} width={tick(Math.min(active + 0.5, 5)) - tick(3) - 4} height={BAR_H} rx={5} fill="none" stroke={TEXT} strokeWidth={1} strokeDasharray="4 3" />
                <text x={tick(3) + 8} y={ROUND_Y + 15} fontSize={10.5} fontWeight={700} fill={TEXT}>{active === 3 ? "다음" : "다음 묶음"}</text>
              </>
            )}
            <text x={10} y={RESULT_Y - 7} fontSize={10.5} fontWeight={700} fill={TEXT}>거리순 result · 설명용 k=4</text>
            {[0, 1, 2, 3].map((index) => {
              const chip = state.result[index];
              if (!chip) {
                return <rect key={`empty-${index}`} x={chipX(index)} y={RESULT_Y} width={CHIP_W} height={CHIP_H} rx={7} fill="none" stroke={QUIET} strokeWidth={1} strokeDasharray="4 3" strokeOpacity={0.6} />;
              }
              const color = chip.state === "timeout" ? WARN : chip.state === "질의 중" ? ACTIVE : chip.state === "끝남" ? FOUND : TEXT;
              return (
                <g key={`${chip.id}-${index}`}>
                  <rect x={chipX(index)} y={RESULT_Y} width={CHIP_W} height={CHIP_H} rx={7} fill={`${color}14`} stroke={color} strokeWidth={1} strokeDasharray={chip.state === "timeout" ? "4 3" : undefined} />
                  <text x={chipX(index) + CHIP_W / 2} y={RESULT_Y + 16} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={color}>{chip.id} · {chip.d}</text>
                  <text x={chipX(index) + CHIP_W / 2} y={RESULT_Y + 31} textAnchor="middle" fontSize={10} fill={TEXT}>{chip.state}</text>
                </g>
              );
            })}
            {state.out.map((line, index) => (
              <text key={line} x={W - 4} y={RESULT_Y + 16 + index * 15} textAnchor="end" fontSize={10.5} fontWeight={index === 0 ? 700 : 500} fill={TEXT}>{line}</text>
            ))}
            <text x={10} y={RESULT_Y + CHIP_H + 18} fontSize={11} fontWeight={700} fill={active === 5 ? FOUND : TEXT}>{state.stat}</text>
          </svg>
        );
      }}
    />
  );
}
