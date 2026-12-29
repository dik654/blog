import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = ["두 값이 가능", "결정 직전", "다른 사건 먼저", "미결정 연장"] as const;
const NOTES = [
  "지금 구성 C0에서는 남은 메시지가 어떤 순서로 오느냐에 따라 0도 1도 결정할 수 있다. 두 값이 모두 가능한 구성을 bivalent라고 한다.",
  "지금 메시지 e가 도착하면 이후 가능한 결과가 1로 좁혀진다고 하자. e가 결정값을 하나로 정하는 사건(critical event)이다.",
  "완전 비동기 모델에는 메시지 전달 시한이 없다. 스케줄러는 e와 독립적인 다른 사건 d를 먼저 실행할 수 있다.",
  "d가 일어난 뒤에도 0과 1이 모두 가능한 다음 구성 C1을 만들 수 있다. 이 선택을 반복하면 모든 규칙을 지켜도 결정을 끝없이 미룰 수 있는 실행이 하나 생긴다.",
] as const;

export default function FLPViz() {
  const scenes = useAnimatedScenes(SCENES.length, 3800, { loop: false });
  const active = scenes.active;

  return (
    <VizFrame
      eyebrow="FLP · 한 실행"
      title="결정값을 하나로 좁힐 메시지를 늦추면 두 가능성이 남는다"
      description="완전 비동기 환경에서 결정적 합의를 시도하면 끝나지 않는 허용 실행을 하나 구성할 수 있다는 것이 FLP의 결론이다. 모든 실행이 멈춘다는 뜻은 아니다."
      note="그림의 e와 d는 증명에서 비교하는 두 사건이다. 특정 프로토콜의 패킷 이름으로 쓰지 않았다."
      canvasClassName="p-3 sm:p-5"
    >
      <div id={scenes.playbackId} data-viz-live-only tabIndex={0} role="group" aria-label="FLP의 bivalent 실행" onKeyDown={scenes.onKeyDown} className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
        <div className="grid gap-2 md:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] md:gap-3">
          <div className="border border-border bg-background p-2 sm:p-4" aria-label="구성과 사건 순서">
            <div className="flex min-h-20 items-center gap-1.5 overflow-hidden sm:min-h-24 sm:gap-4">
              <div className={`min-w-14 border p-2 text-center sm:min-w-20 sm:p-3 ${active === 0 ? "border-primary bg-primary/10" : "border-border"}`}>
                <strong className="block text-sm">C0</strong>
                <span className="text-[10px] text-muted-foreground">0 또는 1</span>
              </div>
              <span className="shrink-0 text-muted-foreground">→</span>
              <div className={`min-w-0 flex-1 border p-2 sm:p-3 ${active === 1 ? "border-primary bg-primary/10" : "border-border"}`}>
                <strong className="block break-keep text-[10px] sm:text-xs">e · 결정 직전</strong>
                <span className="mt-1 block text-[9px] leading-4 text-muted-foreground sm:text-[10px]">전달하면 1로 좁혀짐</span>
              </div>
              <span className="shrink-0 text-muted-foreground">→</span>
              <div className={`min-w-14 border p-2 text-center sm:min-w-20 sm:p-3 ${active === 3 ? "border-primary bg-primary/10" : "border-border"}`}>
                <strong className="block text-sm">C1</strong>
                <span className="text-[10px] text-muted-foreground">0 또는 1</span>
              </div>
            </div>
            <div className={`mt-2 border-l-2 pl-2 text-[10px] leading-4 sm:mt-3 sm:pl-3 sm:text-xs sm:leading-5 ${active >= 2 ? "border-primary text-foreground" : "border-border text-muted-foreground"}`}>
              <strong className="block">d · 독립적인 다른 사건</strong>
              {active >= 2 ? "e에 앞서 일어나 다음 미결정 구성을 만든다." : "아직 일어나지 않았다."}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-px bg-border p-px text-[10px] leading-4 sm:text-xs sm:leading-5 md:grid-cols-1" aria-label="FLP가 고정한 전제">
            {[
              ["시간", "전달 상한 없음"],
              ["고장", "최대 한 process 중단"],
              ["방식", "결정적 합의"],
            ].map(([label, value], index) => (
              <div key={label} className={`min-w-0 bg-background p-2 sm:p-3 ${active >= index ? "text-foreground" : "text-muted-foreground"}`}>
                <strong className="block text-primary">{label}</strong>
                <span>{value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-3 border-l-2 border-primary/50 pl-3 sm:mt-4 sm:pl-4">
          <p className="text-[10px] font-black text-primary">{String(active + 1).padStart(2, "0")} · {SCENES[active]}</p>
          <p className="mt-1 min-h-20 break-keep text-xs leading-5 text-muted-foreground sm:min-h-12 sm:text-sm sm:leading-6">{NOTES[active]}</p>
        </div>
        <AnimatedSceneControls {...scenes} labels={SCENES} playLabel="증명 흐름 재생" className="mt-2 sm:mt-4" />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}
