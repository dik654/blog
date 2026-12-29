import SceneShell from "./SceneShell";

/**
 * 본문 대응: #performance — L_critical = max(L_data, L_order)는 두 작업이 완전히 겹치는 경우의 예.
 * 후보 A: batch 10, data 120, order 2×40, execute 30 / 후보 B: batch 60, data 50, order 3×40, execute 10.
 * 완전히 겹친다고 가정하면 A = 10 + max(120, 80) + 30 = 160, order 한 단계 감소 → 10 + max(120, 40) + 30 = 160.
 * B = 60 + max(50, 120) + 10 = 190, order 한 단계 감소 → 60 + max(50, 80) + 10 = 150.
 * Queue 500ms를 B의 순차 240ms에 더하면(가정) 740 → order 한 단계 감소 700, 40/740 ≈ 5.4%.
 */
type Lane = { name: string; start: number; len: number; critical: boolean };
type Gantt = { kind: "gantt"; lanes: readonly Lane[]; total: number; formula: string };
type Totals = { kind: "totals"; before: number; after: number };

const LANE_NAMES = ["묶음 대기", "자료 전달", "순서 결정", "실행"] as const;

function gantt(batch: number, data: number, order: number, exec: number, overlap: boolean): Gantt {
  const critical = overlap ? Math.max(data, order) : data + order;
  const orderStart = overlap ? batch : batch + data;
  const execStart = batch + critical;
  const lens = [batch, data, order, exec];
  const starts = [0, batch, orderStart, execStart];
  const crit = [true, overlap ? data >= order : true, overlap ? order >= data : true, true];
  return {
    kind: "gantt",
    lanes: LANE_NAMES.map((name, i) => ({ name, start: starts[i], len: lens[i], critical: crit[i] })),
    total: batch + critical + exec,
    formula: overlap
      ? `${batch} + max(${data}, ${order}) + ${exec} = ${batch + critical + exec}ms`
      : `${batch} + ${data} + ${order} + ${exec} = ${batch + critical + exec}ms`,
  };
}

const VIEWS: readonly (Gantt | Totals)[] = [
  gantt(10, 120, 80, 30, false),
  gantt(10, 120, 80, 30, true),
  gantt(10, 120, 40, 30, true),
  gantt(60, 50, 120, 10, true),
  gantt(60, 50, 80, 10, true),
  { kind: "totals", before: 740, after: 700 },
];

const SCENES = [
  { label: "A · 순서대로", summary: "합계 240ms", note: "후보 A의 네 작업을 하나씩 순서대로 처리한다고 가정한다. 앞 작업이 끝나야 다음 작업이 시작되므로 네 시간을 모두 더해 240ms가 된다." },
  { label: "A · 완전히 겹침", summary: "10 + max(120, 80) + 30 = 160", note: "자료 전달과 순서 결정이 완전히 겹친다고 가정한다. 자료가 전달되는 120ms 안에 순서 결정 80ms가 끝난다. 사용자가 실제로 기다린 경로에는 더 긴 120ms만 들어간다." },
  { label: "A · 순서 결정 한 단계 감소", summary: "그대로 160ms", note: "순서 결정을 두 단계에서 한 단계(40ms)로 줄여도 자료 전달에 120ms가 걸린다. 사용자 대기 시간은 그대로 160ms다. A에서는 자료 전파부터 살펴본다." },
  { label: "B · 완전히 겹침", summary: "60 + max(50, 120) + 10 = 190", note: "후보 B는 순서 결정 세 단계에 120ms, 자료 전달에 50ms가 걸린다. 두 작업이 완전히 겹친다고 가정하면 120ms만 세므로 합계는 190ms다." },
  { label: "B · 순서 결정 한 단계 감소", summary: "190 → 150ms", note: "B에서 순서 결정을 한 단계 줄이면 80ms가 걸린다. 여전히 자료 전달보다 길어서 사용자가 기다린 시간이 40ms 줄어든다. 같은 조치로 A에서 줄인 시간은 0, B에서는 40ms다." },
  { label: "대기열 500ms", summary: "740 → 700ms, 약 5.4%", note: "B를 순서대로 처리한 240ms에 대기열에서 보낸 500ms가 더해진다고 가정한다. 740ms였던 시간이 순서 결정을 한 단계 줄이면 700ms가 된다. 줄어든 비율은 40/740, 약 5.4%다." },
] as const;

const LEFT = 64;
const RIGHT = 344;
const ROW_Y: readonly number[] = [44, 76, 108, 140];

export default function CriticalPathOverlapViz() {
  return (
    <SceneShell
      eyebrow="실제로 기다린 경로"
      title="두 작업이 완전히 겹치면 더 오래 걸린 쪽이 대기 시간을 정한다"
      description="가로축은 시간(ms)이고 진한 막대가 실제로 기다린 경로다. 후보 A와 B의 값은 본문 예시다. 자료 전달과 순서 결정이 완전히 겹치는 경우와 대기열을 붙인 위치는 설명을 위한 가정이다."
      ariaLabel="후보 A와 B에서 자료 전달과 순서 결정이 겹칠 때의 대기 시간과 한 단계를 줄인 효과, 대기열을 더했을 때의 감소율"
      scenes={SCENES}
      render={(active) => {
        const view = VIEWS[active];
        if (view.kind === "totals") {
          const max = 800;
          const sx = (ms: number) => LEFT + (ms / max) * (RIGHT - LEFT);
          const rows = [
            { label: "지금", queue: 500, rest: 240, total: view.before, y: 64 },
            { label: "단계 −1", queue: 500, rest: 200, total: view.after, y: 116 },
          ];
          return (
            <svg viewBox="0 0 360 200" className="mx-auto block h-auto w-full max-w-[480px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
              <text x={10} y={22} fontSize={11} fill="#475569">이 장면만 축 0–800ms</text>
              {rows.map((row) => (
                <g key={row.label}>
                  <text x={LEFT - 6} y={row.y + 15} textAnchor="end" fontSize={11} fontWeight={700} fill="#334155">{row.label}</text>
                  <rect x={LEFT} y={row.y} width={sx(row.queue) - LEFT} height={22} fill="#cbd5e1" />
                  <rect x={sx(row.queue)} y={row.y} width={sx(row.queue + row.rest) - sx(row.queue)} height={22} fill="#2563eb" />
                  <text x={LEFT + 6} y={row.y + 15} fontSize={11} fill="#1e293b">대기열 500</text>
                  <text x={sx(row.queue + row.rest) + 4} y={row.y + 15} fontSize={11} fontWeight={700} fill="#1e293b">{row.total}</text>
                  <text x={sx(row.queue) + 4} y={row.y + 38} fontSize={10} fill="#2563eb">나머지 {row.rest}</text>
                </g>
              ))}
              <text x={10} y={186} fontSize={12} fontWeight={700} fill="#334155">40 / 740 ≈ 5.4% 감소</text>
            </svg>
          );
        }
        const max = 250;
        const sx = (ms: number) => LEFT + (ms / max) * (RIGHT - LEFT);
        return (
          <svg viewBox="0 0 360 200" className="mx-auto block h-auto w-full max-w-[480px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            {[0, 50, 100, 150, 200, 250].map((tick) => (
              <g key={tick}>
                <line x1={sx(tick)} x2={sx(tick)} y1={34} y2={160} stroke="#e2e8f0" strokeWidth={1} />
                <text x={sx(tick)} y={24} textAnchor="middle" fontSize={10} fill="#64748b">{tick}</text>
              </g>
            ))}
            {view.lanes.map((lane, i) => (
              <g key={lane.name}>
                <text x={LEFT - 6} y={ROW_Y[i] + 13} textAnchor="end" fontSize={11} fill="#334155">{lane.name}</text>
                <rect
                  x={sx(lane.start)}
                  y={ROW_Y[i]}
                  width={sx(lane.start + lane.len) - sx(lane.start)}
                  height={18}
                  rx={3}
                  fill={lane.critical ? "#2563eb" : "#ffffff"}
                  stroke={lane.critical ? "#2563eb" : "#64748b"}
                  strokeWidth={1}
                  strokeDasharray={lane.critical ? undefined : "4 3"}
                />
                <text
                  x={sx(lane.start + lane.len) + 4}
                  y={ROW_Y[i] + 13}
                  fontSize={10}
                  fill="#334155"
                >
                  {lane.len}
                </text>
              </g>
            ))}
            <line x1={sx(view.total)} x2={sx(view.total)} y1={34} y2={164} stroke="#dc2626" strokeWidth={1.25} />
            <text x={10} y={188} fontSize={12} fontWeight={700} fill="#334155">{view.formula}</text>
          </svg>
        );
      }}
    />
  );
}
