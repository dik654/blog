/**
 * 본문 대응: funnel 절. 문답 2,400쌍이 점검마다 몇 쌍 남는지 막대로 비교한다(설명용 가정 숫자).
 * 숫자는 ../../training-data-quality-gates.tsx 머리 주석과 같다. 막대 길이는 2,400을 100%로 둔 비율이다.
 */
const ROWS: readonly { name: string; left: number; removed: string; note: string }[] = [
  { name: "모은 문답", left: 2400, removed: "", note: "문서 120개에서 문서당 20쌍" },
  { name: "형식·빈값 검사", left: 2340, removed: "-60", note: "JSON이 깨졌거나 답이 비어 있음" },
  { name: "정확 중복", left: 2250, removed: "-90", note: "정규화한 글자가 같음" },
  { name: "근접 중복", left: 2040, removed: "-210", note: "자카드 0.8 이상인 쌍은 하나만" },
  { name: "개인정보 잔존", left: 2000, removed: "-40", note: "가리지 못한 문답을 뺌" },
  { name: "라벨 판정", left: 1850, removed: "-150", note: "두 검수자가 합격에 동의하지 않음" },
  { name: "문서 단위 분할 뒤 학습 쪽", left: 1480, removed: "", note: "검증 185, 평가 185는 따로" },
  { name: "학습↔평가 겹침 제거", left: 1457, removed: "-23", note: "학습 쪽에서만 지움" },
];

export default function FunnelBars() {
  return (
    <figure data-viz="funnel-bars" className="not-prose my-8 min-w-0 rounded-md border bg-muted/30 p-4">
      <figcaption className="mb-3 text-base font-bold leading-7">점검을 지날 때마다 남는 문답(가정, 2,400쌍 기준)</figcaption>
      <ol className="space-y-3">
        {ROWS.map((r) => (
          <li key={r.name} className="min-w-0">
            <div className="flex items-baseline justify-between gap-2 text-sm leading-6">
              <span className="font-semibold">{r.name}</span>
              <span className="tabular-nums">
                {r.left.toLocaleString("en-US")}
                {r.removed ? <span className="ml-2 text-muted-foreground">{r.removed}</span> : null}
              </span>
            </div>
            <div className="mt-1 h-3 w-full rounded bg-muted" aria-hidden="true">
              <div className="h-3 rounded bg-primary" style={{ width: `${(r.left / 2400) * 100}%` }} />
            </div>
            <p className="mt-1 text-sm leading-5 text-muted-foreground">{r.note}</p>
          </li>
        ))}
      </ol>
    </figure>
  );
}
