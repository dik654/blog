import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { choicePath } from "./choice-path.ts";

// 1부 선택과 가격 · choice → pricing → missing
const draw = choicePath([
  ["교환의 이득", "빵으로 계산"],
  ["가격의 역할", "수량을 조정"],
  ["빠진 비용", "이웃의 피해"],
], { path: ["경제학", "시장과 경제", "선택과 가격"], origin: { x: 222, y: 25 } });

export const ECONOMICS_PART_TRADE_SHORT: ShortExplainerSpec = {
  id: "econ-p-trade",
  tag: "1부 선택과 가격",
  question: "거래가 두 사람 모두에게 이득이면 충분할까?",
  scenes: [
    {
      label: "출발",
      title: "같은 케이크에 드는 빵의 수가 다르다",
      subtitle: "1부 선택과 가격 (가정)",
      diagram: draw(0, "두 빵집", ["가온", "빵 2판"], ["나루", "빵 1판"], "compare"),
      takeaway: "교환의 출발점은 서로 다른 **기회비용**이다",
      narration: "(가정) 케이크 하나를 구울 때 대신 구울 수 있었던 빵을 센다. 가온에게는 빵 2판, 나루에게는 빵 1판이 케이크의 기회비용이다.",
      mentions: ["가온", "나루"],
    },
    {
      label: "교환의 이득",
      title: "가온이 케이크 두 개를 받는다",
      subtitle: "1장 · 교환의 이득 (가정)",
      diagram: draw(1, "가온의 선택", ["직접 굽기", "빵 4판 포기"], ["나루와 교환", "빵 3판 지급"]),
      takeaway: "케이크 두 개를 바꾸고 나면 **빵 한 판씩** 이득을 본다",
      narration: "(가정) 나루는 빵 2판을 포기해 케이크 두 개를 만든 뒤 빵 3판을 받는다. 가온은 직접 굽기에 필요한 빵 4판보다 한 판 덜 내고 케이크를 얻는다.",
      mentions: ["직접 굽기", "빵 3판"],
    },
    {
      label: "가격의 역할",
      title: "가격이 바뀌면 거래량도 달라진다",
      subtitle: "2장 · 가격의 역할 (가정)",
      diagram: draw(2, "여럿이 만나면", ["시장 가격 7", "판매 4개"], ["비용 2 상승", "가격 8에 3개"]),
      takeaway: "비용이 오르면 높은 가격을 낼 수 있는 사람만 남는다",
      narration: "(가정) 여럿이 사고파는 시장을 보자. 시장 가격 7에 4개를 거래하다가 생산 비용이 모두 2씩 오르면 가격 8에 3개를 거래한다.",
      mentions: ["시장 가격 7", "가격 8"],
    },
    {
      label: "빠진 비용",
      title: "이웃만 피해를 본다면 어떨까",
      subtitle: "3장 · 빠진 비용 (가정)",
      diagram: draw(3, "다른 상황", ["네 번째 거래", "양쪽 이득 0"], ["이웃의 손실", "피해 2"]),
      takeaway: "가격에 빠진 피해까지 세면 **네 번째 거래**는 손해다",
      narration: "(가정) 원래 시장에서 이웃에게만 생산 한 건당 피해 2가 생긴다고 하자. 네 번째 거래에서 사고판 양쪽의 이득이 0이면 사회 전체로는 2만큼 잃는다.",
      mentions: ["네 번째 거래", "피해 2"],
    },
  ],
};
