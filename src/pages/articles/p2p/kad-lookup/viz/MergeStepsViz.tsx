import SceneShell, { type ShellScene } from "./SceneShell";

/**
 * 본문 대응: #algorithm — A의 응답 하나가 result를 바꾸는 네 단계.
 * [40,52,77] + [11,65,52] → 중복 제거 [40,52,77,11,65] → 정렬 [11,40,52,65,77] → 앞 k=4 [11,40,52,65].
 * C=77은 result에서 빠져도 이미 보낸 query의 답 F=18은 합쳐진다.
 */
const SEED = "#4f46e5";
const FOUND = "#059669";
const QUIET = "#94a3b8";
const TEXT = "#64748b";

const CHIP_W = 52;
const CHIP_H = 42;
const col = (index: number) => 10 + index * 58;
const ROW_TOP = 30;
const ROW_BOTTOM = 98;
const ROW_MID = 56;
const ROW_LOW = 122;

type Place = { x: number; y: number; state?: "out" | "hidden" };
type Layout = Record<"A" | "B" | "C" | "D" | "E" | "B2" | "F", Place>;

const CHIPS: readonly { key: keyof Layout; id: string; d: number; color: string }[] = [
  { key: "A", id: "A", d: 40, color: SEED },
  { key: "B", id: "B", d: 52, color: SEED },
  { key: "C", id: "C", d: 77, color: SEED },
  { key: "D", id: "D", d: 11, color: FOUND },
  { key: "E", id: "E", d: 65, color: FOUND },
  { key: "B2", id: "B", d: 52, color: SEED },
  { key: "F", id: "F", d: 18, color: FOUND },
];

const hidden: Place = { x: col(1), y: ROW_LOW, state: "hidden" };
const twoRows: Layout = {
  A: { x: col(0), y: ROW_TOP },
  B: { x: col(1), y: ROW_TOP },
  C: { x: col(2), y: ROW_TOP },
  D: { x: col(0), y: ROW_BOTTOM },
  E: { x: col(1), y: ROW_BOTTOM },
  B2: { x: col(2), y: ROW_BOTTOM },
  F: hidden,
};
const sorted: Layout = {
  D: { x: col(0), y: ROW_MID },
  A: { x: col(1), y: ROW_MID },
  B: { x: col(2), y: ROW_MID },
  E: { x: col(3), y: ROW_MID },
  C: { x: col(4), y: ROW_MID },
  B2: { x: col(2), y: ROW_MID, state: "hidden" },
  F: hidden,
};
const LAYOUTS: readonly Layout[] = [
  twoRows,
  { ...twoRows, B2: { x: col(2), y: ROW_BOTTOM, state: "out" } },
  sorted,
  { ...sorted, C: { x: col(4), y: ROW_MID, state: "out" } },
  {
    D: { x: col(0), y: ROW_MID },
    F: { x: col(1), y: ROW_MID },
    A: { x: col(2), y: ROW_MID },
    B: { x: col(3), y: ROW_MID },
    E: { x: col(4), y: ROW_MID, state: "out" },
    C: { x: col(1), y: ROW_LOW, state: "out" },
    B2: { x: col(3), y: ROW_MID, state: "hidden" },
  },
];

const SCENES: readonly ShellScene[] = [
  {
    label: "기존 후보에 A의 답을 더한다",
    summary: "3 + 3 = 값 여섯 개",
    note: "위에는 기존 후보 A·B·C, 아래에는 A가 알려 준 D·E·B가 있다. 아직 중복을 빼기 전이라 값이 여섯 개다.",
  },
  {
    label: "같은 ID는 한 번만 센다",
    summary: "6 − 1 = 5",
    note: "아래 줄의 52는 이미 있는 B다. 중복 여부는 거리 수치만 보지 않고 노드 ID로 판단한다.",
  },
  {
    label: "목표까지의 XOR 거리로 정렬한다",
    summary: "[11, 40, 52, 65, 77]",
    note: "같은 목표 T까지의 XOR 거리가 짧은 순서다. 왼쪽일수록 목표에 가깝다. 왕복 시간이나 신뢰도는 알 수 없다.",
  },
  {
    label: "앞의 k개를 남긴다",
    summary: "다음 result [11, 40, 52, 65]",
    note: "이 예에서는 k=4이므로 다섯째인 C=77이 목록에서 빠진다. C에 보낸 요청은 아직 진행 중이다.",
  },
  {
    label: "목록에서 빠진 C의 답도 받는다",
    summary: "F=18 → [11, 18, 40, 52]",
    note: "C가 F=18을 알려 주면 네 단계를 다시 거친다. 이번에는 E=65가 빠진다. 후보 목록과 진행 중인 요청은 따로 관리한다.",
  },
];

export default function MergeStepsViz() {
  return (
    <SceneShell
      eyebrow="응답 하나의 병합"
      title="A의 답을 받으면 어느 후보가 남을까?"
      description="칸 하나가 후보 하나다. d는 목표 T까지의 XOR 거리다. 앞 그림과 같은 예로 k=4까지 남긴다."
      ariaLabel="기존 result와 A의 응답을 합쳐 중복을 빼고 거리순 앞 네 개를 남기는 과정"
      scenes={SCENES}
      render={(active) => {
        const layout = LAYOUTS[active];
        return (
          <svg viewBox="0 0 360 172" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            {active <= 1 && (
              <>
                <text x={col(0)} y={22} fontSize={11} fontWeight={700} fill={TEXT}>기존 result S</text>
                <text x={col(0)} y={90} fontSize={11} fontWeight={700} fill={TEXT}>A가 돌려준 R</text>
              </>
            )}
            {active === 1 && (
              <>
                <line x1={col(1) + CHIP_W / 2} y1={ROW_TOP + CHIP_H} x2={col(2) + CHIP_W / 2} y2={ROW_BOTTOM} stroke={QUIET} strokeWidth={1} strokeDasharray="3 3" />
                <text x={col(3)} y={ROW_BOTTOM + 18} fontSize={11} fontWeight={700} fill={TEXT}>같은 B라서</text>
                <text x={col(3)} y={ROW_BOTTOM + 33} fontSize={11} fontWeight={700} fill={TEXT}>한 번만 센다</text>
              </>
            )}
            {active >= 2 && (
              <text x={col(0)} y={ROW_MID - 30} fontSize={11} fontWeight={700} fill={TEXT}>target에 가까움 ← → 멂</text>
            )}
            {active >= 3 && (
              <>
                <path d={`M${col(0)} ${ROW_MID - 8} H${col(3) + CHIP_W}`} fill="none" stroke={TEXT} strokeWidth={1} />
                <text x={col(3) + CHIP_W} y={ROW_MID - 13} textAnchor="end" fontSize={11} fontWeight={700} fill={TEXT}>앞 k=4개</text>
                <line x1={col(4) - 3} x2={col(4) - 3} y1={ROW_MID - 14} y2={ROW_MID + CHIP_H + 8} stroke={TEXT} strokeWidth={1} strokeDasharray="4 3" />
                <text x={col(4) + CHIP_W / 2} y={ROW_MID + CHIP_H + 16} textAnchor="middle" fontSize={11} fontWeight={700} fill={TEXT}>밀려남</text>
              </>
            )}
            {active === 3 && (
              <text x={col(4) + CHIP_W / 2} y={ROW_MID + CHIP_H + 31} textAnchor="middle" fontSize={11} fill={TEXT}>query는 진행 중</text>
            )}
            {active === 4 && (
              <>
                <line x1={col(1) + CHIP_W / 2} x2={col(1) + CHIP_W / 2} y1={ROW_LOW} y2={ROW_MID + CHIP_H + 3} stroke={FOUND} strokeWidth={1} />
                <path d={`M${col(1) + CHIP_W / 2 - 4} ${ROW_MID + CHIP_H + 9} L${col(1) + CHIP_W / 2} ${ROW_MID + CHIP_H + 2} L${col(1) + CHIP_W / 2 + 4} ${ROW_MID + CHIP_H + 9}`} fill="none" stroke={FOUND} strokeWidth={1} />
                <text x={col(2)} y={ROW_LOW + 18} fontSize={11} fontWeight={700} fill={FOUND}>이미 보낸 query의 답</text>
                <text x={col(2)} y={ROW_LOW + 33} fontSize={11} fill={TEXT}>목록 밖의 C도 답할 수 있다</text>
              </>
            )}
            {CHIPS.map((chip) => {
              const place = layout[chip.key];
              const out = place.state === "out";
              const stroke = out ? QUIET : chip.color;
              return (
                <g
                  key={chip.key}
                  className="transition-[transform,opacity] duration-300 motion-reduce:transition-none"
                  style={{ transform: `translate(${place.x}px, ${place.y}px)`, opacity: place.state === "hidden" ? 0 : 1 }}
                >
                  <rect width={CHIP_W} height={CHIP_H} rx={7} fill={out ? "none" : `${chip.color}14`} stroke={stroke} strokeWidth={1} strokeDasharray={out ? "4 3" : undefined} />
                  <text x={CHIP_W / 2} y={17} textAnchor="middle" fontSize={13} fontWeight={800} fill={out ? TEXT : chip.color}>{chip.id}</text>
                  <text x={CHIP_W / 2} y={33} textAnchor="middle" fontSize={11} fill={TEXT}>d={chip.d}</text>
                </g>
              );
            })}
          </svg>
        );
      }}
    />
  );
}
