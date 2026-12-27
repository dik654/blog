import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { choicePath } from "./choice-path.ts";

// 6장 식품과 주거 · infrastructure/food-chain-and-prices → infrastructure/housing-land-and-supply
const draw = choicePath([
  ["식품 손실", "팔 수 있는 양"],
  ["주택 공급", "지연 비용"],
], { path: ["경제학", "3권 제도와 생활", "식품과 주거"], origin: { x: 222, y: 99 } });

export const ECONOMICS_CHAPTER_SUPPLY_SHORT: ShortExplainerSpec = {
  id: "econ-c-supply",
  tag: "6장 식품과 주거",
  question: "식품이 상하거나 집이 늦게 지어지면 비용은 누구에게 남을까?",
  scenes: [
    {
      label: "출발",
      title: "농가에서 식탁에 오기까지 값이 더해진다",
      subtitle: "6장 식품과 주거 (가정)",
      diagram: draw(0, "식품 한 단위", ["출하 가격", "100원"], ["소비자 가격", "200원"]),
      takeaway: "**출하 가격**과 소비자 가격 사이에는 비용과 이익이 함께 있다",
      narration: "(가정) 식품 한 단위의 출하 가격 100원에 선별과 저장 30원, 운송 20원, 소매 50원이 더해진다. 소비자 가격은 200원이다.",
      mentions: ["출하 가격", "소비자 가격"],
    },
    {
      label: "식품 손실",
      title: "두 개를 팔지 못하면 개당 원가가 오른다",
      subtitle: "6.1 · 식품 손실 (가정)",
      diagram: draw(1, "가게까지 1500원", ["10개 판매", "개당 150원"], ["8개 판매", "개당 187.5원"]),
      takeaway: "비용은 같은데 나눌 수량이 **10개에서 8개**로 줄었다",
      narration: "(가정) 가게까지 1500원이 들었다. 10개를 다 팔면 개당 150원이다. 두 개가 상해 8개만 팔면 같은 돈을 여덟으로 나눠 개당 187.5원이다.",
      mentions: ["개당 150원", "개당 187.5원"],
    },
    {
      label: "주택 공급",
      title: "집을 늦게 지으면 땅에 쓸 돈이 준다",
      subtitle: "6.2 · 주택 공급 (가정)",
      diagram: draw(2, "판매가 10억 원", ["토지 예산", "3억 원"], ["공사 지연 뒤", "2억5000만 원"]),
      takeaway: "판매가를 고정하면 **추가 비용**만큼 토지 예산이 줄어든다",
      narration: "(가정) 예상 판매가 10억 원에서 토지 외 비용과 목표 이익 7억 원을 빼면 3억 원이다. 공사가 늦어져 5000만 원이 더 들면 토지 예산은 2억5000만 원으로 준다.",
      mentions: ["판매가 10억 원", "토지 예산"],
    },
  ],
};
