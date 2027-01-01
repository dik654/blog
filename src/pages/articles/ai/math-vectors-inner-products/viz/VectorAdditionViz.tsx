import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";
import { Arrow, Plane } from "./PlaneParts";
import "./VectorAdditionViz.css";

const SCENES = [
  {
    label: "두 이동",
    summary: "x=(3,4), y=(−1,2)",
    note: "x는 오른쪽 3칸, 위로 4칸 간다. y는 왼쪽 1칸, 위로 2칸 간다.",
  },
  {
    label: "이어 붙이기",
    summary: "(3,4)에서 y를 잇는다",
    note: "y의 양 끝을 함께 옮긴다. 점선과 비교하면 길이와 방향은 그대로다.",
  },
  {
    label: "가로",
    summary: "3 + (−1) = 2",
    note: "오른쪽으로 3칸 갔다가 왼쪽으로 1칸 돌아오면 2칸 남는다.",
  },
  {
    label: "세로",
    summary: "4 + 2 = 6",
    note: "위로 4칸 간 뒤 2칸 더 오르면 세로축의 6과 높이가 같다.",
  },
  {
    label: "합벡터",
    summary: "x + y = (2,6)",
    note: "원점에서 (2,6)까지 곧장 그은 화살표가 두 벡터의 합이다.",
  },
] as const;

const labels = SCENES.map(({ label }) => label);
const BLUE = "#1d4ed8";
const OCHRE = "#a44408";
const INK = "#0f172a";
const GUIDE = "#64748b";

function AdditionPlane({ step }: { step: number }) {
  const joined = step >= 1;
  const sum = step === 4;
  const scene = SCENES[step];
  return (
    <div data-viz-playback-stage className="addition-plane mx-auto w-full">
      <Plane
        minX={-2}
        maxX={5}
        minY={-1}
        maxY={7}
        unit={26}
        label={`${scene.label}. ${scene.summary}. ${scene.note}`}
        render={(sx, sy) => (
          <g fontSize={14} fontWeight={600} fill={INK}>
            {/* 마지막 점의 두 좌표를 같은 모눈 위에서 차례로 읽는다. */}
            {step >= 2 && (
              <g>
                <line x1={sx(2)} y1={sy(6)} x2={sx(2)} y2={sy(0)} stroke={GUIDE} strokeDasharray="4 3" />
                <circle cx={sx(2)} cy={sy(0)} r={2.5} />
                <text x={sx(2)} y={sy(0) + 18} textAnchor="middle">2</text>
              </g>
            )}
            {step >= 3 && (
              <g>
                <line x1={sx(2)} y1={sy(6)} x2={sx(0)} y2={sy(6)} stroke={GUIDE} strokeDasharray="4 3" />
                <text x={sx(0) - 8} y={sy(6) + 5} textAnchor="end">6</text>
              </g>
            )}
            {step === 2 && (
              <g textAnchor="middle">
                <line x1={sx(3)} y1={sy(4)} x2={sx(3)} y2={sy(0)} stroke={GUIDE} strokeDasharray="4 3" />
                <g className="addition-part" style={{ transformOrigin: `${sx(0)}px ${sy(0)}px` }}>
                  <Arrow x1={sx(0)} y1={sy(0)} x2={sx(3)} y2={sy(0)} color={BLUE} />
                </g>
                <text x={sx(1)} y={sy(0) - 7} fill={BLUE}>+3</text>
                <g className="addition-part" style={{ transformOrigin: `${sx(3)}px ${sy(0.7)}px` }}>
                  <Arrow x1={sx(3)} y1={sy(0.7)} x2={sx(2)} y2={sy(0.7)} color={OCHRE} />
                </g>
                <text x={sx(2.5)} y={sy(0.7) - 7} fill={OCHRE}>−1</text>
              </g>
            )}
            {step === 3 && (
              <g textAnchor="end">
                <line x1={sx(3)} y1={sy(4)} x2={sx(0)} y2={sy(4)} stroke={GUIDE} strokeDasharray="4 3" />
                <g className="addition-part" style={{ transformOrigin: `${sx(0)}px ${sy(0)}px` }}>
                  <Arrow x1={sx(0)} y1={sy(0)} x2={sx(0)} y2={sy(4)} color={BLUE} />
                </g>
                <text x={sx(0) - 8} y={sy(3) + 5} fill={BLUE}>+4</text>
                <g className="addition-part" style={{ transformOrigin: `${sx(0)}px ${sy(4)}px` }}>
                  <Arrow x1={sx(0)} y1={sy(4)} x2={sx(0)} y2={sy(6)} color={OCHRE} />
                </g>
                <text x={sx(0) - 8} y={sy(5) + 5} fill={OCHRE}>+2</text>
              </g>
            )}

            <g opacity={sum ? 0.55 : 1}>
              <Arrow x1={sx(0)} y1={sy(0)} x2={sx(3)} y2={sy(4)} color={BLUE} />
              <Arrow x1={sx(0)} y1={sy(0)} x2={sx(-1)} y2={sy(2)} color={GUIDE} dashed opacity={joined ? 0.65 : 0} />
            </g>
            <text x={sx(3) + 6} y={sy(4) + 12} fill={BLUE}>x=(3,4)</text>

            {/* y의 꼬리와 화살촉, 좌표를 한 묶음으로 x만큼 평행이동한다. */}
            <g
              style={{
                transform: joined
                  ? `translate(${sx(3) - sx(0)}px, ${sy(4) - sy(0)}px)`
                  : "translate(0px, 0px)",
                transition: "transform 850ms ease-in-out",
              }}
            >
              <Arrow x1={sx(0)} y1={sy(0)} x2={sx(-1)} y2={sy(2)} color={OCHRE} opacity={sum ? 0.55 : 1} />
              <text x={sx(-1)} y={sy(2) - 10} textAnchor="middle" fill={OCHRE}>y=(−1,2)</text>
            </g>
            <circle cx={sx(0)} cy={sy(0)} r={2.5} />
            <text x={sx(0) - 7} y={sy(0) + 17} textAnchor="end">0</text>

            {/* 원점을 고정한 채 합벡터의 끝을 도착점까지 뻗는다. */}
            <g transform={`translate(${sx(0)} ${sy(0)})`}>
              <g style={{ transform: `scale(${sum ? 1 : 0})`, transition: "transform 700ms ease-in-out" }}>
                <Arrow x1={0} y1={0} x2={sx(2) - sx(0)} y2={sy(6) - sy(0)} color={INK} />
              </g>
            </g>
            {sum && <text x={sx(2) + 12} y={sy(6) + 13}>x+y=(2,6)</text>}
          </g>
        )}
      />
    </div>
  );
}

export default function VectorAdditionViz() {
  const scenes = useAnimatedScenes(SCENES.length, 4200, { loop: false, scenesStacked: true, pauseWithinScene: true });
  return (
    <VizFrame
      eyebrow="벡터의 덧셈"
      title="두 화살표를 이어 벡터를 더한다"
      description="두 축의 눈금 간격은 같다. 두 벡터의 차원이 같고 각 좌표의 뜻과 단위가 같아야 한다."
      className="vector-addition viz-room-for-steps"
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        role="group"
        aria-label="x에 y를 더하는 다섯 단계"
        tabIndex={0}
        onKeyDown={scenes.onKeyDown}
        className="flex min-h-full min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <div data-viz-live-only className="addition-stages grid min-w-0 shrink-0 items-center gap-y-1 sm:my-auto sm:grid-cols-[1.3fr_1fr] sm:gap-x-6 sm:gap-y-3">
          <StableSceneStack
            active={scenes.active}
            className="sm:col-start-2 sm:row-start-1 sm:self-end"
            scenes={SCENES.map(({ label, summary }, i) => (
              <div key={label} className="flex flex-wrap items-baseline justify-between gap-x-2 text-sm sm:flex-col sm:gap-y-3 sm:text-base">
                <h4 className="font-bold">{i + 1}/{SCENES.length} · {label}</h4>
                <span className="font-semibold tabular-nums sm:text-xl">{summary}</span>
              </div>
            ))}
          />
          <div className="sm:col-start-1 sm:row-span-2 sm:row-start-1">
            <AdditionPlane step={scenes.active} />
          </div>
          <StableSceneStack
            active={scenes.active}
            className="sm:col-start-2 sm:row-start-2 sm:self-start"
            scenes={SCENES.map(({ label, note }) => (
              <p key={label} className="break-keep text-sm leading-5 text-foreground sm:text-base sm:leading-7">{note}</p>
            ))}
          />
        </div>
        <p className="sr-only" role="status" aria-atomic="true" data-viz-live-only>
          {SCENES[scenes.active].summary}. {SCENES[scenes.active].note}
        </p>
        <AnimatedSceneControls
          {...scenes}
          labels={labels}
          className="addition-controls"
        />
        <div className="static-reading-only"><AdditionPlane step={4} /></div>
        <StaticSceneList
          labels={SCENES.map(({ label, summary }) => `${label} · ${summary}`)}
          notes={SCENES.map(({ note }) => note)}
        />
      </div>
    </VizFrame>
  );
}
