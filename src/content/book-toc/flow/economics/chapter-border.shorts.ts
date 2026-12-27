import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { choicePath } from "./choice-path.ts";

// 5장 국경과 자금 · macro/what-ricardo-assumed → macro/global-capital-and-policy → macro/narratives-and-market-regimes
const draw = choicePath([
  ["자본 이동", "교환의 전제"],
  ["환율과 원금", "원화로 환산"],
  ["기대와 실적", "전망을 검증"],
], { path: ["경제학", "1권 시장과 경제", "국경과 자금"], origin: { x: 222, y: 99 } });

export const ECONOMICS_CHAPTER_BORDER_SHORT: ShortExplainerSpec = {
  id: "econ-c-border",
  tag: "5장 국경과 자금",
  question: "국경을 넘는 것이 상품일 때와 돈일 때 무엇이 달라질까?",
  scenes: [
    {
      label: "출발",
      title: "옷감을 만드는 데 필요한 일을 센다",
      subtitle: "5장 국경과 자금 (가정)",
      diagram: draw(0, "옷감 한 몫", ["영국", "100명분"], ["포르투갈", "90명분"], "compare"),
      takeaway: "**포르투갈**에서 옷감을 만드는 데 사람이 덜 든다",
      narration: "(가정) 리카도의 예에서 옷감 한 몫에는 영국에서 100명, 포르투갈에서 90명이 한 해 일해야 한다. 그런데 왜 영국이 옷감을 팔까?",
      mentions: ["영국", "포르투갈"],
    },
    {
      label: "자본 이동",
      title: "자본이 국경을 쉽게 넘는다면 어떨까",
      subtitle: "5.1 · 자본 이동 (가정)",
      diagram: draw(1, "리카도의 예", ["영국 옷감", "100명분"], ["포르투갈 포도주", "80명분"], "compare"),
      takeaway: "리카도의 교환 사례에는 **자본 이동**의 제약이 있다",
      narration: "(가정) 영국 옷감 한 몫과 포르투갈 포도주 한 몫에 든 노동은 각각 100명분과 80명분이다. 리카도는 두 나라 사이에서 자본이 움직이기 어렵다고 보았다.",
      mentions: ["영국 옷감", "80명분"],
    },
    {
      label: "환율과 원금",
      title: "외화로 빌리고 원화로 벌면 부담이 바뀐다",
      subtitle: "5.2 · 환율과 원금 (가정)",
      diagram: draw(2, "빚 1억 달러", ["달러당 1000원", "1000억 원"], ["달러당 1200원", "1200억 원"]),
      takeaway: "같은 달러 원금을 갚는 데 **200억 원**이 더 든다",
      narration: "(가정) 회사가 빌린 1억 달러를 원화로 바꿔 계산한다. 달러당 1000원일 때 1000억 원이던 원금이 달러당 1200원일 때 1200억 원으로 늘어난다.",
      mentions: ["1억 달러", "1200억 원"],
    },
    {
      label: "기대와 실적",
      title: "기대하던 돈이 실제로 들어왔을까",
      subtitle: "5.3 · 기대와 실적 (가정)",
      diagram: draw(3, "주주에게 갈 돈", ["매년 기대액", "150"], ["첫해 현금", "105"], "compare"),
      takeaway: "**첫해 현금**만으로 이후에도 같은 차이가 날지는 알 수 없다",
      narration: "(가정) 주주에게 남을 돈을 매년 150으로 예상했지만 첫해 현금은 105다. 입금이 늦었는지 앞으로도 덜 벌지 알려면 다음 기간에 실제로 받은 돈을 확인해야 한다.",
      mentions: ["첫해 현금", "105"],
    },
  ],
};
