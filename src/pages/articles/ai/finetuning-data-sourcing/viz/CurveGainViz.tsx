/**
 * 본문 대응: curve 절. 학습 자료 550·1,100·2,200건으로 학습한 점수(가정 52·61·64)와 평가셋 200건의 흔들림(±6.7%p).
 * 숫자는 ../../finetuning-data-sourcing.tsx 머리 주석과 같다. 막대 길이는 100점을 100%로 둔 비율이다.
 * 흔들림 구간은 64% 정답률에 대한 정규 근사 95% 구간(57.3~70.7)이라 마지막 줄에만 그린다.
 */
const ROWS: readonly { n: string; score: number; gain: string }[] = [
  { n: "550건", score: 52, gain: "" },
  { n: "1,100건", score: 61, gain: "+9점 (550건 더함)" },
  { n: "2,200건", score: 64, gain: "+3점 (1,100건 더함)" },
];
const HALF = 6.7;

export default function CurveGainViz() {
  return (
    <figure data-viz="curve-gain" className="not-prose my-8 min-w-0 rounded-md border bg-muted/30 p-4">
      <figcaption className="mb-3 text-base font-bold leading-7">건수를 늘릴 때의 점수와 평가셋의 흔들림(가정)</figcaption>
      <ul className="space-y-4">
        {ROWS.map((r, i) => {
          const last = i === ROWS.length - 1;
          return (
            <li key={r.n} className="min-w-0">
              <div className="flex items-baseline justify-between gap-2 text-sm leading-6">
                <span className="font-semibold">{r.n}</span>
                <span className="tabular-nums">
                  {r.score}점 {r.gain ? <span className="ml-1 text-muted-foreground">{r.gain}</span> : null}
                </span>
              </div>
              <div className="relative mt-1 h-3 w-full rounded bg-muted" aria-hidden="true">
                <div className="h-3 rounded bg-primary" style={{ width: `${r.score}%` }} />
                {last ? (
                  <>
                    <div className="absolute top-1/2 h-0.5 -translate-y-1/2 bg-foreground" style={{ left: `${r.score - HALF}%`, width: `${HALF * 2}%` }} />
                    <div className="absolute -top-1 h-5 border-l-2 border-foreground" style={{ left: `${r.score - HALF}%` }} />
                    <div className="absolute -top-1 h-5 border-l-2 border-foreground" style={{ left: `${r.score + HALF}%` }} />
                    <div className="absolute -top-1 h-5 border-l-2 border-dashed border-destructive" style={{ left: "61%" }} />
                  </>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        마지막 줄의 검은 선이 평가셋 200건에서 64점의 흔들림(±6.7%p)이고, 붉은 점선은 앞 단계의 61점입니다. 61점이 흔들림 안에 들어 있어 마지막 3점은 오른 것인지 알 수 없습니다.
      </p>
    </figure>
  );
}
