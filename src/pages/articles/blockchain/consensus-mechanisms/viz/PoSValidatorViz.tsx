import VizFrame from "@/components/viz/VizFrame";
import { ShareBars } from "./ParticipationViz";

export default function PoSValidatorViz() {
  return (
    <VizFrame
      eyebrow="지분에 비례해 한 명을 뽑는 예 (가정)"
      title="D를 뽑을 확률은 40%다"
      description="전체 지분은 100이다. 막대 한 칸이 지분 10이고 P(select)는 이번에 제안자로 뽑힐 확률이다."
      note="B가 뽑힐 확률은 A의 두 배다. D가 가장 유리해도 한 번의 제안 차례(slot)에는 다른 사람이 뽑힐 수 있다."
    >
      <ShareBars probability />
    </VizFrame>
  );
}
