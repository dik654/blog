import SceneShell from "./SceneShell";

/**
 * 본문 대응: #names — 차이 3을 가격 10으로 나누면 30%(러너 지수), 비용 7로 나누면 약 42.9%(원가 가산율),
 * μ=10÷7≈1.43이고 러너 지수=1−1/μ=0.3. 실증 수치 μ 1.21→1.61은 러너 지수 약 0.17→0.38입니다.
 * 막대 폭은 한계비용을 같은 폭(210)으로 맞춰 그렸습니다. 1.43의 차이 폭 90 = 3×30.
 */
const SCENES = [
  { label: "가격으로 나눔", summary: "3 ÷ 10 = 30%", note: "가격에서 한계비용을 뺀 뒤 가격으로 나눈 비율을 마크업 지표로 쓴다. 러너 지수(Lerner index)라고 부르는 값이다." },
  { label: "비용으로 나눔", summary: "3 ÷ 7 ≈ 42.9%", note: "같은 차이 3을 비용 7로 나눈 쪽은 원가 가산율이다. 분자가 같아도 분모가 다르면 숫자가 달라진다." },
  { label: "몇 배인지로 읽음", summary: "μ = 10 ÷ 7 ≈ 1.43", note: "가격이 한계비용의 몇 배인지 μ로 표시한다. 러너 지수 = 1 − 1/μ = 1 − 7/10 = 0.3으로 두 지표를 서로 바꿀 수 있다." },
  { label: "실증 수치 읽기", summary: "μ 1.21 → 1.61 · 러너 약 0.17 → 0.38", note: "De Loecker·Eeckhout·Unger의 2020년 QJE 논문에서 보고한 집계 마크업을 러너 지수로 바꿨다. 작업논문판은 18%에서 67%로 적어서 판본 사이에 차이가 있다. 저자들은 중앙값이 그대로였다고 덧붙였다." },
] as const;

const X0 = 16;
const COST_W = 210;
const UNIT = COST_W / 7;

function Bar({ y, h, gap, costLabel, gapLabel }: { y: number; h: number; gap: number; costLabel: string; gapLabel: string }) {
  return (
    <g>
      <rect x={X0} y={y} width={COST_W} height={h} fill="#64748b" fillOpacity={0.22} stroke="#64748b" strokeWidth={1} />
      <rect x={X0 + COST_W} y={y} width={gap} height={h} fill="#2563eb" stroke="#2563eb" strokeWidth={1} />
      <text x={X0 + COST_W / 2} y={y + h / 2 + 4} textAnchor="middle" fontSize={12} fill="#64748b">{costLabel}</text>
      <text x={X0 + COST_W + gap / 2} y={y + h / 2 + 4} textAnchor="middle" fontSize={12} fontWeight={700} fill="#ffffff">{gapLabel}</text>
    </g>
  );
}

function Bracket({ x1, x2, y, label }: { x1: number; x2: number; y: number; label: string }) {
  return (
    <g>
      <path d={`M${x1} ${y - 6} V${y} H${x2} V${y - 6}`} fill="none" stroke="#d97706" strokeWidth={1.25} />
      <text x={(x1 + x2) / 2} y={y + 16} textAnchor="middle" fontSize={12} fontWeight={700} fill="#d97706">{label}</text>
    </g>
  );
}

export default function MarkupDenominatorViz() {
  return (
    <SceneShell
      eyebrow="같은 차이, 다른 분모"
      title="가격 10과 비용 7의 차이 3을 무엇과 견주느냐"
      description="막대 전체는 가격이다. 회색은 한계비용이고 파란색은 둘의 차이다. 10·7은 설명을 위한 수치다(가정). 마지막 장면만 논문 수치를 썼다."
      ariaLabel="가격과 한계비용의 차이를 가격, 비용, 배수로 읽는 방법과 실증 수치"
      scenes={SCENES}
      render={(active) => (
        <svg viewBox="0 0 360 132" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
          {active < 3 ? (
            <>
              <Bar y={32} h={40} gap={3 * UNIT} costLabel="한계비용 7" gapLabel="차이 3" />
              {active === 2 && <text x={X0 + 150} y={22} textAnchor="middle" fontSize={12} fontWeight={700} fill="#64748b">가격 10</text>}
              {active === 2 && <path d={`M${X0} 30 V25 H${X0 + 300} V30`} fill="none" stroke="#64748b" strokeWidth={1} />}
              {active === 0 && <Bracket x1={X0} x2={X0 + 300} y={84} label="분모: 가격 10" />}
              {active === 1 && <Bracket x1={X0} x2={X0 + COST_W} y={84} label="분모: 비용 7" />}
              {active === 2 && <Bracket x1={X0} x2={X0 + COST_W} y={84} label="한 배 = 비용 7" />}
            </>
          ) : (
            <>
              <text x={X0} y={13} fontSize={12} fontWeight={700} fill="#64748b">1980년 μ = 1.21 · 러너 지수 ≈ 0.17</text>
              <Bar y={19} h={32} gap={0.21 * COST_W} costLabel="한계비용 = 1" gapLabel="0.21" />
              <text x={X0} y={81} fontSize={12} fontWeight={700} fill="#64748b">논문 시점 μ = 1.61 · 러너 지수 ≈ 0.38</text>
              <Bar y={87} h={32} gap={0.61 * COST_W} costLabel="한계비용 = 1" gapLabel="0.61" />
            </>
          )}
        </svg>
      )}
    />
  );
}
