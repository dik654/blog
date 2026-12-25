/**
 * 본문 대응: korean 절. 같은 뜻의 한국어 문장 A(41자)와 영어 문장 B(128자)를 여섯 토크나이저로 센 토큰 수(특수 토큰 제외).
 * 숫자는 ../../base-model-selection.tsx 머리 주석의 공유 숫자와 같다. 막대 길이는 90토큰을 100%로 둔 비율이다.
 */
const ROWS: readonly { name: string; ko: number; en: number }[] = [
  { name: "GPT-2(영어 위주)", ko: 90, en: 27 },
  { name: "Qwen3-8B", ko: 29, en: 26 },
  { name: "Gemma 4 12B 지시판", ko: 26, en: 26 },
  { name: "BGE-M3(다국어 임베딩)", ko: 25, en: 29 },
  { name: "EXAONE 3.5 2.4B(한국어 강화)", ko: 24, en: 26 },
  { name: "KLUE-RoBERTa(한국어 인코더)", ko: 23, en: 51 },
];
const MAX = 90;

function Bar({ value, tone, label }: { value: number; tone: string; label: string }) {
  return (
    <div className="flex items-center gap-2 text-sm leading-5">
      <span className="w-14 shrink-0 text-muted-foreground">{label}</span>
      <div className="h-3 min-w-0 flex-1 rounded bg-muted" aria-hidden="true">
        <div className={`h-3 rounded ${tone}`} style={{ width: `${(value / MAX) * 100}%` }} />
      </div>
      <span className="w-8 shrink-0 text-right tabular-nums">{value}</span>
    </div>
  );
}

export default function KoreanTokenBarsViz() {
  return (
    <figure data-viz="korean-token-bars" className="not-prose my-8 min-w-0 rounded-md border bg-muted/30 p-4">
      <figcaption className="mb-3 text-base font-bold leading-7">같은 뜻의 문장 둘을 센 토큰 수</figcaption>
      <ul className="space-y-4">
        {ROWS.map((r) => (
          <li key={r.name} className="min-w-0">
            <div className="mb-1 text-sm font-semibold leading-6">{r.name}</div>
            <Bar value={r.ko} tone="bg-primary" label="한국어 A" />
            <Bar value={r.en} tone="bg-muted-foreground/50" label="영어 B" />
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm leading-6 text-muted-foreground">
        한국어 A는 41자, 영어 B는 128자입니다. GPT-2의 한국어는 90토큰으로 Qwen3-8B의 29토큰보다 약 3.1배 길고, KLUE-RoBERTa는 반대로 영어가 51토큰까지 늘어납니다.
      </p>
    </figure>
  );
}
