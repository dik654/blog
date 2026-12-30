import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLayoutEffect, useRef } from "react";

// 작은 그림의 18px 버튼 아이콘과 글 머리의 20px 아이콘 모두 선 굵기를 1.5~1.75px로 유지한다.
const arrowIcon = { size: 18, strokeWidth: 1.5, absoluteStrokeWidth: true, "aria-hidden": true } as const;

export function AnimatedSceneControls({
  labels,
  active,
  playing,
  reducedMotion,
  setActive,
  setPlaying,
  playLabel = "재생",
  controlLabels,
  className = "",
  compact = false,
}: {
  labels: readonly string[];
  active: number;
  playing: boolean;
  reducedMotion: boolean;
  setActive: (value: number) => void;
  setPlaying: (value: boolean) => void;
  playLabel?: string;
  controlLabels?: readonly string[];
  className?: string;
  compact?: boolean;
}) {
  // 마지막 장면 도착이나 동작 줄이기 전환으로 누르던 버튼이 꺼지면 같은 줄에서 초점을 이어 간다.
  const focused = useRef<HTMLButtonElement | null>(null);
  useLayoutEffect(() => {
    const button = focused.current;
    if (!button?.disabled) return;
    focused.current = null;
    const doc = button.ownerDocument;
    if (doc.activeElement !== doc.body && doc.activeElement !== button) return;
    const next = button.parentElement?.querySelector<HTMLButtonElement>(
      'button[data-viz-step]:enabled, button[aria-pressed="true"]',
    );
    next?.focus({ preventScroll: true });
  }, [active, reducedMotion, labels.length]);

  return (
    <div
      data-viz-controls
      onFocus={(event) => {
        if (event.target instanceof HTMLButtonElement) focused.current = event.target;
      }}
      onBlur={(event) => {
        if (event.target instanceof HTMLButtonElement && !event.target.disabled) focused.current = null;
      }}
      data-viz-live-only
      className={`z-20 mt-auto w-full shrink-0 ${compact ? "" : "sm:min-h-[6.75rem] sm:border-t sm:border-border sm:pt-4"} ${className}`}
    >
      <div
        data-viz-mobile-controls
        className={`relative mt-2 min-h-11 items-center justify-end gap-0.5 border-t border-border/45 bg-background pt-1 ${compact ? "flex" : "flex sm:hidden"}`}
      >
        <span className="sr-only" style={{ left: 0, top: 0 }} aria-live="polite">
          {labels.length}개 장면 중 {active + 1}번, {labels[active]}
        </span>
        <button
          type="button"
          data-viz-step
          onClick={() => setActive(active - 1)}
          disabled={active === 0}
          aria-label="이전 장면"
          title="이전 장면"
          className="group flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground focus-visible:bg-muted/60 focus-visible:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary disabled:opacity-20"
        >
          <ChevronLeft {...arrowIcon} />
        </button>
        <button
          type="button"
          disabled={reducedMotion}
          onClick={() => setPlaying(!playing)}
          aria-label={reducedMotion ? `${playLabel} 꺼짐` : playing ? "일시정지" : playLabel}
          title={reducedMotion ? `${playLabel} 꺼짐` : playing ? "일시정지" : playLabel}
          className="flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted/60 hover:text-primary focus-visible:bg-muted/60 focus-visible:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-20"
        >
          {playing ? (
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
              <path d="M7 5h4v14H7zM13 5h4v14h-4z" />
            </svg>
          ) : (
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
              <path d="m8 5 11 7-11 7z" />
            </svg>
          )}
        </button>
        <button
          type="button"
          data-viz-step
          onClick={() => setActive(active + 1)}
          disabled={active === labels.length - 1}
          aria-label="다음 장면"
          title="다음 장면"
          className="flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground focus-visible:bg-muted/60 focus-visible:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary disabled:opacity-20"
        >
          <ChevronRight {...arrowIcon} />
        </button>
      </div>

      <div data-viz-desktop-controls className={`${compact ? "hidden" : "hidden sm:flex"} flex-wrap items-stretch gap-2 pb-1`}>
        {labels.map((label, index) => (
          <button
            key={label}
            type="button"
            aria-pressed={active === index}
            onClick={() => setActive(index)}
            className={`min-h-11 min-w-[6.5rem] flex-1 break-keep border px-3 py-2 text-xs font-bold leading-5 transition-colors ${
              active === index
                ? "border-primary bg-primary/10 text-foreground"
                : "border-border bg-background text-muted-foreground"
            }`}
          >
            {String(index + 1).padStart(2, "0")} · {controlLabels?.[index] ?? label}
          </button>
        ))}
        <button
          type="button"
          disabled={reducedMotion}
          onClick={() => setPlaying(!playing)}
          className="min-h-11 w-[7.75rem] shrink-0 border border-border bg-background px-3 py-2 text-xs font-bold disabled:cursor-not-allowed disabled:text-muted-foreground sm:ml-auto"
        >
          {reducedMotion ? `${playLabel} 꺼짐` : playing ? "일시정지" : playLabel}
        </button>
      </div>
      <p className={`mt-3 text-xs text-muted-foreground ${compact ? "sr-only" : "hidden sm:block"}`}>
        그림에 초점을 둔 뒤 ← →로 이동{!reducedMotion && " · Space로 재생/일시정지"}
      </p>
    </div>
  );
}

export function StaticSceneList({
  labels,
  notes,
}: {
  labels: readonly string[];
  notes: readonly string[];
}) {
  return (
    <ol className="static-reading-only mt-4 divide-y divide-border border-y border-border text-sm leading-6">
      {labels.map((label, index) => (
        <li key={label} className="grid gap-1 py-3 sm:grid-cols-[12rem_minmax(0,1fr)]">
          <strong>{index + 1}. {label}</strong>
          <span className="text-muted-foreground">{notes[index]}</span>
        </li>
      ))}
    </ol>
  );
}
