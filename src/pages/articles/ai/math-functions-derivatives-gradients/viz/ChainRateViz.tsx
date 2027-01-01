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
    note: "실제 변화가 예측보다 0.0009 크다. 어느 부분을 빠뜨렸을까?",
  },
  {
    label: "두 띠의 넓이",
    rule: "7 × 0.03 = 0.21",
    calculation: "0.21 + 0.21 = 0.42",
    note: "한 변이 7인 정사각형에 폭 0.03인 띠를 두 개 붙인다. 두 띠의 넓이를 더하면 예측값이다.",
  },
  {
    label: "빈 모서리",
    rule: "0.4209 − 0.42 = 0.0009",
    calculation: "0.03 × 0.03 = 0.0009",
    note: "가로와 세로가 모두 0.03인 모서리가 남았다. 한 변을 늘릴 때 두 띠만 세면 이 칸이 빠진다.",
  },
  {
    label: "전체 넓이",
    rule: "49 + 0.42 + 0.0009",
    calculation: "7.03² = 49.4209",
    note: "처음 넓이 49에 두 띠와 모서리를 더했다. 입력이 0.01 늘 때 출력은 0.4209 늘었다.",
  },
] as const;

const labels = STEPS.map(step => step.label);
const controls = ["입력", "×3", "×14", "×42", "두\u00a0띠", "오차", "합계"];
const actual = "7.03² − 49 = 0.4209";
const reading = STEPS.map(({ rule, calculation, note }, i) =>
  [rule, i >= 2 && i <= 4 ? "예측한 변화 " + calculation : calculation, i === 3 && "실제 변화 " + actual, note]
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

// 한 변의 길이가 7인 정사각형에 폭 0.03인 띠를 두른다. 왼쪽 그림은 실제 비율이다.
// 오른쪽에는 꼭짓점에 맞닿은 가로·세로 0.06만 떼어 길이를 100배로 그린다.
function SquareCorner({ step }: { step: number }) {
  const side = 7 * 14;
  const delta = 0.03 * 14;
  const inset = delta * 100;
  const filled = step >= 5;
  return (
    <svg className="chain-square" viewBox="-3 -2 278 134" role="img" textAnchor="middle"
      aria-label={`넓이 49인 정사각형의 위와 오른쪽에 폭 0.03인 띠를 붙인다. 모서리의 가로와 세로를 100배로 확대했다. ${filled ? "두 띠 사이에 넓이 0.0009인 정사각형이 들어간다." : "두 띠 사이의 모서리는 비어 있다."}`}>
      <g transform="translate(18 14)">
        <rect width={side} height={side} fill="#dfebf0" />
        <text x={side / 2} y="42" fontSize={19}>7 × 7</text>
        <text data-original-area x={side / 2} y="74" fontSize={24} fontWeight={750} fill="#17539c">49</text>
        <text x={side / 2} y="111">7</text>
        <text x="-10" y="55">7</text>
        <rect className="chain-top" width={side} height={delta} y={-delta} fill="#17539c" />
        <rect className="chain-side" width={delta} height={side} x={side} fill="#006655" />
        {filled && <rect x={side} y={-delta} width={delta} height={delta} fill="#bd6100" />}
      </g>
      <circle cx="116" cy="14" r="6" stroke="#476579" fill="none" />
      <path d="M122 14 153 24 M118 20 153 108" fill="none" stroke="#476579" strokeDasharray="3 3" />
      <text x="195" y="16">길이 100배</text>
      <g transform="translate(153 24)">
        <rect x="0" y={inset} width={inset} height={inset} fill="#dfebf0" />
        <text x="21" y="68">원래</text>
        <g className="chain-top">
          <rect width={inset} height={inset} fill="#c5dfff" />
          <text x="21" y="26">가로</text>
        </g>
        <g className="chain-side">
          <rect x={inset} y={inset} width={inset} height={inset} fill="#a7eadb" />
          <text x="63" y="68">세로</text>
        </g>
        <g data-corner={filled ? "filled" : "open"}>
          <rect x={inset} width={inset} height={inset} fill={filled ? "#ffd48a" : "none"} />
          <text x="63" y="26">{filled ? "오차" : "?"}</text>
        </g>
        <path d="M0 0H84V84H0Z M42 0V84 M0 42H84" stroke="#526e80" fill="none" />
        <path d="M84 0h6 M84 42h6 M42 84v6 M84 84v6" stroke="#996119" />
        <text x="63" y="100">0.03</text>
        <text x="101" y="26">0.03</text>
      </g>
    </svg>
  );
}

function Explanation({ index }: { index: number }) {
  const step = STEPS[index];
  return (
    <div className="chain-sum">
      <div className="chain-heading"><strong>{step.label}</strong><span>{index + 1} / {STEPS.length}</span></div>
      <div className="chain-rule">{step.rule}</div>
      <div className="chain-result">{index >= 2 && index <= 4 && <span>예측</span>}{step.calculation}</div>
      {index === 3 && <div className="chain-actual"><span>실제</span>{actual}</div>}
      <p>{step.note}</p>
    </div>
  );
}

export default function ChainRateViz() {
  const scenes = useAnimatedScenes(STEPS.length, [4600, 5200, 5300, 5600, 5900, 5400, 5300], { loop: false, scenesStacked: true, pauseWithinScene: true });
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
        aria-label="입력 x에서 중간값 u와 출력 y까지 변화를 전달하고 넓이로 오차를 확인하는 일곱 단계"
        onKeyDown={scenes.onKeyDown}
        className="chain-player outline-none focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div
          data-viz-live-only
          className="chain-live"
          data-chain-step={step}
          data-chain-opening={(step === 0 && scenes.inProgress) || undefined}
        >
          <div data-viz-playback-stage className="chain-board">
            <div className="chain-numbers" aria-hidden={step >= 4 || undefined}>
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
            {step >= 4 && <SquareCorner step={step} />}
          </div>
          <StableSceneStack
            active={step}
            className="chain-details"
            scenes={STEPS.map(({ label }, i) => <Explanation key={label} index={i} />)}
          />
          <p className="sr-only" role="status" aria-atomic="true">{reading[step]}</p>
        </div>
        <AnimatedSceneControls {...scenes} labels={labels} controlLabels={controls} />
        <div className="static-reading-only">
          <Values step={3} />
          <SquareCorner step={6} />
        </div>
        <StaticSceneList labels={labels} notes={reading} />
      </div>
    </VizFrame>
  );
}
