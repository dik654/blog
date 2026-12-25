/**
 * 본문 대응: pick(3절). 남은 26장과 줄인 20장의 배경 비율(설명용 가정). 숫자는 ../../image-lora-dataset-and-captions.tsx 머리 주석과 같다.
 * 책상 14 → 8장으로 줄이면 53.8% → 40%, 40% 선은 이 글의 설계 판단이다.
 */
const GROUPS: readonly { name: string; tone: string }[] = [
  { name: "나무 책상", tone: "bg-primary" },
  { name: "흰 벽", tone: "bg-foreground/40" },
  { name: "야외", tone: "bg-foreground/25" },
  { name: "선반", tone: "bg-foreground/15" },
];

const ROWS: readonly { title: string; counts: readonly number[] }[] = [
  { title: "거르고 남은 26장", counts: [14, 5, 4, 3] },
  { title: "책상을 8장으로 줄인 20장", counts: [8, 5, 4, 3] },
];

export default function BackgroundShareViz() {
  return (
    <figure data-viz="background-share" className="not-prose my-8 min-w-0 rounded-md border bg-muted/30 p-4">
      <figcaption className="mb-3 text-base font-bold leading-7">배경별 사진 수와 책상의 몫(가정)</figcaption>
      <ul className="mb-3 flex flex-wrap gap-x-4 gap-y-1 text-sm leading-6">
        {GROUPS.map((g) => (
          <li key={g.name} className="flex items-center gap-1">
            <span className={`inline-block h-3 w-3 rounded-sm ${g.tone}`} aria-hidden="true" />
            {g.name}
          </li>
        ))}
      </ul>
      <div className="space-y-4">
        {ROWS.map((r) => {
          const total = r.counts.reduce((a, b) => a + b, 0);
          return (
            <div key={r.title} className="min-w-0">
              <div className="flex items-baseline justify-between gap-2 text-base leading-6">
                <span className="font-semibold">{r.title}</span>
                <span className="tabular-nums">책상 {((r.counts[0] / total) * 100).toFixed(1)}%</span>
              </div>
              <div className="relative mt-1 flex h-5 w-full overflow-hidden rounded bg-muted" aria-hidden="true">
                {r.counts.map((c, i) => (
                  <div key={GROUPS[i].name} className={GROUPS[i].tone} style={{ width: `${(c / total) * 100}%` }} />
                ))}
                <div className="absolute inset-y-0 w-0.5 bg-foreground" style={{ left: "40%" }} />
              </div>
              <p className="mt-1 text-sm leading-5 text-muted-foreground">{r.counts.join(" · ")}장, 세로선은 책상 40%</p>
            </div>
          );
        })}
      </div>
    </figure>
  );
}
