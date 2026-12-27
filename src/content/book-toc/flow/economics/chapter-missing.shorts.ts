import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { choicePath } from "./choice-path.ts";

// 3장 빠진 비용 · market-failure/externalities-and-social-cost → market-failure/public-goods-and-commons → market-failure/information-asymmetry
const draw = choicePath([
  ["이웃의 피해", "사회 전체"],
  ["가로등", "함께 누릴 때"],
  ["중고차", "모르는 품질"],
], { path: ["경제학", "1권 시장과 경제", "빠진 비용"], origin: { x: 66, y: 99 } });

export const ECONOMICS_CHAPTER_MISSING_SHORT: ShortExplainerSpec = {
  id: "econ-c-missing",
  tag: "3장 빠진 비용",
  question: "거래 당사자가 아는 값으로 어떤 비용을 놓칠까?",
  scenes: [
    {
      label: "출발",
      title: "거래 당사자에게는 이득도 손해도 없다",
      subtitle: "3장 빠진 비용 (가정)",
      diagram: draw(0, "네 번째 거래", ["구매자가 낼 값", "7"], ["판매자의 비용", "7"], "compare"),
      takeaway: "거래 밖에 있는 **이웃**을 살펴본다",
      narration: "(가정) 네 번째 물건에 구매자가 낼 값과 판매자의 비용은 모두 7이다. 이웃에게 피해가 생겨도 두 값은 그대로일 수 있다.",
      mentions: ["구매자가 낼 값", "판매자의 비용"],
    },
    {
      label: "이웃의 피해",
      title: "판매자가 내지 않은 비용이 있다",
      subtitle: "3.1 · 이웃의 피해 (가정)",
      diagram: draw(1, "물건 한 개", ["생산 비용", "7"], ["피해 2 포함", "사회 비용 9"]),
      takeaway: "네 번째 물건의 값이 **7**이라면 피해까지 셌을 때 2를 잃는다",
      narration: "(가정) 물건 하나를 만들 때 이웃에게 피해 2가 생긴다. 네 번째 물건의 생산 비용 7에 이를 더하면 사회 비용 9가 된다.",
      mentions: ["피해 2", "사회 비용 9"],
    },
    {
      label: "가로등",
      title: "같은 불빛을 세 사람이 누린다",
      subtitle: "3.2 · 가로등 (가정)",
      diagram: draw(2, "한 개에 비용 9", ["두 번째 불빛", "편익 합계 10"], ["세 번째 불빛", "편익 합계 7"], "compare"),
      takeaway: "두 번째 가로등은 **세 사람의 편익**을 더하면 비용을 넘는다",
      narration: "(가정) 가로등이 하나 늘 때마다 비용 9가 든다. 두 번째에는 세 사람이 얻는 값 5와 3과 2를 더해 10이지만 세 번째에는 합계가 7로 내려간다.",
      mentions: ["가로등", "비용 9"],
    },
    {
      label: "중고차",
      title: "구매자가 네 대를 구별할 수 없다",
      subtitle: "3.3 · 중고차 (가정)",
      diagram: draw(3, "차를 못 가리면", ["부른 가격", "8"], ["네 대의 평균", "7.5"], "compare"),
      takeaway: "부른 가격보다 **평균 가치**가 낮아 구매자가 물러난다",
      narration: "(가정) 부른 가격 8에 네 대가 나온다. 구매자에게 각 차의 가치는 3, 6, 9, 12다. 어느 차를 받는지 알 수 없고 평균 가치 7.5로 판단하면 8을 내지 않는다.",
      mentions: ["부른 가격", "7.5"],
    },
  ],
};
