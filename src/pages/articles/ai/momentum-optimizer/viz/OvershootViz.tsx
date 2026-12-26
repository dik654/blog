import SceneShell from "./SceneShell";

/**
 * 본문 대응: #damping-boundary — f(θ)=θ²/2, θ=0.1, 이전 v=2, β=0.9, η=0.1 (가정).
 * gradient = θ = 0.1, 새 v = 0.9×2 + 0.1 = 1.9 (기록 몫 1.8 + 새 몫 0.1),
 * 이동 0.1×1.9 = 0.19 (0.18 + 0.01), 다음 θ = 0.1 − 0.19 = −0.09.
 */
const SCENES = [
  { label: "출발 위치", summary: "θ = 0.1 · 기울기 0.1 · 이전 v 2", note: "f(θ)=θ²/2의 기울기는 θ와 같아 0.1이다. 오차가 가장 작은 위치 0까지 0.1밖에 남지 않았는데 직전 버퍼 v에는 2가 들어 있다." },
  { label: "새 기록", summary: "v = 0.9×2 + 0.1 = 1.9", note: "직전 기록에서 남긴 1.8(회색)에 새 기울기 0.1(보라)을 더하면 1.9다. 이번에 들어온 몫은 0.1에 불과하다." },
  { label: "이동", summary: "0.1 − 0.1×1.9 = −0.09", note: "이동 거리 0.19 중 0.18은 직전 기록이 차지한다. 최솟값까지는 0.1만 남아 있어 0을 지나 −0.09에 도착한다." },
] as const;

const W = 360;
const CX = 180;
const HALF = 150;
const XMAX = 0.15;
const FLOOR = 132;
const TOP = 30;
const FMAX = (XMAX * XMAX) / 2;
const px = (theta: number) => CX + (theta / XMAX) * HALF;
const py = (theta: number) => FLOOR - ((theta * theta) / 2 / FMAX) * (FLOOR - TOP);
const CURVE = Array.from({ length: 31 }, (_, i) => -XMAX + (i * 2 * XMAX) / 30)
  .map((theta, i) => `${i === 0 ? "M" : "L"}${px(theta).toFixed(1)} ${py(theta).toFixed(1)}`)
  .join("");
const BAR_Y = 176;

export default function OvershootViz() {
  return (
    <SceneShell
      eyebrow="f(θ) = θ²/2 (가정)"
      title="0까지 0.1 남은 자리에서 0.19를 움직이면"
      description="오차 곡선 f(θ)=θ²/2는 가운데 θ=0에서 가장 낮다. β=0.9, η=0.1일 때 직전 기록과 이번 기울기가 이동 거리에서 각각 얼마를 차지하는지 아래 띠에 표시했다."
      ariaLabel="θ=0.1에서 이전 기록 때문에 최솟값을 지나 −0.09로 가는 한 번의 이동"
      scenes={SCENES}
      render={(active) => (
        <svg viewBox={`0 0 ${W} 214`} className="mx-auto h-auto w-full max-w-[480px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
          <path d={CURVE} fill="none" stroke="#94a3b8" strokeWidth={1.25} />
          <line x1={CX} x2={CX} y1={FLOOR} y2={FLOOR + 10} stroke="#64748b" strokeWidth={1} />
          <text x={CX} y={FLOOR + 22} textAnchor="middle" fontSize={10} fill="#64748b">최솟값 0</text>
          <circle cx={px(0.1)} cy={py(0.1)} r={4.5} fill={active === 2 ? "#ffffff" : "#2563eb"} stroke="#2563eb" strokeWidth={1} />
          <text x={px(0.1) + 8} y={py(0.1) - 6} fontSize={10} fontWeight={700} fill="#2563eb">θ = 0.1</text>
          <g opacity={active === 2 ? 1 : 0}>
            <circle cx={px(-0.09)} cy={py(-0.09)} r={4.5} fill="#2563eb" />
            <text x={px(-0.09) - 8} y={py(-0.09) - 6} textAnchor="end" fontSize={10} fontWeight={700} fill="#2563eb">θ = −0.09</text>
            <path d={`M${px(0.1)} ${py(0.1) - 8}Q${CX} ${TOP - 18} ${px(-0.09)} ${py(-0.09) - 8}`} fill="none" stroke="#2563eb" strokeWidth={1.25} strokeDasharray="4 3" />
          </g>
          <g opacity={active >= 1 ? 1 : 0}>
            <rect x={px(-0.09)} y={BAR_Y} width={px(0.09) - px(-0.09)} height={12} rx={2} fill="#94a3b8" />
            <rect x={px(0.09)} y={BAR_Y} width={px(0.1) - px(0.09)} height={12} rx={2} fill="#7c3aed" />
            <text x={CX} y={BAR_Y + 26} textAnchor="middle" fontSize={10} fill="#475569">{active === 2 ? "과거 기록 몫 0.18" : "과거 기록 몫 1.8"}</text>
            <text x={W - 6} y={BAR_Y + 26} textAnchor="end" fontSize={10} fill="#7c3aed">{active === 2 ? "기울기 0.01" : "기울기 0.1"}</text>
            <text x={6} y={BAR_Y + 9} fontSize={9} fill="#64748b">{active === 2 ? "이동" : "v"}</text>
            {active === 1 && <text x={CX} y={BAR_Y - 6} textAnchor="middle" fontSize={9} fill="#64748b">막대 길이는 v의 0.1배(η)다</text>}
          </g>
        </svg>
      )}
    />
  );
}
