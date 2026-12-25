/**
 * 본문 대응: count 절. 600자 문서(가정)가 어휘마다 몇 토큰이 되는지, 512토큰 칸에 얼마나 들어가는지.
 * 숫자는 ../../tokenizer-adaptation-practice.tsx 머리 주석의 공유 숫자와 같다(1,356 / 478 / 326토큰, GPT-2는 앞 226자만 보임).
 * 막대 길이는 1,356토큰을 100%로 둔 비율이고 점선이 512토큰 칸의 끝이다.
 */
const WINDOW = 512;
const MAX = 1356;
const ROWS: readonly { name: string; tokens: number; note: string }[] = [
  { name: "GPT-2", tokens: 1356, note: "앞 226자(38%)만 보임" },
  { name: "Qwen3-8B", tokens: 478, note: "600자 전부 보임" },
  { name: "KLUE-RoBERTa", tokens: 326, note: "600자 전부 보임" },
];

export default function WindowFitViz() {
  const line = (WINDOW / MAX) * 100;
  return (
    <figure data-viz="window-fit" className="not-prose my-8 min-w-0 rounded-md border bg-muted/30 p-4">
      <figcaption className="mb-3 text-base font-bold leading-7">600자 문서가 512토큰 칸에 들어가는 모양(가정)</figcaption>
      <ul className="space-y-4">
        {ROWS.map((r) => {
          const inside = Math.min(r.tokens, WINDOW);
          const outside = Math.max(r.tokens - WINDOW, 0);
          return (
            <li key={r.name} className="min-w-0">
              <div className="flex items-baseline justify-between gap-2 text-sm leading-6">
                <span className="font-semibold">{r.name}</span>
                <span className="tabular-nums">{r.tokens.toLocaleString("en-US")}토큰</span>
              </div>
              <div className="relative mt-1 flex h-3 w-full rounded bg-muted" aria-hidden="true">
                <div className="h-3 rounded-l bg-primary" style={{ width: `${(inside / MAX) * 100}%` }} />
                {outside > 0 ? <div className="h-3 rounded-r bg-destructive" style={{ width: `${(outside / MAX) * 100}%` }} /> : null}
                <div className="absolute -top-1 h-5 border-l-2 border-dashed border-foreground" style={{ left: `${line}%` }} />
              </div>
              <p className="mt-1 text-sm leading-5 text-muted-foreground">{r.note}</p>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">점선이 512토큰 칸의 끝이고, 붉은 부분은 잘려서 학습에도 평가에도 쓰이지 않는 몫입니다.</p>
    </figure>
  );
}
