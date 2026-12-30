import { Link } from "react-router-dom";

const STEPS = [
  {
    id: "baseline",
    label: "기준선",
    track: "개념",
    detail: "예측 시점과 범위를 먼저 정하고 차분과 관성, 충격으로 설명할 수 있는 기준선을 만든다.",
    href: "/cs/ai/arima",
  },
  {
    id: "neural",
    label: "신경망 적용",
    track: "실무",
    detail: "같은 예측 조건으로 입력 구간과 텐서를 만들고 모델을 학습해 기준선보다 나은지 확인한다.",
    href: "/cs/ai/lstm-timeseries",
  },
] as const;

type TimeSeriesStep = (typeof STEPS)[number]["id"];

const QUESTIONS: Record<TimeSeriesStep, string> = {
  baseline: "미래 값을 예측하려면 언제까지의 정보를 쓸 수 있고 어떤 구조가 반복되는지 어떻게 확인할까?",
  neural: "같은 예측 조건을 유지하려면 LSTM의 입력 구간과 텐서, 학습 절차를 어떻게 정해야 할까?",
};

const FINDINGS: Record<TimeSeriesStep, string> = {
  baseline:
    "ARIMA를 쓸 때는 p·d·q를 고르기 전에 예측 시점과 범위, 사용할 수 있는 정보를 정한다. 최소한의 차분으로 반복 구조를 드러낸 뒤 미래 구간의 예측 결과와 잔차로 가정을 다시 확인한다.",
  neural:
    "LSTM으로도 같은 시점과 범위, 같은 특징을 써서 입력 구간에 미래 정보가 섞이지 않게 한다. ARIMA와 단순 기준선보다 어느 구간에서 예측이 나아지는지, 비용이 얼마나 드는지 함께 확인한다.",
};

const NEXT: Record<TimeSeriesStep, TimeSeriesStep | null> = {
  baseline: "neural",
  neural: null,
};

export function TimeSeriesLearningLocator({ current }: { current: TimeSeriesStep }) {
  const currentStep = STEPS.find((step) => step.id === current)!;

  return (
    <aside
      className="not-prose mb-8 border-y border-border py-4 sm:py-5"
      aria-label="시계열 예측을 기준선에서 신경망 적용으로 확장하는 지도"
    >
      <nav className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] leading-5 text-muted-foreground">
        <Link to="/cs/ai" className="hover:text-primary">
          인공지능
        </Link>
        <span aria-hidden>›</span>
        <strong className="text-foreground" aria-current="page">
          시계열 예측 · {currentStep.label}
        </strong>
      </nav>

      <div className="relative mt-4 grid gap-x-5 gap-y-4 sm:grid-cols-2">
        <span
          aria-hidden
          className="absolute left-[calc(25%+0.25rem)] right-[calc(25%+0.25rem)] top-[0.875rem] hidden border-t border-dashed border-border sm:block"
        />
        {STEPS.map((step, index) => (
          <Link
            key={step.id}
            to={step.href}
            aria-current={step.id === current ? "step" : undefined}
            className={`relative grid min-w-0 grid-cols-[1.75rem_minmax(0,1fr)] gap-3 border-t-2 bg-background pt-3 sm:bg-transparent ${
              step.id === current
                ? "border-primary text-foreground"
                : "border-border text-muted-foreground hover:border-primary/60 hover:text-foreground"
            }`}
          >
            <span
              className={`z-10 flex size-7 items-center justify-center rounded-full border bg-background text-[10px] font-bold ${
                step.id === current
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border"
              }`}
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="min-w-0">
              <span className="flex flex-wrap items-baseline gap-x-2">
                <strong className="break-keep text-sm leading-5">{step.label}</strong>
                <span className="text-[9px] font-bold text-primary">{step.track}</span>
              </span>
              <span className="mt-1 block break-keep text-[11px] leading-5">{step.detail}</span>
            </span>
          </Link>
        ))}
      </div>

      <div className="mt-4 border-t border-border pt-3">
        <p className="text-[9px] font-bold text-primary">이 글이 답할 질문</p>
        <p className="mt-1 break-keep text-sm font-bold leading-6">{QUESTIONS[current]}</p>
      </div>
    </aside>
  );
}

export function TimeSeriesLearningMapReturn({ current }: { current: TimeSeriesStep }) {
  const nextId = NEXT[current];
  const next = nextId ? STEPS.find((step) => step.id === nextId)! : null;

  return (
    <aside
      className="not-prose my-8 border-y border-border py-5"
      aria-label="확인한 사실을 시계열 예측 지도에 되돌려 놓기"
    >
      <p className="text-[10px] font-bold text-primary">부모 지도에 되돌려 놓기</p>
      <p className="mt-2 max-w-3xl break-keep text-base font-bold leading-7">{FINDINGS[current]}</p>
      <Link
        to={next?.href ?? "/cs/ai/generative-theory"}
        className="mt-3 inline-flex min-h-11 items-center border-b border-border text-xs font-semibold hover:border-primary hover:text-primary"
      >
        {next ? `다음 확대 · ${next.label} →` : "다음 영역 · 생성 모델의 원리로 이동 →"}
      </Link>
    </aside>
  );
}
