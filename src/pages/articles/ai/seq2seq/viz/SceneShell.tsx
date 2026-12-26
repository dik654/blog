import type { ReactNode } from "react";
import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

export interface ShellScene {
  label: string;
  summary: string;
  note: string;
}

/** 이 글에서 각 장면과 재생 버튼을 함께 표시한다. */
export default function SceneShell({
  eyebrow,
  title,
  description,
  note,
  ariaLabel,
  scenes: items,
  render,
}: {
  eyebrow: string;
  title: string;
  description: string;
  note?: string;
  ariaLabel: string;
  scenes: readonly ShellScene[];
  render: (active: number) => ReactNode;
}) {
  const scenes = useAnimatedScenes(items.length, 4200);
  const labels = items.map((item) => item.label);

  return (
    <VizFrame eyebrow={eyebrow} title={title} description={description} note={note}>
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label={ariaLabel}
        onKeyDown={scenes.onKeyDown}
        className="flex min-h-full min-w-0 flex-col break-keep [overflow-wrap:anywhere] outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scenes.active}
          scenes={items.map((item) => (
            <div key={item.label} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h4 className="text-base font-bold">{item.label}</h4>
              <span className="text-sm font-bold text-primary">{item.summary}</span>
            </div>
          ))}
        />
        <div className="mt-4 min-w-0">{render(scenes.active)}</div>
        <StableSceneStack
          active={scenes.active}
          className="mt-4"
          scenes={items.map((item) => (
            <p key={item.label} className="border-l border-primary/50 pl-3 text-sm leading-6 sm:pl-4 sm:leading-7 text-muted-foreground">
              {item.note}
            </p>
          ))}
        />
        <AnimatedSceneControls {...scenes} labels={labels} />
        <StaticSceneList labels={labels} notes={items.map((item) => item.note)} />
      </div>
    </VizFrame>
  );
}

interface TraceStep extends ShellScene {
  from: string;
  to: string;
  result: string;
}

/** 현재 입력과 그 결과를 나란히 놓고 한 번에 한 행씩 따라간다. */
export function SequenceTrace({
  eyebrow, title, description, captions, steps,
}: {
  eyebrow: string;
  title: string;
  description: string;
  captions: readonly [string, string];
  steps: readonly TraceStep[];
}) {
  return (
    <SceneShell
      eyebrow={eyebrow}
      title={title}
      description={description}
      ariaLabel={title}
      scenes={steps}
      render={(active) => (
        <div className="mx-auto max-w-lg space-y-2 text-center text-sm">
          <div className="grid grid-cols-[minmax(0,1fr)_1.5rem_minmax(0,1fr)] px-1 text-muted-foreground">
            <span>{captions[0]}</span><span /><span>{captions[1]}</span>
          </div>
          {steps.map(({ label, from, to, result }, index) => (
            <div
              key={label}
              aria-current={active === index ? "step" : undefined}
              className={`grid grid-cols-[minmax(0,1fr)_1.5rem_minmax(0,1fr)] items-center gap-y-1 rounded-lg border px-1 py-2 ${active === index ? "border-primary bg-primary/5" : "border-border"}`}
            >
              <strong>{from}</strong>
              <span aria-hidden className={index === active ? "text-primary" : "text-muted-foreground"}>→</span>
              <strong className={index === active ? "text-primary" : ""}>{to}</strong>
              <span className="col-span-3 text-sm text-muted-foreground">{result}</span>
            </div>
          ))}
        </div>
      )}
    />
  );
}
