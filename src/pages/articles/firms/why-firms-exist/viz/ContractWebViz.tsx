import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = ["매번 따로 정한다", "미리 범위를 정한다", "범위 안에서 배정한다", "장기 외주와 비교한다"] as const;
const NOTES = [
  "(가정) 같은 담당자에게 여섯 작업을 요청할 때마다 범위와 대금, 납기를 새로 협상한다. 모두 여섯 번 합의해야 한다.",
  "(가정) 보수와 업무 범위, 기간을 미리 정하고 그 안에서 세부 작업을 나중에 배정한다. 고용 계약에 아무것도 쓰지 않는다는 뜻은 아니다.",
  "줄일 수 있는 것은 반복 협상의 일부다. 일은 여전히 여섯 번 지시해야 하고 지시와 검사, 분쟁 처리에도 비용이 든다.",
  "외부 공급자와도 기본 계약을 한 번 맺고 여러 차례 주문할 수 있다. 계약서 한 장만으로 고용 관계가 생기거나 기업 안에서 하는 일이 되지는 않는다.",
] as const;

export default function ContractWebViz() {
  const scenes = useAnimatedScenes(SCENES.length, 5200), s = scenes.active;
  return (
    <VizFrame eyebrow="같은 상대에게 여섯 작업" title="반복해서 협상하는 부분과 나중에 정하는 부분을 나눈다"
      description="사람 수를 그대로 두고 계약과 작업 지시를 견줘 보자. 여섯 작업은 설명을 위한 가정이다."
      note="약정과 법은 어디까지 지시할 수 있는지 제한한다. 계약서의 이름이나 장수만으로 법적 관계를 판단하지 않는다.">
      <div id={scenes.playbackId} data-viz-canvas tabIndex={0} role="group" aria-label="여섯 작업의 계약과 지시 비교" onKeyDown={scenes.onKeyDown}
        className="flex h-[37rem] min-h-[32rem] min-w-0 flex-col gap-5 outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary">
        <div className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto pr-1">
        <h4 className="text-base font-bold">{s + 1}. {SCENES[s]}</h4>
        <p className="min-h-[5.125rem] border-y border-border py-3 text-sm leading-7 min-[390px]:min-h-[3.4rem] sm:min-h-0">{s === 0 ? "요청자 ↔ 담당자: 매번 조건 합의" : s === 3 ? "발주자 ↔ 외부 공급자: 기본 계약 + 개별 주문" : "회사 ↔ 근로자: 보수·업무 범위 등을 먼저 합의"}</p>
        <div className="grid min-h-[15rem] grid-cols-2 gap-3 sm:min-h-0 sm:grid-cols-3">
          {Array.from({ length: 6 }, (_, i) => <div key={i} className="border-l-2 border-primary/50 pl-3 text-sm leading-6">
            <p className="font-bold">작업 {i + 1}</p>
            <p>{s === 0 ? "조건 협상 → 실행" : s === 1 ? "세부 배정은 나중에" : s === 3 ? "주문 → 이행 확인" : "허용 범위 확인 → 배정"}</p>
          </div>)}
        </div>
        <p aria-live="polite" className="min-h-[7rem] text-sm leading-7 min-[390px]:min-h-[5.25rem] sm:min-h-0">{NOTES[s]}</p>
        </div>
        <AnimatedSceneControls {...scenes} labels={SCENES} />
      </div>
    </VizFrame>
  );
}
