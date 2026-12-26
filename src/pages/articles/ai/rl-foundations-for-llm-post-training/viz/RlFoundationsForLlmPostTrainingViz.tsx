import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/**
 * 한 mechanism: 5-step trajectory 끝에서만 reward +1 을 받을 때, return G_t 가
 * 감가율(γ=0.9)로 거꾸로 누적되며 이른 action 에도 같은 모양의 credit 이 도달한다는 것.
 * 마지막 장면은 같은 γ 로 horizon 을 20 step 까지 늘리면 첫 action 의 credit 이
 * 거의 사라진다는 것을 고정된 5-column layout 안에 별도 비교 줄로 보여 준다.
 * stage 높이는 네 장면 모두 같은 SVG 영역(트래젝토리 행 + return 막대 행 + 비교 행)을
 * 그리고 값·강조만 바꿔 고정한다.
 */
const SCENES = [
  "5-step trajectory, reward는 끝에만",
  "Return G_t: 끝에서 거꾸로 누적",
  "이른 action a1 에도 같은 모양의 credit",
  "Horizon 을 20 step 으로 늘리면 credit이 거의 사라짐",
] as const;

const NOTES = [
  "행동 a1..a5를 고른 5-step trajectory다. 중간 reward는 전부 0이고 마지막 step에서만 r=+1을 받는다.",
  "Return G_t = r_t + γ·G_(t+1)을 t=5에서 t=1 방향으로 계산한다. γ=0.9이면 G5=1.00, G4=0.90, G3=0.81, G2=0.729, G1=0.656이 나온다.",
  "Policy gradient는 모든 action의 log-probability를 그 시점의 G_t만큼 밀어 올린다. a1은 4 step 전 action인데도 0.656이라는 몫을 받는데, 이것이 a1이 실제로 성공에 기여한 정도인지는 return 계산만으로 알 수 없다.",
  "같은 γ=0.9를 20-step trajectory에 적용하면 첫 action의 credit은 γ^19 ≈ 0.135로, 5-step일 때(0.656)보다 훨씬 작다. Trajectory가 길수록 앞쪽 action에 남는 신호가 옅어지니 long-horizon credit assignment가 어려운 것이다.",
] as const;

type Step = { id: string; label: string };
const STEPS: readonly Step[] = [
  { id: "a1", label: "a1" },
  { id: "a2", label: "a2" },
  { id: "a3", label: "a3" },
  { id: "a4", label: "a4" },
  { id: "a5", label: "a5" },
];
const GAMMA = 0.9;
// G_t = r_t + γ·G_(t+1), 마지막 step 만 reward 1이라 G_t = γ^(5-t)
const G = [Math.pow(GAMMA, 4), Math.pow(GAMMA, 3), Math.pow(GAMMA, 2), Math.pow(GAMMA, 1), 1];
const G20_FIRST = Math.pow(GAMMA, 19);

export default function RlFoundationsForLlmPostTrainingViz() {
  const scenes = useAnimatedScenes(SCENES.length, 5200, { loop: false });
  const scene = scenes.active;
  return (
    <VizFrame
      eyebrow="Return · credit assignment"
      title="return이 거꾸로 누적되면서 앞쪽 action에도 credit이 남는다"
      description="위 행은 5-step trajectory와 reward, 가운데 막대는 시점마다의 return G_t, 아래 줄은 20-step으로 늘렸을 때 첫 action의 credit을 비교한 것이다."
      note="실제 학습에서는 이런 trajectory를 수백~수천 개 뽑아 평균하며, reward를 중간에 줄 수도 있다(다음 글의 dense reward). 그림은 sparse reward와 trajectory 하나로 단순화했다."
    >
      <div
        id={scenes.playbackId}
        data-viz="rl-return-credit-assignment"
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="Return의 역방향 누적과 credit assignment 문제"
        onKeyDown={scenes.onKeyDown}
        className="flex h-[min(32rem,calc(100svh-15rem))] min-h-[25rem] min-w-0 flex-col overflow-y-auto outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <div className="flex min-h-0 flex-1 flex-col justify-center">
          <p className="text-[11px] font-black text-primary">
            Scene · {String(scene + 1).padStart(2, "0")}
          </p>
          <h4 className="mt-2 text-base font-bold">{SCENES[scene]}</h4>
          <div className="mt-4 border border-border p-3" role="img" aria-label="5-step trajectory의 return 역방향 누적과 20-step 비교">
            <div className="grid grid-cols-5 gap-1.5">
              {STEPS.map((step, index) => {
                const isLast = index === STEPS.length - 1;
                const highlight = scene >= 2 && index === 0;
                return (
                  <div key={step.id} className="min-w-0 text-center">
                    <div className={`border py-1 font-mono text-[10px] font-bold ${highlight ? "border-primary bg-primary/10 text-primary" : "border-border"}`}>
                      {step.label}
                    </div>
                    <p className="mt-1 font-mono text-[9px] text-muted-foreground">{isLast ? "r=+1" : "r=0"}</p>
                    <div className="mt-2 flex h-16 items-end justify-center border-b border-border">
                      <span
                        className={`block w-5 transition-[height] ${highlight ? "bg-primary/70" : "bg-muted-foreground/45"}`}
                        style={{ height: scene >= 1 ? `${G[index] * 100}%` : "0%" }}
                      />
                    </div>
                    <p className="mt-1 whitespace-nowrap font-mono text-[9px] text-muted-foreground">
                      {scene >= 1 ? `G${index + 1}=${G[index].toFixed(3)}` : "G?=–"}
                    </p>
                  </div>
                );
              })}
            </div>
            <p className="mt-3 border-t border-border pt-2 font-mono text-[10px] leading-5 text-muted-foreground">
              {scene === 3
                ? `T=5: G1=${G[0].toFixed(3)} · T=20: G1≈${G20_FIRST.toFixed(3)}`
                : "T=5 trajectory · 마지막 장면에서 T=20과 비교"}
            </p>
          </div>
          <p className="mt-4 border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground">
            {NOTES[scene]}
          </p>
        </div>
        <noscript>
          <ol className="space-y-2 text-sm leading-6">
            {SCENES.map((label, index) => (
              <li key={label}>
                <strong>{index + 1}. {label}</strong> — {NOTES[index]}
              </li>
            ))}
          </ol>
        </noscript>
        <AnimatedSceneControls {...scenes} labels={SCENES} />
      </div>
    </VizFrame>
  );
}
