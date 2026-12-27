import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";
import { methodCosts } from "../model";

const QUANTITIES = [20, 5, 10, 80, 100] as const;
const SCENES = ["20개", "5개", "10개 동률", "80개 동률", "100개"] as const;
const NOTES = [
  "20개에서는 B가 140으로 가장 싸다. 먼저 60을 쓰고 4를 스무 번 더한다. 하나에 평균 7이 든다.",
  "5개라면 A가 50으로 가장 싸다. B에서는 먼저 쓴 60을 다섯 개에 나눠 평균비용이 16이다. 설비를 들일 수 있어도 새로 갖추는 편이 더 비싸다.",
  "10개를 만들 때 A와 B는 모두 100이다. B가 더 싼 첫 정수 수량은 11개다. 비용이 같은 두 선택지 중 하나가 낭비라고 단정할 수는 없다.",
  "80개에서 B와 C는 모두 380이다. C의 300은 이 설비를 준비하는 데 드는 총액이다. B의 60에 더하지 않는다. 81개부터 C가 더 싸다.",
  "100개에서는 C가 400으로 가장 싸다. B도 20개에서 평균 7이었지만 100개에선 4.6이 든다. 같은 설비의 고정비를 나눠 아낀 돈과 다른 설비를 골라 아낀 돈을 나눠 보자.",
] as const;
export default function DetourViz() {
  const scenes = useAnimatedScenes(SCENES.length, 5400), c = methodCosts(QUANTITIES[scenes.active]);
  return <VizFrame eyebrow="같은 부품, 세 방법" title="먼저 쓰는 돈과 개수만큼 더 쓰는 돈을 합친다"
    description="같은 기간에 드는 돈을 비교한다. 품질과 생산량을 맞추고 세 방법 중 하나를 새로 고른다고 가정한다."
    note="(가정) 팔릴 수량을 알고 가동 여력이 충분하다. 계산에서 뺀 재료비 등은 세 방법이 같다. 실제 업체의 견적은 아니다.">
    <div id={scenes.playbackId} data-viz-canvas tabIndex={0} role="group" aria-label="수량별 세 생산 방법의 비용" onKeyDown={scenes.onKeyDown}
      className="flex h-[37rem] min-w-0 flex-col gap-4 outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary">
      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto pr-1">
        <h4 className="min-h-[3rem] text-base font-bold min-[390px]:min-h-[1.5rem] sm:min-h-0">{c.quantity}개 · 최저 {c.minimum} · 방법 {c.minimizers.join(" 또는 ")}</h4>
        <div className="space-y-4" aria-live="polite">
          {c.rows.map(m => <div key={m.id} className="border-l-2 border-primary/50 pl-3">
            <p className="text-sm font-bold">{m.id} · {m.label} {m.total === c.minimum ? "(최저)" : ""}</p>
            <p className="mt-1 text-sm">{m.setup} + {m.unit} × {c.quantity} = {m.total}</p>
            <p className="mt-1 text-sm text-muted-foreground">하나당 평균 {Number(m.average.toFixed(2))}</p>
          </div>)}
        </div>
        <p className="min-h-[10.5rem] text-sm leading-7 min-[390px]:min-h-[8.75rem] sm:min-h-0">{NOTES[scenes.active]}</p>
      </div>
      <AnimatedSceneControls {...scenes} labels={SCENES} />
    </div>
  </VizFrame>;
}
