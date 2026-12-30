import SceneShell from "./SceneShell";

/**
 * 본문 대응: #checkpointing — 간격 k를 바꾸면 기준점 수 n/k와 복원 값 수 k가 반대로 움직인다.
 * n=9 층 연쇄, 마지막 구간을 복원하는 순간의 슬롯.
 * k=1: 9+1=10, k=3: 3+3=6, k=9: 1+9=10 (글의 근사식 S(k)≈n/k+k).
 */
const N = 9;

const SCENES = [
  {
    label: "간격 1",
    summary: "9/1 + 1 = 10칸",
    k: 1,
    note: "각 층의 입력 x₀~x₈을 남기면 기준점이 9개다. 마지막 층의 출력 x₉ 1개를 복원하면 모두 10칸이 필요하다. 입력 x₀도 세므로 앞 절에서 출력 9개만 셌을 때보다 한 칸 많다.",
  },
  {
    label: "간격 3",
    summary: "9/3 + 3 = 6칸",
    k: 3,
    note: "기준점 x₀, x₃, x₆을 보관하고 마지막 구간에서 x₇, x₈, x₉를 복원한다. 간격이 √9=3이면 기준점과 복원한 값이 3개씩이라 합이 6칸으로 가장 작다.",
  },
  {
    label: "간격 9",
    summary: "9/9 + 9 = 10칸",
    k: 9,
    note: "입력 x₀ 하나만 기준점으로 남기면 역방향 계산 직전에 x₁~x₉를 한꺼번에 복원해야 한다. 간격을 넓히면 기준점은 줄지만 한 번에 복원할 값이 9개로 늘어난다.",
  },
] as const;

const ANCHOR = "#059669";
const REPLAY = "#d97706";
const EMPTY = "#94a3b8";
const INK = "#64748b";
const LINE = "#2563eb";

const W = 360;
const CELL = 30;
const CELL_GAP = 3;
const ROW_X = (W - (10 * CELL + 9 * CELL_GAP)) / 2;
const ROW_Y = 22;

/** 곡선 영역 */
const PX0 = 40;
const PX1 = 334;
const PY0 = 216;
const PY1 = 112;
const Y_MAX = 10;
const kx = (k: number) => PX0 + ((k - 1) / (N - 1)) * (PX1 - PX0);
const sy = (s: number) => PY0 - (s / Y_MAX) * (PY0 - PY1);
const slots = (k: number) => N / k + k;
const CURVE = Array.from({ length: 81 }, (_, i) => 1 + (i * (N - 1)) / 80)
  .map((k, i) => `${i === 0 ? "M" : "L"}${kx(k).toFixed(1)},${sy(slots(k)).toFixed(1)}`)
  .join(" ");

function cellState(k: number, index: number) {
  const lastStart = N - k;
  if (index <= lastStart && index % k === 0) return "anchor";
  if (index > lastStart) return "replay";
  return "empty";
}

export default function CheckpointIntervalViz() {
  return (
    <SceneShell
      eyebrow="체크포인트 간격"
      title="왜 세 층씩 묶을 때 가장 적은 칸을 쓸까?"
      description="아홉 층 중 마지막 구간을 복원할 때 입력 x₀부터 출력 x₉까지 몇 칸이 필요할까? 간격 k는 한 구간에서 다시 실행할 층 수다. 한 칸은 층 출력 하나와 같은 크기(128B)다. 곡선은 근사식 S(k)≈9/k+k를 그린 결과다."
      note="크기가 같은 층을 일렬로 연결하고 층마다 출력 하나만 센 근삿값이다. 실제 최대 사용량을 구하려면 분기와 어텐션의 중간 텐서, 프레임워크가 저장한 값도 살펴야 한다."
      ariaLabel="체크포인트 간격 1, 3, 9에서 기준점 수와 복원 값 수, 그 합"
      scenes={SCENES}
      render={(active) => {
        const { k } = SCENES[active];
        const anchors = N / k;
        return (
          <div className="min-w-0">
            <svg viewBox={`0 0 ${W} 244`} className="mx-auto h-auto w-full max-w-[400px]" role="img" aria-label={`${SCENES[active].label}: 기준점 ${anchors}개, 복원 ${k}개`}>
              {Array.from({ length: 10 }, (_, index) => {
                const state = cellState(k, index);
                const color = state === "anchor" ? ANCHOR : state === "replay" ? REPLAY : EMPTY;
                const x = ROW_X + index * (CELL + CELL_GAP);
                return (
                  <g key={index}>
                    <rect
                      x={x}
                      y={ROW_Y}
                      width={CELL}
                      height={CELL}
                      rx={4}
                      fill={color}
                      fillOpacity={state === "empty" ? 0.06 : 0.22}
                      stroke={color}
                      strokeWidth={1}
                      strokeDasharray={state === "empty" ? "3 2" : undefined}
                    />
                    {state === "replay" && (
                      <path d={`M${x + CELL - 10} ${ROW_Y}h10v10Z`} fill={REPLAY} />
                    )}
                    <text x={x + CELL / 2} y={ROW_Y + 20} textAnchor="middle" fontSize={15} fontWeight={700} fill={state === "empty" ? EMPTY : INK}>
                      x{"₀₁₂₃₄₅₆₇₈₉"[index]}
                    </text>
                  </g>
                );
              })}
              <text x={ROW_X} y={ROW_Y + CELL + 16} fontSize={15} fontWeight={700} fill={ANCHOR}>
                기준점 {anchors}개
              </text>
              <text x={W - ROW_X} y={ROW_Y + CELL + 16} textAnchor="end" fontSize={15} fontWeight={700} fill={REPLAY}>
                복원한 값 {k}개
              </text>
              <text x={W / 2} y={ROW_Y + CELL + 32} textAnchor="middle" fontSize={16} fontWeight={700} fill={INK}>
                동시에 {anchors + k}칸
              </text>

              <line x1={PX0} x2={PX1} y1={PY0} y2={PY0} stroke={EMPTY} strokeWidth={1} />
              <line x1={PX0} x2={PX0} y1={PY0} y2={PY1 - 4} stroke={EMPTY} strokeWidth={1} />
              {[0, 5, 10].map((v) => (
                <text key={v} x={PX0 - 9} y={sy(v) + 3} textAnchor="end" fontSize={14} fill={INK}>
                  {v}
                </text>
              ))}
              <text x={PX0 + 14} y={PY1 - 11} fontSize={14} fill={INK}>
                칸 수 S(k)
              </text>
              <path d={CURVE} fill="none" stroke={LINE} strokeWidth={1.25} />
              {SCENES.map((scene, i) => (
                <g key={scene.k}>
                  <circle cx={kx(scene.k)} cy={sy(slots(scene.k))} r={i === active ? 5 : 3} fill={i === active ? LINE : "#ffffff"} stroke={LINE} strokeWidth={1} />
                  <text x={kx(scene.k)} y={PY0 + 19} textAnchor="middle" fontSize={14} fontWeight={i === active ? 700 : 400} fill={INK}>
                    k={scene.k}
                  </text>
                </g>
              ))}
            </svg>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
              <span><span className="font-semibold" style={{ color: ANCHOR }}>■</span> 계속 보관하는 기준점</span>
              <span><span className="font-semibold" style={{ color: REPLAY }}>◥</span> 오른쪽 위를 채운 칸은 다시 만든 값</span>
              <span>점선은 지금 비어 있는 칸이다.</span>
            </div>
          </div>
        );
      }}
    />
  );
}
