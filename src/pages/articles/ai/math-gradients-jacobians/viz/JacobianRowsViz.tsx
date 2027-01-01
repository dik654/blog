import { useLayoutEffect, useRef } from "react";
import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";
import "./JacobianRowsViz.css";

/** #jacobian. F(x,y)=(x+y,xy)의 (2,3)에서 두 행에 같은 v=(0.01,−0.02)를 적용한다. */
const rows = [
  { name: "합", rule: "x+y", rates: ["1", "1"], parts: ["+0.01", "−0.02"], initial: "5", predicted: "4.99", actual: "4.99" },
  { name: "곱", rule: "xy", rates: ["3", "2"], parts: ["+0.03", "−0.04"], initial: "6", predicted: "5.99", actual: "5.9898" },
] as const;

const labels = ["행과 열", "첫 행 · 합", "둘째 행 · 곱", "실제값 비교"];
const notes = [
  "입력 (2, 3)에서 합 x+y는 5, 곱 xy는 6이다. x를 0.01 늘리고 y를 0.02 줄인다. 야코비안의 두 행은 합과 곱, 두 열은 x와 y에 대응한다. 합의 변화율은 1과 1이다. 곱에서는 x만 바꾸면 고정한 y=3이, y만 바꾸면 고정한 x=2가 변화율이다.",
  "첫 행에서 x의 기여는 1×0.01=+0.01, y의 기여는 1×(−0.02)=−0.02다. 더하면 −0.01이므로 합은 5에서 4.99로 줄어들 것으로 예측한다.",
  "같은 입력 변화를 둘째 행에 적용한다. 3×0.01=+0.03과 2×(−0.02)=−0.04를 더하면 −0.01이다. 곱은 6에서 5.99로 줄어들 것으로 예측한다.",
  "입력 (2.01, 2.98)의 합은 예측한 대로 4.99다. 실제 곱은 2.01×2.98=5.9898이다. 곱의 1차 예측에서 빠진 항은 ΔxΔy=0.01×(−0.02)=−0.0002다. 이 항을 더하면 5.99−0.0002=5.9898이다.",
];

/** 같은 열의 두 수를 함께 짚고, 기여를 원래 칸에 쓴 뒤 행의 합을 예측에 반영한다. */
function useRowMotion(active: number, playing: boolean, reduced: boolean) {
  const stage = useRef<HTMLDivElement>(null);
  const previous = useRef({ active, playing });
  useLayoutEffect(() => {
    const root = stage.current;
    const was = previous.current;
    previous.current = { active, playing };
    if (!root?.animate || reduced || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // 첫 화면과 일시정지 때는 모든 값이 제자리에 보인다.
    if (was.active === active && (!playing || was.playing)) return;

    const effects: Animation[] = [];
    const cue = (name: string, delay: number, highlight = false) => {
      const frames = highlight ? [
        { backgroundColor: "transparent" },
        { backgroundColor: "#b9dcff", offset: .2 },
        { backgroundColor: "#b9dcff", offset: .75 },
        { backgroundColor: "transparent" },
      ] : [
        { opacity: 0, transform: "translateY(-.32em)" },
        { opacity: 1, transform: "none" },
      ];
      root.querySelectorAll<HTMLElement>(`[data-jacobian-cue="${name}"]`).forEach((node) => {
        effects.push(node.animate(frames, { delay, duration: highlight ? 840 : 340, easing: "ease-out", fill: "backwards" }));
      });
    };
    if (active === 0) {
      cue("inputs", 0, true);
      cue("rates-0", 620, true);
      cue("rates-1", 1260, true);
    } else if (active < 3) {
      for (const col of [0, 1]) {
        const start = col * 830;
        cue(`pair-${col}`, start, true);
        cue(`factor-${col}`, start + 150);
        cue(`part-${col}`, start + 490);
      }
      cue("sum", 1770);
      cue("prediction", 2260);
    } else {
      cue("same", 0, true);
      cue("actual-sum", 220);
      cue("inputs", 640, true);
      cue("cross", 800);
      cue("residual", 1300);
      cue("estimate", 1530, true);
      cue("correct", 1790);
      cue("actual-product", 2240);
    }
    return () => effects.forEach((effect) => effect.cancel());
  }, [active, playing, reduced]);
  return stage;
}

function Rates({ active }: { active: number }) {
  const computing = active === 1 || active === 2;
  return (
    <div data-viz-playback-stage className="jr-rates" role="table" aria-label="입력별 변화율과 합과 곱의 변화 예측">
      <div className="jr-grid jr-input" role="row">
        <span role="columnheader">입력<br />이동</span>
        {["+0.01", "−0.02"].map((move, col) => (
          <div key={move} role="columnheader">
            <span>{col === 0 ? "x = 2" : "y = 3"}</span>
            <b data-jacobian-cue={computing ? `pair-${col}` : "inputs"}>{move}</b>
          </div>
        ))}
        <span role="columnheader">변화<br />예측</span>
      </div>
      {rows.map((row, i) => {
        const current = active === i + 1;
        return (
          <div className="jr-grid jr-row" role="row" key={row.name} data-current={current || undefined}>
            <span role="rowheader">{row.name}<br />{row.rule}</span>
            {row.rates.map((rate, col) => (
              <div key={col} role="cell" aria-label={active > i ? `변화율 ${rate}, 기여 ${row.parts[col]}` : `변화율 ${rate}`}>
                <b data-jacobian-cue={current ? `pair-${col}` : `rates-${i}`}>
                  {i === 1 && (col === 0 ? "y = " : "x = ")}{rate}
                </b>
                <span className="jr-slot" data-empty={active <= i || undefined}>
                  <b data-jacobian-cue={current ? `part-${col}` : undefined}>{row.parts[col]}</b>
                </span>
              </div>
            ))}
            <span role="cell" className="jr-slot jr-total" data-empty={active <= i || undefined}>
              <b data-jacobian-cue={current ? "sum" : undefined}>−0.01</b>
            </span>
          </div>
        );
      })}
    </div>
  );
}

function Working({ active }: { active: number }) {
  // 같은 자리에 쌓고 활성 장면의 식만 움직인다. 앞서 구한 다른 행은 그대로 둔다.
  return (
    <StableSceneStack className="jr-working" active={active} scenes={labels.map((label, index) => {
      const row = rows[index - 1];
      const cue = (name: string) => active === index ? name : undefined;
      return (
        <div className="jr-step" key={label}>
          <strong>{index + 1} / {labels.length} · {index === 3 ? "곱의 예측에서 빠진 ΔxΔy" : label}</strong>
          {index === 0 ? (
            <>
              <b>(2, 3) → (2.01, 2.98)</b>
              <span>곱의 변화율은 고정한 쪽의 값이다.</span>
            </>
          ) : row ? (
            <>
              <div>
                <b data-jacobian-cue={cue("factor-0")}>{row.rates[0]} × 0.01</b>
                <b data-jacobian-cue={cue("factor-1")}> + {row.rates[1]} × (−0.02)</b>
              </div>
              <div>
                <span data-jacobian-cue={cue("part-0")}>{row.parts[0]}</span>
                <span data-jacobian-cue={cue("part-1")}> {row.parts[1]}</span>
                <b data-jacobian-cue={cue("sum")}> = −0.01</b>
              </div>
            </>
          ) : (
            <>
              <div>
                <span data-jacobian-cue={cue("cross")}>0.01 × (−0.02)</span>
                <b data-jacobian-cue={cue("residual")}> = −0.0002</b>
              </div>
              <div data-jacobian-cue={cue("correct")}>5.99 − 0.0002 = <b>5.9898</b></div>
            </>
          )}
        </div>
      );
    })} />
  );
}

function Outputs({ active }: { active: number }) {
  return (
    <div className="jr-outputs" role="table" aria-label="예측값과 실제값 비교">
      <div role="row">
        <span role="columnheader">결과</span>
        <span role="columnheader">처음 → 1차 예측</span>
        <span role="columnheader">실제</span>
      </div>
      {rows.map((row, i) => (
        <div key={row.name} role="row">
          <span role="rowheader">{row.name}</span>
          <span role="cell">
            {row.initial}
            <span className="jr-slot" data-empty={active <= i || undefined}>
              <span data-jacobian-cue={active === i + 1 ? "prediction" : undefined}>
                {" − 0.01 = "}<b data-jacobian-cue={i ? "estimate" : "same"}>{row.predicted}</b>
              </span>
            </span>
          </span>
          <span role="cell" className="jr-slot" data-empty={active < 3 || undefined}>
            <b data-jacobian-cue={i ? "actual-product" : "actual-sum"}>{row.actual}</b>
          </span>
        </div>
      ))}
    </div>
  );
}

export default function JacobianRowsViz() {
  const scenes = useAnimatedScenes(labels.length, 4600, { loop: false, scenesStacked: true, pauseWithinScene: true });
  const { active } = scenes;
  const stage = useRowMotion(active, scenes.inProgress, scenes.reducedMotion);

  return (
    <VizFrame eyebrow="야코비안 · 행과 열" title="합과 곱은 얼마나 변할까?"
      description="입력 (2, 3)에서 x를 0.01 늘리고 y를 0.02 줄인다고 하자. 각 열의 변화율에 그 입력의 이동량을 곱한 뒤 같은 행에서 더한다."
      className="viz-room-for-steps jr-figure" canvasClassName="px-3 pt-2 sm:px-5">
      <div id={scenes.playbackId} data-viz-canvas role="group" tabIndex={0}
        className="jr-stage focus-visible:outline-2 focus-visible:outline-ring"
        aria-label="야코비안의 두 행에서 합과 곱의 변화를 예측하고 실제 결과와 비교하는 과정"
        onKeyDown={scenes.onKeyDown}>
        <div ref={stage} data-viz-live-only className="jr-live">
          <div className="jr-board">
            <Rates active={active} />
            <Working active={active} />
            <Outputs active={active} />
          </div>
          <p className="sr-only" aria-live="polite" aria-atomic="true">{notes[active]}</p>
        </div>
        <AnimatedSceneControls {...scenes} labels={labels} className="jr-controls" />
        <StaticSceneList labels={labels} notes={notes} />
      </div>
    </VizFrame>
  );
}
