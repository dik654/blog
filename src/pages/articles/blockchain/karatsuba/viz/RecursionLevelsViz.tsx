import SceneShell from "./SceneShell";

/**
 * 본문 대응: #recursive — n=8=2³을 한 자리까지 모두 나누는 모형(가정).
 * 깊이 j: 문제 3ʲ개, 각 8/2ʲ자리 → 층의 자리 합 8·(3/2)ʲ = 8, 12, 18, 27.
 * 마지막 층의 곱 3³=27개, 학교식 자리 쌍 8²=64개.
 */
const N = 8;
const DEPTHS = [0, 1, 2, 3] as const;
const count = (depth: number) => 3 ** depth;
const size = (depth: number) => N / 2 ** depth;
const MAX_UNITS = 27;

const SCENES = [
  { label: "깊이 0", summary: "8자리 문제 1개", note: "처음에는 8자리 두 수를 곱하는 문제 하나가 있다. 막대의 길이는 그 층에 있는 문제들의 자릿수를 모두 더한 값이다." },
  { label: "깊이 1", summary: "4자리 × 3개 = 12자리", note: "한 번 나누면 크기가 절반인 곱셈 문제가 세 개 생긴다. 문제의 크기는 절반, 개수는 세 배가 되므로 자릿수의 합은 8에서 12로 1.5배 늘어난다." },
  { label: "깊이 2", summary: "2자리 × 9개 = 18자리", note: "세 문제를 각각 다시 세 개로 나눈다. 한 층 내려갈 때마다 자릿수의 합은 1.5배가 된다. 덧셈 비용이 자릿수에 비례한다고 보면 아래층일수록 더하는 데 드는 비용이 크다." },
  { label: "깊이 3", summary: "1자리 × 27개", note: "한 자리까지 내려오면 더 나누지 않고 곱한다. 이 모형에서 마지막 곱셈은 3³=27번이다. 실제 구현에서는 여러 자리가 남았을 때 멈추기도 한다." },
  { label: "학교식과 비교", summary: "27개 대 64개", note: "학교식은 8자리의 모든 자리 쌍을 곱하므로 곱셈이 8²=64번 필요하다. 같은 8자리에서 마지막 곱셈은 27번으로 줄지만, 각 층에서 더하고 빼며 자리를 합치는 일이 생긴다." },
] as const;

export default function RecursionLevelsViz() {
  return (
    <SceneShell
      eyebrow="재귀 나무의 층"
      title="문제 수는 세 배로 늘고 크기는 절반으로 줄어든다"
      description="막대 한 조각은 작은 곱셈 하나를, 막대 전체의 길이는 그 층의 자릿수를 모두 더한 값을 나타낸다. 8자리 두 수를 곱할 때 매번 세 문제로 나눠 한 자리까지 내려가는 12절의 모형이다(가정). 실제 라이브러리의 호출 횟수와는 다를 수 있다."
      ariaLabel="8자리 곱셈을 세 개씩 나눌 때 깊이별 문제 수와 자리 합, 학교식 64개와의 비교"
      scenes={SCENES}
      render={(active) => {
        const compare = active === SCENES.length - 1;
        return (
          <div className="min-w-0">
            <div className="space-y-3">
              {DEPTHS.map((depth) => {
                const visible = compare || depth <= active;
                const units = count(depth) * size(depth);
                return (
                  <div key={depth} className={`grid grid-cols-[4.5rem_minmax(0,1fr)] items-center gap-2 transition-opacity duration-300 motion-reduce:transition-none ${visible ? "opacity-100" : "opacity-15"}`}>
                    <span className="text-xs leading-4">
                      <span className="block font-semibold">깊이 {depth}</span>
                      <span className="block font-mono text-muted-foreground">{size(depth)}자리×{count(depth)}</span>
                    </span>
                    <div className="flex min-w-0 items-center gap-2">
                      <div className="flex min-w-0 gap-[2px]" style={{ width: `${(units / MAX_UNITS) * 82}%` }}>
                        {Array.from({ length: count(depth) }, (_, index) => (
                          <div key={index} className={`h-5 min-w-0 flex-1 rounded-[2px] border ${depth === active && !compare ? "border-blue-600 bg-blue-500/40" : "border-slate-400 bg-slate-300/60 dark:bg-slate-600/60"}`} />
                        ))}
                      </div>
                      <span className="shrink-0 font-mono text-xs font-semibold">{units}</span>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className={`mt-5 space-y-2 border-t border-border pt-4 transition-opacity duration-300 motion-reduce:transition-none ${compare ? "opacity-100" : "opacity-0"}`} aria-hidden={!compare}>
              {[
                { label: "Karatsuba 마지막 곱", value: 27, color: "#2563eb" },
                { label: "학교식 자리 쌍", value: 64, color: "#64748b" },
              ].map((bar) => (
                <div key={bar.label} className="grid grid-cols-[7.5rem_minmax(0,1fr)_2rem] items-center gap-2 text-xs">
                  <span>{bar.label}</span>
                  <div className="h-3 min-w-0 rounded-sm bg-muted/40">
                    <div className="h-full rounded-sm" style={{ width: `${(bar.value / 64) * 100}%`, backgroundColor: bar.color }} />
                  </div>
                  <span className="text-right font-mono font-semibold">{bar.value}</span>
                </div>
              ))}
            </div>
          </div>
        );
      }}
    />
  );
}
