import SceneShell from "./SceneShell";

/**
 * 본문 대응: #loss-derivation — L_vlb = L_T + Σ_{t=2..T} L_{t−1} + L_0.
 * 그림은 T=4(가정): L_T는 x₄, L₃·L₂·L₁은 각 reverse step, L₀는 x₁→x₀.
 */
const NODE_X = [30, 105, 180, 255, 330];
const NODE_Y = 92;
const NAMES = ["x₀", "x₁", "x₂", "x₃", "x₄"];

type Focus = "none" | "prior" | "steps" | "recon";

const SCENES: readonly { label: string; summary: string; focus: Focus; note: string }[] = [
  { label: "두 방향", summary: "q는 고정 · p_θ는 학습", focus: "none", note: "위 화살표는 학습 전에 고정한 정방향 q, 아래 화살표는 신경망이 근사하는 역방향 p_θ이다. 로그 가능도를 직접 최적화하지 못해서, q를 이용해 하한(ELBO)을 구한 뒤 부호를 바꾼 손실을 칸마다 나눈다." },
  { label: "오른쪽 끝 · L_T", summary: "학습 매개변수 없음", focus: "prior", note: "x_T의 분포와 사전분포 N(0,I)의 차이이다. 두 분포가 고정돼 이 항에는 학습 매개변수가 없다. 잡음이 충분히 섞여 두 분포가 가까워지면 이 값도 작아진다. T=4는 그림용이라 이 조건을 뜻하지 않는다." },
  { label: "가운데 · L_{t−1}", summary: "t=2…T, 역방향 step마다", focus: "steps", note: "x₀까지 알 때 계산되는 정답 사후분포와 모델의 역방향 step을 KL(두 분포의 차이를 재는 값)로 비교한다. 그림에서 L₃, L₂, L₁ 세 항이 여기에 해당한다." },
  { label: "왼쪽 끝 · L₀", summary: "x₁ → x₀ 복원", focus: "recon", note: "마지막에 연속값을 이산값으로 복원하는 비용은 −log pθ(x₀|x₁)이다. 이 항에도 학습 매개변수 θ가 들어간다." },
];

const CHIPS: readonly { x: number; text: string; group: Focus }[] = [
  { x: 67.5, text: "L₀", group: "recon" },
  { x: 142.5, text: "L₁", group: "steps" },
  { x: 217.5, text: "L₂", group: "steps" },
  { x: 292.5, text: "L₃", group: "steps" },
];

function Chip({ x, y, text, on }: { x: number; y: number; text: string; on: boolean }) {
  return (
    <g opacity={on ? 1 : 0.4}>
      <rect x={x - 19} y={y - 13} width={38} height={24} rx={6} fill="var(--background)" stroke={on ? "#2563eb" : "#94a3b8"} strokeWidth={on ? 1.25 : 1} />
      <text x={x} y={y + 4} textAnchor="middle" fontSize={13} fontWeight={700} fill="currentColor">{text}</text>
    </g>
  );
}

export default function ElboChainViz() {
  return (
    <SceneShell
      eyebrow="하한에 음수를 붙인 손실"
      title="−ELBO를 사슬의 칸마다 나눠 본다"
      description="동그라미는 잡음 수준별 상태이다. T=4는 그림을 위한 값이며(가정), L 칩이 각 항이 걸린 자리이다."
      ariaLabel="정방향 q와 역방향 p 사슬에서 L_T, L_t-1, L_0 항의 위치"
      scenes={SCENES}
      render={(active) => {
        const { focus } = SCENES[active];
        return (
          <svg viewBox="0 44 360 124" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            <text x={180} y={60} textAnchor="middle" fontSize={12} fill="#64748b">정방향 q (고정) →</text>
            <text x={180} y={126} textAnchor="middle" fontSize={12} fill="#2563eb">← 역방향 p_θ (학습)</text>
            {NODE_X.slice(0, 4).map((x, index) => {
              const next = NODE_X[index + 1];
              return (
                <g key={x}>
                  <line x1={x + 17} x2={next - 17} y1={NODE_Y - 18} y2={NODE_Y - 18} stroke="#94a3b8" strokeWidth={1} />
                  <path d={`M${next - 23} ${NODE_Y - 22} L${next - 17} ${NODE_Y - 18} L${next - 23} ${NODE_Y - 14}`} fill="none" stroke="#94a3b8" strokeWidth={1} />
                  <line x1={x + 17} x2={next - 17} y1={NODE_Y + 18} y2={NODE_Y + 18} stroke="#2563eb" strokeWidth={1} />
                  <path d={`M${x + 23} ${NODE_Y + 14} L${x + 17} ${NODE_Y + 18} L${x + 23} ${NODE_Y + 22}`} fill="none" stroke="#2563eb" strokeWidth={1} />
                </g>
              );
            })}
            {NODE_X.map((x, index) => (
              <g key={x}>
                <circle cx={x} cy={NODE_Y} r={15} fill="var(--background)" stroke="#64748b" strokeWidth={1} />
                <text x={x} y={NODE_Y + 5} textAnchor="middle" fontSize={13} fontWeight={700} fill="currentColor">{NAMES[index]}</text>
              </g>
            ))}
            {CHIPS.map((chip) => (
              <Chip key={chip.text} x={chip.x} y={152} text={chip.text} on={focus === "none" || focus === chip.group} />
            ))}
            <Chip x={336} y={152} text="L_T" on={focus === "none" || focus === "prior"} />
          </svg>
        );
      }}
    />
  );
}
