import SceneShell from "./SceneShell";

/**
 * 본문 대응: #case — p(x) = 2 + 3x를 위치 0·1·2·3에서 계산하고 7로 나눈 나머지를 저장한다.
 * 2·5·8·11 → 2·5·1·4. 위치 0·2가 사라지면 (1,5)·(3,4)만 남는다.
 * 값 차이 4−5 = −1, 위치 차이 2, 2의 역원 4 → 증가량 −1×4 mod 7 = 3, 시작값 5−3 = 2.
 * 복원한 규칙으로 위치 0·2를 다시 계산하면 2·1.
 */
const RAW = [2, 5, 8, 11] as const;
const STORED = [2, 5, 1, 4] as const;
const LOST = new Set([0, 2]);

type Mode = "raw" | "mod" | "lost" | "solve" | "fill";

const SCENES: readonly { label: string; summary: string; mode: Mode; note: string }[] = [
  {
    label: "네 위치에서 같은 식으로 계산하기",
    summary: "2 + 3x → 2·5·8·11",
    mode: "raw",
    note: "원본의 첫 숫자 2를 시작값, 둘째 숫자 3을 증가량으로 놓고 식 2+3x에 위치 0·1·2·3을 대입한다. 위치가 하나 늘 때마다 값은 3씩 커진다.",
  },
  {
    label: "7로 나눈 나머지만 저장",
    summary: "8 → 1, 11 → 4 · 기록 2·5·1·4",
    mode: "mod",
    note: "이 예에서는 7로 나눈 나머지만 쓴다(가정). 7보다 큰 8과 11에서 7을 빼면 각각 1과 4가 된다. 저장하는 값은 항상 0~6 범위에 있다.",
  },
  {
    label: "위치 0·2의 기록이 사라짐",
    summary: "남은 기록 (1, 5)·(3, 4)",
    mode: "lost",
    note: "어느 위치가 비었는지는 안다. 남은 두 값을 계산에 쓰려면 각각 위치 1과 3에서 얻은 값이라는 정보도 있어야 한다.",
  },
  {
    label: "남은 두 기록으로 증가량과 시작값 구하기",
    summary: "−1 × 4 mod 7 = 3 · 5 − 3 = 2",
    mode: "solve",
    note: "위치가 2만큼 늘 때 값은 4−5=−1만큼 달라졌다. 7로 나눈 나머지로 계산할 때 2×4=8을 7로 나누면 1이 남는다. 그래서 ‘2로 나누기’를 ‘4 곱하기’로 바꾼다(2의 역원 4). 증가량은 3이고, 시작값은 위치 1의 값 5에서 3을 뺀 2다.",
  },
  {
    label: "같은 식으로 빈칸 채우기",
    summary: "위치 0 → 2, 위치 2 → 1",
    mode: "fill",
    note: "되찾은 식 2+3x에 위치 0과 2를 넣으면 2와 8이 나온다. 나머지는 각각 2와 1이므로 사라진 두 기록을 그대로 되찾았다.",
  },
];

const W = 360;
const H = 240;
const X0 = 70;
const DX = 76;
const BASE_Y = 150;
const UNIT = 10;
const CELL_Y = 186;
const CELL_W = 44;
const CELL_H = 32;
const px = (i: number) => X0 + i * DX;
const py = (v: number) => BASE_Y - v * UNIT;

export default function EncodeRecoverViz() {
  return (
    <SceneShell
      eyebrow="네 기록으로 원본 복원하기"
      title="두 숫자로 네 기록을 만들고 남은 두 기록으로 원본을 찾는다"
      description="가로축은 위치 0·1·2·3을, 세로축은 각 위치에서 계산한 값을 나타낸다. 옅은 띠는 7로 나눈 나머지가 들어가는 0~6 구간이다. 아래 칸에는 실제로 저장한 값을 적는다. 첫 장면에서는 아직 나머지를 구하기 전이라 칸이 비어 있다. 이 예에서는 7로 나눈 나머지를 쓴다고 가정한다."
      ariaLabel="규칙 2+3x를 네 위치에서 계산해 7로 나눈 나머지를 저장하고, 위치 0과 2가 사라진 뒤 위치 1과 3에서 원본을 되찾는 과정"
      scenes={SCENES}
      render={(active) => {
        const mode = SCENES[active].mode;
        const hidden = (i: number) => (mode === "lost" || mode === "solve") && LOST.has(i);
        const value = (i: number) => (mode === "raw" ? RAW[i] : STORED[i]);
        const regenerated = (i: number) => mode === "fill" && LOST.has(i);
        /** 첫 장면은 아직 7로 나누기 전이라 저장한 기록이 없습니다. 8·11을 저장 칸에 넣지 않습니다. */
        const unstored = mode === "raw";
        return (
          <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[480px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            <rect x={X0 - 30} y={py(6)} width={3 * DX + 60} height={6 * UNIT} fill="#2563eb" opacity={0.08} />
            {[0, 6, 12].map((tick) => (
              <g key={tick}>
                <line x1={X0 - 30} x2={X0 + 3 * DX + 30} y1={py(tick)} y2={py(tick)} stroke="#cbd5e1" strokeWidth={tick === 0 ? 1 : 0.5} />
                <text x={X0 - 36} y={py(tick) + 4} textAnchor="end" fontSize={12} fill="#64748b">{tick}</text>
              </g>
            ))}
            {mode === "raw" && <line x1={px(0)} y1={py(2)} x2={px(3)} y2={py(11)} stroke="#94a3b8" strokeWidth={1} strokeDasharray="4 3" />}
            {mode === "mod" &&
              [2, 3].map((i) => (
                <g key={i}>
                  <circle cx={px(i)} cy={py(RAW[i])} r={5} fill="none" stroke="#94a3b8" strokeWidth={1} strokeDasharray="2 2" />
                  <line x1={px(i)} y1={py(RAW[i]) + 7} x2={px(i)} y2={py(STORED[i]) - 8} stroke="#d97706" strokeWidth={1.25} markerEnd="url(#rs-arrow)" />
                  <text x={px(i) + 8} y={(py(RAW[i]) + py(STORED[i])) / 2 + 4} fontSize={11} fontWeight={700} fill="#b45309">−7</text>
                </g>
              ))}
            {mode === "solve" && (
              <g>
                <line x1={px(1)} y1={py(5) - 16} x2={px(3)} y2={py(5) - 16} stroke="#7c3aed" strokeWidth={1} />
                <text x={(px(1) + px(3)) / 2} y={py(5) - 22} textAnchor="middle" fontSize={11} fontWeight={700} fill="#6d28d9">위치 +2, 값 −1 → 증가량 3</text>
              </g>
            )}
            <defs>
              <marker id="rs-arrow" viewBox="0 0 8 8" refX="4" refY="4" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0,0 L8,4 L0,8 z" fill="#d97706" />
              </marker>
            </defs>
            {[0, 1, 2, 3].map((i) => {
              const v = value(i);
              const color = regenerated(i) ? "#16a34a" : "#2563eb";
              return (
                <g key={i}>
                  {hidden(i) ? (
                    <line x1={px(i)} x2={px(i)} y1={py(0)} y2={py(6)} stroke="#dc2626" strokeWidth={1} strokeDasharray="3 3" />
                  ) : (
                    <>
                      <circle cx={px(i)} cy={py(v)} r={6} fill={color} />
                      <text x={px(i) - 10} y={py(v) + 4} textAnchor="end" fontSize={11} fontWeight={700} fill={color}>{v}</text>
                    </>
                  )}
                  <rect
                    x={px(i) - CELL_W / 2}
                    y={CELL_Y}
                    width={CELL_W}
                    height={CELL_H}
                    rx={6}
                    fill={hidden(i) || unstored ? "none" : "#ffffff"}
                    stroke={hidden(i) ? "#dc2626" : regenerated(i) ? "#16a34a" : unstored ? "#cbd5e1" : "#94a3b8"}
                    strokeWidth={regenerated(i) ? 1.25 : 1}
                    strokeDasharray={hidden(i) || unstored ? "3 3" : undefined}
                  />
                  <text x={px(i)} y={CELL_Y + 21} textAnchor="middle" fontSize={14} fontWeight={700} fill={hidden(i) ? "#dc2626" : regenerated(i) ? "#15803d" : unstored ? "#94a3b8" : "#1e293b"}>
                    {hidden(i) ? "?" : unstored ? "·" : v}
                  </text>
                  <text x={px(i)} y={CELL_Y + CELL_H + 14} textAnchor="middle" fontSize={12} fill="#64748b">위치 {i}</text>
                </g>
              );
            })}
          </svg>
        );
      }}
    />
  );
}
