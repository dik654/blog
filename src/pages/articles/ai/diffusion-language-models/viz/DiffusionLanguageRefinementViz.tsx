import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = ["전부 MASK", "동시 예측", "낮은 신뢰도 재마스킹", "문장 완성"] as const;

const TOKENS = [
  ["[MASK]", "[MASK]", "[MASK]", "[MASK]", "[MASK]", "[MASK]"],
  ["작은", "모델은", "[MASK]", "지식을", "[MASK]", "찾는다"],
  ["작은", "모델은", "필요한?", "지식을", "[MASK]", "찾는다"],
  ["작은", "모델은", "필요한", "지식을", "밖에서", "찾는다"],
] as const;

const NOTES = [
  "응답 길이 L을 먼저 정하고 L개 위치를 absorbing MASK 상태로 놓고 시작한다.",
  "causal mask가 없는 Transformer는 지금 보이는 token을 모두 써서 가려진 위치의 분포를 한 번에 낸다.",
  "한 번 채웠다고 전부 확정하지는 않는다. 신뢰도가 낮은 위치는 MASK로 되돌려 다음 step에서 문맥 전체를 보고 고친다.",
  "정해 둔 step 예산을 쓰고 MASK가 없어지면 문장이 완성된다. token을 병렬로 예측한다는 말이 실제 걸리는 시간(wall-clock)이 빠르다는 말은 아니다.",
] as const;

export default function DiffusionLanguageRefinementViz() {
  const scenes = useAnimatedScenes(SCENES.length, 2600);
  return (
    <VizFrame
      eyebrow="Masked discrete diffusion"
      title="왼쪽부터 쓰지 않고 문장 전체의 빈칸을 여러 번 고친다"
      description="장면 하나가 reverse step 하나의 상태다. 이미 확정한 token과 아직 MASK인 위치를 함께 읽고, 불확실한 위치만 다음 장면으로 넘긴다."
      note="실제 sampler는 무작위 remasking, confidence 순위, block schedule 같은 여러 정책을 쓸 수 있다. 이 그림은 low-confidence remasking의 감을 잡기 위한 것이다."
    >
      <div
        id={scenes.playbackId}
        data-viz-scene="diffusion-language-refinement-viz"
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="Diffusion language model 반복 복원"
        onKeyDown={scenes.onKeyDown}
        className="flex h-[min(32rem,calc(100svh-15rem))] min-h-[25rem] min-w-0 flex-col overflow-y-auto outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <div data-viz-live-only className="flex min-h-0 flex-1 flex-col">
        <div className="flex min-h-0 flex-1 flex-col justify-center">
          <p className="text-[11px] font-black text-primary">
            복원 단계 · {String(scenes.active + 1).padStart(2, "0")}
          </p>
          <h4 className="mt-2 text-base font-bold">{SCENES[scenes.active]}</h4>
          <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-6">
            {TOKENS[scenes.active].map((token, index) => {
              const masked = token === "[MASK]";
              const uncertain = token.endsWith("?");
              return (
                <div
                  key={`${index}-${token}`}
                  className={`flex min-h-16 items-center justify-center border px-2 text-center font-mono text-xs font-bold ${
                    masked
                      ? "border-border bg-muted/40 text-muted-foreground"
                      : uncertain
                        ? "border-amber-600 bg-amber-500/5 text-foreground"
                        : "border-primary/55 bg-primary/5 text-foreground"
                  }`}
                >
                  {token}
                </div>
              );
            })}
          </div>
          <p className="mt-6 border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground">
            {NOTES[scenes.active]}
          </p>
        </div>
        </div>
        <AnimatedSceneControls {...scenes} labels={SCENES} />
        <ol className="static-reading-only mt-4 list-decimal space-y-3 pl-5 text-sm leading-6">
          {SCENES.map((label, index) => (
            <li key={label}>
              <strong>{label}</strong>
              <span className="mt-1 block text-muted-foreground">{NOTES[index]}</span>
            </li>
          ))}
        </ol>
      </div>
    </VizFrame>
  );
}
