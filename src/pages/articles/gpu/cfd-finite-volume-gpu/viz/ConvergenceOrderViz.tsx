import SceneShell from "./SceneShell";

/**
 * 본문 대응: #verification Order — h, h/2, h/4 error가 기대한 convergence order로 줄어드는지 본다.
 * 관측 order p = log2(E(h) / E(h/2)).
 * 가정 1(order 2 기대): 0.08 → 0.02 → 0.005 (매번 ÷4, p = 2).
 * 가정 2(구현 이상): 0.08 → 0.04 → 0.02 (매번 ÷2, p = 1).
 */
const EXPECTED = [0.08, 0.02, 0.005] as const;
const STALLED = [0.08, 0.04, 0.02] as const;
const MESH = ["h", "h/2", "h/4"] as const;

const SCENES = [
  { label: "기대한 차수는 2다", summary: "0.08 → 0.02 → 0.005", note: "격자 간격 h를 절반으로 줄일 때 오차가 대략 2의 p제곱으로 나눈 만큼 줄어들면 수렴 차수가 p다. 차수 2를 기대한다면 해석해와의 차이가 매번 약 4분의 1이 돼야 한다." },
  { label: "실제 차수를 구한다", summary: "log₂(0.08 ÷ 0.02) = 2", note: "오차의 비에 밑이 2인 로그를 취한다. 0.08을 0.02로 나눠도, 0.02를 0.005로 나눠도 4다. 두 구간 모두 log₂4가 2이므로 기대한 차수와 같다." },
  { label: "차수가 1이라면?", summary: "log₂(0.08 ÷ 0.04) = 1", note: "오차가 0.08, 0.04, 0.02로 줄었다고 하자. 비는 매번 2라서 관측한 차수는 1이다. 오차가 줄어도 기대한 차수 2에 못 미치므로 이 검사를 통과하지 못한다." },
] as const;

const W = 360;
const BASE = 140;
const TOP = 26;
const SCALE = (BASE - TOP) / 0.08;
const BAR = 54;
const xAt = (index: number) => 52 + index * 104;

export default function ConvergenceOrderViz() {
  return (
    <SceneShell
      eyebrow="수렴 차수 검사"
      title="격자 간격을 반으로 줄이면 오차는 얼마나 줄까"
      description="막대는 격자별로 구한 값과 해석해의 차이다. 사이에 있는 숫자는 앞 오차를 다음 오차로 나눈 값이다."
      note="오차 0.08, 0.02, 0.005, 0.04와 기대 차수 2는 예시다. 실제 기대 차수는 계산법에 따라 달라진다."
      ariaLabel="격자 간격 h, h/2, h/4에서 오차의 비로 수렴 차수를 계산하는 과정"
      scenes={SCENES}
      render={(active) => {
        const values: readonly number[] = active === 2 ? STALLED : EXPECTED;
        const ghost: readonly number[] = EXPECTED;
        const color = active === 2 ? "#dc2626" : "#2563eb";
        return (
          <svg viewBox={`0 0 ${W} 176`} className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            {MESH.map((mesh, index) => {
              const height = values[index] * SCALE;
              return (
                <g key={mesh}>
                  {active === 2 && (
                    <rect x={xAt(index)} y={BASE - ghost[index] * SCALE} width={BAR} height={ghost[index] * SCALE} fill="none" stroke="#94a3b8" strokeWidth={1} strokeDasharray="3 3" />
                  )}
                  <rect x={xAt(index)} y={BASE - height} width={BAR} height={height} fill={color} opacity={0.75} />
                  <text x={xAt(index) + BAR / 2} y={BASE - height - 6} textAnchor="middle" fontSize={11} fontWeight={700} fill={color}>{values[index]}</text>
                  <text x={xAt(index) + BAR / 2} y={BASE + 16} textAnchor="middle" fontSize={11} fill="#334155">{mesh}</text>
                  {index < 2 && (
                    <text x={xAt(index) + BAR + 25} y={BASE - 36} textAnchor="middle" fontSize={11} fontWeight={700} fill={active === 0 ? "#64748b" : color}>
                      {`÷${Math.round(values[index] / values[index + 1])}`}
                    </text>
                  )}
                  {index < 2 && active >= 1 && (
                    <text x={xAt(index) + BAR + 25} y={BASE - 20} textAnchor="middle" fontSize={10} fill={color}>
                      {`p=${Math.round(Math.log2(values[index] / values[index + 1]))}`}
                    </text>
                  )}
                </g>
              );
            })}
            <line x1={30} x2={W - 30} y1={BASE} y2={BASE} stroke="#94a3b8" strokeWidth={1} />
            {active === 2 && <text x={W - 30} y={BASE + 32} textAnchor="end" fontSize={10} fill="#64748b">점선은 차수 2일 때의 오차다.</text>}
          </svg>
        );
      }}
    />
  );
}
