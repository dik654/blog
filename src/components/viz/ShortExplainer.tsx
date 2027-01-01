import { Fragment, useEffect, useId, useImperativeHandle, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type FocusEvent, type ReactNode, type Ref } from "react";
import { useParams } from "react-router-dom";
import { useReadingPath } from "./useReadingPath.ts";
import { pulseLegend } from "./short-explainer-legend.ts";
import { motion, useInView } from "framer-motion";
import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import { ARTICLE_HEAD_SCENE_MAX, checkShortExplainer, shortSceneRef } from "./short-explainer-check.ts";
import { SHORT_ARROW, layoutShortScenes, zoomOrigin, type LaidText, type ShortLayout } from "./short-explainer-layout.ts";
import {
  SHORT_VIEW_WIDTH,
  type ShortDiagram,
  type ShortExplainerSpec,
  type ShortPulseKind,
  type ShortScene,
  type ShortTone,
} from "./short-explainer-types.ts";

/**
 * 쇼츠형 설명: 어두운 카드 하나에 위→아래로 주제 태그, 제목, 부제, 진행 막대,
 * 상자와 선으로 된 그림, 결론 한 줄, 각주를 두고 장면을 넘깁니다.
 *
 * - 장면마다 앞 그림에 요소 하나를 더합니다. 확대 장면(diagram.zoom)은 큰 그림의 상자 하나 안으로 들어가며
 *   위쪽에 "모델 › 2층 › 어텐션" 같은 경로를 보입니다.
 * - 움직이는 원과 네모가 가리키는 대상을 각 분야의 용어로 표시한다.
 * - 장면 시간은 narration 길이에 맞춥니다. prefers-reduced-motion이면 자동 재생과 점 이동을 끕니다.
 * - StableSceneStack이 모든 장면을 겹쳐 가장 큰 장면 높이로 고정하므로 넘겨도 카드·버튼이 움직이지 않습니다.
 * - 그림-설명 일치 검사(short-explainer-check.ts)를 개발 모드에서 경고로, 감사 스크립트에서 실패로 돌립니다.
 */

const COLOR = {
  card: "#0b1220",
  cardBorder: "#1e293b",
  text: "#e2e8f0",
  muted: "#94a3b8",
  faint: "#7f91ad",
  line: "#7188a4",
  node: "#111c2e",
  accent: "#fbbf24",
  store: "#34d399",
  warn: "#f87171",
  request: "#f472b6",
  payload: "#38bdf8",
} as const;

const TONE_STROKE: Record<ShortTone, string> = {
  base: "#61728c",
  accent: COLOR.accent,
  store: COLOR.store,
  muted: "#586a83",
  warn: COLOR.warn,
};

const TONE_TEXT: Record<ShortTone, string> = {
  base: COLOR.text,
  accent: COLOR.text,
  store: COLOR.text,
  muted: COLOR.faint,
  warn: COLOR.text,
};

/** 한국어 낭독 속도(초당 약 7자)에 쉬는 시간을 더한 장면 시간. */
function sceneDurationMs(scene: ShortScene) {
  const chars = (scene.narration + scene.takeaway).replace(/\s/g, "").length;
  return Math.min(15000, Math.max(4200, chars * 150 + 1400));
}

function Emphasis({ text, color }: { text: string; color: string }) {
  const parts = text.split("**");
  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <strong key={index} style={{ color }} className="font-black">
            {part}
          </strong>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        ),
      )}
    </>
  );
}

function Pulse({
  kind,
  x1,
  y1,
  x2,
  y2,
  sx,
  sy,
  delay,
  animate,
}: {
  kind: ShortPulseKind;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  /** 움직이지 않을 때의 자리 */
  sx: number;
  sy: number;
  delay: number;
  animate: boolean;
}) {
  const transition = { duration: 1.9, ease: "linear" as const, repeat: Infinity, repeatDelay: 0.35, delay };
  if (kind === "payload") {
    const s = 7;
    if (!animate) {
      return <rect data-se="dot" x={sx - s / 2} y={sy - s / 2} width={s} height={s} rx={1.5} fill={COLOR.payload} />;
    }
    return (
      <motion.rect
        width={s}
        height={s}
        rx={1.5}
        fill={COLOR.payload}
        initial={{ x: x1 - s / 2, y: y1 - s / 2 }}
        animate={{ x: x2 - s / 2, y: y2 - s / 2 }}
        transition={transition}
      />
    );
  }
  if (!animate) {
    return <circle data-se="dot" cx={sx} cy={sy} r={3.4} fill={COLOR.card} stroke={COLOR.request} strokeWidth={1.25} />;
  }
  return (
    <motion.circle
      r={3.4}
      fill={COLOR.card}
      stroke={COLOR.request}
      strokeWidth={1.25}
      initial={{ cx: x1, cy: y1 }}
      animate={{ cx: x2, cy: y2 }}
      transition={transition}
    />
  );
}

function textColor(text: LaidText) {
  if (text.kind === "label") return TONE_TEXT[(text.tone as ShortTone) ?? "base"];
  if (text.kind === "pulse") return text.tone === "payload" ? COLOR.payload : COLOR.request;
  if (text.kind === "mark") {
    if (text.tone === "accent") return COLOR.accent;
    if (text.tone === "store") return COLOR.store;
    if (text.tone === "warn") return COLOR.warn;
  }
  return COLOR.muted;
}

function Diagram({
  diagram,
  layout,
  stageHeight,
  animate,
  active,
  zoomEnter,
  playing,
  pathDuration,
  title,
}: {
  diagram: ShortDiagram;
  layout: ShortLayout;
  stageHeight: number;
  animate: boolean;
  active: boolean;
  /** 앞 장면과 확대 경로가 달라 이번 장면에서 확대해 들어가는가 */
  zoomEnter: boolean;
  playing: boolean;
  pathDuration?: number;
  title: string;
}) {
  const { ref, path } = useReadingPath(diagram, layout, active, animate, playing, pathDuration);
  const markerId = useId().replace(/:/g, "");
  const { view } = layout;
  const zoom = diagram.zoom;
  const { x: originX, y: originY } = zoomOrigin(view, zoom);

  const body: ReactNode = (
    <>
      {layout.lines.map((line, index) => (
        <line
          key={`e${index}`}
          data-se="edge"
          data-from={line.from}
          data-to={line.to}
          x1={line.x1}
          y1={line.y1}
          x2={line.x2}
          y2={line.y2}
          stroke={COLOR.line}
          strokeWidth={1.25}
          strokeDasharray={line.dashed ? "4 3" : undefined}
          markerEnd={line.arrowEnd ? `url(#${markerId})` : undefined}
          markerStart={line.arrowStart ? `url(#${markerId}-s)` : undefined}
        />
      ))}
      {path && animate && layout.lines.map((line, i) => (
        <line key={i} data-trace="" aria-hidden="true" opacity={0}
          x1={line.x1} y1={line.y1} x2={line.x2} y2={line.y2}
          stroke="#edf6ff" strokeWidth={1.25}
          strokeDasharray={Math.hypot(line.x2 - line.x1, line.y2 - line.y1)} />
      ))}
      {layout.nodes.map((node) => {
        const stroke = node.highlighted ? COLOR.accent : TONE_STROKE[node.tone];
        return (
          <rect
            key={node.id}
            data-se="node"
            data-id={node.id}
            x={node.x}
            y={node.y}
            width={node.w}
            height={node.h}
            rx={7}
            fill={node.tone === "muted" ? "#0d1626" : COLOR.node}
            stroke={stroke}
            strokeWidth={node.highlighted ? 1.25 : 1}
          />
        );
      })}
      {/* 계속 강조할 칸은 모서리로, 읽는 중인 칸은 아래 선으로 구별한다. */}
      {layout.nodes.map(node => node.highlighted && (
        <path key={node.id} data-emphasis={node.id} aria-hidden="true"
          d={`M${node.x},${node.y + 7}a7,7 0 0 1 7,-7h2l-9,9Z`}
          fill={COLOR.accent} />
      ))}
      {path && animate && layout.nodes.map(node => (
        <line key={node.id} data-reading={node.id} aria-hidden="true" opacity={0}
          x1={node.x + 10} x2={node.x + node.w - 10}
          y1={node.y + node.h - 3.5} y2={node.y + node.h - 3.5}
          stroke="#edf6ff" strokeWidth={1.25} strokeDasharray={node.w - 20} />
      ))}
      {layout.texts.map((text, index) => (
        <text
          key={`t${index}`}
          data-se={text.kind}
          data-owner={text.owner}
          x={text.x}
          y={text.y}
          textAnchor={text.anchor}
          dominantBaseline="central"
          fontSize={text.size}
          fontWeight={text.bold ? 700 : 400}
          fill={textColor(text)}
        >
          {text.text}
        </text>
      ))}
      {layout.pulses.map((pulse, index) => (
        <Pulse key={`p${index}`} {...pulse} animate={animate && !path && playing} />
      ))}
    </>
  );

  return (
    <svg
      ref={ref}
      viewBox={`${view.x} ${view.y} ${view.w} ${view.h}`}
      role="img"
      aria-label={title}
      data-fit={layout.fit.toFixed(3)}
      data-zoom-from={zoomEnter && zoom?.sourceView ? [originX, originY].join(" ") : undefined}
      className="mx-auto block h-auto w-full max-w-[360px]"
      style={{ aspectRatio: `${SHORT_VIEW_WIDTH} / ${stageHeight}` }}
    >
      <defs>
        <marker id={markerId} viewBox="0 0 10 10" refX={10} refY={5} markerWidth={SHORT_ARROW} markerHeight={SHORT_ARROW} markerUnits="userSpaceOnUse" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill={COLOR.line} />
        </marker>
        <marker id={`${markerId}-s`} viewBox="0 0 10 10" refX={0} refY={5} markerWidth={SHORT_ARROW} markerHeight={SHORT_ARROW} markerUnits="userSpaceOnUse" orient="auto">
          <path d="M10,0 L0,5 L10,10 z" fill={COLOR.line} />
        </marker>
      </defs>
      {zoom && zoomEnter && animate && active ? (
        <motion.g
          initial={{ scale: 0.35, opacity: 0, x: originX - (view.x + view.w / 2), y: originY - (view.y + view.h / 2) }}
          animate={{ scale: 1, opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          {body}
        </motion.g>
      ) : (
        body
      )}
    </svg>
  );
}

function Legend({ kinds }: { kinds: ReadonlySet<ShortPulseKind> }) {
  const { category } = useParams();
  const labels = pulseLegend(category);
  return (
    <div data-se-text="small" className="flex min-h-5 flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[14px]" style={{ color: COLOR.muted }}>
      {kinds.has("request") && (
        <span className="inline-flex items-center gap-1.5">
          <svg aria-hidden="true" viewBox="0 0 10 10" className="h-2.5 w-2.5">
            <circle cx={5} cy={5} r={3.6} fill="none" stroke={COLOR.request} strokeWidth={1.25} />
          </svg>
          {labels.request}
        </span>
      )}
      {kinds.has("payload") && (
        <span className="inline-flex items-center gap-1.5">
          <svg aria-hidden="true" viewBox="0 0 10 10" className="h-2.5 w-2.5">
            <rect x={1.5} y={1.5} width={7} height={7} rx={1.5} fill={COLOR.payload} />
          </svg>
          {labels.payload}
        </span>
      )}
    </div>
  );
}

function SceneCard({
  spec,
  layout,
  stageHeight,
  scene,
  index,
  animate,
  active,
  playing,
  pathDuration,
  legendKinds,
  hasZoom,
  zoomEnter,
  articleHead,
  bookIntro,
}: {
  articleHead: boolean;
  bookIntro: boolean;
  layout: ShortLayout;
  stageHeight: number;
  zoomEnter: boolean;
  spec: ShortExplainerSpec;
  scene: ShortScene;
  index: number;
  animate: boolean;
  active: boolean;
  playing: boolean;
  pathDuration?: number;
  legendKinds: ReadonlySet<ShortPulseKind>;
  hasZoom: boolean;
}) {
  const zoom = scene.diagram.zoom;
  const diagram = (
    <Diagram
      diagram={scene.diagram}
      layout={layout}
      stageHeight={stageHeight}
      animate={animate}
      active={active}
      playing={playing}
      pathDuration={pathDuration}
      zoomEnter={zoomEnter}
      title={`${spec.question} — 장면 ${index + 1}: ${scene.title}`}
    />
  );
  return (
    <div
      data-article-scene={articleHead ? "" : undefined}
      data-section-scene={!articleHead ? "" : undefined}
      data-book-intro={bookIntro ? "" : undefined}
      className={articleHead
        ? "flex min-w-0 flex-col gap-2 @min-[540px]:grid @min-[540px]:grid-cols-[minmax(288px,55%)_minmax(0,1fr)] @min-[540px]:gap-x-5"
        : "flex min-w-0 flex-col gap-2.5 sm:gap-3"}
    >
      {diagram}
      <div className={articleHead ? "flex min-w-0 max-w-full flex-col gap-2 self-center @min-[540px]:gap-3" : "contents"}>
        <div className={!articleHead ? "order-first" : undefined}>
          <p data-se-text="title" className="text-[20px] font-black leading-7" style={{ color: COLOR.text }}>
            {scene.title}
          </p>
          <p data-se-text="subtitle" className="mt-1 text-[15px] leading-[1.45]" style={{ color: COLOR.muted }}>
            {scene.subtitle}
          </p>
        </div>
        {hasZoom && (
          <p data-se-text="small" className={`${articleHead ? "" : "order-first "}flex min-h-5 flex-wrap items-center gap-1 text-[14px] font-bold`} aria-label={zoom ? `확대 위치: ${zoom.path.join(" 안의 ")}` : undefined}>
            {zoom ? (
              <>
                <span style={{ color: COLOR.accent }}>확대</span>
                {zoom.path.map((step, i) => (
                  <Fragment key={step}>
                    <span style={{ color: i === zoom.path.length - 1 ? COLOR.text : COLOR.muted }}>{step}</span>
                    {i < zoom.path.length - 1 && <span style={{ color: COLOR.faint }}>›</span>}
                  </Fragment>
                ))}
              </>
            ) : (
              <span style={{ color: COLOR.faint }}>전체 그림</span>
            )}
          </p>
        )}
        {legendKinds.size > 0 && <Legend kinds={legendKinds} />}
        <p
          data-se-text="takeaway"
          className="rounded-lg border px-3 py-2 text-[17px] font-bold leading-[1.5]"
          style={{ borderColor: "#78350f", backgroundColor: "#1a1408", color: COLOR.text }}
        >
          <Emphasis text={scene.takeaway} color={COLOR.accent} />
        </p>
        {scene.footnote && (
          <p data-se-text="small" className="text-[14px] leading-5" style={{ color: COLOR.faint }}>
            {scene.footnote}
          </p>
        )}
      </div>
    </div>
  );
}

/** 클립보드 복사. 권한이 없거나 오래된 브라우저면 숨긴 textarea로 한 번 더 시도합니다. */
async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      area.remove();
      return ok;
    } catch {
      return false;
    }
  }
}

/**
 * 장면 참조 코드(S-<spec id>-<장면 번호>). 탭하면 "[쇼츠 코드] 장면 제목" 한 줄을 복사해
 * 대화에서 "이 장면을 더 쉽게 그려줘"처럼 장면을 바로 지목할 수 있게 합니다.
 * "복사됨"은 칩 아래에 겹쳐 띄우므로 칩 폭과 카드 높이가 변하지 않습니다.
 */
function SceneRefChip({ refCode, copyLine, children }: {
  refCode: string;
  copyLine: string;
  children: ReactNode;
}) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  return (
    <span className="relative inline-flex min-w-0">
      <button
        type="button"
        data-scene-ref={refCode}
        title={`이 장면 참조 복사: ${copyLine}`}
        aria-label={`장면 참조 코드 ${refCode} 복사`}
        onClick={async (event) => {
          event.stopPropagation();
          const ok = await copyText(copyLine);
          setState(ok ? "copied" : "failed");
          window.clearTimeout(timer.current);
          timer.current = window.setTimeout(() => setState("idle"), 1600);
        }}
        data-se-text="small"
        className="min-h-11 min-w-11 whitespace-normal rounded-md border px-2 text-[14px] font-semibold leading-[1.2] tabular-nums [overflow-wrap:anywhere]"
        style={{
          borderColor: "#1e293b",
          color: COLOR.muted,
        }}
      >
        {children}
      </button>
      <span
        role="status"
        aria-live="polite"
        className={`pointer-events-none absolute right-0 top-full z-10 mt-1 whitespace-nowrap rounded-md px-2 py-1 text-[14px] font-bold transition-opacity ${state === "idle" ? "opacity-0" : "opacity-100"}`}
        style={{ backgroundColor: "#1e293b", color: state === "failed" ? COLOR.warn : COLOR.store }}
      >
        {state === "failed" ? "복사 실패" : state === "copied" ? "복사됨" : ""}
      </span>
    </span>
  );
}

function zoomKey(scene: ShortScene) {
  return scene.diagram.zoom?.path.join("/") ?? "";
}

function useSpeech(enabled: boolean, text: string) {
  useEffect(() => {
    if (!enabled) return;
    try {
      const synth = window.speechSynthesis;
      synth.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "ko-KR";
      utterance.rate = 1.05;
      synth.speak(utterance);
    } catch {
      // 음성 합성이 없거나 막힌 브라우저에서는 조용히 넘어갑니다.
    }
    return () => {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // 위와 같음
      }
    };
  }, [enabled, text]);
}

// 짧은 화면에서 브라우저가 탭으로 찾은 버튼만 드러내면 그림 첫 줄이
// 고정 머리글 뒤에 숨는다. 조작부가 보이는 범위에서 앞부분을 함께 드러낸다.
function showKeyboardScene({ currentTarget, target }: FocusEvent<HTMLDivElement>) {
  if (target !== currentTarget && !target.closest("[data-viz-mobile-controls]")) return;
  requestAnimationFrame(() => {
    if (!target.matches(":focus-visible")) return;
    const controls = currentTarget.querySelector("[data-viz-mobile-controls]");
    if (!controls?.getClientRects().length) return;
    const image = currentTarget.querySelector('.article-scenes > :not([inert]) svg[role="img"]');
    if (!image) return;
    const header = document.querySelector("#root header")?.getBoundingClientRect().bottom ?? 0;
    if (currentTarget.hasAttribute("data-section-player")) {
      // Safari가 Tab으로 버튼만 가운데에 놓으면 그 아래 결론이 잘린다.
      // 모두 들어가는 경우에는 필요한 만큼만, 더 길면 그림 시작까지만 내린다.
      const group = currentTarget.getBoundingClientRect();
      const down = Math.min(group.top - header - 2, group.bottom - window.innerHeight);
      if (down > 0.5) {
        window.scrollBy({ top: Math.ceil(down), behavior: "instant" });
        return;
      }
    }
    if (currentTarget.getBoundingClientRect().top >= header) return;
    const room = window.innerHeight - controls.getBoundingClientRect().bottom;
    if (room <= 0) return;

    // 글 처음부터 조작부까지 한 화면에 담을 수 있으면 제목과 위치도 함께 보여 준다.
    if (window.scrollY <= room) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    // 화면이 짧을수록 위치, 질문, 그림 순으로 시작점을 낮춘다.
    const position = currentTarget.closest("[data-article-head], [data-book-position]");
    for (const start of [position, currentTarget, image]) {
      if (!start) continue;
      const distance = Math.ceil(header + 2 - start.getBoundingClientRect().top);
      if (distance > room) continue;
      if (distance > 0) window.scrollBy({ top: -distance, behavior: "instant" });
      return;
    }
  });
}

// 절마다 창 크기를 구독하지 않는다. 글 첫 화면의 그림만 짧은 가로 화면에 맞춘다.
const shortLandscapeQuery = "screen and (orientation: landscape) and (35rem <= width < 64rem) and (height < 22rem)";
const regularSize = () => false;
const isShortLandscape = () => window.matchMedia(shortLandscapeQuery).matches;
const skipScreen = () => () => {};

function watchLandscape(notify: () => void) {
  const media = window.matchMedia(shortLandscapeQuery);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
}

export type ShortExplainerPlayback = { pause: () => void; select: (index: number) => void };

export default function ShortExplainer({
  spec,
  autoPlay = true,
  articleHead = false,
  showZoomPath = !articleHead,
  initialScene = 0,
  playbackRef,
  bookTargets,
  onSceneChange,
}: {
  spec: ShortExplainerSpec;
  /** 처음 화면에 들어올 때 한 번 자동 재생할지 */
  autoPlay?: boolean;
  /** 글 머리에서는 모든 장면의 그림이 같은 높이에서 시작하도록 질문과 그림을 먼저 둔다. */
  articleHead?: boolean;
  /** 글 머리는 위의 위치 띠를 쓰고, 목차 그림은 펼친 권·부·장의 경로를 남긴다. */
  showZoomPath?: boolean;
  /** 처음 보일 장면 번호(생략하면 첫 장면). 책 목차의 "지금 위치"가 쓴다. */
  initialScene?: number;
  /** 절로 가는 버튼이 가리키는 장면을 독자가 누르기 전에 바꾸지 않는다. */
  playbackRef?: Ref<ShortExplainerPlayback>;
  /** 좁은 화면의 목차는 장면 그림과 설명 사이에 다음 단계 링크를 배치한다. */
  bookTargets?: { links: ReactNode; hasTarget: boolean[] };
  /** 보이는 장면이 바뀔 때 부르는 알림. 카드 밖에서 장면마다 다른 줄(예: 이 장면의 글 링크)을 그릴 때 쓴다. */
  onSceneChange?: (index: number) => void;
}) {
  const articlePlayer = articleHead && !showZoomPath;
  const sectionPlayer = !articleHead && bookTargets == null;
  // 장 그림을 글 머리에 펼친 경우에만 번호가 참조 단추와 같은 줄에 있다.
  const positionPlayer = articleHead && showZoomPath && bookTargets == null;
  const inlineControls = !positionPlayer;
  const opening = articlePlayer || positionPlayer;
  const shortLandscape = useSyncExternalStore(
    opening ? watchLandscape : skipScreen,
    opening ? isShortLandscape : regularSize,
    regularSize,
  );
  const { layouts, height } = useMemo(
    () => layoutShortScenes(spec.scenes.map((item) => item.diagram), articlePlayer, shortLandscape),
    [spec.scenes, articlePlayer, shortLandscape],
  );
  const durations = spec.scenes.map(sceneDurationMs);
  const scene = useAnimatedScenes(spec.scenes.length, durations, { loop: false, initialActive: initialScene, scenesStacked: true });
  const { active, playing, reducedMotion, setPlaying, setActive } = scene;
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { amount: 0.2 });
  const startedRef = useRef(false);
  useImperativeHandle(playbackRef, () => ({
    pause() {
      startedRef.current = true;
      setPlaying(false);
    },
    select: setActive,
  }), [setPlaying, setActive]);
  const [speak, setSpeak] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);

  useLayoutEffect(() => {
    onSceneChange?.(active);
    // 알림 함수가 매번 새로 만들어져도 장면이 바뀔 때만 부른다.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  useEffect(() => {
    setSpeechSupported(typeof window !== "undefined" && "speechSynthesis" in window);
  }, []);

  useEffect(() => {
    if (!import.meta.env.DEV) return;
    for (const issue of checkShortExplainer(spec, articleHead ? { maxScenes: ARTICLE_HEAD_SCENE_MAX } : {})) {
      console.warn(`[ShortExplainer ${spec.id}] 장면 ${issue.scene}: ${issue.message}`);
    }
  }, [spec, articleHead]);

  // 처음 나타날 때 동작 줄이기가 켜져 있었다면 설정을 바꿔도 직접 재생할 때까지 기다린다.
  useEffect(() => {
    if (!autoPlay || startedRef.current || !inView) return;
    startedRef.current = true;
    if (!reducedMotion) setPlaying(true);
  }, [autoPlay, inView, reducedMotion, setPlaying]);

  useSpeech(speak && speechSupported, spec.scenes[active].narration);

  const animate = inView && !reducedMotion;
  const refCode = shortSceneRef(spec.id, active);
  // Linux에서 같은 자릿수인 1과 2도 폭이 달라질 수 있다. 두 곳에서 쓸 번호의 폭을
  // 마지막 번호의 자릿수로 고정해 1→2와 9→10 모두에서 도구 줄이 접히지 않게 한다.
  const ordinal = (
    <span className="inline-block text-right font-mono" style={{ width: `${String(spec.scenes.length).length}ch` }}>
      {active + 1}
    </span>
  );
  const labels = spec.scenes.map((s) => s.label);
  const legendKinds = new Set<ShortPulseKind>(spec.scenes.flatMap((s) => (s.diagram.pulses ?? []).map((p) => p.kind)));
  const hasZoom = showZoomPath && spec.scenes.some((s) => s.diagram.zoom);
  const notes = spec.scenes.map(
    (s) => `${s.title} — ${s.narration} 결론: ${s.takeaway.replace(/\*\*/g, "")}`,
  );

  const speechButton = (
    <button
      type="button"
      disabled={!speechSupported}
      aria-pressed={speak}
      data-speech-toggle
      onClick={() => setSpeak((value) => !value)}
      data-se-text="small"
      className="h-11 shrink-0 whitespace-nowrap rounded-full border px-3 text-[14px] font-bold disabled:opacity-40"
      style={{ borderColor: speak ? COLOR.accent : "#334155", color: speak ? COLOR.accent : COLOR.muted }}
    >
      {speak ? "읽기 끄기" : "읽어 주기"}
    </button>
  );
  const count = (
    <span data-scene-count data-se-text="small" className="shrink-0 whitespace-nowrap text-[14px] tabular-nums" style={{ color: COLOR.faint }}>
      {ordinal}/{spec.scenes.length}
    </span>
  );
  const toolbar = (
    <div data-section-tools={sectionPlayer ? "" : undefined} className="flex min-w-0 flex-wrap items-center justify-between gap-x-2 gap-y-1">
      {articleHead ? speechButton : (
        <span
          data-se-text="small"
          className="min-w-0 rounded-full border px-2.5 py-0.5 text-[14px] font-bold"
          style={{ borderColor: "#334155", color: COLOR.accent }}
        >
          {spec.tag}
        </span>
      )}
      {/* 긴 참조 코드는 버튼 안에서 줄을 바꾸고 쪽수의 폭은 유지한다. */}
      <div className="ml-auto flex min-w-0 max-w-full items-center gap-1.5">
        <SceneRefChip refCode={refCode} copyLine={`[쇼츠 ${refCode}] ${spec.scenes[active].title}`}>
          {refCode.slice(0, refCode.lastIndexOf("-") + 1)}{ordinal}
        </SceneRefChip>
        {!inlineControls && count}
      </div>
    </div>
  );

  const question = (
    <div data-section-question={sectionPlayer ? "" : undefined} className="flex min-w-0 items-start justify-between gap-2">
      <p
        data-se-text="small"
        className={articleHead ? "min-w-0 text-base font-bold leading-6" : "min-w-0 text-[14px] leading-5"}
        style={{ color: articleHead ? COLOR.text : COLOR.muted }}
      >
        {!articleHead && "Q. "}{spec.question}
      </p>
      {!articleHead && speechButton}
    </div>
  );
  const controls = <AnimatedSceneControls {...scene} labels={labels} />;

  return (
    <figure data-viz="short-explainer" data-short-id={spec.id} data-viz-name={spec.question} className="not-prose my-10 min-w-0">
      <div data-viz-canvas className={articleHead ? "min-w-0" : "min-w-0 overflow-hidden rounded-xl border border-border/70 bg-muted/15 p-1 sm:px-5 sm:py-3"}>
        <div
          ref={rootRef}
          data-article-player={articlePlayer ? "" : undefined}
          data-position-player={positionPlayer ? "" : undefined}
          data-section-player={sectionPlayer ? "" : undefined}
          data-inline-controls={inlineControls ? "" : undefined}
          data-book-player={bookTargets != null ? "" : undefined}
          id={scene.playbackId}
          role="group"
          tabIndex={0}
          onFocus={articlePlayer || positionPlayer || sectionPlayer ? showKeyboardScene : undefined}
          onKeyDown={scene.onKeyDown}
          aria-label={`쇼츠형 설명: ${spec.question}`}
          className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
        >
          <div
            data-viz-live-only
            className={articleHead ? "flex min-w-0 flex-col gap-2 rounded-lg border p-2.5 sm:p-4" : "flex min-w-0 flex-col gap-2.5 rounded-xl border p-2.5 sm:gap-3 sm:p-5"}
            style={{ backgroundColor: COLOR.card, borderColor: COLOR.cardBorder }}
          >
            {!sectionPlayer && !articleHead && toolbar}
            {!sectionPlayer && question}
            <div data-article-progress="" className="flex items-center gap-1">
              {inlineControls && count}
              {spec.scenes.map((_, i) => (
                <div key={i} className="h-1 flex-1 overflow-hidden rounded-full" style={{ backgroundColor: "#1e293b" }}>
                  {i < active && <div className="h-full w-full" style={{ backgroundColor: COLOR.accent }} />}
                  {i === active &&
                    (playing && !reducedMotion ? (
                      <motion.div
                        key={`run-${active}`}
                        className="h-full"
                        style={{ backgroundColor: COLOR.accent }}
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: durations[active] / 1000, ease: "linear" }}
                      />
                    ) : (
                      <div className="h-full w-full" style={{ backgroundColor: COLOR.accent, opacity: 0.7 }} />
                    ))}
                </div>
              ))}
            </div>
            <StableSceneStack
              className={articleHead ? "@container article-scenes" : "article-scenes"}
              active={active}
              scenes={spec.scenes.map((s, i) => (
                <SceneCard
                  key={s.label}
                  spec={spec}
                  scene={s}
                  layout={layouts[i]}
                  stageHeight={height}
                  index={i}
                  active={i === active}
                  animate={animate && i === active}
                  playing={playing && i === active}
                  pathDuration={articlePlayer ? durations[i] : undefined}
                  legendKinds={legendKinds}
                  hasZoom={hasZoom}
                  articleHead={articleHead}
                  bookIntro={bookTargets?.hasTarget[i] === false}
                  zoomEnter={Boolean(s.diagram.zoom) && (i === 0 || zoomKey(spec.scenes[i - 1]) !== zoomKey(s))}
                />
              ))}
            />
            {/* 절의 제목이 먼저 질문을 던진다. 그림 다음에 보이는 단추부터 Tab으로도 이동한다. */}
            {sectionPlayer && controls}
            {sectionPlayer && question}
            {(sectionPlayer || articleHead) && toolbar}
          </div>
          {!sectionPlayer && controls}
          {bookTargets?.links}
          <StaticSceneList labels={labels} notes={notes} />
        </div>
      </div>
    </figure>
  );
}
