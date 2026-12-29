import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = ["GST 이전", "100ms 만료", "200ms 만료", "400ms 안에 도착", "결정"] as const;
const NOTES = [
  "GST 전에는 지연 시간에 상한이 없을 수도 있다. 이 구간에 합의가 진행된다고 약속하지 않아도 안전성 규칙은 계속 지켜야 한다.",
  "안정된 뒤 실제 지연이 300ms라면 대기 시간 100ms로는 정직한 리더의 메시지도 제때 받지 못한다. 다음 라운드로 넘어가지만 고장이 입증된 것은 아니다.",
  "200ms도 실제 지연보다 짧아 다시 시간이 만료된다. 라운드 번호가 바뀌므로 뒤늦게 도착한 이전 라운드의 메시지를 지금 내릴 결정에 그대로 쓸 수 없다.",
  "대기 시간을 400ms로 늘린 라운드에서는 제안과 표가 300ms 안에 도착할 수 있다. 이제 합의를 진행할 조건이 갖춰진다.",
  "충분한 표와 올바른 증거가 모여 값을 결정한다. 결정이 충돌하지 않게 막아 준 것은 라운드와 잠금, 증거에 관한 규칙이다. 400ms라는 대기 시간 자체가 안전성을 보장하지는 않는다.",
] as const;
const TIMEOUTS = [0, 100, 200, 400, 400] as const;

export default function ConsensusClassViz() {
  const scenes = useAnimatedScenes(SCENES.length, 3700, { loop: false });
  const active = scenes.active;
  const timeout = TIMEOUTS[active];

  return (
    <VizFrame
      eyebrow="부분 동기 · 진행 조건"
      title="얼마나 기다려야 메시지가 제때 도착할까?"
      description="통신이 안정된 뒤 실제 지연이 300ms라고 가정하고 대기 시간을 100→200→400ms로 늘린다. 대기 시간을 조절하면 합의를 진행하는 데 도움이 된다. 안전성은 별도의 증거 규칙으로 지킨다."
      note="DLS의 부분 동기 모델은 프로토콜이 무엇을 보장하는지 설명하기 위해 시간에 관한 가정을 둔다. 실제 인터넷이 반드시 특정 시각에 안정된다는 측정 결과로 읽을 수 없다."
      canvasClassName="p-3 sm:p-5"
    >
      <div id={scenes.playbackId} data-viz-live-only tabIndex={0} role="group" aria-label="부분 동기 모델의 타임아웃 증가와 진행" onKeyDown={scenes.onKeyDown} className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
        <div className="grid grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] gap-2 md:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] md:gap-3">
          <div className="min-w-0 border border-border bg-background p-2 sm:p-4">
            <div className="flex items-end justify-between gap-2 sm:gap-4">
              <div>
                <p className="text-[9px] font-black text-primary sm:text-[10px]">현재 라운드</p>
                <p className="mt-1 text-lg font-black sm:mt-2 sm:text-2xl">{active === 0 ? "상한 없음" : `${timeout}ms`}</p>
              </div>
              <div className="text-right text-[9px] leading-4 text-muted-foreground sm:text-xs sm:leading-5">
                <p>안정 뒤 실제 지연</p>
                <strong className="text-foreground">300ms</strong>
              </div>
            </div>
            <div className="mt-3 h-2 overflow-hidden bg-muted sm:mt-5 sm:h-3" aria-label={`현재 타임아웃 ${timeout}ms`}>
              <div className={`h-full bg-primary transition-[width] duration-300 ${active === 0 ? "w-0" : timeout < 300 ? timeout === 100 ? "w-1/4" : "w-1/2" : "w-full"}`} />
            </div>
            <div className="mt-1 flex justify-between text-[8px] text-muted-foreground sm:mt-2 sm:text-[10px]"><span>0</span><span>300ms 도착</span><span>400</span></div>
          </div>

          <div className="grid min-w-0 gap-px bg-border p-px text-[9px] leading-4 sm:text-xs sm:leading-5">
            <div className="bg-background p-2 sm:p-3">
              <strong className="block text-primary">진행성</strong>
              <span>{active < 3 ? "아직 보장 못 함" : active === 3 ? "조건 충족" : "결정 완료"}</span>
            </div>
            <div className="bg-background p-2 sm:p-3">
              <strong className="block text-primary">안전성</strong>
              <span>증거 규칙으로 보호</span>
            </div>
            <div className="bg-background p-2 sm:p-3">
              <strong className="block text-primary">이전 메시지</strong>
              <span>라운드 번호로 구분</span>
            </div>
          </div>
        </div>

        <div className="mt-3 border-l-2 border-primary/50 pl-3 sm:mt-4 sm:pl-4">
          <p className="text-[10px] font-black text-primary">{String(active + 1).padStart(2, "0")} · {SCENES[active]}</p>
          <p className="mt-1 min-h-20 break-keep text-xs leading-5 text-muted-foreground sm:min-h-12 sm:text-sm sm:leading-6">{NOTES[active]}</p>
        </div>
        <AnimatedSceneControls {...scenes} labels={SCENES} playLabel="진행 과정 재생" className="mt-2 sm:mt-4" />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}
