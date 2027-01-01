import { useLayoutEffect, useRef } from "react";
import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";
import "./GradientProjectionViz.css";

// 같은 점 (2,−1)에서 기울기 (4,3)은 고정한다. u의 두 성분은 모두 5분의 몇으로 쓴다.
const directions = [
  { name: "비스듬히", a: 3, b: 4,
    note: "원점에서 수선의 발까지 u 쪽으로 잰 4.8이 방향미분이다. 기울기 끝에서 발까지 내린 점선의 길이는 √(5²−4.8²)=1.4다." },
  { name: "나란히", a: 4, b: 3,
    note: "기울기 끝이 이미 방향선 위에 있어 수선 길이는 0이다. 발은 원점에서 u 쪽으로 5만큼 떨어져 있다. 변화율은 기울기의 길이 √(4²+3²)=5와 같다." },
  { name: "반대로", a: -4, b: -3,
    note: "기울기와 수선의 발은 그대로 두고 방향 u만 뒤집었다. 원점에서 발까지의 거리는 여전히 5다. 발이 u의 반대쪽에 있어 변화율은 −5다." },
  { name: "직각으로", a: 3, b: -4,
    note: "기울기에 직각인 방향을 골랐다(가정). 수선 길이는 5이고 발은 원점에 놓인다. 두 성분의 기여가 서로 상쇄돼 1차 변화율은 0이다." },
] as const;

const numberText = (value: number) => String(value).replace("-", "−");
const factor = (n: number) => n < 0 ? "(−" + Math.abs(n) + "/5)" : n + "/5";

const steps = directions.map(({ name, a, b, note }) => {
  const rate = (4 * a + 3 * b) / 5;
  const distance = Math.abs(4 * b - 3 * a) / 5;
  const u = "(" + numberText(a) + "/5, " + numberText(b) + "/5)";
  const product = "4×" + factor(a) + " + 3×" + factor(b);
  const location = rate === 0 ? "원점" : (rate > 0 ? "u 쪽 " : "반대쪽 ") + Math.abs(rate);
  return { name, x: a / 5, y: b / 5, u, product, rate, distance, location, note };
});
type Step = typeof steps[number];
const labels = steps.map(step => step.name + " " + step.u);
const readings = steps.map(step => step.product + " = " + numberText(step.rate) + ". " + step.note);

// 화면에 보이는 기울기와 단위 방향은 같은 눈금을 쓴다. 수선의 발은 (∇f·u)u다.
const unit = 21;
function Plane({ step }: { step: Step }) {
  const { x, y, rate, distance } = step;
  const hx = unit * rate * x;
  const hy = unit * rate * y;
  const dx = hx - 4 * unit;
  const dy = hy - 3 * unit;
  const direction = `matrix(${x} ${y} ${-y} ${x} 0 0)`;
  // 직각은 두 선분이 만나는 쪽에 표시한다. 발이 원점이면 u 쪽에 표시한다.
  const k = rate === 0 ? 8 : -8;
  const px = distance ? -8 * dx / (distance * unit) : 0;
  const py = distance ? -8 * dy / (distance * unit) : 0;

  return (
    <svg data-viz-playback-stage className="gp-plane" viewBox="0 0 240 240" role="img"
      aria-label={"기울기 (4, 3), 단위 방향 " + step.u + ". 수선 길이 " + distance + ", 발의 위치 " + step.location + ", 변화율 " + numberText(rate)}>
      <g transform="translate(120 120) scale(1 -1)" fill="none" strokeWidth="1.25">
        <path d="M-114 0H114M0 -114V114" stroke="#b6c5d0" strokeWidth="1" />
        <circle r={5 * unit} stroke="#98a9b9" strokeWidth="1" />
        <path transform={direction} data-gp-cue="direction" d="M-115 0H115"
          stroke="var(--gp-amber)" strokeDasharray="6 4" strokeWidth="1" />
        <path d="M0 0L84 63" stroke="var(--gp-blue)" />
        <path d="M84 63l-11 -2 6 -8Z" fill="var(--gp-blue)" />
        <g transform={direction} data-gp-cue="direction">
          <path d={`M0 0H${unit}`} stroke="var(--gp-amber)" />
          <path d={`M${unit} 0l-10 5v-10Z`} fill="var(--gp-amber)" />
        </g>
        <circle r="2.75" fill="#1b3245" />
        {distance > 0 && (
          <g transform="translate(84 63)">
            <path data-gp-cue="drop" d={`M0 0L${dx} ${dy}`} stroke="#354859" strokeDasharray="4 3" />
          </g>
        )}
        <g data-gp-cue="foot" transform={`translate(${hx} ${hy})`} stroke="var(--gp-green)">
          {distance > 0 && <path d={`M${k*x} ${k*y}l${px} ${py}l${-k*x} ${-k*y}`} />}
          <circle r="6.5" />
          <circle r="3.75" fill="var(--gp-green)" stroke="white" />
        </g>
      </g>
    </svg>
  );
}

function Reading({ step, index }: { step: Step; index: number }) {
  return (
    <div className="gp-reading">
      <div className="gp-pair">
        <b className="gp-gradient">기울기 (4, 3)</b>
        <span>{index + 1}/4 · {step.name}{index === 3 && " (가정)"}</span>
      </div>
      <b className="gp-direction" data-gp-cue="direction">단위 방향 u = {step.u}</b>
      <div className="gp-pair gp-normal">
        <span>수선 길이</span><b data-gp-cue="length">{step.distance}</b>
      </div>
      <div className="gp-pair gp-location">
        <span>원점에서 발까지</span><b data-gp-cue="foot">{step.location}</b>
      </div>
      <div className="gp-product">
        <span data-gp-cue="product">{step.product}</span> <strong data-gp-cue="rate">= {numberText(step.rate)}</strong>
      </div>
      <div className="gp-meter">
        <b>변화율</b>
        <div className="gp-axis">
          <span>−5</span><span>0</span><span>+5</span>
          <i data-gp-cue="rate" style={{ left: (50 + step.rate * 10) + "%" }} />
        </div>
      </div>
    </div>
  );
}

// 정지 화면과 첫 화면에는 계산을 끝까지 보인다. 일시정지와 이어 재생은 공용 훅이 맡는다.
function useProjection(active: number, inProgress: boolean, reduced: boolean) {
  const stage = useRef<HTMLDivElement>(null);
  const previous = useRef({ active, inProgress });
  useLayoutEffect(() => {
    const root = stage.current;
    const was = previous.current;
    previous.current = { active, inProgress };
    if (!root?.animate || reduced || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (was.active === active && (!inProgress || was.inProgress)) return;

    const effects: Animation[] = [];
    const speed = inProgress ? 1 : 0.65;
    const cue = (name: string, delay: number, duration = 300) => {
      for (const node of root.querySelectorAll(`[data-gp-cue="${name}"]`)) {
        if (node.closest("[inert]")) continue;
        const frames = name === "drop"
          ? [{ transform: "scale(0)" }, { transform: "scale(1)" }]
          : [{ opacity: 0 }, { opacity: 1 }];
        effects.push(node.animate(frames, {
          delay: delay * speed, duration: duration * speed, easing: "ease-out", fill: "backwards",
        }));
      }
    };
    cue("direction", 0);
    cue("drop", 450, 650);
    cue("length", 920);
    cue("foot", 1160);
    cue("product", 1610);
    cue("rate", 2100);
    return () => effects.forEach(effect => effect.cancel());
  }, [active, inProgress, reduced]);
  return stage;
}

export default function GradientProjectionViz() {
  const scenes = useAnimatedScenes(steps.length, 5000, { loop: false, scenesStacked: true, pauseWithinScene: true });
  const { active } = scenes;
  const stage = useProjection(active, scenes.inProgress, scenes.reducedMotion);
  return (
    <VizFrame eyebrow="방향미분" title="수선의 발로 변화율을 읽는다"
      description="f=x²+3y의 (2,−1)에서 파란 화살표는 기울기 (4,3)이다(가정). 그 끝에서 짧은 주황 화살표 u가 놓인 직선에 수선을 내린다. 원점에서 초록 점까지의 거리를 잰다. 점이 u 쪽에 있으면 변화율은 양수, 반대쪽이면 음수다."
      note="이 원의 반지름은 기울기의 길이 5다. 미분 가능한 점에서 유클리드 길이가 1인 방향끼리 비교했다. 국소 변화율만으로 실제 걸음의 크기까지 정할 수는 없다."
      className="gp-figure viz-room-for-steps" canvasClassName="px-2 pt-1 sm:px-4">
      <div id={scenes.playbackId} data-viz-canvas tabIndex={0} role="group"
        aria-label="네 방향에서 수선의 발과 변화율을 비교한다"
        className="gp-stage focus-visible:outline-2 focus-visible:outline-ring" onKeyDown={scenes.onKeyDown}>
        <div ref={stage} className="gp-live" data-viz-live-only>
          <Plane step={steps[active]} />
          <StableSceneStack className="gp-details" active={active}
            scenes={steps.map((step, index) => <Reading key={step.name} step={step} index={index} />)} />
          <p className="sr-only" role="status" aria-atomic="true">{readings[active]}</p>
        </div>
        <AnimatedSceneControls {...scenes} labels={labels} controlLabels={steps.map(step => step.name)} />
        <div className="static-reading-only"><Plane step={steps[0]} /></div>
        <StaticSceneList labels={labels} notes={readings} />
      </div>
    </VizFrame>
  );
}
