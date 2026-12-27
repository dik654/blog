import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { choicePath } from "./choice-path.ts";

// 1장 기업의 비용 · firms/why-firms-exist → firms/scale-and-cost-structure → firms/market-power-and-markup
const draw = choicePath([
  ["안과 밖", "조정 비용"],
  ["설비 선택", "준비비 분산"],
  ["판매 이익", "한 개 더 팔면"],
], { path: ["경제학", "2권 기업과 가게", "기업의 비용"], origin: { x: 222, y: 25 } });

export const ECONOMICS_CHAPTER_FIRM_SHORT: ShortExplainerSpec = {
  id: "econ-c-firm",
  tag: "1장 기업의 비용",
  question: "같은 일을 더 많이 하면 비용도 이익도 함께 늘어날까?",
  scenes: [
    {
      label: "출발",
      title: "다음 일은 어디에 맡길까",
      subtitle: "1장 기업의 비용 (가정)",
      diagram: draw(0, "여섯 가지 일", ["밖에 맡기면", "일마다 4"], ["직접 하면", "1부터 6까지"], "compare"),
      takeaway: "생산비를 같게 두고 **조정 비용**만 비교한다",
      narration: "(가정) 밖에 맡기면 일을 맞추는 비용은 일마다 4다. 정해진 순서대로 직접 하면 다음 일의 조정 비용이 1부터 6까지 하나씩 올라간다.",
      mentions: ["밖에 맡기면", "일마다 4"],
    },
    {
      label: "안과 밖",
      title: "넷째 일은 어느 쪽에 둬도 같다",
      subtitle: "1.1 · 안과 밖 (가정)",
      diagram: draw(1, "넷째 일", ["내부 3개", "6과 12"], ["내부 4개", "10과 8"], "compare"),
      takeaway: "넷째 일을 옮기면 안팎의 비용이 4씩 엇갈려 **합계는 18**이다",
      narration: "(가정) 일 3개만 내부에서 처리하면 안과 밖의 비용은 6과 12다. 일 4개를 내부에서 처리하면 10과 8이 된다. 다섯째부터는 옮길 때 드는 비용이 더 크다.",
      mentions: ["6과 12", "10과 8"],
    },
    {
      label: "설비 선택",
      title: "주문이 커지면 싼 설비가 바뀐다",
      subtitle: "1.2 · 설비 선택 (가정)",
      diagram: draw(2, "생산비 비교", ["부품 20개", "B 140, C 320"], ["부품 100개", "B 460, C 400"], "compare"),
      takeaway: "처음에 많이 드는 **C**가 큰 주문에서 유리해진다",
      narration: "(가정) B는 준비에 60, 부품마다 4가 든다. C는 준비에 300, 부품마다 1이 든다. 부품 20개면 B가 140으로 싸고 부품 100개면 C가 400으로 싸다.",
      mentions: ["부품 20개", "부품 100개"],
    },
    {
      label: "판매 이익",
      title: "가격을 낮춰 한 개 더 팔았다",
      subtitle: "1.3 · 판매 이익 (가정)",
      diagram: draw(3, "개당 비용 7", ["가격 10에 3개", "매출 30, 이익 9"], ["가격 9에 4개", "매출 36, 이익 8"], "compare"),
      takeaway: "모든 제품의 값을 내리면 **매출이 늘어도 이익은 줄 수 있다**",
      narration: "(가정) 고정비는 없고 개당 비용은 7이다. 가격 10에 3개를 팔면 이익은 9다. 가격 9에 4개를 팔면 매출은 36으로 늘어도 이익은 8로 줄어든다.",
      mentions: ["가격 10", "가격 9"],
    },
  ],
};
