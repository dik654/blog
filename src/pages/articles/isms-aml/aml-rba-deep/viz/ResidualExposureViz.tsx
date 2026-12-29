import SceneShell from "./SceneShell";

/**
 * 본문 대응: #proportional-controls 의 잔여 노출 식 R = Σ p·L·(1−m).
 * 시나리오 1: (p, L, m) = (0.10, 100, 0.60) → 통제 전 10, 남는 비율 0.40 → 4.
 * 시나리오 2: (p, L, m) = (0.05, 200, 0.25) → 통제 전 10, 남는 비율 0.75 → 7.5.
 * 합계 4 + 7.5 = 11.5. 두 번째의 잔여 기여가 더 크다.
 */
const ROWS = [
  { name: "시나리오 1", p: 0.1, L: 100, m: 0.6 },
  { name: "시나리오 2", p: 0.05, L: 200, m: 0.25 },
] as const;

const DATA = ROWS.map((row) => {
  const inherent = Math.round(row.p * row.L * 100) / 100;
  const keep = Math.round((1 - row.m) * 100) / 100;
  const residual = Math.round(inherent * keep * 100) / 100;
  return { ...row, inherent, keep, residual };
});
const TOTAL = DATA.reduce<number>((sum, row) => sum + row.residual, 0);

const SCENES = [
  {
    label: "처음 값 구하기",
    summary: "0.10×100 = 10 · 0.05×200 = 10",
    note: "발생 가능성 p와 영향 L을 곱한다. 두 상황에서 가능성과 영향은 각각 달라도 곱은 10으로 같다.",
  },
  {
    label: "남은 비율 구하기",
    summary: "10×0.40 = 4 · 10×0.75 = 7.5",
    note: "처음 값에 남은 비율을 곱한다. 첫째는 40퍼센트가 남아 4가 되고 둘째는 75퍼센트가 남아 7.5가 된다.",
  },
  {
    label: "남은 두 값 더하기",
    summary: "4 + 7.5 = 11.5",
    note: "두 번째 상황에 더 큰 값이 남았다. 자료의 신뢰도를 확인한 뒤 이 상황에서 어떤 조치를 보완할지 살핀다. 합계는 내부 비교용이다.",
  },
] as const;

const W = 360;
const H = 176;
const LEFT = 82;
const RIGHT = 20;
const MAX = 12;
const sx = (value: number) => ((W - LEFT - RIGHT) * value) / MAX;
const fmt = (value: number) => String(Math.round(value * 100) / 100);

export default function ResidualExposureViz() {
  return (
    <SceneShell
      eyebrow="남은 위험 계산"
      title="둘 다 10에서 출발했는데 왜 남은 값이 다를까?"
      description="p는 기간 내 발생 가능성, L은 같은 단위로 바꾼 영향, m은 대책으로 줄인 비율이다. m은 0과 1 사이의 값이다. 점선은 조치 전 값을 표시한다. 수치는 계산을 위한 가정이다."
      ariaLabel="두 상황에서 처음 값은 10으로 같고 남은 값은 4와 7.5로 다른 계산"
      scenes={SCENES}
      render={(active) => {
        const barY = (index: number) => 26 + index * 50;
        return (
          <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            {DATA.map((row, index) => {
              const y = barY(index);
              const showResidual = active >= 1;
              return (
                <g key={row.name}>
                  <text x={0} y={y + 12} fontSize={11} fontWeight={700} fill="#334155">{row.name}</text>
                  <text x={0} y={y + 26} fontSize={10} fill="#64748b">
                    {`p ${row.p.toFixed(2)} · L ${row.L}`}
                  </text>
                  <rect
                    x={LEFT}
                    y={y}
                    width={sx(row.inherent)}
                    height={18}
                    rx={2}
                    fill={showResidual ? "none" : "#64748b"}
                    stroke="#64748b"
                    strokeWidth={1}
                    strokeDasharray={showResidual ? "3 3" : undefined}
                  />
                  {showResidual && (
                    <rect x={LEFT} y={y} width={sx(row.residual)} height={18} rx={2} fill={index === 1 ? "#d97706" : "#2563eb"} />
                  )}
                  <text x={LEFT + sx(row.inherent) + 4} y={y + 13} fontSize={11} fontWeight={700} fill="#334155">
                    {showResidual ? fmt(row.residual) : fmt(row.inherent)}
                  </text>
                  <text x={LEFT} y={y + 32} fontSize={10} fill="#64748b">
                    {showResidual
                      ? `통제 전 ${fmt(row.inherent)} × (1 − ${row.m.toFixed(2)}) = ${fmt(row.residual)}`
                      : `${row.p.toFixed(2)} × ${row.L} = ${fmt(row.inherent)}`}
                  </text>
                </g>
              );
            })}
            {active === 2 ? (
              <g>
                <text x={0} y={140} fontSize={11} fontWeight={700} fill="#334155">합계</text>
                <rect x={LEFT} y={128} width={sx(DATA[0].residual)} height={18} rx={2} fill="#2563eb" />
                <rect x={LEFT + sx(DATA[0].residual)} y={128} width={sx(DATA[1].residual)} height={18} rx={2} fill="#d97706" />
                <text x={LEFT + sx(TOTAL) + 4} y={141} fontSize={11} fontWeight={700} fill="#334155">{fmt(TOTAL)}</text>
                <text x={LEFT} y={162} fontSize={10} fill="#64748b">{`${fmt(DATA[0].residual)} + ${fmt(DATA[1].residual)} = ${fmt(TOTAL)}`}</text>
              </g>
            ) : (
              <text x={LEFT} y={141} fontSize={10} fill="#94a3b8">
                {active === 0 ? "다음은 조치 효과를 반영한 값" : "점선은 처음 값, 색은 남은 값"}
              </text>
            )}
          </svg>
        );
      }}
    />
  );
}
