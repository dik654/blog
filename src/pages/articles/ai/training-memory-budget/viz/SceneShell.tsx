import { useSyncExternalStore, type ReactNode } from "react";
import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const narrowScreen = "(width < 400px) and (height < 720px)";

function subscribeScreen(notify: () => void) {
  const media = window.matchMedia(narrowScreen);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
}

export interface ShellScene {
  label: string;
  summary: string;
  note: string;
}

/** 장면마다 바뀌는 그림은 render로 받고 제목과 재생 조작부는 같은 자리에 둔다. */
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

  // 좁은 화면에서는 긴 설명과 주석을 그림 아래로 옮겨 도표와 조작부가 겹치지 않게 한다.
  const narrow = useSyncExternalStore(subscribeScreen, () => window.matchMedia(narrowScreen).matches, () => false);

  const figure = (
    <VizFrame
      eyebrow={eyebrow}
      title={title}
      description={narrow ? undefined : description}
      note={narrow ? undefined : note}
      className={narrow ? "mb-4" : undefined}
      canvasClassName={narrow ? "pt-1" : undefined}
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label={ariaLabel}
        onKeyDown={scenes.onKeyDown}
        className="flex min-h-full min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scenes.active}
          scenes={items.map((item) => (
            <div key={item.label} className="flex min-w-0 flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h4 className="text-base font-bold">{item.label}</h4>
              <span className="min-w-0 break-words font-mono text-sm font-bold leading-6 text-primary">{item.summary}</span>
            </div>
          ))}
        />
        <div className={narrow ? "min-w-0" : "mt-4 min-w-0"}>{render(scenes.active)}</div>
        <StableSceneStack
          active={scenes.active}
          className="mt-4"
          scenes={items.map((item) => (
            <p key={item.label} className="min-w-0 break-keep border-l border-primary/50 pl-3 text-sm leading-6 text-muted-foreground [overflow-wrap:anywhere]">
              {item.note}
            </p>
          ))}
        />
        <AnimatedSceneControls {...scenes} labels={labels} />
        <StaticSceneList labels={labels} notes={items.map((item) => item.note)} />
      </div>
    </VizFrame>
  );

  if (!narrow) return figure;
  return (
    <>
      {figure}
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
      {note && <p className="mt-4 border-l border-border pl-4 text-xs leading-5 text-muted-foreground">{note}</p>}
    </>
  );
}
