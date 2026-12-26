import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/**
 * 한 mechanism: 6-station 경로에서 sparse reward(끝에만 +1)로는 여러 rollout 이
 * 목표 전에 멈춰 reward 가 전부 0 으로 남고, 같은 경로에 process reward(단계마다
 * 목표에 가까워진 만큼)를 주면 매 step 에 신호가 생겨 policy 가 goal 로 수렴한다는 것.
 * stage 높이는 네 장면 모두 같은 station 행 + reward 막대 행 + rollout 표시 행을
 * 그리고 값·강조만 바꿔 고정합니다. 촘촘한 신호가 비교 근거를 늘릴 뿐 올바른
 * 정책으로의 수렴을 보장하지 않는다는 경계도 마지막 장면에 남깁니다.
 */
const SCENES = [
  "Sparse reward: 목표(S6)에 도달해야만 +1",
  "세 rollout 모두 목표 전에 멈춰 reward가 0",
  "Process reward: 매 step마다 진척만큼 신호",
  "어느 방향이 goal에 가까웠는지 비교할 신호가 생김",
] as const;

const NOTES = [
  "S1에서 출발해 S6(goal)에 닿아야만 reward +1을 받는 sparse reward 환경이다. 그전까지는 어느 step이든 0이다.",
  "독립된 세 rollout이 각각 S3·S2·S4에서 멈췄다. 셋 다 목표에 못 미쳐 reward가 0뿐이니, policy는 어느 방향이 나은지 배울 신호를 얻지 못한다.",
  "같은 경로에 process reward를 주면 step마다 S1→S6 진척 비율만큼 값을 받는다. S3까지만 가도 0.5라는 부분 신호가 남는다.",
  "중간 상태에서도 0이 아닌 신호가 생기므로 어느 방향이 더 나았는지 견줄 근거가 생긴다. 다만 신호가 촘촘하다고 올바른 정책으로 수렴한다는 보장은 없다.",
] as const;

const STATIONS = ["S1", "S2", "S3", "S4", "S5", "S6"] as const;
const N = STATIONS.length;
const COL_X = [40, 96, 152, 208, 264, 320];
const STOPS = [2, 1, 3]; // 0-indexed: S3, S2, S4 에서 멈춘 세 rollout
const BAR_MAX = 56;
const BAR_BASE = 168;

export default function RewardDesignForVerifiableRlViz() {
  const scenes = useAnimatedScenes(SCENES.length, 5200, { loop: false });
  const scene = scenes.active;
  const showBars = scene >= 2;
  return (
    <VizFrame
      eyebrow="Sparse reward · process reward"
      title="같은 경로에서 sparse reward는 신호가 없고 process reward는 step마다 신호를 남긴다"
      description="위 행은 S1~S6 station, 가운데 점은 세 rollout이 멈춘 자리, 아래 막대는 station마다의 reward 값이다."
      note="실제로는 수십~수백 rollout을 병렬로 돌리며 reward 함수 하나를 여러 trajectory에 거듭 적용한다. 그림은 rollout 3개와 6-station 경로로 단순화했다."
    >
      <div
        id={scenes.playbackId}
        data-viz="reward-signal-density"
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="Sparse reward와 process reward의 신호 차이"
        onKeyDown={scenes.onKeyDown}
        className="flex h-[min(32rem,calc(100svh-15rem))] min-h-[25rem] min-w-0 flex-col overflow-y-auto outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <div className="flex min-h-0 flex-1 flex-col justify-center">
          <p className="text-[11px] font-black text-primary">
            Scene · {String(scene + 1).padStart(2, "0")}
          </p>
          <h4 className="mt-2 text-base font-bold">{SCENES[scene]}</h4>
          <div className="mt-4 border border-border p-3">
            <svg viewBox="0 0 360 190" className="mx-auto h-auto w-full max-w-[24rem]" role="img" aria-label="6-station 경로의 sparse·process reward 비교">
              <text x={6} y={12} className="fill-muted-foreground font-mono text-[8px]">Station</text>
              <text x={6} y={52} className="fill-muted-foreground font-mono text-[8px]">Rollout</text>
              <text x={6} y={92} className="fill-muted-foreground font-mono text-[8px]">Reward</text>

              {STATIONS.map((label, i) => {
                const x = COL_X[i];
                const isGoal = i === N - 1;
                const reached = scene === 3;
                return (
                  <g key={label}>
                    {i > 0 && <line x1={COL_X[i - 1] + 14} y1={22} x2={x - 14} y2={22} strokeWidth={1} className="stroke-border" />}
                    <rect
                      x={x - 14}
                      y={12}
                      width={28}
                      height={20}
                      strokeWidth={isGoal ? 1.25 : 1}
                      className={isGoal ? "fill-primary/10 stroke-primary" : "fill-transparent stroke-border"}
                    />
                    <text x={x} y={26} textAnchor="middle" className="fill-foreground font-mono text-[8px]">
                      {isGoal ? "Goal" : label}
                    </text>

                    {STOPS.includes(i) && scene <= 1 && (
                      <circle cx={x} cy={44} r={4} strokeWidth={1} className={scene === 1 ? "fill-muted-foreground/60 stroke-border" : "fill-transparent stroke-border"} />
                    )}
                    {isGoal && reached && (
                      <circle cx={x} cy={44} r={4} strokeWidth={1.25} className="fill-primary stroke-primary" />
                    )}

                    <rect
                      x={x - 10}
                      y={BAR_BASE - (showBars ? ((i + 1) / N) * BAR_MAX : 0)}
                      width={20}
                      height={showBars ? ((i + 1) / N) * BAR_MAX : 0}
                      className={reached && isGoal ? "fill-primary/70" : "fill-muted-foreground/50"}
                    />
                    <line x1={x - 14} y1={BAR_BASE} x2={x + 14} y2={BAR_BASE} strokeWidth={1} className="stroke-border" />
                    <text x={x} y={182} textAnchor="middle" className="fill-muted-foreground font-mono text-[8px]">
                      {showBars ? ((i + 1) / N).toFixed(2) : i === N - 1 ? "0/+1" : "0"}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
          <p className="mt-4 border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground">
            {NOTES[scene]}
          </p>
        </div>
        <noscript>
          <ol className="space-y-2 text-sm leading-6">
            {SCENES.map((label, index) => (
              <li key={label}><strong>{index + 1}. {label}</strong> — {NOTES[index]}</li>
            ))}
          </ol>
        </noscript>
        <AnimatedSceneControls {...scenes} labels={SCENES} />
      </div>
    </VizFrame>
  );
}
