import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";
import { optimum, welfare } from "../model";
const SCENES = ["기본", "다른 수요", "비용 9", "한도 2", "잉여"] as const;
const NOTES = [
  "p=13−q, 한계비용 7이라면 수량 3, 가격 10에서 이익이 9다. 탄력성 절댓값 10/3의 역수는 가격 기준 마크업 30%와 같다.",
  "비용 7을 유지하고 수요를 p=19−2q로 바꾸면 수량은 3, 가격은 13이 된다. 탄력성의 절댓값은 13/6이고 마크업은 6/13으로 약 46.15%다. 가정한 두 수요를 비교했다.",
  "기본 수요에서 한계비용만 9로 바꾸면 수량 2에 가격 11을 받는다. 탄력성 절댓값은 11/2, 마크업은 2/11이다. 비용도 결과에 영향을 준다.",
  "기본 수요와 비용 7에서 최대 2개를 만들 수 있다면 2개에 가격 11을 고른다. 한계수입 9가 한계비용 7보다 커도 더 만들 수 없다. 이 경계에서는 내부 최적점의 마크업 등식을 쓰지 않는다.",
  "기본 수요와 비용에서 전체 잉여는 수량 6일 때 18, 수량 3일 때 13.5다. 소비자에게서 생산자로 넘어간 9와 양쪽 모두 얻지 못한 4.5를 구별한다. 고정비와 외부 효과는 뺐다.",
] as const;
export default function MarkupViz() {
  const scenes = useAnimatedScenes(SCENES.length, 5500), s = scenes.active;
  const v = s === 1 ? optimum(7, 19, 2) : s === 2 ? optimum(9) : s === 3 ? optimum(7, 13, 1, 2) : optimum();
  return <VizFrame eyebrow="같은 계산의 조건 변경" title="수요·비용·생산 한도를 따로 바꿔 비교한다"
    description="마크업을 계산할 때 분모로 가격을 쓴다. 최적점이 바뀌면 그 점의 탄력성도 달라질 수 있다."
    note="(가정) 직선 수요에서 한 가지 물건을 같은 가격에 판다. 마지막에 잉여를 구할 때는 기본 수요와 비용을 유지한다.">
    <div id={scenes.playbackId} data-viz-canvas tabIndex={0} role="group" aria-label="수요 비용 한도와 잉여의 비교" onKeyDown={scenes.onKeyDown}
      className="flex h-[37rem] min-w-0 flex-col gap-4 outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary">
      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto pr-1">
        <h4 className="text-base font-bold">{SCENES[s]}</h4>
        {s < 4 ? <div className="grid min-h-[12rem] grid-cols-2 gap-3 text-sm leading-7 sm:min-h-0" aria-live="polite">
          <div><p>수량 · 가격</p><p className="font-bold">{v.quantity} · {v.price}</p></div>
          <div><p>이익</p><p className="font-bold">{v.profit}</p></div>
          <div><p>한계수입 · 비용</p><p className="font-bold">{v.marginalRevenue} · {v.marginalCost}</p></div>
          <div><p>가격 기준 마크업</p><p className="font-bold">{((v.markup ?? 0) * 100).toFixed(2)}%</p></div>
          <div className="col-span-2"><p>탄력성 절댓값 {Math.abs(v.elasticity ?? 0).toFixed(4)}</p><p>{s === 3 ? "생산 한도의 경계 · 내부 등식 제외" : "매끄러운 내부 최적점"}</p></div>
        </div> : <div className="min-h-[12rem] space-y-4 text-sm leading-7 sm:min-h-0" aria-live="polite">
          {[6, 3].map(q => { const w = welfare(q); return <div key={q} className="border-l-2 border-primary/50 pl-3"><p className="font-bold">수량 {q} · 가격 {w.price}</p><p>소비자 {w.consumer} + 생산자 {w.producer} = {w.total}</p><p>기준 18보다 작은 잉여 {w.lost}</p></div>; })}
        </div>}
        <p className="min-h-[10.5rem] text-sm leading-7 min-[390px]:min-h-[8.75rem] sm:min-h-0">{NOTES[s]}</p>
      </div>
      <AnimatedSceneControls {...scenes} labels={SCENES} />
    </div>
  </VizFrame>;
}
