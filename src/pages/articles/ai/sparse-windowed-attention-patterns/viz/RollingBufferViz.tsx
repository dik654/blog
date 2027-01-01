import { useLayoutEffect, useRef } from "react";
import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";
import "./RollingBufferViz.css";

// #window. 현재 토큰까지 W개다. 한 칸에는 같은 위치의 키와 값을 함께 쓴다.
const W = 4;
const notes = [
  "토큰 0의 키와 값을 0번 칸에 쓴다. 아직 한 개만 읽는다.",
  "1번 칸을 채운다. 토큰 0부터 현재 토큰 1까지 읽는다.",
  "2번 칸을 채운다. 마지막 칸은 아직 비어 있다.",
  "3번 칸까지 쓰면 네 칸이 찬다. 다음에는 0번 칸으로 돌아간다.",
  "토큰 4가 0번 칸을 덮어쓴다. 다른 세 칸은 그대로다.",
  "1번 칸에 토큰 1 대신 5를 쓴다. 이제 토큰 2부터 읽는다.",
  "2번 칸에 6을 쓴다. 시간순으로 읽으려면 토큰 3이 든 3번 칸에서 시작한다.",
];

function writes() {
  const slots: (number | null)[] = Array(W).fill(null);
  return notes.map((note, i) => {
    const index = i % W;
    slots[index] = i;
    const valid = Math.min(i + 1, W);
    const read = Array.from({ length: valid }, (_, offset) => {
      const slot = (i - valid + 1 + offset) % W;
      return { slot, token: slots[slot] };
    });
    return { i, index, valid, stored: [...slots], read, note };
  });
}

const steps = writes();
const labels = steps.map(({ i }) => `토큰 ${i}`);
const controlLabels = steps.map(({ i }) => `i=${i}`);
const readings = steps.map(({ i, index, valid, note, stored, read }) => [
  `${i} mod ${W} = ${index}. ${note}`,
  `0번부터 3번까지 칸의 상태는 차례로 ${stored.map(n => n ?? "빈칸").join(", ")}이다.`,
  `읽는 수는 min(${i} + 1, ${W}) = ${valid}개다.`,
  `칸 번호 ${read.map(pair => pair.slot).join(", ")} 순으로 읽으면 시간순 토큰 번호는 ${read.map(pair => pair.token).join(", ")}이다.`,
].join(" "));

/** 연속해서 앞으로 갈 때만 한 칸을 덮는다. 이전·건너뛰기는 선택한 시점의 표를 바로 보여 준다. */
function useWriteMotion(i: number, inProgress: boolean, reduced: boolean) {
  const stage = useRef<HTMLDivElement>(null);
  const previous = useRef({ i, inProgress });
  useLayoutEffect(() => {
    const root = stage.current;
    const was = previous.current;
    previous.current = { i, inProgress };
    if (!root?.animate || reduced || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const forward = i === was.i + 1 || (i === 0 && was.i === steps.length - 1 && inProgress);
    // 재생을 누른 칸에 이미 적힌 값은 지우지 않고 읽는 순서만 다시 짚는다.
    if (!forward && !(inProgress && !was.inProgress && i === was.i)) return;

    const effects: Animation[] = [];
    const pace = inProgress ? 1 : .5;
    const run = (selector: string, frames: Keyframe[], delay: number, duration: number) => {
      root.querySelectorAll<HTMLElement | SVGElement>(selector).forEach(node => {
        effects.push(node.animate(frames, { delay: delay * pace, duration: duration * pace, fill: "backwards", easing: "ease-out" }));
      });
    };
    const appear = [{ opacity: 0 }, { opacity: 1 }];
    const enter = [{ opacity: 0, transform: "translateY(-.35em)" }, { opacity: 1, transform: "none" }];
    if (forward) {
      run("[data-incoming]", enter, 0, 250);
      run("[data-remainder]", appear, 230, 230);
      run("[data-route]", [{ clipPath: "inset(0 0 100%)" }, { clipPath: "inset(0)" }], 440, 390);
      run("[data-tip]", appear, 770, 100);
      run("[data-before]", [{ visibility: "visible", opacity: 1 }, { visibility: "visible", opacity: 0 }], 860, 140);
      run("[data-cross]", appear, 940, 180);
      run("[data-write]", enter, 1000, 300);
      run("[data-result]", appear, 1230, 240);
    }
    // 아래 줄의 숫자는 읽는 순서다. 저장된 키와 값은 제자리에 남아 있다.
    for (const [order, pair] of steps[i].read.entries()) {
      const start = (forward ? 1430 : 480) + order * 480;
      const target = `[data-read="${pair.slot}"]`;
      if (forward && (i >= W || pair.token === i)) run(target, appear, start + 130, 200);
      run(`[data-store="${pair.slot}"], ${target}`, [
        { backgroundColor: "transparent" },
        { backgroundColor: "#aed8ff", offset: .2 },
        { backgroundColor: "#aed8ff", offset: .76 },
        { backgroundColor: "transparent" },
      ], start, 480);
    }
    return () => effects.forEach(effect => effect.cancel());
  }, [i, inProgress, reduced]);
  return stage;
}

function Board({ i }: { i: number }) {
  const { index, valid, stored, read } = steps[i];
  const before = steps[i - 1];
  // 같은 폭에 위쪽은 일곱 칸, 아래쪽은 네 칸을 둔다. 두 줄의 칸 중심을 잇는다.
  const from = (i + .5) * 280 / steps.length;
  const to = (index + .5) * 280 / W;
  return (
    <div data-viz-playback-stage className="rb-board" role="img"
      aria-label={`저장 순서는 ${stored.map(n => n ?? "빈칸").join(", ")}. 시간순으로 읽은 토큰은 ${read.map(pair => pair.token).join(", ")}.`}>
      <div className="rb-row">
        <span>도착순</span>
        <div className="rb-stream">
          {steps.map(({ i: n }) => (
            <b key={n} data-incoming={n === i || undefined} data-expired={n <= i - valid || undefined}>
              {n <= i ? n : "·"}
              {n <= i - valid && <i data-cross={n === i - W || undefined} />}
            </b>
          ))}
        </div>
      </div>
      <div className="rb-row">
        <svg data-route className="rb-wire" viewBox="0 0 280 22" preserveAspectRatio="none">
          <path d={`M${from} 0 V3 L${to} 15 V20`} />
          <path data-tip d={`M${to - 5} 15 L${to} 20 L${to + 5} 15`} />
        </svg>
      </div>
      <div className="rb-row">
        <span>저장 칸</span>
        {stored.map((token, slot) => (
          <div key={slot} className="rb-cell" data-store={slot} data-empty={token === null || undefined} data-target={slot === index || undefined}>
            <span>{slot}번</span>
            <b>
              {slot === index && <span data-before>{before?.stored[slot] ?? "빈칸"}</span>}
              <span data-write={slot === index || undefined}>{token ?? "빈칸"}</span>
            </b>
          </div>
        ))}
        <span>토큰</span>
      </div>
      <div className="rb-row rb-reading">
        <span>읽는 칸</span>
        {stored.map((_, order) => {
          const pair = read[order];
          const old = before?.read[order];
          return (
            <div key={order} className="rb-cell" data-empty={!pair || undefined}>
              {old && old.slot !== pair?.slot && (
                <div data-before><span>{old.slot}번</span><b>{old.token}</b></div>
              )}
              <div data-read={pair?.slot}>
                <span>{pair ? `${pair.slot}번` : "·"}</span>
                <b>{pair?.token ?? "·"}</b>
              </div>
            </div>
          );
        })}
        <span>시간순</span>
      </div>
    </div>
  );
}

export default function RollingBufferViz() {
  const scenes = useAnimatedScenes(steps.length, 5100, { loop: false, scenesStacked: true, pauseWithinScene: true });
  const { active, inProgress, reducedMotion } = scenes;
  const { i, index, valid } = steps[active];
  const stage = useWriteMotion(active, inProgress, reducedMotion);

  return (
    <VizFrame
      eyebrow="순환 버퍼"
      title="네 칸이 차면 어디에 쓸까?"
      description="한 칸에 토큰 하나의 키와 값(K·V)을 넣는다. 4,096칸을 4칸으로 줄인 예다(가정). 현재 토큰을 포함해 최근 네 개까지만 읽는다."
      className="rolling-buffer viz-room-for-steps" canvasClassName="px-3 pt-2 sm:px-5"
    >
      <div id={scenes.playbackId} data-viz-canvas tabIndex={0} role="group"
        aria-label="순환 버퍼 네 칸에 토큰 0부터 6까지 차례로 쓰고 시간순으로 읽는 과정"
        onKeyDown={scenes.onKeyDown} className="rb-stage focus-visible:outline-2 focus-visible:outline-ring">
        <div data-viz-live-only className="rb-live" ref={stage}>
          <div className="rb-heading" aria-hidden="true">
            <strong>새 토큰 {i}</strong>
            <span>{i} mod {W} <b data-remainder>= {index}</b></span>
          </div>
          <Board i={i} />
          <div className="rb-explain" aria-hidden="true">
            <div className="rb-count">읽는 수 <b>min({i} + 1, {W}) <span data-result>= {valid}개</span></b></div>
            <StableSceneStack active={active} scenes={steps.map(step => (
              <p key={step.i} data-result={step.i === active || undefined}>{step.note}</p>
            ))} />
          </div>
          <p className="sr-only" role="status" aria-atomic="true">{readings[active]}</p>
        </div>
        <AnimatedSceneControls {...scenes} labels={labels} controlLabels={controlLabels} className="rb-controls" />
        <StaticSceneList labels={labels} notes={readings} />
      </div>
    </VizFrame>
  );
}
