import SceneShell from "./SceneShell";

/**
 * 본문 대응: #overview — "여덟 node·fanout 2를 식에 넣어 보기".
 * i_{t+1} ≈ 1 − (1 − i_t)·e^(−f·i_t), f=2, N=8, i₀=1/8.
 * 0.875×0.779=0.681 → i₁≈0.3185(2.55개), 0.681×0.529=0.360 → i₂≈0.6396(5.12개).
 * 같은 식을 한 번 더 넣으면 0.360×0.278=0.100 → i₃≈0.900(7.20개)이며, 이것은 본문 숫자로 한 연장 계산이다.
 * 마름모는 위 EpidemicViz 표본의 정수 개수(1 → 3 → 6 → 8)다.
 */
const N = 8;

const ROUNDS = [
  { from: "i₀", to: "i₁", unknown: 0.875, noPush: 0.779, stay: 0.681, after: 0.3185, shown: "0.3185", sample: 3 },
  { from: "i₁", to: "i₂", unknown: 0.681, noPush: 0.529, stay: 0.36, after: 0.6396, shown: "0.6396", sample: 6 },
  { from: "i₂", to: "i₃", unknown: 0.36, noPush: 0.278, stay: 0.1, after: 0.9, shown: "0.900", sample: 8 },
] as const;

const SCENES = [
  {
    label: "round 0 → 1",
    summary: "0.875 × 0.779 ≈ 0.681 → i₁ ≈ 0.3185",
    note: "처음에는 P0만 알아서 모르는 비율이 0.875다. 그중 다음 차례에도 소식을 못 받을 비율은 e^(−2×0.125)≈0.779다. 여전히 모르는 비율은 약 0.681이고 아는 비율은 약 0.3185로 평균 2.55개다.",
  },
  {
    label: "round 1 → 2",
    summary: "0.681 × 0.529 ≈ 0.360 → i₂ ≈ 0.6396",
    note: "소식을 아는 비율이 커지면 받지 못할 확률 e^(−2×0.3185)은 약 0.529로 줄어든다. 평균 약 5.12개 노드가 소식을 안다.",
  },
  {
    label: "round 2 → 3",
    summary: "0.360 × 0.278 ≈ 0.100 → i₃ ≈ 0.900",
    note: "같은 식에 한 번 더 넣으면 아는 노드가 평균 약 7.2개로 늘지만 비율이 1에 이르지는 않는다. 첫 그림의 8개는 한 번 실행한 결과다. 어느 쪽도 완전 전달을 보장하지 않는다.",
  },
] as const;

function FactorBar({ label, value, color, text }: { label: string; value: number; color: string; text: string }) {
  return (
    <div className="grid grid-cols-[minmax(0,7.5rem)_minmax(0,1fr)_3.5rem] items-center gap-2 text-xs sm:grid-cols-[11rem_minmax(0,1fr)_4rem] sm:text-sm">
      <span className="break-keep leading-5 text-muted-foreground">{label}</span>
      <div className="h-4 min-w-0 rounded-sm bg-muted/40">
        <div className="h-full rounded-sm transition-[width] duration-300 motion-reduce:transition-none" style={{ width: `${value * 100}%`, backgroundColor: color }} />
      </div>
      <span className="text-right font-mono">{text}</span>
    </div>
  );
}

function NodeStrip({ mean, sample }: { mean: number; sample: number }) {
  const W = 360;
  const LEFT = 8;
  const CELL = (W - 2 * LEFT) / N;
  const x = (count: number) => LEFT + count * CELL;
  return (
    <svg viewBox={`0 0 ${W} 80`} className="mx-auto h-auto w-full max-w-[520px]" role="img" aria-label={`평균 약 ${(mean * N).toFixed(2)}개, 위 표본 ${sample}개`}>
      {Array.from({ length: N }, (_, index) => (
        <rect key={index} x={x(index)} y={18} width={CELL - 3} height={22} rx={3} fill="none" stroke="#94a3b8" strokeWidth={1} />
      ))}
      <rect x={x(0)} y={18} width={Math.max(0, mean * N * CELL - 3)} height={22} rx={3} fill="#4f46e5" fillOpacity={0.35} />
      {Array.from({ length: N }, (_, index) => (
        <text key={index} x={x(index) + (CELL - 3) / 2} y={34} textAnchor="middle" fontSize={11} fill="#475569">
          {index + 1}
        </text>
      ))}
      <line x1={x(mean * N)} x2={x(mean * N)} y1={12} y2={46} stroke="#4f46e5" strokeWidth={1.25} />
      <text x={Math.min(Math.max(x(mean * N), 52), W - 52)} y={10} textAnchor="middle" fontSize={12} fontWeight={700} fill="#4f46e5">
        평균 ≈ {(mean * N).toFixed(2)}개
      </text>
      <path d={`M ${x(sample) - 4} 56 l 4 -5 l 4 5 l -4 5 Z`} fill="#d97706" />
      <text x={Math.min(Math.max(x(sample), 62), W - 62)} y={77} textAnchor="middle" fontSize={12} fill="#b45309">
        위 표본 한 번: {sample}개
      </text>
    </svg>
  );
}

export default function MeanFieldRoundsViz() {
  return (
    <SceneShell
      eyebrow="평균장 근사 · N=8 · fanout 2"
      title="아직 모르는 비율에 못 받을 확률을 곱한다"
      description="막대는 0에서 1까지의 비율이다. 지금 모르는 비율에 e^(−f·i_t)를 곱하면 다음에도 모를 비율이다. 1에서 그 값을 빼면 소식을 아는 비율이다. 아래에 같은 비율을 여덟 노드 중 몇 개인지로 표시했다. 어떤 노드가 아는지까지 정하지는 않는다."
      note="평균장 모형은 큰 집단에서 여러 번 실행했을 때의 평균을 어림하므로 2.55개처럼 소수가 나올 수 있다. 주황색 마름모는 첫 그림의 실제 한 번의 표본(1 → 3 → 6 → 8개)이다."
      ariaLabel="fanout 2 평균장 식을 세 round 반복해 informed 비율이 커지는 과정"
      scenes={SCENES}
      render={(active) => {
        const round = ROUNDS[active];
        return (
          <div className="min-w-0 space-y-4">
            <div className="space-y-2">
              <FactorBar label={`지금 모르는 몫 1−${round.from}`} value={round.unknown} color="#94a3b8" text={round.unknown.toFixed(3)} />
              <FactorBar label="× 이번에도 못 받을 몫" value={round.noPush} color="#d97706" text={round.noPush.toFixed(3)} />
              <FactorBar label="= 다음에도 모르는 몫" value={round.stay} color="#64748b" text={round.stay.toFixed(3)} />
              <FactorBar label={`다음 informed ${round.to}`} value={round.after} color="#4f46e5" text={round.shown} />
            </div>
            <NodeStrip mean={round.after} sample={round.sample} />
          </div>
        );
      }}
    />
  );
}
