import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = ["네트워크 분할", "A에 쓰기", "B에서 읽기", "B가 즉시 응답", "B가 확인 대기"] as const;
const NOTES = [
  "A와 B는 실행 중이지만 둘 사이에서 메시지가 전달되지 않는다. 분할 내성은 이런 실행도 모델에 포함한다는 뜻이다.",
  "클라이언트 1이 A에 x=1을 쓰고 성공 응답을 받는다. 선형화 가능성을 지키려면 이후에 시작한 읽기에서 1이나 그보다 최신 값을 봐야 한다.",
  "클라이언트 2가 B에 x의 값을 묻는다. B에 기록된 값은 0이다. A가 쓰기를 마쳤는지 확인할 통신 경로가 없다.",
  "B가 0을 돌려주면 요청에는 응답한 셈이다. 하지만 쓰기가 끝난 뒤에도 예전 값을 돌려줬으므로 선형화 가능성을 잃는다.",
  "B가 A를 확인하려고 계속 기다리거나 오류를 돌려주면 최신 값과 충돌할 일은 없다. 대신 모든 요청에 오류 없이 답한다는 CAP의 가용성을 잃는다.",
] as const;

export default function CAPViz() {
  const scenes = useAnimatedScenes(SCENES.length, 3900, { loop: false });
  const active = scenes.active;

  return (
    <VizFrame
      eyebrow="CAP · 두 복제본"
      title="통신이 끊겨 B가 끝난 쓰기를 모르면 두 약속을 함께 지킬 수 없다"
      description="x=0에서 시작해 A의 쓰기와 B의 읽기를 실제 시간 순서대로 놓았다. 끝의 두 장면은 B가 선택할 수 있는 두 가지 방법을 하나씩 보여 준다."
      note="논문에서 가용성은 정상 노드가 받은 모든 요청에 언젠가 오류가 아닌 응답을 돌려주는 성질이다. 얼마나 빨리 답하는지를 뜻하지는 않는다."
      canvasClassName="p-3 sm:p-5"
    >
      <div id={scenes.playbackId} data-viz-live-only tabIndex={0} role="group" aria-label="CAP partition 실행" onKeyDown={scenes.onKeyDown} className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
        <div className="grid grid-cols-[1fr_4.25rem_1fr] items-stretch gap-2 sm:grid-cols-[1fr_7rem_1fr] sm:gap-3">
          <div className={`min-w-0 border p-2 sm:p-4 ${active === 1 ? "border-primary bg-primary/[0.06]" : "border-border bg-background"}`}>
            <p className="text-[9px] font-black text-primary sm:text-[10px]">복제본 A</p>
            <p className="mt-1 text-lg font-black sm:mt-2 sm:text-2xl">x = {active >= 1 ? "1" : "0"}</p>
            <p className="mt-1 break-keep text-[10px] leading-4 text-muted-foreground sm:mt-2 sm:text-xs sm:leading-5">{active >= 1 ? "쓰기 성공" : "초기 상태"}</p>
          </div>

          <div className="flex min-h-16 items-center justify-center border-x border-border text-center sm:min-h-20">
            <div>
              <p className="text-lg font-black text-primary">×</p>
              <p className="break-keep text-[9px] font-bold leading-4 text-muted-foreground sm:text-[10px]">메시지 단절</p>
            </div>
          </div>

          <div className={`min-w-0 border p-2 sm:p-4 ${active >= 2 ? "border-primary bg-primary/[0.06]" : "border-border bg-background"}`}>
            <p className="text-[9px] font-black text-primary sm:text-[10px]">복제본 B</p>
            <p className="mt-1 text-lg font-black sm:mt-2 sm:text-2xl">x = 0</p>
            <p className="mt-1 break-keep text-[10px] leading-4 text-muted-foreground sm:mt-2 sm:text-xs sm:leading-5">
              {active < 2 ? "초기 상태" : active === 3 ? "read → 0 응답" : active >= 4 ? "read → 대기·오류" : "read 요청 도착"}
            </p>
          </div>
        </div>

        <div className="mt-2 grid grid-cols-2 gap-px bg-border p-px sm:mt-3" aria-label="두 응답 정책의 결과">
          <div className={`bg-background p-2 text-[10px] leading-4 sm:p-3 sm:text-xs sm:leading-5 ${active === 3 ? "text-foreground" : "text-muted-foreground"}`}>
            <strong className="block text-primary">0을 즉시 응답</strong>
            응답 약속 유지 · linearizability 위반
          </div>
          <div className={`bg-background p-2 text-[10px] leading-4 sm:p-3 sm:text-xs sm:leading-5 ${active === 4 ? "text-foreground" : "text-muted-foreground"}`}>
            <strong className="block text-primary">확인할 때까지 대기</strong>
            linearizability 보호 · availability 위반
          </div>
        </div>

        <div className="mt-3 border-l-2 border-primary/50 pl-3 sm:mt-4 sm:pl-4">
          <p className="text-[10px] font-black text-primary">{String(active + 1).padStart(2, "0")} · {SCENES[active]}</p>
          <p className="mt-1 min-h-20 break-keep text-xs leading-5 text-muted-foreground sm:min-h-12 sm:text-sm sm:leading-6">{NOTES[active]}</p>
        </div>
        <AnimatedSceneControls {...scenes} labels={SCENES} playLabel="반례 재생" className="mt-2 sm:mt-4" />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}
