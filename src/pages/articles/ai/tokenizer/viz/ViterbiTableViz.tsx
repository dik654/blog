import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";
import "./ViterbiTableViz.css";

// #sentencepiece와 같은 입력이다. 경계 j는 공백 표시까지 포함해 읽은 글자 수다.
// 그림에는 점수를 소수 둘째 자리까지 반올림해 쓴다. 확률의 비는 원래 확률로 구한다.
const columns = [
  { j: 0, best: "0", back: "–" },
  { j: 1, best: "−∞", back: "없음" },
  { j: 2, best: "−4.61", back: "0" },
  { j: 3, best: "−6.21", back: "0" },
] as const;

const scenes = [
  {
    label: "시작",
    heading: "경계 0에서 시작한다",
    first: "best[0] = 0",
    second: "아직 읽은 조각이 없다.",
    note: "공백 표시 ‘▁’도 한 글자로 센다. 점수는 확률의 자연로그(ln)다.",
  },
  {
    label: "j = 1",
    heading: "‘▁’만 읽을 수 있을까?",
    first: "경계 1에서 끝나는 조각이 없다.",
    second: "best[1] = −∞",
    note: "이 예에서 ‘▁’만으로 된 조각은 어휘표에 없다. 돌아갈 경계도 없다.",
  },
  {
    label: "j = 2",
    heading: "0에서 2까지 ‘▁안’을 읽는다",
    first: "0 + (−4.61) = −4.61",
    second: "best[2] = −4.61",
    note: "‘▁안’은 ln(0.01) ≈ −4.61이다. back[2]에 0을 적는다.",
  },
  {
    label: "j = 3",
    heading: "경계 3에서 두 경로를 비교한다",
    first: "0 + (−6.21) = −6.21",
    second: "−4.61 + (−3.91) = −8.52",
    note: "‘녕’은 ln(0.02) ≈ −3.91이다. 두 경로 중 점수가 더 큰 −6.21을 남긴다.",
  },
  {
    label: "역추적",
    heading: "경계 3에서 0으로 돌아간다",
    first: "back[3] = 0 → [▁안녕]",
    second: "0.002 ÷ 0.0002 = 10",
    note: "두 조각의 확률은 0.01 × 0.02 = 0.0002다. 한 조각은 그 10배다.",
  },
] as const;
const labels = scenes.map(scene => scene.label);
const candidates = "입력은 공백 표시, 안, 녕이다. 이 입력에 쓸 수 있는 세 조각의 점수는 ‘▁안녕’ −6.21, ‘▁안’ −4.61, ‘녕’ −3.91이다.";

// 글자와 조각의 양 끝은 아래 표의 j 열 한가운데에 맞춘다.
// 재생할 때도 이 세 후보와 앞에서 적은 값은 자리를 바꾸지 않는다.
function Paths({ step }: { step: number }) {
  return (
    <div className="vt-paths" role="img" aria-label={candidates}>
      <strong>입력</strong>
      <div className="vt-letters">
        <b>▁</b><b>안</b><b>녕</b>
      </div>
      <strong>한 개</strong>
      <div className="vt-piece vt-whole" data-used={step >= 3 || undefined}>
        <b>▁안녕</b><span>−6.21</span>
      </div>
      <strong>두 개</strong>
      <div className="vt-split" data-lower={step >= 3 || undefined}>
        <div className="vt-piece" data-used={step === 2 || undefined}>
          <b>▁안</b><span>−4.61</span>
        </div>
        <div className="vt-piece"><b>녕</b><span>−3.91</span></div>
      </div>
      <div className="vt-rail" aria-hidden="true" />
    </div>
  );
}

function ScoreTable({ step }: { step: number }) {
  const boundary = step === 4 ? 0 : step;
  return (
    <table className="vt-scores" aria-label="경계별 최고 점수 best와 마지막 조각의 시작점 back">
      <thead>
        <tr>
          <th scope="col">j</th>
          {columns.map(({ j }) => (
            <th key={j} scope="col" aria-current={j === boundary ? "step" : undefined}>{j}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {(["best", "back"] as const).map(field => (
          <tr key={field}>
            <th scope="row">{field}</th>
            {columns.map(column => (
              <td
                key={column.j}
                data-new={column.j === step || undefined}
                data-trace={(step === 4 && field === "back" && column.j === 3) || undefined}
                aria-label={column.j > step ? "미계산" : undefined}
              >
                <span>{column.j <= step ? column[field] : "?"}</span>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function ViterbiTableViz() {
  const controls = useAnimatedScenes(scenes.length, [4600, 4600, 5400, 6800, 5300], {
    loop: false, scenesStacked: true, pauseWithinScene: true,
  });
  const step = controls.active;

  return (
    <VizFrame
      eyebrow="비터비(Viterbi) 표 채우기"
      title="‘▁안녕’을 어디서 나눌까?"
      description="‘▁안녕’ 한 조각의 점수는 ln(0.002) ≈ −6.21이다. 경계 j까지 읽은 조각의 점수를 더한다. 가장 큰 합은 best[j]에, 마지막 조각의 출발점은 back[j]에 적는다. 점수는 소수 둘째 자리까지 반올림했다."
      className="viterbi-frame viz-room-for-steps"
    >
      <div
        id={controls.playbackId}
        data-viz="viterbi"
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="‘▁안녕’의 두 경로를 비교하고 선택한 조각을 찾는 다섯 단계"
        aria-keyshortcuts="ArrowLeft ArrowRight Space"
        onKeyDown={controls.onKeyDown}
        className="min-w-0 outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <div className="viterbi-live" data-viz-live-only data-step={step} data-running={controls.inProgress || undefined}>
          <div className="vt-board">
            <Paths step={step} />
            <ScoreTable step={step} />
          </div>
          <div className="vt-work" aria-live="polite" aria-atomic="true">
            <StableSceneStack
              active={step}
              scenes={scenes.map(scene => (
                <div key={scene.label} className="vt-example">
                  <h4>{scene.heading}</h4>
                  <p className="vt-first">{scene.first}</p>
                  <p className="vt-second">{scene.second}</p>
                  <p className="vt-note">{scene.note}</p>
                </div>
              ))}
            />
          </div>
        </div>
        <AnimatedSceneControls labels={labels} {...controls} />
        <StaticSceneList
          labels={scenes.map(scene => scene.heading)}
          notes={scenes.map((scene, index) => [
            index === 0 ? candidates : "", scene.first, scene.second, scene.note,
          ].filter(Boolean).join(" · "))}
        />
      </div>
    </VizFrame>
  );
}
