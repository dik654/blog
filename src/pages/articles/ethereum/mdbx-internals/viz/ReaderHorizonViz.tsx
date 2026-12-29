import MdbxSceneShell from "./MdbxSceneShell";

/**
 * 본문 대응: #reclaim — reuse(p)는 retiredTx(p) ≤ min(active readerTx)일 때만.
 * R1=100, R2=103 → horizon 100. Writer가 105까지 가도 100. R1 종료 → min(103)=103.
 * 103에서 retiredTx 101·102·103이 ≤ 103 → 재사용 후보, 104·105는 보존.
 * 매 commit마다 빠진 page 묶음이 있다는 것은 설명용 가정입니다.
 */
const GENS = [100, 101, 102, 103, 104, 105] as const;
const RETIRED = [101, 102, 103, 104, 105] as const;

const SCENES = [
  {
    label: "R1은 100번, R2는 103번",
    summary: "min(100, 103) = 100",
    now: 103,
    r1Open: true,
    horizon: 100,
    note: "가장 오래된 읽기 시점은 R1이 고른 100번이다. 101번부터 103번 사이에 빠진 페이지는 모두 100보다 큰 번호에서 빠졌다. 이 페이지들을 보존한다.",
  },
  {
    label: "105번까지 쓰기 완료",
    summary: "기록 105 · 기준 100",
    now: 105,
    r1Open: true,
    horizon: 100,
    note: "104번과 105번을 써도 R1이 남아 있으면 회수 기준은 100번이다. 남겨 둬야 하는 페이지가 쌓이면 쓰는 쪽에서 새 페이지가 더 필요할 수 있다.",
  },
  {
    label: "R1 종료 뒤 103번까지 회수 검토",
    summary: "min(103) = 103",
    now: 105,
    r1Open: false,
    horizon: 103,
    note: "R1이 끝나면 R2만 남아 기준이 103으로 바뀐다. 101번과 102번, 103번에 빠진 페이지가 재사용 후보가 된다. R2가 읽는 동안 104번과 105번에서 빠진 페이지는 보존한다.",
  },
] as const;

const W = 372;
const H = 206;
const X0 = 104;
const STEP = 48;
const x = (gen: number) => X0 + (gen - 100) * STEP;
const Y_R1 = 44;
const Y_R2 = 74;
const Y_COMMIT = 104;
const Y_RET = 136;
const Y_AXIS = 194;

export default function ReaderHorizonViz() {
  return (
    <MdbxSceneShell
      eyebrow="회수 기준"
      title="먼저 읽던 쪽이 끝나면 회수 기준이 달라진다"
      description="가로축은 트랜잭션 번호다. 이 모형에서 회수 기준은 아직 읽는 번호 중 가장 작은 값이다. 매번 기록을 확정할 때마다 빠지는 페이지가 있다고 가정한다. 아래 칸은 그 묶음을 뜻하며 칸의 크기는 페이지 수와 무관하다."
      note="읽는 시점에 따른 제약을 보인다. libmdbx v0.14.3의 회수 조건에서 등호를 포함한 비교(≤)를 따랐다. 실제 회수에는 동기화 상태와 읽기 등록 칸, 해당 프로세스가 계속 실행 중인지도 영향을 준다."
      ariaLabel="100번과 103번을 읽는 동안 105번까지 기록하고 R1이 끝난 뒤 회수 기준이 103번으로 바뀌는 과정"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const hx = x(scene.horizon);
        return (
          <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[480px]" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
            <text x={4} y={Y_R1 + 4} fontSize={12} fontWeight={700} fill="#475569">R1 · 100</text>
            <text x={4} y={Y_R2 + 4} fontSize={12} fontWeight={700} fill="#475569">R2 · 103</text>
            <text x={4} y={Y_COMMIT + 4} fontSize={12} fill="#64748b">기록</text>
            <text x={4} y={Y_RET - 2} fontSize={12} fill="#64748b">빠진 쪽</text>
            <text x={4} y={Y_RET + 12} fontSize={12} fill="#64748b">묶음</text>

            {scene.r1Open ? (
              <>
                <rect x={x(100)} y={Y_R1 - 4} width={x(scene.now) - x(100)} height={8} rx={4} fill="#2563eb" />
                <text x={x(scene.now) + 4} y={Y_R1 - 8} textAnchor="end" fontSize={11} fill="#2563eb">열림</text>
              </>
            ) : (
              <>
                <line x1={x(100)} x2={x(103) + 20} y1={Y_R1} y2={Y_R1} stroke="#94a3b8" strokeWidth={1} strokeDasharray="4 3" />
                <text x={x(103) + 26} y={Y_R1 + 4} fontSize={11} fill="#64748b">종료</text>
              </>
            )}
            <circle cx={x(100)} cy={Y_R1} r={4} fill={scene.r1Open ? "#2563eb" : "#94a3b8"} />

            {scene.now > 103 && (
              <rect x={x(103)} y={Y_R2 - 4} width={x(scene.now) - x(103)} height={8} rx={4} fill="#2563eb" />
            )}
            <circle cx={x(103)} cy={Y_R2} r={4} fill="#2563eb" />
            <text x={x(103) - 6} y={Y_R2 + 4} textAnchor="end" fontSize={11} fill="#2563eb">열림</text>

            {RETIRED.map((gen) => (
              gen <= scene.now ? <circle key={`c${gen}`} cx={x(gen)} cy={Y_COMMIT} r={3.5} fill="#475569" /> : null
            ))}

            {RETIRED.map((gen) => {
              if (gen > scene.now) return null;
              const reusable = gen <= scene.horizon;
              return (
                <g key={`r${gen}`}>
                  <rect
                    x={x(gen) - 22}
                    y={Y_RET - 14}
                    width={44}
                    height={30}
                    rx={4}
                    fill={reusable ? "#2563eb" : "none"}
                    fillOpacity={reusable ? 0.12 : 1}
                    stroke={reusable ? "#2563eb" : "#d97706"}
                    strokeWidth={1}
                    strokeDasharray={reusable ? undefined : "3 2"}
                  />
                  <text x={x(gen)} y={Y_RET + 5} textAnchor="middle" fontSize={12} fontWeight={700} fill={reusable ? "#2563eb" : "#b45309"}>
                    {reusable ? "후보" : "보존"}
                  </text>
                </g>
              );
            })}

            <line x1={hx} x2={hx} y1={20} y2={Y_COMMIT + 10} stroke="#dc2626" strokeWidth={1.25} strokeDasharray="5 3" />
            <line x1={hx + STEP / 2} x2={hx + STEP / 2} y1={Y_RET - 20} y2={Y_RET + 22} stroke="#dc2626" strokeWidth={1.25} />
            <text x={hx + STEP / 2} y={Y_RET + 34} textAnchor="middle" fontSize={11} fill="#dc2626">≤ {scene.horizon}</text>
            <text x={hx} y={14} textAnchor="middle" fontSize={12} fontWeight={700} fill="#dc2626">기준 {scene.horizon}</text>

            <line x1={x(100) - 14} x2={x(105) + 14} y1={Y_AXIS - 12} y2={Y_AXIS - 12} stroke="#94a3b8" strokeWidth={1} />
            {GENS.map((gen) => (
              <text key={`a${gen}`} x={x(gen)} y={Y_AXIS + 2} textAnchor="middle" fontSize={12} fill={gen <= scene.now ? "#475569" : "#cbd5e1"}>
                {gen}
              </text>
            ))}
            <text x={4} y={Y_AXIS + 2} fontSize={11} fill="#64748b">txid</text>
          </svg>
        );
      }}
    />
  );
}
