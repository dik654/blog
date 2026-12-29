const CALL_PATH = [
  { eyebrow: "연산 요청", title: "BN254 NTT", detail: "입력 · 설정 · 스트림" },
  { eyebrow: "현재 장치", title: "CUDA:0", detail: "장치 종류는 CUDA" },
  { eyebrow: "등록표 조회", title: 'map["CUDA"]', detail: "BN254 NTT 전용 등록표" },
  { eyebrow: "실행할 구현", title: "CUDA NTT 함수", detail: "복사 · 계산 · 완료" },
] as const;

export function IcicleRuntimeViz() {
  return (
    <figure data-viz="icicle-call-path" className="not-prose my-8 overflow-hidden rounded-xl border border-border bg-background">
      <figcaption className="border-b border-border px-4 py-4 sm:px-6">
        <p className="text-xs font-semibold text-primary">한 호출을 끝까지 따라가기</p>
        <p className="mt-1 font-bold">현재 장치에서 BN254의 NTT 함수를 찾는 순서</p>
        <p className="mt-2 text-xs leading-5 text-muted-foreground">
          연산과 유한체 또는 곡선에 맞춰 등록표를 고른다. 그 안에서 장치 종류로 함수를 찾는다.
        </p>
      </figcaption>

      <div data-viz-canvas className="grid gap-3 p-4 md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] md:items-center sm:p-6">
        {CALL_PATH.map((step, index) => (
          <div className="contents" key={step.eyebrow}>
            <div className="min-w-0 rounded-lg border border-border bg-muted/20 p-4">
              <p className="text-xs font-bold text-primary">{step.eyebrow}</p>
              <p className="mt-2 text-sm font-semibold [overflow-wrap:anywhere]">{step.title}</p>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">{step.detail}</p>
            </div>
            {index < CALL_PATH.length - 1 ? (
              <span aria-hidden className="text-center text-sm text-muted-foreground">
                <span className="md:hidden">↓</span>
                <span className="hidden md:inline">→</span>
              </span>
            ) : null}
          </div>
        ))}
      </div>

      <div className="grid gap-3 border-t border-border bg-muted/10 p-4 sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:p-6">
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-900 dark:bg-emerald-950/30">
          <p className="text-xs font-bold text-emerald-700 dark:text-emerald-300">등록됨</p>
          <p className="mt-1 text-sm font-semibold">스트림의 작업이 끝나면 결과를 검증한다.</p>
        </div>
        <span className="text-center text-xs font-semibold text-muted-foreground">또는</span>
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 dark:border-amber-900 dark:bg-amber-950/30">
          <p className="text-xs font-bold text-amber-700 dark:text-amber-300">등록 안 됨</p>
          <p className="mt-1 text-sm font-semibold">미지원 오류를 알린다. CPU로 자동 전환하지 않는다.</p>
        </div>
      </div>
    </figure>
  );
}
