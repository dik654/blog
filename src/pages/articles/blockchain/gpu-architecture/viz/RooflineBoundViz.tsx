import SceneShell from "./ArchSceneShell";

/**
 * 본문 대응: #gpu-memory-traffic-hierarchy 아래 식 — 글의 예시 I = 2 FLOP/byte, B_peak = 3 TB/s, P_peak = 60 TFLOP/s.
 * memory 천장 = I × 3 → I = 2에서 6 TFLOP/s. 두 천장이 만나는 I = 60 ÷ 3 = 20 FLOP/byte.
 */
const B_PEAK = 3;
const P_PEAK = 60;
const I_EX = 2;
const RIDGE = P_PEAK / B_PEAK;

const W = 360;
const H = 210;
const L = 44;
const R = 14;
const T = 16;
const BOT = 176;
const X_MAX = 30;
const Y_MAX = 70;
const sx = (i: number) => L + (i / X_MAX) * (W - L - R);
const sy = (p: number) => BOT - (p / Y_MAX) * (BOT - T);

const SCENES = [
  {
    label: "1. 전송 속도에 따른 상한",
    summary: "I × 3 TB/s → I = 2면 6 TFLOP/s",
    note: "HBM이 초당 3 TB를 옮기고 1바이트당 2 FLOP을 수행한다면 1초에 할 수 있는 연산은 최대 6 TFLOP이다. 연산 집약도가 커질수록 이 선은 오른쪽 위로 올라간다.",
  },
  {
    label: "2. 계산 속도에 따른 상한",
    summary: "최대 연산 처리량 = 60 TFLOP/s",
    note: "연산 장치도 1초에 할 수 있는 계산에 한계가 있다. 이 선은 연산 집약도에 관계없이 수평이다.",
  },
  {
    label: "3. 두 상한 중 작은 값",
    summary: "min(60, 6) = 6 TFLOP/s",
    note: "I = 2에서 전송 속도에 따른 상한 6이 연산 상한 60보다 작다. 두 선은 I = 60 ÷ 3 = 20에서 만난다. 메모리 대역폭이 성능을 제한하는지 알아보려면 프로파일러로 실제 처리량을 구해 비교한다.",
  },
] as const;

export default function RooflineBoundViz() {
  return (
    <SceneShell
      eyebrow="처리량의 상한"
      title="1바이트당 연산이 적으면 전송 속도가 상한을 정한다"
      description="가로축은 HBM에서 옮긴 1바이트당 연산 수 I, 세로축은 이론상 처리량 상한이다. SAXPY와 별개로 대역폭 3 TB/s, 최대 연산 처리량 60 TFLOP/s인 장치에서 I = 2인 커널을 살핀다."
      ariaLabel="I = 2 FLOP/byte, 대역폭 3 TB/s, 연산 상한 60 TFLOP/s일 때 전송과 연산의 상한 비교"
      scenes={SCENES}
      render={(active) => {
        const showCompute = active >= 1;
        const both = active >= 2;
        return (
          <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-label="처리량 상한 그래프">
            <line x1={L} y1={BOT} x2={W - R} y2={BOT} stroke="#a1a1aa" strokeWidth={1} />
            <line x1={L} y1={T} x2={L} y2={BOT} stroke="#a1a1aa" strokeWidth={1} />
            {[0, 10, 20, 30].map((i) => (
              <text key={i} x={sx(i)} y={BOT + 13} fontSize={10} textAnchor="middle" fill="#71717a">{i}</text>
            ))}
            {[0, 20, 40, 60].map((p) => (
              <text key={p} x={L - 6} y={sy(p) + 3} fontSize={10} textAnchor="end" fill="#71717a">{p}</text>
            ))}
            <text x={W - R} y={BOT + 27} fontSize={10} textAnchor="end" fill="#71717a">I (FLOP/byte)</text>
            <text x={L - 38} y={T - 4} fontSize={10} fill="#71717a">TFLOP/s</text>

            {/* memory 천장: 전 구간 점선, 상한 구간은 실선 */}
            <line x1={sx(0)} y1={sy(0)} x2={sx(Y_MAX / B_PEAK)} y2={sy(Y_MAX)} stroke="#d97706" strokeWidth={1} strokeDasharray={both ? "3 3" : undefined} opacity={both ? 0.5 : 1} />
            {/* compute 천장 */}
            <line x1={sx(0)} y1={sy(P_PEAK)} x2={sx(X_MAX)} y2={sy(P_PEAK)} stroke="#2563eb" strokeWidth={1} strokeDasharray={both ? "3 3" : undefined} opacity={showCompute ? (both ? 0.5 : 1) : 0} />
            {both && (
              <polyline
                points={`${sx(0)},${sy(0)} ${sx(RIDGE)},${sy(P_PEAK)} ${sx(X_MAX)},${sy(P_PEAK)}`}
                fill="none"
                stroke="#dc2626"
                strokeWidth={1.25}
              />
            )}
            {both && (
              <text x={sx(X_MAX)} y={sy(P_PEAK) + 15} fontSize={11} fontWeight={700} fill="#b91c1c" textAnchor="end">빨간 선 = 두 상한의 최솟값</text>
            )}
            <text x={sx(12) + 8} y={sy(12 * B_PEAK) + 14} fontSize={11} fill="#b45309">전송 상한 I × 3</text>
            <text x={sx(X_MAX)} y={sy(P_PEAK) - 6} fontSize={11} fill="#1d4ed8" textAnchor="end" opacity={showCompute ? 1 : 0}>연산 상한 60</text>

            {both && (
              <g>
                <line x1={sx(RIDGE)} y1={sy(P_PEAK)} x2={sx(RIDGE)} y2={BOT} stroke="#71717a" strokeWidth={1} strokeDasharray="2 3" />
                <text x={sx(RIDGE) + 4} y={BOT - 6} fontSize={10} fill="#64748b">I = 20</text>
                <line x1={sx(I_EX)} y1={sy(P_PEAK)} x2={sx(I_EX)} y2={sy(I_EX * B_PEAK)} stroke="#71717a" strokeWidth={1} strokeDasharray="2 3" />
                <text x={sx(I_EX) + 5} y={sy(48)} fontSize={11} fill="#64748b">연산 상한까지의 차이</text>
              </g>
            )}
            <circle cx={sx(I_EX)} cy={sy(I_EX * B_PEAK)} r={4} fill="#d97706" />
            <text x={sx(I_EX) + 7} y={sy(I_EX * B_PEAK) + 4} fontSize={11} fontWeight={700} fill="#b45309">I = 2 → 6</text>
          </svg>
        );
      }}
    />
  );
}
