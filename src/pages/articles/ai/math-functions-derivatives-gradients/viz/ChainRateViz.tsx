import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";
import "./ChainRateViz.css";

// #chain-rule. 윗줄에 기준점을 남겨 두고, 아래에서는 같은 변화가 두 구간을 지난다.
const STEPS = [
  {
    label: "입력 변화",
    rule: "3 × 2 + 1 = 7, 7² = 49",
    calculation: "2.01 − 2 = 0.01",
    note: "입력 2를 2.01로 늘린다(가정). Δ는 새 값에서 기준값을 뺀 변화량이다.",
  },
  {
    label: "첫 배율 ×3",
    rule: "3 × 2.01 + 1 = 7.03",
    calculation: "3 × 0.01 = 0.03",
    note: "두 값에 똑같이 더한 1은 뺄 때 사라진다. 변화량은 정확히 3배다.",
  },
  {
    label: "둘째 배율 ×14",
    rule: "2u = 2 × 7 = 14",
    calculation: "14 × 0.03 = 0.42",
    note: "제곱의 기울기는 2u다. 중간값 7에서 구한 기울기 14로 변화를 예측한다.",
  },
  {
    label: "전체 배율 ×42",
    rule: "14 × 3 = 42",
    calculation: "42 × 0.01 = 0.42",
    note: "0.03²을 생략해서 예측한 변화가 실제보다 0.0009 작다.",
  },
] as const;

const labels = STEPS.map(step => step.label);
const actual = "7.03² − 49 = 0.4209";
const reading = STEPS.map(({ rule, calculation, note }, i) =>
  [rule, i >= 2 ? "예측한 변화 " + calculation : calculation, i === 3 && "실제 변화 " + actual, note]
    .filter(Boolean).join(". "),
);

function Values({ step }: { step: number }) {
  return (
    <table className="chain-values" aria-label="두 구간의 기준값과 입력을 바꾼 뒤의 값">
      <thead>
        <tr><th scope="col">구분</th><th scope="col">입력 x</th><th scope="col">u = 3x + 1</th><th scope="col">y = u²</th></tr>
      </thead>
      <tbody>
        <tr><th scope="row">기준</th><td>2</td><td><span>7</span></td><td>49</td></tr>
        <tr><th scope="row">새 값</th><td>2.01</td><td>{step >= 1 ? "7.03" : "?"}</td><td>{step >= 3 ? "49.4209" : "?"}</td></tr>
      </tbody>
    </table>
  );
}

function Transfer({ step, index, rate, input, output, label }: {
  step: number;
  index: number;
  rate: string;
  input: string;
  output: string;
  label: string;
}) {
  const ready = step >= index;
  return (
    <>
      <div className="chain-factor">
        <b>{ready && rate}</b>
        <i />
      </div>
      <div className="chain-change">
        <span>{label}</span>
        {step === index && <b className="chain-traveller">{input}</b>}
        <b>{ready ? output : "?"}</b>
      </div>
    </>
  );
}

function Explanation({ index }: { index: number }) {
  const step = STEPS[index];
  return (
    <div className="chain-sum">
      <div className="chain-heading"><strong>{step.label}</strong><span>{index + 1} / {STEPS.length}</span></div>
      <div className="chain-rule">{step.rule}</div>
      <div className="chain-result">{index >= 2 && <span>예측</span>}{step.calculation}</div>
      {index === 3 && <div className="chain-actual"><span>실제</span>{actual}</div>}
      <p>{step.note}</p>
    </div>
  );
}

export default function ChainRateViz() {
  const scenes = useAnimatedScenes(STEPS.length, [4600, 5200, 5300, 5600], { loop: false, scenesStacked: true, pauseWithinScene: true });
  const step = scenes.active;

  return (
    <VizFrame
      eyebrow="연쇄법칙"
      title="입력을 0.01 늘리면?"
      className="chain-rate viz-room-for-steps"
      canvasClassName="px-2 pt-2 sm:p-5"
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="입력 x에서 중간값 u와 출력 y까지 작은 변화가 전달되는 네 단계"
        onKeyDown={scenes.onKeyDown}
        className="chain-player outline-none focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div
          data-viz-live-only
          className="chain-live"
          data-chain-step={step}
          data-chain-opening={(step === 0 && scenes.inProgress) || undefined}
        >
          <div className="chain-board">
            <Values step={step} />
            <div className="chain-flow" role="img" aria-label={[
              "입력 변화 0.01",
              step >= 1 && "3배가 된 중간 변화 0.03",
              step >= 2 && "14배로 예측한 출력 변화 약 0.42",
            ].filter(Boolean).join(", ")}>
              <div className="chain-change"><span>Δx</span><b>0.01</b></div>
              <Transfer step={step} index={1} rate="×3" input="0.01" output="0.03" label="Δu" />
              <Transfer step={step} index={2} rate="×14" input="0.03" output="≈0.42" label="Δy" />
            </div>
          </div>
          <StableSceneStack
            active={step}
            className="chain-details"
            scenes={STEPS.map(({ label }, i) => <Explanation key={label} index={i} />)}
          />
          <p className="sr-only" role="status" aria-atomic="true">{reading[step]}</p>
        </div>
        <AnimatedSceneControls {...scenes} labels={labels} />
        <div className="static-reading-only"><Values step={3} /></div>
        <StaticSceneList labels={labels} notes={reading} />
      </div>
    </VizFrame>
  );
}
