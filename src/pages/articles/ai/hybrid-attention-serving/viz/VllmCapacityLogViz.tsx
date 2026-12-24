const RUNS = [
  {
    model: "Gemma 4 31B · full 할당",
    perToken: "880 KiB",
    cache: "95,325",
    concurrency: "1.45×",
    direct: "1.45×",
    status: "(가정) 계산",
    tone: "border-violet-400/35 bg-violet-500/[0.06] text-violet-800 dark:text-violet-200",
  },
  {
    model: "Qwen3.6-27B · attention KV만",
    perToken: "64 KiB",
    cache: "1,310,720",
    concurrency: "20.00×",
    direct: "20.00×",
    status: "(가정) 계산",
    tone: "border-sky-400/40 bg-sky-500/[0.06] text-sky-800 dark:text-sky-200",
  },
  {
    model: "Muse Glimmer 30B",
    perToken: "52 KiB",
    cache: "1,613,193",
    concurrency: "24.61×",
    direct: "24.61×",
    status: "(가정) 계산",
    tone: "border-emerald-400/35 bg-emerald-500/[0.06] text-emerald-800 dark:text-emerald-200",
  },
] as const;

export default function VllmCapacityLogViz() {
  return (
    <figure
      data-viz="vllm-capacity-log"
      className="not-prose my-12 overflow-hidden rounded-xl border border-border/70 bg-card"
    >
      <figcaption className="border-b bg-muted/20 px-5 py-5 sm:px-7">
        <p className="text-xs font-bold text-primary">
          (가정) 남은 KV 예산 80 GiB · max_model_len 65,536 · BF16
        </p>
        <h3 className="mt-2 text-lg font-bold tracking-tight sm:text-xl">
          공개 config의 token당 byte로 N을 구하면 두 로그 줄은 나눗셈으로 이어집니다
        </h3>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
          자기 서버 로그에서는 <span className="font-mono">GPU KV cache size ÷ 65,536</span>을 보고된 배수와 비교합니다. 아래 값은 그 로그가 찍힐 때 기대할 숫자를 byte에서 거꾸로 구한 것입니다.
        </p>
      </figcaption>

      <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-3">
        {RUNS.map((run) => (
          <article
            key={run.model}
            className={`min-w-0 rounded-lg border p-4 sm:p-5 ${run.tone}`}
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <strong className="text-sm text-foreground">{run.model}</strong>
              <span className="rounded-md bg-background/80 px-2 py-1 text-[10px] font-bold">
                {run.status}
              </span>
            </div>
            <dl className="mt-5 space-y-3 text-xs">
              <div className="flex items-center justify-between gap-3">
                <dt className="text-muted-foreground">token당 KV byte</dt>
                <dd className="font-mono font-black">{run.perToken}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-muted-foreground">80 GiB ÷ byte = N</dt>
                <dd className="font-mono font-black">{run.cache}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-muted-foreground">단순 나눗셈</dt>
                <dd className="font-mono font-black">{run.direct}</dd>
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-current/10 pt-3">
                <dt className="font-semibold text-foreground">
                  N ÷ 65,536
                </dt>
                <dd className="font-mono text-base font-black">
                  {run.concurrency}
                </dd>
              </div>
            </dl>
          </article>
        ))}
      </div>

      <div className="grid gap-px border-t bg-border md:grid-cols-2">
        <div className="bg-muted/20 px-5 py-4 sm:px-6">
          <p className="text-xs font-bold text-foreground">로그의 두 줄이 맞는 경우</p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">
            해당 로그의 cache token을 max-length request가 공유하는 단순
            capacity로 읽을 수 있습니다.
          </p>
        </div>
        <div className="bg-muted/20 px-5 py-4 sm:px-6">
          <p className="text-xs font-bold text-foreground">
            맞지 않는 경우
          </p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">
            표시 token과 배수가 서로 다른 cache group 또는 token-equivalent 기준일 수 있습니다. 쓰는 vLLM 버전의 소스에서 두 줄이 계산되는 곳을 확인합니다.
          </p>
        </div>
      </div>
    </figure>
  );
}
