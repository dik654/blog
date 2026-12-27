import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { tradeDiagram } from "./trade-diagram.ts";

// 5권 정산과 손실 › 거래와 정리 › 위험과 주문 · 도입 뒤 1.1 다중 자산 → 1.2 손실 한도 → 1.3 지수선물
const diagram = tradeDiagram([
  { label: "다중 자산", before: "각각 20%", after: "약 14.14%" },
  { label: "손실 한도", before: "예치금 20", after: "손실 12" },
  { label: "지수선물", before: "한 계약 매수", after: "손실 50만 원" },
], {
  path: ["5권 정산과 손실", "거래와 정리", "위험과 주문"],
  origin: { x: 222, y: 25 },
});

export const FINANCE_ORDER_FLOW_SHORT: ShortExplainerSpec = {
  id: "fi-order",
  tag: "1장 위험과 주문",
  question: "같은 가격 변화가 얼마의 손실일까?",
  scenes: [
    {
      label: "출발",
      title: "노출과 손실 한도를 나란히 둔다",
      subtitle: "본문의 예시로 보는 위험과 주문",
      diagram: diagram(0, "손실의 단위", [
        "한 거래의 예", "예치금", "20", "노출", "100",
      ]),
      takeaway: "**예치금**보다 다섯 배 큰 금액이 가격에 노출된다.",
      narration: "여러 자산이 함께 움직일 때의 위험, 고객이 감당할 수 있는 손실, 체결 뒤 빠져나갈 돈을 서로 구분한다.",
      mentions: ["예치금"],
    },
    {
      label: "다중 자산",
      title: "두 자산이 함께 움직이면",
      subtitle: "1.1 · 다중 자산 (가정)",
      diagram: diagram(1, "반씩 담는다", [
        "같은 비중", "상관 0", "약 14.14%", "상관 1", "20%",
      ]),
      takeaway: "절반씩 담고 **상관 0**이면 변동성은 약 14.14%다.",
      narration: "변동성이 각각 20%인 두 자산을 절반씩 담는다. 상관이 1이면 합쳐도 20%다. 상관을 바꾸면 드문 손실과 여러 자산을 묶은 옵션의 지급 가능성도 달라진다.",
      mentions: ["상관 0"],
    },
    {
      label: "손실 한도",
      title: "예치금의 다섯 배를 움직인다",
      subtitle: "1.2 · 손실 한도 (가정)",
      diagram: diagram(2, "노출 100", [
        "예치금 20의 5배", "감당할 손실", "10", "12% 하락 때", "12",
      ]),
      takeaway: "**손실 12**는 감당할 수 있다고 밝힌 10을 넘는다.",
      narration: "예치금 20의 다섯 배인 100이 가격 변화에 노출된다. 12%의 불리한 이동을 적용한 단순 손실은 12다. 원문의 세 지역 사례는 이 조건에서 고객과 상품의 분류를 각각 확인한다.",
      mentions: ["손실 12"],
    },
    {
      label: "지수선물",
      title: "330에 사서 328에 정산한다",
      subtitle: "1.3 · 지수선물 (가정)",
      diagram: diagram(3, "포인트를 돈으로", [
        "한 점에 25만 원", "매수가", "330", "정산가", "328",
      ]),
      takeaway: "2포인트가 내리면 이 예에서는 **손실 50만 원**이다.",
      narration: "한 계약을 매수했으므로 정산가 328에서 매수가 330을 뺀다. 마이너스 2포인트에 승수 25만 원을 곱하면 계좌에서 50만 원이 빠져나간다.",
      mentions: ["손실 50만 원"],
    },
  ],
};
