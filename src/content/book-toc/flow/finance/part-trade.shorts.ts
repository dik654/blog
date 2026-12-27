import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { tradeDiagram } from "./trade-diagram.ts";

// 금융 › 5권 정산과 손실 › 거래와 정리 · 도입 뒤 1장 위험과 주문 → 2장 계약 정리
const diagram = tradeDiagram([
  { label: "위험과 주문", before: "2포인트 하락", after: "50만 원 손실" },
  { label: "계약 정리", before: "남은 계약", after: "민감도 +20" },
], {
  path: ["금융", "5권 정산과 손실", "거래와 정리"],
  origin: { x: 222, y: 25 },
});

export const FINANCE_TRADE_FLOW_SHORT: ShortExplainerSpec = {
  id: "fi-trade",
  tag: "1부 거래와 정리",
  question: "주문 뒤 무엇을 정리해야 할까?",
  scenes: [
    {
      label: "출발",
      title: "한 계약이 손실을 냈다",
      subtitle: "거래 한 건으로 보는 거래와 정리",
      diagram: diagram(0, "정산할 돈", [
        "지수선물 한 계약", "매수", "330", "정산", "328",
      ]),
      takeaway: "**330**에 산 선물을 328에 정산하면 계좌에서 얼마가 빠질까?",
      narration: "계약의 거래 단위로 먼저 현금 손실을 구한다. 반대 계약을 정리하거나 부도 난 회원의 거래를 넘긴 뒤에도 남는 위험을 본다.",
      mentions: ["330"],
    },
    {
      label: "1장",
      title: "포인트를 현금으로 바꾼다",
      subtitle: "1장 · 위험과 주문 (가정)",
      diagram: diagram(1, "금액을 계산한다", [
        "매수 한 계약", "한 점", "25만 원", "두 점", "50만 원",
      ]),
      takeaway: "한 점에 25만 원인 예에서 **두 점**을 잃으면 50만 원이다.",
      narration: "코스피200 선물을 매수한 경우다. 평가 시점의 지수 차이에 계약승수와 거래 수량을 곱하면 계좌에 반영할 손익이 된다.",
      mentions: ["두 점"],
    },
    {
      label: "2장",
      title: "부도 회원이 남긴 거래",
      subtitle: "2장 · 계약 정리 (가정)",
      diagram: diagram(2, "위험을 줄인다", [
        "내부 위험 단위", "처음", "+80", "반대 거래", "−60",
      ]),
      takeaway: "**반대 거래**를 해도 민감도 +20이 남는다.",
      narration: "민감도 +80에 −60을 더해 경매에 앞서 위험을 줄인다. 이 예의 +20은 현금 손익을 나타내는 금액이 아니다.",
      mentions: ["반대 거래"],
    },
  ],
};
