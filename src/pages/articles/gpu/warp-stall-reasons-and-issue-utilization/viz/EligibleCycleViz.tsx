import SceneShell from "./SceneShell";

/**
 * 본문 대응: #eligible-issue-slot — cycle 당 최대 한 번 issue 하는 단순 모형.
 * 평균 0.8 → issue 비율 80% 이하, 2·0 번갈아 → 평균 1, 50%. 10 cycle 배열은 셈을 보이려는 가정.
 */
const CASES = [
  { label: "평균 0.8개, 분산", values: [1, 1, 1, 1, 0, 1, 1, 1, 1, 0], note: "후보가 서로 다른 클록에 흩어지면 10클록 중 8클록에 명령을 낸다. 평균 후보가 0.8개면 발행률은 80%를 넘지 못한다." },
  { label: "평균 0.8개, 집중", values: [2, 0, 2, 0, 0, 2, 0, 2, 0, 0], note: "후보가 네 클록에 두 개씩 몰리면 발행률이 40%다. 한 클록에 하나만 명령을 내므로 다른 하나는 차례를 양보한다." },
  { label: "평균 1개, 두 개씩", values: [2, 0, 2, 0, 2, 0, 2, 0, 2, 0], note: "후보가 2개와 0개로 번갈아 나오면 평균은 1개다. 후보가 있던 다섯 클록에만 명령을 내므로 발행률은 50%다." },
  { label: "평균 1개, 하나씩", values: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1], note: "평균은 똑같이 1개지만 매 클록 후보가 하나씩 있으면 발행률이 100%다. 평균으로 정할 수 있는 값은 상한이다." },
] as const;

const stats = (values: readonly number[]) => {
  const sum = values.reduce<number>((total, value) => total + value, 0);
  const issued = values.filter((value) => value >= 1).length;
  return { mean: sum / values.length, rate: (issued / values.length) * 100, notSelected: sum - issued };
};

const SCENES = CASES.map((item) => {
  const s = stats(item.values);
  return { label: item.label, summary: `평균 ${s.mean.toFixed(1)}개 → 발행률 ${s.rate}%`, note: item.note };
});

const LEFT = 56;
const COL = 30;
const SELECTED = "#2563eb";
const WAITING = "#16a34a";

export default function EligibleCycleViz() {
  return (
    <SceneShell
      eyebrow="평균과 분포"
      title="발행 후보 수의 평균이 같아도 어느 클록에 몰렸는지에 따라 발행률이 달라진다"
      description="한 열은 한 클록, 네모 하나는 그때 명령을 낼 수 있었던 워프 하나다. 후보가 있으면 클록당 한 번 발행한다고 가정한 10클록의 예다."
      ariaLabel="평균 후보 수가 같을 때 클록별 분포에 따라 달라지는 발행률"
      scenes={SCENES}
      render={(active) => {
        const values: readonly number[] = CASES[active].values;
        const s = stats(values);
        return (
          <div className="min-w-0">
            <svg viewBox="0 0 360 132" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
              <text x={0} y={29} fontSize={11} fill="currentColor">후보</text>
              <text x={0} y={102} fontSize={11} fill="currentColor">발행</text>
              {values.map((value, cycle) => {
                const x = LEFT + cycle * COL;
                return (
                  <g key={cycle}>
                    {value === 2 && (
                      <g>
                        <rect x={x} y={8} width={26} height={24} fill="none" stroke={WAITING} strokeWidth={1} />
                        <text x={x + 13} y={25} textAnchor="middle" fontSize={11} fill="currentColor">N</text>
                      </g>
                    )}
                    {value >= 1 ? (
                      <g>
                        <rect x={x} y={36} width={26} height={24} fill={SELECTED} fillOpacity={0.3} stroke={SELECTED} strokeWidth={1} />
                        <text x={x + 13} y={53} textAnchor="middle" fontSize={11} fill="currentColor">●</text>
                      </g>
                    ) : (
                      <rect x={x} y={36} width={26} height={24} fill="none" stroke="#94a3b8" strokeWidth={1} strokeDasharray="3 3" />
                    )}
                    <rect x={x} y={88} width={26} height={20} fill={value >= 1 ? SELECTED : "none"} fillOpacity={0.6} stroke={value >= 1 ? SELECTED : "#94a3b8"} strokeWidth={1} strokeDasharray={value >= 1 ? undefined : "3 3"} />
                    <text x={x + 13} y={126} textAnchor="middle" fontSize={11} fill="currentColor">{cycle + 1}</text>
                  </g>
                );
              })}
              <line x1={LEFT} x2={LEFT + 10 * COL - 4} y1={74} y2={74} stroke="#94a3b8" strokeOpacity={0.5} strokeWidth={1} />
            </svg>
            <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
              <div className="border border-border p-2"><div className="text-muted-foreground">평균 후보 수</div><div className="mt-1 font-mono text-sm font-bold">{s.mean.toFixed(1)}</div></div>
              <div className="border border-border p-2"><div className="text-muted-foreground">발행 클록</div><div className="mt-1 font-mono text-sm font-bold">{s.rate}%</div></div>
              <div className="border border-border p-2"><div className="text-muted-foreground">차례 양보</div><div className="mt-1 font-mono text-sm font-bold">{s.notSelected}번</div></div>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">● 발행 · N 차례 양보 · 점선 빈 클록</p>
          </div>
        );
      }}
    />
  );
}
