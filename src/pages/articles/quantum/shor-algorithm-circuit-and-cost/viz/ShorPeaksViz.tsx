import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import VizFrame from "@/components/viz/VizFrame";
import { peakMass, peakProbabilities, powMod, recover, SHOR_BASE, SHOR_N, SHOR_PEAKS, SHOR_Q } from "./shor-math";

const chip = (selected: boolean) =>
  cn(
    "min-h-9 min-w-9 rounded-md border px-3 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary",
    selected ? "border-primary bg-primary/10 text-primary" : "border-border/70 text-muted-foreground hover:text-foreground",
  );

const CHART_LEFT = 10;
const CHART_WIDTH = 300;
const BASE_Y = 128;
const HEIGHT_SCALE = 560;

/**
 * 본문 대응: order-finding(2절)과 continued-fraction·retry(3·4절).
 * 위쪽 띠는 2의 a제곱을 21로 나눈 나머지가 6칸마다 되풀이되는 모습, 가운데 막대는 첫째 레지스터를 잴 때 나올 값의 확률,
 * 봉우리를 고르면 아래에 연분수 복원과 검산이 이어집니다. 이상적 회로의 계산이며 확률은 ./shor-math.ts에서 구합니다.
 */
export default function ShorPeaksViz() {
  const [peak, setPeak] = useState<number>(85);
  const probabilities = useMemo(() => peakProbabilities(), []);
  const recovery = useMemo(() => recover(peak), [peak]);
  const mass = peakMass(probabilities, peak);

  const x = (y: number) => CHART_LEFT + (y / SHOR_Q) * CHART_WIDTH;
  const bars = probabilities
    .map((value, y) => (value * HEIGHT_SCALE >= 0.4 ? `M${x(y).toFixed(2)} ${BASE_Y}V${(BASE_Y - value * HEIGHT_SCALE).toFixed(2)}` : ""))
    .join("");

  return (
    <VizFrame
      eyebrow="측정값이 나오는 자리"
      title="나머지가 6칸마다 되풀이되면 측정값은 512÷6의 배수 근처에 모입니다"
      description="N=21, 밑 2로 돌린 회로입니다. 막대는 첫째 레지스터(512칸)를 잴 때 각 값이 나올 확률이고, 봉우리를 하나 골라 그 값에서 주기를 복원해 보세요."
      note="이상적인 무잡음 회로의 확률입니다. 봉우리 여섯의 확률은 번진 이웃 칸(±3)까지 합해 각각 약 1/6이고, 85 한 칸만의 확률은 0.114입니다."
    >
      <div role="group" aria-label="N=21, 밑 2의 측정값 분포와 주기 복원" className="min-w-0">
        <p className="mb-2 text-sm text-muted-foreground">2의 a제곱을 21로 나눈 나머지(a = 0, 1, 2, …)</p>
        <div className="mb-4 grid grid-cols-6 gap-1 sm:grid-cols-12">
          {Array.from({ length: 12 }, (_, a) => (
            <div
              key={a}
              className={cn(
                "rounded border px-1 py-1 text-center font-mono text-sm",
                a < 6 ? "border-primary/60 bg-primary/10" : "border-border/70",
              )}
            >
              <span className="block text-xs text-muted-foreground">a={a}</span>
              {powMod(SHOR_BASE, a, SHOR_N)}
            </div>
          ))}
        </div>
        <svg viewBox="0 0 320 170" className="mx-auto block w-full max-w-xl" role="img" aria-label="첫째 레지스터 값이 측정될 확률 분포">
          <line x1={CHART_LEFT} x2={CHART_LEFT + CHART_WIDTH} y1={BASE_Y} y2={BASE_Y} className="stroke-border" strokeWidth={1} />
          <path d={bars} stroke="#2563eb" strokeWidth={1} fill="none" />
          {SHOR_PEAKS.map((value) => (
            <g key={value}>
              <line x1={x(value)} x2={x(value)} y1={BASE_Y - 78} y2={BASE_Y} stroke={value === peak ? "#e11d48" : "transparent"} strokeWidth={1.25} strokeDasharray="3 3" />
              <circle cx={x(value)} cy={BASE_Y} r={value === peak ? 3 : 0} fill="#e11d48" />
            </g>
          ))}
          <text x={10} y={14} fontSize={12} className="fill-foreground font-semibold">첫째 레지스터 값별 확률(0~511)</text>
          {[0, 128, 256, 384, 512].map((tick) => (
            <text key={tick} x={x(tick)} y={146} textAnchor={tick === 512 ? "end" : tick === 0 ? "start" : "middle"} fontSize={11} className="fill-muted-foreground font-mono">
              {tick}
            </text>
          ))}
          <text x={160} y={164} textAnchor="middle" fontSize={11} className="fill-muted-foreground">
            붉은 점선이 고른 봉우리 {peak}
          </text>
        </svg>
        <div className="my-3 flex flex-wrap items-center gap-2">
          <span className="text-sm text-muted-foreground">측정값</span>
          {SHOR_PEAKS.map((value) => (
            <button key={value} type="button" aria-pressed={value === peak} onClick={() => setPeak(value)} className={chip(value === peak)}>
              {value}
            </button>
          ))}
        </div>
        <div className="min-h-[9.5rem] space-y-1 border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground sm:min-h-[7.5rem]">
          <p>
            {peak}÷512의 연분수에서 분모가 21 이하인 마지막 근사는 {recovery.fraction.numerator}/{recovery.fraction.denominator}이고, 이 봉우리에 모인 확률은 약 {mass.toFixed(2)}입니다.
          </p>
          {recovery.period === null ? (
            <p>분모가 1이라 주기에 대한 정보가 없습니다. 같은 밑으로 다시 돌립니다.</p>
          ) : (
            <>
              <p>
                검산: {recovery.tries.map((item) => `2^${item.candidate} mod 21 = ${item.remainder}`).join(" → ")}.
                {recovery.tries.length > 1 ? ` 후보 ${recovery.fraction.denominator}은 틀렸고 ${recovery.tries.length}배인 ${recovery.period}에서 1이 됩니다.` : ` 처음 후보에서 바로 1이 됩니다.`}
              </p>
              {recovery.factors && (
                <p>
                  주기 {recovery.period}, 2^{recovery.period / 2} = {powMod(SHOR_BASE, recovery.period / 2, SHOR_N)}이므로 gcd({powMod(SHOR_BASE, recovery.period / 2, SHOR_N) - 1}, 21) = {recovery.factors[0]}과 gcd({powMod(SHOR_BASE, recovery.period / 2, SHOR_N) + 1}, 21) = {recovery.factors[1]}이 21의 인수입니다.
                </p>
              )}
            </>
          )}
        </div>
      </div>
    </VizFrame>
  );
}
