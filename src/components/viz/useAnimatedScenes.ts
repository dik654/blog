import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { flushSync } from "react-dom";

function isTextEditingTarget(target: EventTarget | null) {
  return (
    target instanceof HTMLInputElement ||
    target instanceof HTMLTextAreaElement ||
    target instanceof HTMLSelectElement ||
    (target instanceof HTMLElement &&
      target.isContentEditable)
  );
}

function isInteractiveTarget(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    Boolean(target.closest('button, a, summary, [role="button"], [role="link"]'))
  );
}

const CONTROLS = "[data-viz-controls]";

function findStableStage(root: HTMLElement | null) {
  if (!root) return null;
  const figure = root.closest("figure");
  const controls = root.querySelector<HTMLElement>(CONTROLS) ?? figure?.querySelector<HTMLElement>(CONTROLS);
  if (!controls) return null;
  return { root, controls };
}

/** 장면 루트가 스스로 스크롤해도 변하지 않는, 루트 내용 기준의 조작부 위치입니다. */
function controlsOffset(root: HTMLElement, controls: HTMLElement) {
  return controls.getBoundingClientRect().top - root.getBoundingClientRect().top + root.scrollTop;
}

/** 현재 장면의 조작부 위치와 장면 높이를, 앞서 예약한 값을 지운 자연 상태로 잽니다. */
function measureNaturalStage(root: HTMLElement, controls: HTMLElement) {
  root.style.minHeight = "";
  controls.style.marginTop = "";
  // sticky가 canvas 끝에 붙들린 위치가 아니라 문서 흐름의 위치를 잽니다.
  controls.style.position = "static";
  const natural = {
    controlsTop: controlsOffset(root, controls),
    height: root.getBoundingClientRect().height,
  };
  controls.style.position = "";
  return natural;
}

// 계산 도중 멈춘 경우에만 그림의 시계도 멈춘다. 단추에 초점을 옮기는 효과와
// 보이지 않는 장면은 건드리지 않는다. 새 장면을 직접 고르면 이전 계산을 끝낸다.
function usePausedEffects(playbackId: string, active: number, paused: boolean) {
  const suspended = useRef<{ step: number; effects: Animation[] } | null>(null);
  useLayoutEffect(() => {
    const saved = suspended.current;
    if (saved && !paused) {
      for (const effect of saved.effects) {
        if (effect.playState !== "paused") continue;
        if (saved.step === active) effect.play();
        else effect.finish();
      }
      suspended.current = null;
    }
    if (!paused || saved) return;
    const root = document.getElementById(playbackId);
    if (!root?.getAnimations) return;
    const effects = root.getAnimations({ subtree: true }).filter(effect => {
      const timing = effect.effect;
      if (effect.playState !== "running" || !(timing instanceof KeyframeEffect)) return false;
      return timing.target && !timing.target.closest("[data-viz-controls], [inert]") &&
        Number.isFinite(timing.getComputedTiming().endTime) && effect.playbackRate !== 0;
    });
    for (const effect of effects) effect.pause();
    suspended.current = { step: active, effects };
  }, [active, paused, playbackId]);
}

export function useAnimatedScenes(
  length: number,
  interval: number | readonly number[] = 2400,
  options: {
    loop?: boolean;
    autoPlay?: boolean;
    keyboardPlayback?: boolean;
    /** 장면 루트에 이미 앵커 id가 있으면 그 id를 넘겨 두 번째 id 없이 재사용합니다. */
    playbackId?: string;
    /** 처음 보일 장면 번호. 생략하면 0입니다(기존 동작). */
    initialActive?: number;
    /** 모든 장면이 같은 격자에 있으면 가장 큰 장면이 높이를 정한다. */
    scenesStacked?: boolean;
    /** 한 장면 안에서 숫자가 이동하는 그림은 남은 시간과 동작을 함께 보존한다. */
    pauseWithinScene?: boolean;
  } = {},
) {
  const {
    loop = true,
    autoPlay = false,
    keyboardPlayback = true,
    scenesStacked = false,
    pauseWithinScene = false,
  } = options;
  const [active, setActiveState] = useState(() =>
    Math.max(0, Math.min(length - 1, options.initialActive ?? 0)),
  );
  // 시간과 진행 막대가 같은 장면을 보도록, 새 장면을 그리는 시점에 재생 시간을 고른다.
  const intervalMs = typeof interval === "number" ? interval : (interval[active] ?? 2400);
  const [playback, setPlayback] = useState<"idle" | "playing" | "paused">(autoPlay ? "playing" : "idle");
  const playing = playback === "playing";
  const paused = playback === "paused";
  const [reducedMotion, setReducedMotion] = useState(false);
  const generatedPlaybackId = useId();
  const playbackId = options.playbackId ?? generatedPlaybackId;
  // 높이를 잴 때만 그림을 바꾼다. 선택한 장면과 조작부의 초점, 안쪽 스크롤은 유지한다.
  const [measuring, setMeasuring] = useState<number | null>(null);
  const reservedRef = useRef({ controlsTop: 0, height: 0 });

  /** 현재 장면이 짧아도 조작부와 frame이 가장 큰 장면의 자리에 머물도록 빈 공간을 예약합니다. */
  const reserveStage = useCallback(() => {
    if (scenesStacked) return;
    const stage = findStableStage(document.getElementById(playbackId));
    if (!stage) return;
    const { root, controls } = stage;
    const natural = measureNaturalStage(root, controls);
    const reserved = reservedRef.current;
    // 동기 측정에 잡히지 않는 장면(exit 애니메이션 뒤 mount 등)을 만나면 기준을 올립니다.
    reserved.controlsTop = Math.max(reserved.controlsTop, natural.controlsTop);
    reserved.height = Math.max(reserved.height, natural.height);
    let remaining = reserved.controlsTop - natural.controlsTop;
    if (remaining > 0.5) {
      let margin = Number.parseFloat(getComputedStyle(controls).marginTop) || 0;
      controls.style.position = "static";
      // margin은 앞 요소의 아래 여백과 상쇄되어 그 값을 넘어야 움직이므로 실제 위치를 보며 맞춥니다.
      for (let attempt = 0; attempt < 8 && Math.abs(remaining) > 0.5; attempt += 1) {
        margin += remaining;
        controls.style.marginTop = `${margin}px`;
        remaining = reserved.controlsTop - controlsOffset(root, controls);
      }
      controls.style.position = "";
    }
    root.style.minHeight = `${reserved.height}px`;
  }, [playbackId, scenesStacked]);

  useLayoutEffect(reserveStage, [active, reserveStage]);

  useEffect(() => {
    // 겹쳐 놓은 장면을 실측하려고 순회하면 독자가 고르지 않은 장면의 링크가 잠깐 활성화된다.
    if (scenesStacked) return;
    const root = document.getElementById(playbackId);
    const stage = findStableStage(root);
    if (!root || !stage || length < 2 || typeof IntersectionObserver === "undefined") return;

    let frame = 0;
    let measured = false;
    let measuredWidth = 0;
    let disposed = false;
    let pointer: number | null = null;
    let deferred = false;
    const measureAllScenes = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (disposed) return;
        // 누르고 있는 동안 높이를 늘리면 손을 뗄 때 버튼이 이미 손가락 밖으로 밀려난다.
        if (pointer !== null) {
          deferred = true;
          return;
        }
        const width = root.getBoundingClientRect().width;
        if (width === 0) return;
        const reserved = { controlsTop: 0, height: 0 };
        // rAF 안의 동기 렌더라 그려지기 전에 원래 장면으로 돌아옵니다.
        for (let scene = 0; scene < length; scene += 1) {
          flushSync(() => setMeasuring(scene));
          const natural = measureNaturalStage(root, stage.controls);
          reserved.controlsTop = Math.max(reserved.controlsTop, natural.controlsTop);
          reserved.height = Math.max(reserved.height, natural.height);
        }
        reservedRef.current = reserved;
        flushSync(() => setMeasuring(null));
        reserveStage();
        measured = true;
        measuredWidth = width;
      });
    };

    // 버튼 밖에서 손을 떼거나 드래그를 취소해도 보류한 측정은 한 번만 다시 한다.
    let press: AbortController | undefined;
    const onPress = (event: PointerEvent) => {
      if (event.button !== 0 || pointer !== null || !(event.target instanceof Element) || !event.target.closest("button")) return;
      pointer = event.pointerId;
      press = new AbortController();
      const release = (end: Event) => {
        if (end instanceof PointerEvent && end.pointerId !== pointer) return;
        press?.abort();
        pointer = null;
        if (deferred) {
          deferred = false;
          measureAllScenes();
        }
      };
      const options = { capture: true, signal: press.signal };
      window.addEventListener("pointerup", release, options);
      window.addEventListener("pointercancel", release, options);
      window.addEventListener("blur", release, { signal: press.signal });
    };
    stage.controls.addEventListener("pointerdown", onPress, true);

    const nearViewport = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        nearViewport.disconnect();
        measureAllScenes();
        void document.fonts?.ready.then(() => {
          if (!disposed) measureAllScenes();
        });
      },
      { rootMargin: "1500px 0px" },
    );
    nearViewport.observe(root);
    const resize = new ResizeObserver(() => {
      if (measured && Math.abs(root.getBoundingClientRect().width - measuredWidth) > 1) measureAllScenes();
    });
    resize.observe(root);
    return () => {
      disposed = true;
      press?.abort();
      stage.controls.removeEventListener("pointerdown", onPress, true);
      cancelAnimationFrame(frame);
      nearViewport.disconnect();
      resize.disconnect();
    };
  }, [length, playbackId, reserveStage, scenesStacked]);

  usePausedEffects(playbackId, active, paused);
  const pause = useCallback(() => {
    setPlayback(state => pauseWithinScene && state !== "idle" ? "paused" : "idle");
  }, [pauseWithinScene]);

  const setPlaying = useCallback((value: boolean) => {
    if (!value) return pause();
    if (!paused && !loop && active >= length - 1) setActiveState(0);
    setPlayback("playing");
  }, [active, length, loop, pause, paused]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setReducedMotion(media.matches);
      if (media.matches) setPlayback("idle");
    };
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!playing || typeof IntersectionObserver === "undefined") return;
    const root = document.getElementById(playbackId);
    if (!root) return;
    // 계산이 화면을 벗어나면 아래의 고정 조작부만 보여도 멈춘다.
    // 시작할 때 다시 관찰해야 이미 가려진 채로 재생을 누른 경우도 잡힌다.
    // 가로 화면에서 display: contents로 나뉜 바깥 틀의 크기는 0이다.
    // 두 선택자를 합치면 문서에서 먼저 나오는 바깥 틀이 잡히므로 실제 계산 칸을 먼저 찾는다.
    const stage = pauseWithinScene
      ? root.querySelector("[data-viz-playback-stage]") ?? root.querySelector("[data-viz-live-only]:not(.sr-only)")
      : null;
    const bar = stage ? document.querySelector("[data-site-header]")?.getBoundingClientRect().bottom ?? 0 : 0;
    const threshold = stage ? 0.05 : 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || entry.intersectionRatio < threshold) pause();
      },
      { threshold, rootMargin: `-${Math.max(0, bar)}px 0px 0px 0px` },
    );
    observer.observe(stage ?? root);
    return () => observer.disconnect();
  }, [pause, pauseWithinScene, playbackId, playing]);

  useEffect(() => {
    const stopWhenHidden = () => {
      if (document.hidden) pause();
    };
    document.addEventListener("visibilitychange", stopWhenHidden);
    return () => document.removeEventListener("visibilitychange", stopWhenHidden);
  }, [pause]);

  const elapsed = useRef({ step: active, ms: 0 });
  useEffect(() => {
    if (paused) return;
    if (!playing || reducedMotion || (!loop && !pauseWithinScene && active >= length - 1)) {
      elapsed.current = { step: active, ms: 0 };
      return;
    }
    const carried = elapsed.current.step === active ? elapsed.current.ms : 0;
    const started = performance.now();
    // 마지막 장면에도 계산이 남아 있으면 그 장면의 시간이 다 지난 뒤에 멈춘다.
    const timer = window.setTimeout(() => {
      if (!loop && active >= length - (pauseWithinScene ? 1 : 2)) {
        setActiveState(length - 1);
        setPlayback("idle");
      } else {
        setActiveState(value => (value + 1) % length);
      }
    }, Math.max(0, intervalMs - carried));
    return () => {
      window.clearTimeout(timer);
      if (pauseWithinScene) elapsed.current = { step: active, ms: carried + performance.now() - started };
    };
  }, [active, intervalMs, length, loop, pauseWithinScene, paused, playing, reducedMotion]);

  useLayoutEffect(() => {
    // 같은 판에서 계산만 진행할 때는 확대하거나 초점을 맞춘 위치에서 다음 값을 비교한다.
    if (scenesStacked && pauseWithinScene) return;
    const sceneRoot = document.getElementById(playbackId);
    const scrollRegion = sceneRoot?.parentElement?.closest("[data-viz-canvas]");
    if (scrollRegion instanceof HTMLElement && scrollRegion !== sceneRoot) {
      scrollRegion.scrollTop = 0;
    }
  }, [active, pauseWithinScene, playbackId, scenesStacked]);

  const setActive = (value: number) => {
    setActiveState(
      loop
        ? (value + length) % length
        : Math.max(0, Math.min(length - 1, value)),
    );
    setPlayback("idle");
  };

  const move = (offset: number) => setActive(active + offset);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (isTextEditingTarget(event.target) || isInteractiveTarget(event.target)) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      move(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      move(-1);
    } else if (event.key === " ") {
      if (!keyboardPlayback) return;
      event.preventDefault();
      if (!reducedMotion) setPlaying(!playing);
    }
  };

  return {
    playbackId,
    active: measuring ?? active,
    controlActive: measuring === null ? undefined : active,
    playing,
    inProgress: playing || paused,
    reducedMotion,
    setActive,
    setPlaying,
    onKeyDown,
  };
}
