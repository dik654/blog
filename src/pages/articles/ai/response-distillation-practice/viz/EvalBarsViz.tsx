/**
 * 본문 대응: human-eval(6절). 사람 정답 300건 기준 정확도와 95% 구간, 그리고 교사 답으로 채점했을 때의 착시(모두 설명용 가정).
 * 구간 반폭은 1.96 × √(p(1-p)/300): 기준선 5.5%p, 교사 3.7%p, 학생 4.1%p. 교사 답 일치율 93%(279/300)에는 구간을 그리지 않았다(채점 기준이 다른 값이라 같은 줄에 놓지 않는다).
 */
interface Row {
  name: string;
  value: number;
  half?: number;
  note: string;
  mirage?: boolean;
}

const ROWS: readonly Row[] = [
  { name: "작은 모델 그대로", value: 61, half: 5.5, note: "사람 정답 300건 중 183건" },
  { name: "교사", value: 88, half: 3.7, note: "264건. 학생과 구간이 겹쳐 차이를 단정하지 못함" },
  { name: "학생", value: 84, half: 4.1, note: "252건. 그대로 쓸지는 합격 기준과 짝 비교로 정함" },
  { name: "학생(교사 답이 정답일 때)", value: 93, note: "279건. 교사의 오답을 따라 한 것도 정답으로 센 값", mirage: true },
];

export default function EvalBarsViz() {
  return (
    <figure data-viz="distill-eval-bars" className="not-prose my-8 min-w-0 rounded-md border bg-muted/30 p-4">
      <figcaption className="mb-3 text-base font-bold leading-7">같은 300건을 어떤 정답으로 채점하느냐(가정)</figcaption>
      <ol className="space-y-4">
        {ROWS.map((r) => (
          <li key={r.name} className="min-w-0">
            <div className="flex items-baseline justify-between gap-2 text-base leading-6">
              <span className="font-semibold">{r.name}</span>
              <span className="tabular-nums">
                {r.value}%{r.half ? <span className="ml-1 text-muted-foreground">±{r.half}%p</span> : null}
              </span>
            </div>
            <div className="relative mt-1 h-4 w-full rounded bg-muted" aria-hidden="true">
              <div
                className={`h-4 rounded ${r.mirage ? "border border-dashed border-foreground bg-transparent" : "bg-primary"}`}
                style={{ width: `${r.value}%` }}
              />
              {r.half ? (
                <div
                  className="absolute top-0 h-4 border-x-2 border-foreground/70 bg-foreground/10"
                  style={{ left: `${r.value - r.half}%`, width: `${r.half * 2}%` }}
                />
              ) : null}
            </div>
            <p className="mt-1 text-sm leading-5 text-muted-foreground">{r.note}</p>
          </li>
        ))}
      </ol>
    </figure>
  );
}
