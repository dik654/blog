const Arrow = () => (
  <span aria-hidden className="text-center text-sm text-muted-foreground">
    <span className="md:hidden">↓</span>
    <span className="hidden md:inline">→</span>
  </span>
);

function JobLane({
  label,
  steps,
}: {
  label: string;
  steps: readonly (readonly [string, string])[];
}) {
  return (
    <div className="rounded-xl border border-border bg-background p-4">
      <p className="mb-3 text-xs font-bold text-primary">{label}</p>
      <div className="grid gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-center">
        {steps.map(([title, detail], index) => (
          <div className="contents" key={title}>
            <div className="min-w-0 rounded-lg border border-border bg-muted/20 p-3">
              <p className="text-sm font-bold">{title}</p>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">{detail}</p>
            </div>
            {index < steps.length - 1 ? <Arrow /> : null}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ModernKzgGpuViz() {
  return (
    <figure data-viz="kzg-gpu-job-path" className="not-prose overflow-hidden rounded-xl border border-border bg-card" aria-labelledby="kzg-viz-title">
      <figcaption id="kzg-viz-title" className="border-b border-border px-5 py-4">
        <p className="text-xs font-semibold text-primary">하나의 요청을 검증하기까지</p>
        <p className="mt-1 font-bold">두 번의 MSM 사이에서 나눗셈의 나머지를 확인한다</p>
      </figcaption>

      <div data-viz-canvas className="space-y-4 p-4 sm:p-5">
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-border bg-background p-4">
            <p className="text-xs font-bold text-primary">다항식</p>
            <p className="mt-2 text-sm font-semibold">계수 a₀ … a₇</p>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">유한체와 차수, 시도 번호와 요약값</p>
          </div>
          <div className="rounded-lg border border-border bg-background p-4">
            <p className="text-xs font-bold text-primary">공개 기준 자료</p>
            <p className="mt-2 text-sm font-semibold">[τ⁰]G … [τ⁷]G</p>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">곡선과 기저, 앞 구간과 요약값</p>
          </div>
        </div>

        <div aria-hidden className="text-center text-sm text-muted-foreground">↓</div>

        <JobLane label="커밋 계산" steps={[["차수별로 짝짓기", "aᵢ ↔ [τⁱ]G"], ["GPU MSM", "Σ aᵢ[τⁱ]G"], ["커밋 C", "군 원소의 표현 확인"]]} />

        <JobLane label="지점 z에서 값 증명하기" steps={[["확인할 값", "z와 y=f(z)"], ["나누어떨어진 몫", "q=(f−y)/(X−z), 나머지 0"], ["GPU MSM → π", "qᵢ ↔ [τⁱ]G"]]} />

        <div aria-hidden className="text-center text-sm text-muted-foreground">↓</div>

        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-900 dark:bg-emerald-950/30">
          <p className="text-xs font-bold text-emerald-700 dark:text-emerald-300">별도 검증기</p>
          <p className="mt-1 text-sm font-semibold">같은 SRS로 C와 z, y, π에 대한 페어링 검증을 하고 결과를 남긴다.</p>
        </div>
      </div>
    </figure>
  );
}
