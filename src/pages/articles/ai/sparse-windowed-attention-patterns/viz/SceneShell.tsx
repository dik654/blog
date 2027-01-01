import type { ReactNode } from "react";
import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";
import "./working.css";

export interface ShellScene {
  label: string;
  summary: string;
  note: string;
}

/** 이 글의 장면형 Viz가 함께 쓰는 틀이다. 그림 부분만 render로 받는다. */
export default function SceneShell({
  worked,
  eyebrow,
  title,
  description,
  note,
  ariaLabel,
  scenes: items,
  render,
}: {
  worked?: "reach" | "cache" | "blocks";
  eyebrow: string;
  title: string;
  description: string;
  note?: string;
  ariaLabel: string;
  scenes: readonly ShellScene[];
  render: (active: number) => ReactNode;
}) {
  const scenes = useAnimatedScenes(items.length, worked ? 5300 : 4200,
    worked ? { loop: false, scenesStacked: true, pauseWithinScene: true } : {});
  const labels = items.map((item) => item.label);

  return (
    <VizFrame eyebrow={eyebrow} title={title} description={description} note={note}
      className={worked && "attention-example viz-room-for-steps"}>
      <div
        id={scenes.playbackId}
        data-attention-example={worked}
        data-attention-running={worked === "blocks" && scenes.inProgress ? true : undefined}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label={ariaLabel}
        onKeyDown={scenes.onKeyDown}
        className="flex min-h-full min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scenes.active}
          className={worked && "attention-amount"}
          scenes={items.map((item) => (
            <div key={item.label} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h4 className="text-base font-bold">{item.label}</h4>
              <span className="font-mono text-sm font-bold text-primary">{item.summary}</span>
            </div>
          ))}
        />
        <div className={worked ? "attention-plot" : "mt-4 min-w-0"} data-viz-playback-stage={worked || undefined}>
          {render(scenes.active)}
        </div>
        <StableSceneStack
          active={scenes.active}
          className={worked ? "attention-comment" : "mt-4"}
          scenes={items.map((item) => (
            <p key={item.label} className="border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground">
              {item.note}
            </p>
          ))}
        />
        <AnimatedSceneControls {...scenes} labels={labels} />
        {(worked === "cache" || worked === "blocks") && (
          <span className="sr-only" role="status" aria-atomic="true">
            {items[scenes.active].summary}. {items[scenes.active].note}
          </span>
        )}
        <StaticSceneList labels={labels} notes={items.map(item => worked ? item.summary + ". " + item.note : item.note)} />
      </div>
    </VizFrame>
  );
}
