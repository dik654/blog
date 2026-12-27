import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { choicePath } from "./choice-path.ts";

// 2부 공동의 선택 · funding → evidence
const draw = choicePath([
  ["비용 분담", "걷은 돈"],
  ["숫자의 의미", "겉으로 본 합계"],
], { path: ["경제학", "제도와 생활", "공동의 선택"], origin: { x: 222, y: 99 } });

export const ECONOMICS_PART_SOCIETY_SHORT: ShortExplainerSpec = {
  id: "econ-p-society",
  tag: "2부 공동의 선택",
  question: "모두에게 보이는 결과를 보고 누가 비용을 냈는지 알 수 있을까?",
  scenes: [
    {
      label: "출발",
      title: "거리 청소비는 누가 냈을까",
      subtitle: "2부 공동의 선택",
      diagram: draw(0, "깨끗한 거리", ["가게 앞", "청소가 끝남"], ["납부 기록", "누가 냈을까"], "compare"),
      takeaway: "함께 누린 결과와 **납부 기록**은 따로 본다",
      narration: "거리 청소가 끝났다고 해서 모든 가게가 비용을 냈다고 단정할 수 없다. 납부 기록을 확인해야 어느 가게가 얼마를 냈는지 안다.",
      mentions: ["거리", "납부 기록"],
    },
    {
      label: "비용 분담",
      title: "청소를 마쳐도 남는 돈은 다르다",
      subtitle: "3장 · 비용 분담 (가정)",
      diagram: draw(1, "청소비 16만 원", ["모두 납부", "20만 원"], ["8곳 납부", "16만 원"], "compare"),
      takeaway: "청소비가 같아도 **두 곳이 더 내면** 4만 원이 남는다",
      narration: "(가정) 가게 10곳이 2만 원씩 모두 납부하면 20만 원이다. 8곳만 내도 16만 원이 모여 같은 돈을 내고 거리를 청소할 수 있다.",
      mentions: ["모두 납부", "16만 원"],
    },
    {
      label: "숫자의 의미",
      title: "한 나라가 판 금액에는 수입한 부분이 있다",
      subtitle: "4장 · 숫자의 의미 (가정)",
      diagram: draw(2, "수입 부품 60", ["수출액", "100"], ["국내 잔액", "40"]),
      takeaway: "**수출액**에서 부품값을 덜어야 국내에서 나눌 몫이 보인다",
      narration: "(가정) 수출액 100 중 수입 부품에 60을 쓰고 다른 중간재 비용이 없다면 생산 과정에 40이 남는다. 이 금액을 가계가 다 받았다고 할 수는 없다.",
      mentions: ["수출액", "수입 부품"],
    },
  ],
};
