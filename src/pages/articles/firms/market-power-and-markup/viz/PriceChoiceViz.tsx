import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";
import { sale } from "../model";
const SCENES = ["두 계획", "매출", "+9 −3", "이익"] as const;
const NOTES = [
  "같은 기간에 가격 10이면 3개, 가격 9면 4개가 팔린다고 가정한다. 이미 팔린 물건의 가격을 고치는 일이 아니다.",
  "매출은 각각 10×3=30과 9×4=36이다. 값을 내린 계획에서 6이 더 들어온다.",
  "한 개를 더 팔아 9를 받아도 다른 세 개에서는 하나당 1씩 덜 받는다. 두 변화를 합치면 9−3=6이다.",
  "하나 더 만드는 데 7이 든다. 매출 증가 6에서 7을 빼면 이익은 1 줄어든다. 두 계획에 남는 돈은 각각 9와 8이다.",
] as const;
export default function PriceChoiceViz() {
  const scenes = useAnimatedScenes(SCENES.length, 5400), s = scenes.active;
  const a = sale(3), b = sale(4);
  return <VizFrame eyebrow="같은 판매 기간" title="가격을 낮춘 계획에서 전체 이익까지 비교한다"
    description="새로 한 개를 팔아 받을 돈과 다른 세 개에서 덜 받을 돈을 함께 센다."
    note="(가정) 같은 물건에 같은 가격을 받는다. 한 개에 7이 들며 필요한 만큼 만들 수 있다.">
    <div id={scenes.playbackId} data-viz-canvas tabIndex={0} role="group" aria-label="가격 10과 9의 판매 계획 비교" onKeyDown={scenes.onKeyDown}
      className="flex h-[37rem] min-w-0 flex-col gap-4 outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary">
      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto pr-1">
        <h4 className="text-base font-bold">{SCENES[s]}</h4>
        <div className="flex min-h-[18.5rem] flex-col gap-4 sm:min-h-0">
        <div className="grid grid-cols-2 gap-3">
          {[a, b].map(v => <div className="border-l-2 border-primary/50 pl-3 text-sm leading-7" key={v.quantity}>
            <p className="font-bold">가격 {v.price} · {v.quantity}개</p>
            <p>{s >= 1 ? `매출 ${v.revenue}` : "가격 × 수량"}</p>
            {s === 3 && <><p>비용 {v.cost}</p><p className="font-bold">이익 {v.profit}</p></>}
          </div>)}
        </div>
        {s >= 2 && <div aria-live="polite" className="border-y border-border py-3 text-sm leading-7">
          <p>새 한 개 +9</p><p>다른 세 개 −3</p><p className="font-bold">매출 증가 +6</p>
          {s === 3 && <><p>추가 생산 비용 −7</p><p className="font-bold">이익 변화 −1</p></>}
        </div>}
        </div>
        <p className="min-h-[7rem] text-sm leading-7 min-[390px]:min-h-[5.25rem] sm:min-h-0">{NOTES[s]}</p>
      </div>
      <AnimatedSceneControls {...scenes} labels={SCENES} />
    </div>
  </VizFrame>;
}
