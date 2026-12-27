import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { choicePath } from "./choice-path.ts";

// 4부 점포와 토지 · lease → residual
const draw = choicePath([
  ["임대와 양도", "인수할 물건"],
  ["공간의 가치", "남는 금액"],
], { path: ["경제학", "기업과 가게", "점포와 토지"], origin: { x: 66, y: 173 } });

export const ECONOMICS_PART_SPACE_SHORT: ShortExplainerSpec = {
  id: "econ-p-space",
  tag: "4부 점포와 토지",
  question: "점포를 떠날 때 받은 돈은 어디에서 왔을까?",
  scenes: [
    {
      label: "출발",
      title: "처음 맡긴 돈과 매달 내는 돈을 나눈다",
      subtitle: "4부 점포와 토지 (가정)",
      diagram: draw(0, "점포 임대", ["보증금", "3000만 원"], ["월세", "매달 200만 원"], "compare"),
      takeaway: "공제할 돈이 없으면 **보증금**은 돌려받는다",
      narration: "(가정) 점주가 보증금 3000만 원을 맡기고 월세 200만 원을 낸다. 약정대로 점포를 돌려주고 공제할 돈이 없으면 보증금을 전액 돌려받는다.",
      mentions: ["보증금", "월세"],
    },
    {
      label: "임대와 양도",
      title: "새 점주가 건네는 돈은 무엇의 값일까",
      subtitle: "9장 · 임대와 양도 (가정)",
      diagram: draw(1, "보증금 별도", ["시설 2000만 원", "재고 300만 원"], ["기대까지 포함", "3300만 원"]),
      takeaway: "기존 손님이 다시 올 **기대**에도 값을 매겼다",
      narration: "(가정) 시설 2000만 원과 재고 300만 원에 단골이 다시 올 기대 1000만 원을 더한다. 양도 대금 3300만 원에는 보증금이 들어 있지 않다.",
      mentions: ["시설", "재고", "3300만 원"],
    },
    {
      label: "공간의 가치",
      title: "임대인과는 따로 정산한다",
      subtitle: "10장 · 공간의 가치 (가정)",
      diagram: draw(2, "기존 점주", ["월세 400만 원", "복구 600만 원"], ["보증금 반환", "2000만 원"]),
      takeaway: "**미납 월세와 복구비**를 공제하기로 하면 반환액이 줄어든다",
      narration: "(가정) 미납 월세 400만 원과 복구비 600만 원을 보증금 3000만 원에서 빼기로 합의했다. 이때 임대인이 돌려줄 돈은 2000만 원이다.",
      mentions: ["400만 원", "600만 원", "2000만 원"],
    },
  ],
};
