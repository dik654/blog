import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";
import "./SparseWindowedAttentionPatternsViz.css";

const SCENES = [
  {
    label: "Dense",
    title: "모든 과거와 자기 자리",
    result: "1 + … + 10 = 55칸",
    note: "첫 열부터 대각선까지 읽는다. 미래에 해당하는 칸은 비어 있다.",
    cost: "O(n²d)",
  },
  {
    label: "Window",
    title: "폭이 3인 창",
    result: "1 + 2 + 8×3 = 27칸",
    note: "자기 자리와 앞의 두 자리만 읽는다. 첫 두 행에는 한 칸과 두 칸만 남는다.",
    cost: "O(n·w·d)",
  },
  {
    label: "+ global",
    title: "창에 0번 열을 더한다",
    result: "27 + 7 = 34칸",
    note: "0~2행은 이미 0번을 읽는다. 3~9행의 첫 칸(+)만 더 연다. 0번 행은 한 칸만 읽는다.",
    cost: "O(n·(w+g)·d)",
  },
  {
    label: "Hybrid",
    title: "두 종류의 층",
    result: "창 27칸과 전체 55칸",
    note: "이번에는 두 층을 번갈아 쓴다. 두 층에서 27 + 55 = 82칸, 한 층에 평균 41칸을 읽는다.",
  },
] as const;

const N = 10;
const WINDOW = 3;
const POSITIONS = Array.from({ length: N }, (_, i) => i);

// 고정된 100칸과 대각선 띠 위에서 바뀌는 부분만 행별로 그린다.
function cells(columns: number[]) {
  return columns.map(j => `M${20 * j + 1.5} 1.5h17v17h-17Z`).join("");
}

const ROW = cells(POSITIONS);
const FIRST = cells([0]);
const ROWS = POSITIONS.map(i => ({
  i,
  window: cells(POSITIONS.filter(j => j <= i && i - j < WINDOW)),
  older: cells(POSITIONS.filter(j => i - j >= WINDOW)),
}));

type Mask = Exclude<typeof SCENES[number]["label"], "Hybrid">;

function Grid({ mask }: { mask: Mask }) {
  const scene = SCENES.find(s => s.label === mask);
  return (
    <svg viewBox="0 0 200 200" role="img" aria-label={scene && `${scene.title} · ${scene.result}`} strokeWidth={1}>
      {ROWS.map(({ i, window, older }) => (
        <g key={i} transform={`translate(0 ${20 * i})`}>
          <path d={ROW} fill="none" stroke="#adbaca" />
          <path d={window} fill="#11648a" stroke="#11648a" />
          {older && (
            <g style={{ transitionDelay: `${i * 60}ms` }}>
              <path d={older} fill="#11648a" stroke="#11648a" opacity={mask === "Dense" ? 1 : 0} />
              <g opacity={mask === "+ global" ? 1 : 0}>
                <path d={FIRST} fill="#a04708" stroke="#a04708" />
                <path d="M4 9H9V4H11V9H16V11H11V16H9V11H4Z" fill="white" />
              </g>
            </g>
          )}
        </g>
      ))}
    </svg>
  );
}

function IndexedGrid({ mask }: { mask: Mask }) {
  return (
    <div className="mask-indexed">
      {POSITIONS.map(j => <span aria-hidden key={j} style={{ gridRow: 1, gridColumn: j + 2 }}>{j}</span>)}
      {POSITIONS.map(i => <span aria-hidden key={i + N} style={{ gridRow: i + 2, gridColumn: 1 }}>{i}</span>)}
      <Grid mask={mask} />
    </div>
  );
}

function Layers() {
  return (
    <div className="mask-layers grid grid-cols-2 gap-x-2 text-center text-xs font-semibold leading-5 sm:text-sm">
      <div>
        <span lang="en" className="block">Local</span>창 27칸
        <Grid mask="Window" />
        {SCENES[1].cost}
      </div>
      <div>
        <span lang="en" className="block">Global</span>전체 55칸
        <Grid mask="Dense" />
        {SCENES[0].cost}
      </div>
    </div>
  );
}

function Explanation({ scene }: { scene: typeof SCENES[number] }) {
  return (
    <div className="space-y-1 text-sm leading-5 sm:space-y-3 sm:text-base sm:leading-7">
      <p className="break-keep">{scene.note}</p>
      {"cost" in scene && <p className="text-xs font-semibold sm:text-sm">계산량 {scene.cost}</p>}
    </div>
  );
}

export default function SparseWindowedAttentionPatternsViz() {
  const scenes = useAnimatedScenes(SCENES.length, 5200, { loop: false, scenesStacked: true, pauseWithinScene: true });
  const { label: mask, title, result, note } = SCENES[scenes.active];
  return (
    <VizFrame
      eyebrow="어텐션 마스크 · 10×10"
      title="행마다 읽을 키를 고른다"
      description="행은 질의 위치 i, 열은 키 위치 j다. 번호는 0부터 센다. 각 행에서 색칠한 칸만 읽는다."
      note="본문의 예는 길이 n=32,768, 창의 폭 w=4,096이다. 그림에서는 길이 10, 폭 3으로 줄였다. 3단계에서는 0번 키 하나를 전역 키로 쓴다(g=1)."
      className="sparse-attention viz-room-for-steps"
    >
      <div
        id={scenes.playbackId}
        data-viz="sparse-windowed-attention"
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="네 가지 어텐션 패턴에서 각 행이 읽는 위치"
        onKeyDown={scenes.onKeyDown}
        className="flex min-h-full min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <div data-viz-live-only className="mask-stages my-auto grid shrink-0 items-center gap-y-1 sm:grid-cols-[1.2fr_1fr] sm:gap-x-5 sm:gap-y-3">
          <StableSceneStack
            active={scenes.active}
            className="sm:col-start-2 sm:row-start-1 sm:self-end"
            scenes={SCENES.map(({ label, title, result }, i) => (
              <div key={label} className="flex flex-wrap items-baseline justify-between gap-x-2 text-sm leading-5 sm:flex-col sm:gap-y-3 sm:text-base">
                <h4 className="font-bold">{i + 1}/4 · {title}</h4>
                <p className="font-semibold tabular-nums sm:text-lg">{result}</p>
              </div>
            ))}
          />
          <StableSceneStack
            playbackStage
            className="mask-plot items-center sm:col-start-1 sm:row-span-2 sm:row-start-1"
            active={mask === "Hybrid" ? 1 : 0}
            scenes={[
              <IndexedGrid key="mask" mask={mask === "Hybrid" ? "Window" : mask} />,
              <Layers key="layers" />,
            ]}
          />
          <StableSceneStack
            active={scenes.active}
            className="sm:col-start-2 sm:row-start-2 sm:self-start"
            scenes={SCENES.map(scene => <Explanation key={scene.label} scene={scene} />)}
          />
        </div>
        <p className="sr-only" role="status" aria-atomic="true" data-viz-live-only>
          {title}. {result}. {note}
        </p>
        <AnimatedSceneControls {...scenes} labels={SCENES.map(scene => scene.label)} className="mask-controls" />
        <ol className="static-reading-only space-y-6">
          {SCENES.map(scene => (
            <li key={scene.label} className="grid gap-2">
              <strong>{scene.label} · {scene.title} · {scene.result}</strong>
              <div className="mask-plot">
                {scene.label === "Hybrid" ? <Layers /> : <IndexedGrid mask={scene.label} />}
              </div>
              <Explanation scene={scene} />
            </li>
          ))}
        </ol>
      </div>
    </VizFrame>
  );
}
