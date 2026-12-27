import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

export type StepDef = string | { label: string; tabLabel?: string; body?: ReactNode };

interface Props {
  steps: readonly StepDef[];
  children: (step: number) => ReactNode;
}

export default function StepViz({ steps, children }: Props) {
  const [step, setStep] = useState(0);
  const reducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const [stageHeight, setStageHeight] = useState(0);

  // 장면이 바뀔 때 버튼이 오르내리지 않도록, 같은 너비에서 본 가장 큰 그림 높이를 유지한다.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || typeof ResizeObserver === "undefined") return;
    let width = stage.offsetWidth;
    const observer = new ResizeObserver(() => {
      if (stage.offsetWidth !== width) {
        width = stage.offsetWidth;
        setStageHeight(0);
        return;
      }
      setStageHeight((height) => Math.max(height, stage.offsetHeight));
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      data-viz="step-flow"
      tabIndex={0}
      role="group"
      aria-label={`${steps.length}단계 흐름`}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          setStep((value) => Math.min(steps.length - 1, value + 1));
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          setStep((value) => Math.max(0, value - 1));
        }
      }}
      className="not-prose group/viz relative mb-14 min-w-0 overflow-hidden rounded-xl border border-border/70 bg-card"
    >
      <div data-viz-live-only className="border-b border-border/60 bg-muted/20 p-4 sm:p-5">
        <div className="mb-4 flex items-center justify-between gap-4 px-1">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-md border border-primary/25 bg-background text-primary">
              <svg
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5"
                aria-hidden="true"
              >
                <path
                  d="M5 7.5h9M10.5 4 14 7.5 10.5 11M19 16.5h-9M13.5 13 10 16.5l3.5 3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <div>
              <p className="text-[10px] font-bold text-primary/85">
                단계별 해설
              </p>
              <p className="text-xs font-semibold text-foreground/75">
                단계를 선택해 변화 과정을 따라가세요
              </p>
            </div>
          </div>
          <span className="hidden border-l border-border/80 pl-3 text-[10px] font-semibold tabular-nums text-muted-foreground sm:inline-flex">
            {step + 1} / {steps.length}
          </span>
        </div>
        <div className="hidden min-w-0 gap-1.5 sm:flex sm:overflow-hidden">
          {steps.map((item, i) => {
            const itemLabel = typeof item === "string" ? item : item.label;
            const tabLabel = typeof item === "string" ? item : (item.tabLabel ?? item.label);
            const isActive = i === step;
            return (
              <button
                key={`${i}-${tabLabel}`}
                type="button"
                onClick={() => setStep(i)}
                aria-current={isActive ? "step" : undefined}
                aria-label={`${i + 1}. ${itemLabel}`}
                title={itemLabel}
                className={`group relative flex items-start rounded-lg border py-2.5 text-left transition-[color,background-color,border-color,flex] ${
                  isActive
                    ? "min-w-0 flex-1 gap-2 border-primary/40 bg-background px-3 text-foreground"
                    : i < step
                      ? "w-10 flex-none justify-center border-border/70 bg-background/70 px-2 text-foreground/70"
                      : "w-10 flex-none justify-center border-transparent bg-transparent px-2 text-muted-foreground hover:border-border hover:bg-background"
                }`}
              >
                {isActive && (
                  <span className="absolute inset-x-3 bottom-0 h-px bg-primary" />
                )}
                <span
                  className={`rounded-md px-1.5 py-0.5 text-xs font-bold tabular-nums ${
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                {isActive ? (
                  <span className="min-w-0 break-words text-xs font-semibold leading-5 [overflow-wrap:anywhere]">
                    {tabLabel}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>
      <div ref={stageRef} data-viz-live-only className="flex min-w-0 flex-col" style={{ minHeight: stageHeight || undefined }}>
      <AnimatePresence mode="wait">
        <motion.div
          data-viz-live-only
          data-viz-canvas
          key={step}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.2 }}
          className="relative flex min-h-[220px] min-w-0 flex-1 items-center justify-center overflow-hidden bg-background p-4 sm:min-h-[290px] sm:overflow-x-auto sm:p-8 [&_svg]:relative [&_svg]:z-[1] [&_svg]:block [&_svg]:h-auto [&_svg]:w-full [&_svg]:min-w-0 [&_svg]:max-w-full sm:[&_svg]:w-auto [&_svg_line]:[stroke-linecap:round] [&_svg_path]:[stroke-linecap:round] [&_svg_path]:[stroke-linejoin:round]"
        >
          <div className="relative z-[1] flex w-full min-w-0 max-w-full items-center justify-center p-1 sm:min-w-full sm:p-2">
            {children(step)}
          </div>
        </motion.div>
      </AnimatePresence>
      </div>
      {/* 모든 단계의 설명을 한 칸에 겹쳐 두어 칸 높이를 가장 긴 설명에 맞춘다. */}
      <div data-viz-live-only className="grid border-t border-border/60 bg-muted/15 px-4 py-4 sm:px-6">
        {steps.map((item, index) => {
          const itemLabel = typeof item === "string" ? item : item.label;
          const itemBody = typeof item === "string" ? undefined : item.body;
          const isActive = index === step;
          return (
            <motion.div
              key={`${index}-${itemLabel}`}
              aria-hidden={isActive ? undefined : true}
              initial={false}
              animate={{ opacity: isActive ? 1 : 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.2 }}
              className={`col-start-1 row-start-1 flex min-w-0 items-start gap-3 ${isActive ? "" : "invisible"}`}
            >
              <span className="mt-0.5 border-r border-primary/30 pr-3 text-[10px] font-bold text-primary">
                STEP {String(index + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold leading-6 text-foreground">{itemLabel}</p>
                {itemBody && (
                  <p className="mt-1 whitespace-pre-line text-xs leading-5 text-muted-foreground">{itemBody}</p>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
      <div
        data-viz-live-only
        data-step-viz-mobile-controls
        className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 border-t border-border/50 bg-muted/10 px-4 py-3 sm:hidden"
      >
        <button
          type="button"
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0}
          className="min-h-11 min-w-0 cursor-pointer rounded-lg border bg-background px-2 py-1.5 text-xs font-bold transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-30"
        >
          ← 이전
        </button>
        <span className="whitespace-nowrap px-1 text-xs text-muted-foreground tabular-nums">
          {step + 1} / {steps.length}
        </span>
        <button
          type="button"
          onClick={() => setStep((s) => Math.min(steps.length - 1, s + 1))}
          disabled={step === steps.length - 1}
          className="min-h-11 min-w-0 cursor-pointer rounded-lg border bg-background px-2 py-1.5 text-xs font-bold transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-30"
        >
          다음 →
        </button>
      </div>
      <div data-viz-live-only className="hidden items-center justify-between gap-3 border-t border-border/50 bg-muted/10 px-6 py-3 sm:flex">
        <button
          type="button"
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0}
          className="cursor-pointer rounded-lg border bg-background px-3 py-1.5 text-xs transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-30"
        >
          ← 이전
        </button>
        <span className="text-xs text-muted-foreground tabular-nums">
          {step + 1} / {steps.length}
        </span>
        <button
          type="button"
          onClick={() => setStep((s) => Math.min(steps.length - 1, s + 1))}
          disabled={step === steps.length - 1}
          className="cursor-pointer rounded-lg border bg-background px-3 py-1.5 text-xs transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-30"
        >
          다음 →
        </button>
      </div>
      <ol className="static-reading-only space-y-3 p-4 text-sm leading-6 sm:p-6">
        {steps.map((item, index) => {
          const itemLabel = typeof item === "string" ? item : item.label;
          const itemBody = typeof item === "string" ? undefined : item.body;
          return (
            <li key={`${index}-${itemLabel}`}>
              <strong>{index + 1}. {itemLabel}</strong>
              {itemBody ? (
                <span className="mt-1 block text-muted-foreground">{itemBody}</span>
              ) : null}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
