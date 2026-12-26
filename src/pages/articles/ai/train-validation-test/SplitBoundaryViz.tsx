import VizFrame from "@/components/viz/VizFrame";
import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

const SCENES = ["train", "validation", "test", "재사용 경계"] as const;
const partitions = [
  { label: "TRAIN 800명", width: "66.6%", color: "bg-sky-500", purpose: "parameter를 학습" },
  { label: "VAL 200명", width: "16.7%", color: "bg-violet-500", purpose: "후보를 선택" },
  { label: "TEST 200명", width: "16.7%", color: "bg-emerald-500", purpose: "마지막 보고" },
] as const;

export default function SplitBoundaryViz() {
  const scenes = useAnimatedScenes(SCENES.length);
  return (
    <VizFrame
      eyebrow="평가 경계"
      title="세 묶음의 이름은 비율이 아니라 서로 다른 결정에서 나온다"
      description="같은 1,200명에서 출발하지만 train은 weight를, validation은 선택을, test는 최종 보고만 바꿀 수 있다."
      note="800·200·200은 역할을 보이려는 가정이다. 실제 비율과 group·time 경계는 배포 단위에 맞춰야 한다."
    >
      <div
        id={scenes.playbackId}
        tabIndex={0}
        role="group"
        aria-label="train, validation, test 묶음 애니메이션"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <div className="flex h-14 w-full overflow-hidden border border-border bg-background">
          {partitions.map((part, index) => (
            <div key={part.label} style={{ width: part.width }} className={`relative border-r border-background/70 last:border-r-0 ${part.color} ${scenes.active === index ? "opacity-100" : "opacity-30"}`}>
              <span className="absolute inset-0 flex items-center justify-center px-1 text-[9px] font-black text-white sm:text-xs">{part.label}</span>
            </div>
          ))}
        </div>
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {partitions.map((part, index) => (
            <div key={part.label} className={`border p-4 transition-all ${scenes.active === index ? "border-primary bg-primary/10" : "border-border opacity-55"}`}>
              <p className="font-mono text-xs font-black">{part.label}</p>
              <p className="mt-2 text-sm font-bold">{part.purpose}</p>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">{index === 0 ? "gradient가 weight에 반영된다" : index === 1 ? "score를 보고 hyperparameter·checkpoint를 고른다" : "선택이 끝난 뒤 한 번 열어 generalization을 보고한다"}</p>
            </div>
          ))}
        </div>
        <div className={`mt-5 grid gap-3 border p-4 sm:grid-cols-[1fr_auto_1fr] sm:items-center ${scenes.active === 3 ? "border-amber-500 bg-amber-500/10" : "border-border opacity-55"}`}>
          <div><p className="text-xs font-black text-amber-700 dark:text-amber-400">test를 보고 설정을 바꾼다</p><p className="mt-1 text-xs text-muted-foreground">결과가 선택 feedback으로 돌아간다</p></div>
          <span aria-hidden className="hidden text-xl font-black text-amber-600 sm:block">↺</span>
          <div><p className="text-xs font-black">test가 validation의 역할로 바뀐다</p><p className="mt-1 text-xs text-muted-foreground">새 final holdout이 없으면 독립 보고를 할 수 없다</p></div>
        </div>
        <AnimatedSceneControls {...scenes} labels={SCENES} />
      </div>
    </VizFrame>
  );
}
