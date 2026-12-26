import LstmSceneShell from "./LstmSceneShell";

/**
 * 본문 대응: #gates "Forget bias" — 다른 항의 합이 0이면 bias 1에서 f=σ(1)≈0.731.
 * 같은 f가 20 step 이어지면 direct retention은 0.731^20≈0.0019.
 * 5 step 값 0.731^5≈0.21은 같은 숫자로 계산한 중간 지점이다.
 */
const F = 0.731;
const STEPS = 20;
const VALUES = Array.from({ length: STEPS }, (_, index) => F ** (index + 1));

const W = 288;
const H = 208;
const LEFT = 34;
const RIGHT = 10;
const BASE_Y = 160;
const TOP_Y = 18;
const SLOT = (W - LEFT - RIGHT) / STEPS;
const BAR_W = SLOT * 0.62;
const bx = (step: number) => LEFT + (step - 1) * SLOT + (SLOT - BAR_W) / 2;
const by = (value: number) => BASE_Y - value * (BASE_Y - TOP_Y);

const SCENES = [
  {
    label: "한 번 뒤",
    step: 1,
    summary: "f = σ(1) ≈ 0.731",
    note: "망각 게이트의 점수에 편향 1만 남고 다른 항은 0이라고 하자. 시그모이드를 적용하면 약 0.731이다. 처음 한 번은 이전 셀 값의 약 73%가 남는다.",
  },
  {
    label: "5번 뒤",
    step: 5,
    summary: "0.731⁵ ≈ 0.21",
    note: "같은 f를 다섯 번 곱하면 약 0.21이 된다. 매번 줄어든 값에 같은 비율을 곱하므로 막대가 점점 낮아진다.",
  },
  {
    label: "20번 뒤",
    step: 20,
    summary: "0.731²⁰ ≈ 0.0019",
    note: "20번 뒤에는 약 0.0019만 남아 막대가 거의 보이지 않는다. 편향은 학습을 어디서 시작할지 정할 뿐 원하는 기간만큼 기억이 유지된다고 보장하지 않는다.",
  },
] as const;

export default function ForgetBiasDecayViz() {
  return (
    <LstmSceneShell
      eyebrow="망각 게이트의 초기 편향을 1로 둔 경우"
      title="한 번에 0.731이 남아도 20번 뒤에는 0.0019만 남는다"
      description="다른 항이 0이라서 망각 게이트의 값이 20번 내내 같다고 둔다(가정). 세로축은 0부터 1까지다. t번째 막대는 처음 값에서 0.731ᵗ만큼 남았음을 뜻한다."
      note="셀을 직접 잇는 경로만 계산했다. 게이트를 거쳐 돌아가는 기울기는 제외한다."
      ariaLabel="망각 게이트 0.731을 1번, 5번, 20번 곱했을 때 직접 경로에 남는 비율"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
            {[0, 0.5, 1].map((tick) => (
              <g key={tick}>
                <line x1={LEFT} x2={W - RIGHT} y1={by(tick)} y2={by(tick)} stroke="#cbd5e1" strokeWidth={1} strokeDasharray={tick === 0 ? undefined : "3 3"} />
                <text x={LEFT - 6} y={by(tick) + 4} textAnchor="end" fontSize={14} fill="#64748b">{tick}</text>
              </g>
            ))}
            {VALUES.map((value, index) => {
              const step = index + 1;
              const isActive = step === scene.step;
              const reached = step <= scene.step;
              return (
                <rect
                  key={step}
                  x={bx(step)}
                  y={by(value)}
                  width={BAR_W}
                  height={Math.max(BASE_Y - by(value), 0.5)}
                  rx={1.5}
                  fill={isActive ? "#2563eb" : reached ? "#93c5fd" : "#cbd5e1"}
                />
              );
            })}
            <text x={bx(scene.step) + BAR_W / 2} y={Math.min(by(VALUES[scene.step - 1]) - 6, BASE_Y - 8)} textAnchor={scene.step > 15 ? "end" : "middle"} fontSize={14} fontWeight={700} fill="#1d4ed8">
              {scene.summary.split("≈")[1]?.trim() ?? ""}
            </text>
            {[1, 5, 10, 15, 20].map((step) => (
              <text key={step} x={bx(step) + BAR_W / 2} y={BASE_Y + 18} textAnchor="middle" fontSize={14} fill="#64748b">{step}</text>
            ))}
            <text x={W - RIGHT} y={BASE_Y + 39} textAnchor="end" fontSize={14} fill="#64748b">곱한 횟수</text>
          </svg>
        );
      }}
    />
  );
}
