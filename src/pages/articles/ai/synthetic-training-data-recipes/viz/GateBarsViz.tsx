/**
 * 본문 대응: machine-filter 절. 후보 질문 5,400개가 기계 거름마다 몇 개 남는지(설명용 가정).
 * 숫자는 ../../synthetic-training-data-recipes.tsx 머리 주석과 같다. 막대 길이는 5,400을 100%로 둔 비율, 줄어든 수는 앞 단계와의 차이다.
 */
const ROWS: readonly { name: string; left: number; note: string }[] = [
  { name: "후보 질문", left: 5400, note: "조각 1,800개 × 3개" },
  { name: "형식·길이", left: 4860, note: "JSON이 깨졌거나 길이가 이상한 것을 뺌" },
  { name: "겹침 제거", left: 4050, note: "근접 중복과 조각 베끼기를 걷어 냄" },
  { name: "왕복 검색", left: 2835, note: "원본 조각이 상위 3위 안에 나오는 질문만" },
  { name: "답·인용 대조", left: 2268, note: "인용 번호가 조각에 없는 답을 뺌" },
];
const TOP = 5400;

export default function GateBarsViz() {
  return (
    <figure data-viz="gate-bars" className="not-prose my-8 min-w-0 rounded-md border bg-muted/30 p-4">
      <figcaption className="mb-3 text-base font-bold leading-7">거름을 지날 때마다 남는 문답 후보(가정)</figcaption>
      <ol className="space-y-3">
        {ROWS.map((r, i) => {
          const drop = i === 0 ? 0 : ROWS[i - 1].left - r.left;
          return (
            <li key={r.name} className="min-w-0">
              <div className="flex items-baseline justify-between gap-2 text-sm leading-6">
                <span className="font-semibold">{r.name}</span>
                <span className="tabular-nums">
                  {r.left.toLocaleString("en-US")}
                  {drop > 0 ? <span className="ml-2 text-muted-foreground">-{drop.toLocaleString("en-US")}</span> : null}
                </span>
              </div>
              <div className="mt-1 h-3 w-full rounded bg-muted" aria-hidden="true">
                <div className="h-3 rounded bg-primary" style={{ width: `${(r.left / TOP) * 100}%` }} />
              </div>
              <p className="mt-1 text-sm leading-5 text-muted-foreground">{r.note}</p>
            </li>
          );
        })}
      </ol>
    </figure>
  );
}
