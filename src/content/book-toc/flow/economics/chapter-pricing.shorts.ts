import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { choicePath } from "./choice-path.ts";

// 2장 가격의 역할 · prices/supply-demand-and-equilibrium → prices/surplus-and-efficiency → prices/prices-as-information
const draw = choicePath([
  ["거래량", "두 수가 일치"],
  ["거래 이득", "양쪽의 몫"],
  ["가격 신호", "비용이 오르면"],
], { path: ["경제학", "1권 시장과 경제", "가격의 역할"], origin: { x: 222, y: 99 } });

export const ECONOMICS_CHAPTER_PRICING_SHORT: ShortExplainerSpec = {
  id: "econ-c-pricing",
  tag: "2장 가격의 역할",
  question: "값이 7에서 8로 오르면 거래에 누가 남을까?",
  scenes: [
    {
      label: "출발",
      title: "한 명이 더 사려면 어떤 값이어야 할까",
      subtitle: "2장 가격의 역할 (가정)",
      diagram: draw(0, "살 사람 6명", ["가격 7", "4명이 산다"], ["가격 8", "3명이 산다"], "compare"),
      takeaway: "살 사람마다 **낼 수 있는 값**이 다르다",
      narration: "(가정) 여섯 명이 각각 10, 9, 8, 7, 6, 5까지 낼 수 있다. 가격 7에는 4명, 가격 8에는 3명이 산다.",
      mentions: ["가격 7", "가격 8"],
    },
    {
      label: "거래량",
      title: "사려는 수와 팔려는 수가 만난다",
      subtitle: "2.1 · 거래량 (가정)",
      diagram: draw(1, "가격 7", ["살 사람", "4명"], ["팔 물건", "4개"], "compare"),
      takeaway: "**가격 7**에 4명이 한 개씩 사면 4개가 팔린다",
      narration: "(가정) 파는 쪽의 비용은 4부터 9까지 하나씩 늘어난다. 가격 7 이하로 만들 수 있는 물건은 4개이고 7 이상 낼 수 있는 사람은 4명이다.",
      mentions: ["4개", "4명"],
    },
    {
      label: "거래 이득",
      title: "거래 한 건마다 양쪽의 이득을 센다",
      subtitle: "2.2 · 거래 이득 (가정)",
      diagram: draw(2, "가격 7에 4건", ["구매자 몫", "합계 6"], ["판매자 몫", "합계 6"], "compare"),
      takeaway: "**구매자 몫**과 판매자 몫을 더하면 12가 된다",
      narration: "(가정) 가격 7에 사고판 네 건에서 구매자가 낼 수 있던 값과 실제로 낸 값의 차이는 3, 2, 1, 0이다. 판매자도 받은 값에서 비용을 빼면 합계 6이 남는다.",
      mentions: ["구매자 몫", "합계 6"],
    },
    {
      label: "가격 신호",
      title: "비용을 몰라도 새 가격은 보인다",
      subtitle: "2.3 · 가격 신호 (가정)",
      diagram: draw(3, "비용 2 상승", ["가격 7", "4개 거래"], ["가격 8", "3개 거래"]),
      takeaway: "가격이 8로 오르면 **7까지 낼 사람**은 빠진다",
      narration: "(가정) 같은 시장에서 모든 생산 비용이 2씩 오르면 새 가격 8에서 수량이 맞는다. 8까지 낼 수 있는 세 명은 비용이 왜 올랐는지 몰라도 거래한다.",
      mentions: ["가격 8", "비용"],
    },
  ],
};
