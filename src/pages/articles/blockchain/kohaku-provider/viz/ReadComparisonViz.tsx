type Comparison = readonly [condition: string, before: string, after: string];

/** 각 줄은 독립된 한 쌍이다. 숫자·앱·코드의 관계를 같은 열에서 비교한다. */
export default function ReadComparisonViz({
  caption,
  paired = false,
  headings,
  rows,
}: {
  caption: string;
  paired?: boolean;
  headings: readonly [string, string];
  rows: readonly Comparison[];
}) {
  return (
    <figure data-viz="kohaku-read-comparison" className="not-prose min-w-0 border-y border-border py-4 [overflow-wrap:anywhere]">
      <figcaption className="mb-3 break-keep text-sm font-bold leading-6">{caption}</figcaption>
      <div className="grid grid-cols-[1fr_1.5rem_1fr] items-center text-center text-xs font-semibold leading-5 text-muted-foreground">
        <span>{headings[0]}</span>
        <span aria-hidden="true" />
        <span>{headings[1]}</span>
      </div>
      <dl className="divide-y divide-border">
        {rows.map(([condition, before, after]) => (
          <div key={condition} className="py-2">
            <dt className="mb-1 text-center text-xs leading-5 text-muted-foreground">{condition}</dt>
            <dd className="grid grid-cols-[minmax(0,1fr)_1.5rem_minmax(0,1fr)] items-stretch text-center text-sm font-semibold leading-5">
              <span className="grid content-center rounded-lg border border-border px-1 py-2">{before}</span>
              <span aria-hidden="true" className="self-center font-bold text-primary">{paired ? "│" : "→"}</span>
              <span className="grid content-center rounded-lg border border-primary/40 bg-primary/5 px-1 py-2">{after}</span>
            </dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}
