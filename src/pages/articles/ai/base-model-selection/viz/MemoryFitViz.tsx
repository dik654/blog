/**
 * 본문 대응: fit 절. 가중치만 올렸을 때의 크기(GB)를 가중치 몫 16GB 선과 견준다(24GB 카드, 여유 8GB는 설명용 가정).
 * 숫자는 ../../base-model-selection.tsx 머리 주석의 공유 숫자와 같다. 막대 길이는 30GB를 100%로 둔 비율이다.
 */
const BUDGET = 16;
const MAX = 30;
const ROWS: readonly { name: string; gb: number }[] = [
  { name: "Gemma 4 12B 지시판, bf16", gb: 23.9 },
  { name: "Gemma 4 12B 지시판, 4비트", gb: 6.0 },
  { name: "EXAONE 4.5 33B, 4비트", gb: 17.2 },
  { name: "Qwen4 35B-A3B, 4비트", gb: 28.4 },
];

export default function MemoryFitViz() {
  const line = (BUDGET / MAX) * 100;
  return (
    <figure data-viz="memory-fit" className="not-prose my-8 min-w-0 rounded-md border bg-muted/30 p-4">
      <figcaption className="mb-3 text-base font-bold leading-7">가중치 크기와 16GB 선(가정)</figcaption>
      <ul className="space-y-3">
        {ROWS.map((r) => {
          const over = r.gb > BUDGET;
          return (
            <li key={r.name} className="min-w-0">
              <div className="flex items-baseline justify-between gap-2 text-sm leading-6">
                <span className="font-semibold">{r.name}</span>
                <span className="tabular-nums">
                  {r.gb.toFixed(1)}GB <span className={over ? "text-destructive" : "text-muted-foreground"}>{over ? "넘음" : "들어감"}</span>
                </span>
              </div>
              <div className="relative mt-1 h-3 w-full rounded bg-muted" aria-hidden="true">
                <div className={`h-3 rounded ${over ? "bg-destructive" : "bg-primary"}`} style={{ width: `${(r.gb / MAX) * 100}%` }} />
                <div className="absolute -top-1 h-5 border-l-2 border-dashed border-foreground" style={{ left: `${line}%` }} />
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">점선은 24GB 카드에서 활성값·옵티마이저·여유 8GB를 뺀 가중치 몫 16GB입니다. 가중치만 센 값이라 실제 학습 메모리는 이보다 더 듭니다.</p>
    </figure>
  );
}
