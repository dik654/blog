import SceneShell from "./SceneShell";

/**
 * 본문 대응: #publish-heartbeat 02 — 기본 mesh target 6, low 5, high 12.
 * 5명보다 적으면 6까지 GRAFT, 12명 이상이면 6까지 PRUNE, 그 사이는 유지.
 * 3 → +3 = 6, 8(가정) → 그대로, 14 → −8 = 6, 3명인데 후보 1명(가정) → 4.
 */
const LOW = 5;
const TARGET = 6;
const HIGH = 12;
const SLOTS = 16;

const SCENES = [
  { label: "3명: 부족", summary: "3 < 5 → GRAFT 최대 3명 → 6", before: 3, after: 6, note: "3명은 5명 미만이므로 GRAFT로 최대 3명을 보충한다. 연결, 주제, 점수, 재시도 대기 조건을 모두 통과한 후보가 충분하면 그림처럼 6명이 된다." },
  { label: "8명: 그대로", summary: "5 ≤ 8 < 12 → 변화 없음", before: 8, after: 8, note: "8명이라고 하자. 5명 이상 12명 미만이면 목표 6명과 달라도 수를 맞추려고 이웃을 넣거나 빼지는 않는다." },
  { label: "14명: 과잉", summary: "14 ≥ 12 → PRUNE 최대 8명 → 6", before: 14, after: 6, note: "14명은 12명 이상이므로 PRUNE으로 최대 8명을 줄인다. 점수가 높은 이웃 일부와 내가 먼저 연결한 이웃의 최소 인원은 남긴다. 이 그림에서는 8명을 모두 뺐다." },
  { label: "3명, 후보 1명뿐", summary: "3 → 4 · 아직 5 미만", before: 3, after: 4, note: "조건을 통과한 후보가 1명뿐이라면 이번에는 4명으로 끝난다. 한 번에 목표까지 채우지 못한 경우다." },
] as const;

const W = 400;
const PAD = 22;
const STEP = (W - 2 * PAD) / SLOTS;
const xOf = (n: number) => PAD + n * STEP;

const EMPTY = { fill: "none", stroke: "#cbd5e1", dash: "2 2" as string | undefined };
const KEPT = { fill: "#64748b", stroke: "#64748b", dash: undefined };
const ADDED = { fill: "#16a34a", stroke: "#16a34a", dash: undefined };
const REMOVED = { fill: "none", stroke: "#dc2626", dash: "3 2" };

function slotStyle(kind: "before" | "after", inBefore: boolean, inAfter: boolean) {
  if (kind === "before") return inBefore ? KEPT : EMPTY;
  if (inAfter) return inBefore ? KEPT : ADDED;
  return inBefore ? REMOVED : EMPTY;
}

export default function MeshBandViz() {
  return (
    <SceneShell
      eyebrow="heartbeat 한 번의 mesh 수선"
      title="5명 미만이거나 12명 이상이면 6명을 목표로 조절한다"
      description="한 칸은 주제별 메시의 이웃 한 명이다. 위는 점검 전, 아래는 점검 후다. 초록 칸은 GRAFT로 더하고 빨간 점선 칸은 PRUNE으로 뺀 이웃이다. 주제별 설정이 있으면 기본 인원과 다를 수 있다."
      ariaLabel="mesh 크기가 low 5 미만, 5 이상 12 미만, 12 이상일 때 heartbeat의 GRAFT와 PRUNE"
      scenes={SCENES}
      render={(active) => {
        const { before, after } = SCENES[active];
        const row = (y: number, kind: "before" | "after") =>
          Array.from({ length: SLOTS }, (_, i) => {
            const style = slotStyle(kind, i < before, i < after);
            return <rect key={`${kind}-${i}`} x={xOf(i) + 2} y={y} width={STEP - 4} height={22} rx={4} fill={style.fill} stroke={style.stroke} strokeWidth={1} strokeDasharray={style.dash} />;
          });
        return (
          <svg viewBox={`0 0 ${W} 200`} className="block h-auto w-full" role="img" aria-label={`heartbeat 전 ${before}명, 뒤 ${after}명`}>
            <rect x={xOf(0)} y={16} width={xOf(LOW) - xOf(0)} height={14} fill="#16a34a" fillOpacity={0.14} />
            <rect x={xOf(LOW)} y={16} width={xOf(HIGH) - xOf(LOW)} height={14} fill="#64748b" fillOpacity={0.1} />
            <rect x={xOf(HIGH)} y={16} width={xOf(SLOTS) - xOf(HIGH)} height={14} fill="#dc2626" fillOpacity={0.14} />
            <text x={(xOf(0) + xOf(LOW)) / 2} y={27} textAnchor="middle" fontSize={13} fill="#15803d">0~4 GRAFT</text>
            <text x={(xOf(LOW) + xOf(HIGH)) / 2} y={27} textAnchor="middle" fontSize={13} fill="#64748b">5~11 유지</text>
            <text x={(xOf(HIGH) + xOf(SLOTS)) / 2} y={27} textAnchor="middle" fontSize={13} fill="#b91c1c">12~ PRUNE</text>
            <text x={PAD} y={50} fontSize={13} fill="#64748b">전 {before}명</text>
            {row(56, "before")}
            <text x={PAD} y={104} fontSize={13} fill="#64748b">뒤 {after}명</text>
            {row(110, "after")}
            {[LOW, TARGET, HIGH].map((v) => (
              <g key={v}>
                <line x1={xOf(v)} x2={xOf(v)} y1={40} y2={v === TARGET ? 160 : 144} stroke={v === TARGET ? "#2563eb" : "#94a3b8"} strokeWidth={v === TARGET ? 1.25 : 1} strokeDasharray={v === TARGET ? undefined : "3 3"} />
                <text x={xOf(v)} y={v === TARGET ? 172 : 156} textAnchor="middle" fontSize={13} fontWeight={600} fill={v === TARGET ? "#2563eb" : "#64748b"}>
                  {v === LOW ? "low 5" : v === TARGET ? "target 6" : "high 12"}
                </text>
              </g>
            ))}
            <text x={W / 2} y={192} textAnchor="middle" fontSize={13} fill="#64748b">세로선 왼쪽의 칸 수가 기준 인원이다</text>
          </svg>
        );
      }}
    />
  );
}
