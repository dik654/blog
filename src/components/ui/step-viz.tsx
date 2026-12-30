import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";

export type StepDef = string | { label: string; tabLabel?: string; body?: ReactNode };

interface Props {
  steps: readonly StepDef[];
  children: (step: number) => ReactNode;
}

export default function StepViz({ steps, children }: Props) {
  const [step, setStep] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
  );
  const [compact, setCompact] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  // 화면 회전과 글꼴 확대, 실행 중 동작 줄이기 설정 변경에 맞춘다.
  useLayoutEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const short = window.matchMedia("(max-height: 26rem)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setCompact(short.matches);
      setReducedMotion(reduce.matches);
    };
    sync();
    short.addEventListener("change", sync);
    reduce.addEventListener("change", sync);
    return () => {
      short.removeEventListener("change", sync);
      reduce.removeEventListener("change", sync);
    };
  }, []);

  // 너비가 같으면 처음 표시한 크기를 유지한다. 긴 그림은 설명까지 함께 스크롤한다.
  // 다른 장면을 미리 마운트하지 않아 그림 안의 id나 재생 상태가 중복되지 않는다.
  useLayoutEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    let width = 0;
    const measure = () => {
      if (!frame.offsetWidth || frame.offsetWidth === width) return;
      width = frame.offsetWidth;
      frame.style.height = "";
      const height = Math.ceil(frame.getBoundingClientRect().height);
      const available = compact ? "100svh - 3.5rem - 8px" : "100svh - 5rem";
      frame.style.height = `min(${height}px, calc(${available}))`;
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    // 측정 대상의 높이를 관찰자 안에서 다시 쓰면 WebKit에서 알림이 누락된다.
    let pending = 0;
    const resize = new ResizeObserver(() => {
      if (frame.offsetWidth === width || pending) return;
      pending = requestAnimationFrame(() => {
        pending = 0;
        measure();
      });
    });
    resize.observe(frame);
    return () => {
      resize.disconnect();
      cancelAnimationFrame(pending);
    };
  }, [compact]);

  useLayoutEffect(() => {
    if (stageRef.current) stageRef.current.scrollTop = 0;
  }, [step]);

  const move = (direction: -1 | 1) => {
    // 방금 누른 버튼이 비활성화되기 전에 그림으로 초점을 옮겨 방향키 이동을 이어 간다.
    if (step + direction === 0 || step + direction === steps.length - 1) {
      stageRef.current?.focus({ preventScroll: true });
    }
    setStep((value) => Math.max(0, Math.min(steps.length - 1, value + direction)));
  };

  return (
    <div
      ref={frameRef}
      data-viz="step-flow"
      tabIndex={0}
      role="group"
      aria-label={`${steps.length}단계 흐름`}
      onKeyDown={(event) => {
        if (event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
        if (event.key === "ArrowRight") {
          event.preventDefault();
          move(1);
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          move(-1);
        }
      }}
      className="not-prose group/viz relative mb-14 flex min-w-0 flex-col overflow-hidden rounded-xl border border-border/70 bg-card"
    >
      <div
        data-viz-live-only
        className={compact ? "shrink-0 bg-muted/20" : "shrink-0 border-b border-border/60 bg-muted/20 p-4 sm:p-5"}
      >
        <div className={compact ? "sr-only" : "mb-4 flex items-center justify-between gap-4 px-1"}>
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
      <div
        ref={stageRef}
        data-viz-live-only
        data-step-scroll
        tabIndex={0}
        role="group"
        aria-label="현재 단계의 그림과 설명"
        className="min-h-0 min-w-0 flex-1 overflow-y-auto"
      >
        <AnimatePresence mode="wait">
          <motion.div
            data-viz-live-only
            data-viz-canvas
            style={compact ? { overflowWrap: "anywhere", paddingInline: "1vw" } : undefined}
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
        {/* 모든 단계의 설명을 한 칸에 겹쳐 두어 칸 높이를 가장 긴 설명에 맞춘다. */}
        <div
          data-viz-live-only
          aria-live="polite"
          aria-atomic="true"
          className="grid border-t border-border/60 bg-muted/15 px-4 py-4 sm:px-6"
        >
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
      </div>
      <div
        data-viz-live-only
        data-step-viz-mobile-controls
        style={compact ? { padding: "6px 4px", columnGap: 4 } : undefined}
        className="grid shrink-0 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 border-t border-border/50 bg-muted/10 px-4 py-3 sm:hidden"
      >
        <button
          type="button"
          onClick={() => move(-1)}
          disabled={step === 0}
          style={compact ? { minHeight: 44, padding: "4px 2px" } : undefined}
          className="min-h-11 min-w-0 cursor-pointer rounded-lg border bg-background px-2 py-1.5 text-xs font-bold transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-30"
        >
          ← 이전
        </button>
        <span style={compact ? { paddingInline: 0 } : undefined} className="whitespace-nowrap px-1 text-xs text-muted-foreground tabular-nums">
          <span className="inline-block text-right" style={{ width: `${String(steps.length).length}ch` }}>{step + 1}</span> / {steps.length}
        </span>
        <button
          type="button"
          onClick={() => move(1)}
          disabled={step === steps.length - 1}
          style={compact ? { minHeight: 44, padding: "4px 2px" } : undefined}
          className="min-h-11 min-w-0 cursor-pointer rounded-lg border bg-background px-2 py-1.5 text-xs font-bold transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-30"
        >
          다음 →
        </button>
      </div>
      <div data-viz-live-only className="hidden shrink-0 items-center justify-between gap-3 border-t border-border/50 bg-muted/10 px-6 py-3 sm:flex">
        <button
          type="button"
          onClick={() => move(-1)}
          disabled={step === 0}
          style={compact ? { minHeight: 44 } : undefined}
          className="cursor-pointer rounded-lg border bg-background px-3 py-1.5 text-xs transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-30"
        >
          ← 이전
        </button>
        <span className="text-xs text-muted-foreground tabular-nums">
          <span className="inline-block text-right" style={{ width: `${String(steps.length).length}ch` }}>{step + 1}</span> / {steps.length}
        </span>
        <button
          type="button"
          onClick={() => move(1)}
          disabled={step === steps.length - 1}
          style={compact ? { minHeight: 44 } : undefined}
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
