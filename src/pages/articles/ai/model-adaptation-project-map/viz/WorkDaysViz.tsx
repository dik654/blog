/**
 * 본문 대응: time 절. 작업일 20일이 열두 걸음의 어느 일에 쓰이는지(설명용 가정).
 * 숫자는 ../../model-adaptation-project-map.tsx 머리 주석과 같다: 평가셋 3·기준선 1·자료 수집 6·거르기와 분할 3·합격 판정 2 = 15일, 나머지 5일은 형식 1·학습 1·내보내기 1·재작업 2.
 */
const DAYS: readonly { name: string; days: number; human: boolean }[] = [
  { name: "평가셋", days: 3, human: true },
  { name: "기준선", days: 1, human: true },
  { name: "자료 수집", days: 6, human: true },
  { name: "거르기·분할", days: 3, human: true },
  { name: "합격 판정", days: 2, human: true },
  { name: "형식 맞추기", days: 1, human: false },
  { name: "학습", days: 1, human: false },
  { name: "내보내기", days: 1, human: false },
  { name: "재작업", days: 2, human: false },
];
const TOTAL = 20;

export default function WorkDaysViz() {
  return (
    <figure data-viz="work-days" className="not-prose my-8 min-w-0 rounded-md border bg-muted/30 p-4">
      <figcaption className="mb-3 text-base font-bold leading-7">작업일 20일의 쓰임(가정)</figcaption>
      <div className="flex w-full gap-px" role="img" aria-label="작업일 20일 중 자료와 평가에 15일, 나머지에 5일">
        {DAYS.map((d) => (
          <div
            key={d.name}
            className={`h-8 rounded-sm ${d.human ? "bg-primary" : "bg-muted-foreground/40"}`}
            style={{ width: `${(d.days / TOTAL) * 100}%` }}
          />
        ))}
      </div>
      <div className="mt-1 flex text-sm leading-6">
        <span className="border-t-2 border-primary pt-1 font-semibold" style={{ width: "75%" }}>사람이 읽고 만드는 15일</span>
        <span className="border-t-2 border-muted-foreground/50 pt-1 pl-2 text-muted-foreground" style={{ width: "25%" }}>5일</span>
      </div>
      <ul className="mt-3 grid grid-cols-1 gap-x-4 gap-y-1 text-sm leading-6 sm:grid-cols-2">
        {DAYS.map((d) => (
          <li key={d.name} className="flex items-center gap-2">
            <span className={`inline-block h-3 w-3 shrink-0 rounded-sm ${d.human ? "bg-primary" : "bg-muted-foreground/40"}`} aria-hidden="true" />
            <span className="min-w-0 flex-1">{d.name}</span>
            <span className="tabular-nums">{d.days}일</span>
          </li>
        ))}
      </ul>
    </figure>
  );
}
