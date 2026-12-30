const stages = [
  {
    index: "01",
    role: "질의",
    name: "Query q",
    body: "질의 하나로 두 위치를 읽는다. 두 위치 모두 읽을 수 있다고 하자.",
    note: "질의 모양 · nq × dk",
  },
  {
    index: "02",
    role: "키",
    name: "Keys K",
    body: "질의를 두 키와 각각 비교한다. 첫 점수는 ln 2, 둘째 점수는 0이다.",
    note: "점수 · QKᵀ",
  },
  {
    index: "03",
    role: "비중",
    name: "Weights A",
    body: "두 점수를 지수 함수에 넣으면 2와 1이다. 합 3으로 나누면 비중은 2/3과 1/3이다.",
    note: "행별 소프트맥스",
  },
  {
    index: "04",
    role: "값",
    name: "Values V → Z",
    body: "(3,0)에 2/3를, (0,6)에 1/3을 곱한다. 두 결과 (2,0)과 (0,2)를 더하면 (2,2)다.",
    note: "출력 · AV = (2,2)",
  },
];

export default function AttentionPipelineViz() {
  return (
    <figure
      data-viz="attention-pipeline"
      className="not-prose my-9 overflow-hidden rounded-xl border border-border/75 bg-card"
    >
      <figcaption className="border-b border-border/60 px-4 py-4 sm:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">어텐션 계산</p>
        <p className="mt-1 font-semibold">두 위치에 점수를 매긴 뒤 비중을 구해 값을 섞는다</p>
      </figcaption>
      <div className="grid gap-px bg-border/60 md:grid-cols-4">
        {stages.map((stage) => (
          <div key={stage.index} className="min-w-0 bg-background p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-bold text-muted-foreground">{stage.index}</p>
              <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-primary">{stage.role}</p>
            </div>
            <p className="mt-4 font-semibold">{stage.name}</p>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{stage.body}</p>
            <p className="mt-4 border-t border-border/60 pt-3 font-mono text-[11px] text-foreground/70">{stage.note}</p>
          </div>
        ))}
      </div>
    </figure>
  );
}
