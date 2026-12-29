import SceneShell from "./SceneShell";

/**
 * 본문 대응: #bucket-ownership — B_bucket = W·G·2^(c−1)·s_P
 * W=4, G=2, c=4 → 2^(c−1)=8, s_P=96B → 4×2×8×96 = 6,144B.
 * 칸 하나 = bucket point 하나. 큰 테두리 = window, 줄 = partition.
 */
const WINDOWS = 4;
const PARTS = 2;
const BUCKETS = 8;
const POINT_BYTES = 96;
const TOTAL_SLOTS = WINDOWS * PARTS * BUCKETS;
const TOTAL_BYTES = TOTAL_SLOTS * POINT_BYTES;

const SCENES = [
  {
    label: "윈도 네 개",
    summary: "W = 4",
    note: "스칼라를 네 비트씩 나눠 만든 윈도 네 개다. 윈도마다 통을 따로 둔다.",
  },
  {
    label: "윈도마다 두 벌",
    summary: "4 × 2 = 8묶음",
    note: "여러 스레드가 같은 통을 동시에 덮어쓰지 않도록 독립된 통을 둔다. 예시에서 윈도마다 두 벌씩 두면(G=2) 두 줄이 생긴다.",
  },
  {
    label: "한 벌에 여덟 통",
    summary: "8 × 2³ = 64칸",
    note: "음수면 점을 반대점으로 바꾸므로 절댓값별로 통을 둔다. 폭이 4비트면 2의 세제곱인 여덟 통이다.",
  },
  {
    label: "점 하나에 96바이트",
    summary: `64 × 96B = ${TOTAL_BYTES.toLocaleString("en-US")}B`,
    note: "GPU 안에서 한 점이 96바이트를 차지한다고 가정하면 총 6,144바이트다. 압축 크기를 넣으면 실제보다 작게 잡힌다. 정렬과 자릿수, 임시 작업 공간, 할당 경계의 여백도 따로 더한다.",
  },
] as const;

const W = 360;
const BLOCK_W = 80;
const BLOCK_GAP = (W - 16 - WINDOWS * BLOCK_W) / (WINDOWS - 1);
const bx = (j: number) => 8 + j * (BLOCK_W + BLOCK_GAP);
const ROW_Y = [40, 66] as const;
const ROW_H = 20;
const CELL = 8;
const CELL_GAP = 1;
const CELLS_W = BUCKETS * CELL + (BUCKETS - 1) * CELL_GAP;

export default function BucketWorkspaceViz() {
  return (
    <SceneShell
      eyebrow="통의 저장 공간"
      title="64개 통에 점을 하나씩 담으면 몇 바이트일까"
      description="큰 테두리는 윈도, 가로 한 줄은 독립된 통 한 벌이다. 작은 칸에는 점 하나를 담는다. 윈도 네 개, 두 벌의 통, 폭 4비트, 점 하나에 96바이트를 예로 든다."
      note="윈도마다 통이 몇 벌인지, 점 하나가 몇 바이트인지는 실행 설정과 곡선의 자료형, 컴파일러가 정한 배치에서 확인한다."
      ariaLabel="윈도 네 개에 두 벌씩 둔 여덟 통에 96바이트짜리 점을 담아 6,144바이트를 얻는 과정"
      scenes={SCENES}
      render={(active) => {
        const parts = active >= 1;
        const cells = active >= 2;
        const bytes = active >= 3;
        return (
          <svg viewBox={`0 0 ${W} 132`} className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            {Array.from({ length: WINDOWS }, (_, j) => {
              const x = bx(j);
              return (
                <g key={j}>
                  <rect x={x} y={30} width={BLOCK_W} height={66} rx={8} fill="none" stroke="#64748b" strokeWidth={1} />
                  <text x={x + BLOCK_W / 2} y={22} textAnchor="middle" fontSize={13} fontWeight={700} fill="#334155">윈도 {j}</text>
                  {parts &&
                    ROW_Y.map((y, g) => (
                      <g key={g}>
                        <rect x={x + 4} y={y} width={BLOCK_W - 8} height={ROW_H} rx={4} fill="none" stroke={g === 0 ? "#2563eb" : "#7c3aed"} strokeWidth={1} strokeDasharray={cells ? undefined : "3 2"} />
                        {!cells && (
                          <text x={x + BLOCK_W / 2} y={y + 14} textAnchor="middle" fontSize={13} fill={g === 0 ? "#1d4ed8" : "#6d28d9"}>
                            묶음 {g}
                          </text>
                        )}
                        {cells &&
                          Array.from({ length: BUCKETS }, (_, b) => (
                            <rect
                              key={b}
                              x={x + (BLOCK_W - CELLS_W) / 2 + b * (CELL + CELL_GAP)}
                              y={y + (ROW_H - CELL - 4) / 2}
                              width={CELL}
                              height={CELL + 4}
                              rx={1.5}
                              fill={bytes ? (g === 0 ? "#2563eb" : "#7c3aed") : "none"}
                              opacity={bytes ? 0.75 : 1}
                              stroke={g === 0 ? "#2563eb" : "#7c3aed"}
                              strokeWidth={1}
                            />
                          ))}
                      </g>
                    ))}
                </g>
              );
            })}
            <text x={W / 2} y={118} textAnchor="middle" fontSize={13} fontWeight={700} fill="#334155">
              {active === 0
                ? "묶음 4개"
                : active === 1
                  ? "윈도 4개 × 2벌 = 8묶음"
                  : active === 2
                    ? `8묶음 × 8칸 = ${TOTAL_SLOTS}칸`
                    : `칸 ${TOTAL_SLOTS} × ${POINT_BYTES}B = ${TOTAL_BYTES.toLocaleString("en-US")}B`}
            </text>
          </svg>
        );
      }}
    />
  );
}
