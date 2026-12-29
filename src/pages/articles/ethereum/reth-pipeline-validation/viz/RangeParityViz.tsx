import PipelineSceneShell from "../../reth-pipeline/viz/PipelineSceneShell";

/**
 * 본문 대응: #recovery·#decision — 재시작이나 unwind 뒤 checkpoint와 output이 같은 범위를 가리키는지로 통과·기각을 가릅니다.
 * 축 = fixture block 99..250. 막대 = 실제로 남은 output, 삼각형 = 그 stage의 checkpoint.
 * 99·163·140·250은 본문 실험 목록의 숫자입니다. 100..130 output, block 200의 누락 body,
 * 다음 batch 164..227(threshold 64)은 실패 모양을 보이려는 가정입니다.
 */

interface Lane {
  stage: string;
  outputEnd: number | null;
  checkpoint: number;
  /** 남아 있으면 안 되는 구간 (점선 경고) */
  forbidden?: readonly [number, number];
  /** checkpoint는 지났는데 output이 비어 있는 구간 (주황 빗금) */
  missing?: readonly [number, number];
}

interface Scene {
  label: string;
  summary: string;
  note: string;
  lanes: readonly Lane[];
  pass: boolean;
  verdict: string;
  marker?: number;
}

const SCENES: readonly Scene[] = [
  {
    label: "저장 확정 전 종료",
    summary: "진행 지점 99 · 새 결과 없음",
    note: "트랜잭션에만 쓰고 확정하기 전에 멈추면 두 기록 모두 공개되지 않아야 한다. 결과와 진행 지점이 모두 99번이므로 100번부터 이어 간다면 통과다.",
    lanes: [{ stage: "Stage", outputEnd: null, checkpoint: 99 }],
    pass: true,
    verdict: "같은 범위 · 통과",
  },
  {
    label: "저장 확정 직후 종료",
    summary: "진도 163 · 결과 100…163",
    note: "진행 지점 163과 100번부터 163번까지의 결과가 함께 남았다. 막대 끝과 삼각형의 자리가 같다. 164번부터 이어 가면 통과다.",
    lanes: [{ stage: "Stage", outputEnd: 163, checkpoint: 163 }],
    pass: true,
    verdict: "같은 범위 · 통과",
  },
  {
    label: "결과만 남음",
    summary: "결과 163 ≠ 진도 99",
    note: "결과는 163번까지 보이는데 진행 지점은 99번이다. 두 범위가 어긋나므로 변경을 기각한다.",
    lanes: [{ stage: "Stage", outputEnd: 163, checkpoint: 99 }],
    pass: false,
    verdict: "범위 불일치 · 기각",
  },
  {
    label: "진도가 앞섬",
    summary: "진도 163 > 결과 130",
    note: "163번까지 저장했다고 적었지만 결과가 130번까지만 남았다고 하자. 다음에 164번부터 시작하면 131번부터 163번까지가 비게 되므로 변경을 기각한다.",
    lanes: [{ stage: "Stage", outputEnd: 130, checkpoint: 163, missing: [131, 163] }],
    pass: false,
    verdict: "결과보다 진도가 앞섬 · 기각",
  },
  {
    label: "잘못된 입력에서 정지",
    summary: "Bodies 163 · Senders ≤ 163",
    note: "164번부터 227번 사이에 200번 본문이 빠졌다고 하자. 이 묶음에서 오류가 나면 본문을 모으는 단계는 163번에 머물러야 한다. 별도 최대 번호를 두지 않은 예라서 보낸 사람을 찾는 목표도 163번까지다. 점선 구간에 결과가 보이면 기각한다.",
    lanes: [
      { stage: "Bodies", outputEnd: 163, checkpoint: 163 },
      { stage: "Senders", outputEnd: 163, checkpoint: 163, forbidden: [164, 250] },
    ],
    pass: true,
    verdict: "첫 오류에서 정지 · 통과 조건",
    marker: 200,
  },
  {
    label: "체인을 되돌린 뒤",
    summary: "250 → 140 · 잔여 0건",
    note: "250번에서 140번까지 뒤 단계부터 되돌렸다. 결과도 140번까지 남아야 한다. 141번부터 250번 사이에 이전 갈래의 결과나 진행 기록이 하나라도 남으면 실패다.",
    lanes: [{ stage: "Stage", outputEnd: 140, checkpoint: 140, forbidden: [141, 250] }],
    pass: true,
    verdict: "141…250번 잔여 0건 · 통과 조건",
  },
];

const W = 360;
const LEFT = 62;
const RIGHT = 344;
const LANE_H = 50;
const AXIS_Y = 132;
const H = 152;
const x = (block: number) => LEFT + ((block - 99) / (250 - 99)) * (RIGHT - LEFT);
const TICKS = [99, 140, 163, 250] as const;

export default function RangeParityViz() {
  return (
    <PipelineSceneShell
      eyebrow="재시작과 복구 뒤 판정"
      title="막대 끝과 삼각형이 어긋나면 변경을 기각한다"
      description="파란 막대는 재시작이나 복구 뒤 남은 결과다. 삼각형은 진행 지점이다. 빨간 점선 구간에는 결과가 남으면 안 된다. 주황 빗금 구간은 진행한 것으로 적혀 있지만 결과가 없다. 99와 140, 163, 250은 본문의 블록 번호다."
      note="체크포인트는 단계별로 결과와 진행 지점을 함께 저장한 마지막 위치다. 130번과 200번 본문 누락, 164번부터 227번까지의 묶음은 문제가 생기는 경우를 설명하기 위한 예다."
      ariaLabel="재시작과 복구 뒤 진행 지점과 실제 결과의 범위를 비교해 통과할지 기각할지 정한다."
      scenes={SCENES}
      render={(index) => {
        const scene = SCENES[index];
        return (
          <div className="min-w-0">
            <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[480px]" role="img" aria-label={`${scene.label}: ${scene.verdict}`}>
              <defs>
                <pattern id="range-parity-missing" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <line x1={0} y1={0} x2={0} y2={6} stroke="#d97706" strokeWidth={1} strokeOpacity={0.6} />
                </pattern>
              </defs>
              {scene.lanes.map((lane, laneIndex) => {
                const y = 14 + laneIndex * LANE_H + (scene.lanes.length === 1 ? LANE_H / 2 : 0);
                const cpX = x(lane.checkpoint);
                // output이 하나도 없으면 첫 batch 시작 전(99)까지 저장된 것과 같습니다.
                const mismatch = (lane.outputEnd ?? 99) !== lane.checkpoint;
                return (
                  <g key={lane.stage}>
                    <text x={LEFT - 8} y={y + 13} textAnchor="end" fontSize={11} fontWeight={700} fill="#475569">{lane.stage}</text>
                    <rect x={x(99)} y={y} width={RIGHT - x(99)} height={18} rx={2} fill="none" stroke="#cbd5e1" strokeWidth={1} />
                    {lane.forbidden && (
                      <rect x={x(lane.forbidden[0] - 0.5)} y={y} width={x(lane.forbidden[1]) - x(lane.forbidden[0] - 0.5)} height={18} rx={2} fill="none" stroke="#dc2626" strokeWidth={1} strokeDasharray="4 3" />
                    )}
                    {lane.missing && (
                      <g>
                        <rect x={x(lane.missing[0] - 0.5)} y={y} width={x(lane.missing[1]) - x(lane.missing[0] - 0.5)} height={18} rx={2} fill="url(#range-parity-missing)" stroke="#d97706" strokeWidth={1} />
                        <text x={x(lane.missing[1]) + 6} y={y + 13} fontSize={10} fontWeight={700} fill="#b45309">{lane.missing[0]}..{lane.missing[1]} 빈 칸</text>
                      </g>
                    )}
                    {lane.outputEnd !== null ? (
                      <rect x={x(99.5)} y={y} width={x(lane.outputEnd) - x(99.5)} height={18} rx={2} fill="#2563eb" fillOpacity={0.85} />
                    ) : (
                      <text x={x(99) + 6} y={y + 13} fontSize={10} fill="#64748b">결과 없음</text>
                    )}
                    <path d={`M ${cpX} ${y + 22} l -6 9 h 12 z`} fill={mismatch ? "#dc2626" : "#0f766e"} />
                    <text x={cpX > W / 2 ? cpX - 9 : cpX + 9} y={y + 32} textAnchor={cpX > W / 2 ? "end" : "start"} fontSize={10} fontWeight={700} fill={mismatch ? "#b91c1c" : "#0f766e"}>
                      checkpoint {lane.checkpoint}
                    </text>
                  </g>
                );
              })}
              {scene.marker !== undefined && (
                <g>
                  <line x1={x(scene.marker)} x2={x(scene.marker)} y1={8} y2={AXIS_Y} stroke="#d97706" strokeWidth={1} />
                  <text x={x(scene.marker) - 4} y={10} textAnchor="end" fontSize={10} fontWeight={700} fill="#b45309">✕ {scene.marker}번 본문 없음</text>
                </g>
              )}
              <line x1={LEFT} x2={RIGHT} y1={AXIS_Y} y2={AXIS_Y} stroke="#94a3b8" strokeWidth={1} />
              {TICKS.map((block) => (
                <g key={block}>
                  <line x1={x(block)} x2={x(block)} y1={AXIS_Y} y2={AXIS_Y + 4} stroke="#94a3b8" strokeWidth={1} />
                  <text x={x(block)} y={AXIS_Y + 15} textAnchor={block === 99 ? "start" : block === 250 ? "end" : "middle"} fontSize={10} fill="#64748b">{block}</text>
                </g>
              ))}
            </svg>
            <p className={`mt-2 border-y py-2 text-center text-xs font-bold ${scene.pass ? "border-primary/40 text-primary" : "border-red-600/50 text-red-700 dark:text-red-400"}`}>
              {scene.pass ? "✓ " : "✕ "}
              {scene.verdict}
            </p>
          </div>
        );
      }}
    />
  );
}
