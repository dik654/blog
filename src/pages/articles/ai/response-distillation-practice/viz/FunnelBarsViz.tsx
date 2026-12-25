/**
 * 본문 대응: disagree(4절). 학습 입력 5,700건이 학습 파일 5,148건이 되기까지(설명용 가정).
 * 숫자는 ../../response-distillation-practice.tsx 머리 주석과 같다. 막대 길이는 5,700을 100%로 둔 비율이다.
 */
const ROWS: readonly { name: string; n: number; note: string; strong?: boolean }[] = [
  { name: "학습 입력", n: 5700, note: "평가용 300건은 먼저 뗀 뒤" },
  { name: "교사 두 번이 같음", n: 4845, note: "855건은 갈려서 사람에게" },
  { name: "형식 검사 통과", n: 4748, note: "JSON이 읽히고 분야가 목록 안" },
  { name: "학습 파일", n: 5148, note: "일치분 4,748 + 사람이 단 정답 400", strong: true },
];
const TOP = 5700;

export default function FunnelBarsViz() {
  return (
    <figure data-viz="distill-funnel" className="not-prose my-8 min-w-0 rounded-md border bg-muted/30 p-4">
      <figcaption className="mb-3 text-base font-bold leading-7">입력이 학습 파일이 되기까지(가정)</figcaption>
      <ol className="space-y-3">
        {ROWS.map((r) => (
          <li key={r.name} className="min-w-0">
            <div className="flex items-baseline justify-between gap-2 text-base leading-6">
              <span className="font-semibold">{r.name}</span>
              <span className="tabular-nums">{r.n.toLocaleString("en-US")}</span>
            </div>
            <div className="mt-1 h-3 w-full rounded bg-muted" aria-hidden="true">
              <div className={`h-3 rounded ${r.strong ? "bg-foreground/70" : "bg-primary"}`} style={{ width: `${(r.n / TOP) * 100}%` }} />
            </div>
            <p className="mt-1 text-sm leading-5 text-muted-foreground">{r.note}</p>
          </li>
        ))}
      </ol>
    </figure>
  );
}
