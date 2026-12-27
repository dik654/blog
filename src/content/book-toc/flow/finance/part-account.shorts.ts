import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { tradeDiagram } from "./trade-diagram.ts";

// 금융 › 4권 계좌와 심사 › 거래의 조건 · 도입 뒤 1장 주문과 예치금 → 2장 청산과 상계
const diagram = tradeDiagram([
  { label: "주문과 예치금", before: "현금 100", after: "30을 잃는다" },
  { label: "청산과 상계", before: "세 계약", after: "순액 3" },
], {
  path: ["금융", "4권 계좌와 심사", "거래의 조건"],
  origin: { x: 222, y: 25 },
});

export const FINANCE_ACCOUNT_FLOW_SHORT: ShortExplainerSpec = {
  id: "fi-account",
  tag: "1부 거래의 조건",
  question: "누구의 돈과 계약을 합칠 수 있을까?",
  scenes: [
    {
      label: "출발",
      title: "고객이 현금 100을 맡겼다",
      subtitle: "거래 한 건으로 보는 거래의 조건",
      diagram: diagram(0, "돈의 주인", [
        "고객 계좌", "증거금 사용", "20", "잔액", "80",
      ]),
      takeaway: "**잔액** 80은 회사가 마음대로 써도 될까?",
      narration: "한 계좌에서 돈의 주인을 구분하는 일부터 여러 계약 사이의 권리와 의무를 합쳐 계산하는 일까지 따라간다.",
      mentions: ["잔액"],
    },
    {
      label: "1장",
      title: "예치금과 손실 폭의 차이",
      subtitle: "1장 · 주문과 예치금 (가정)",
      diagram: diagram(1, "현금 100 기준", [
        "1% 불리한 이동", "노출", "3,000", "손실 뒤 잔액", "70",
      ]),
      takeaway: "**현금 100**으로 3,000을 거래하면 1% 하락 때 30을 잃는다.",
      narration: "가격이 내려갈 때 손실이 나는 계약을 가정한다. 다른 입출금이 없다면 70이 남는다. 전체 거래 금액과 증거금에 따라 같은 가격 변화의 부담도 달라진다.",
      mentions: ["현금 100"],
    },
    {
      label: "2장",
      title: "세 계약을 한데 모을 수 있다면",
      subtitle: "2장 · 청산과 상계 (가정)",
      diagram: diagram(2, "상계 범위", [
        "파산 때 효력 확인", "받을 돈", "12", "줄 돈", "7과 2",
      ]),
      takeaway: "세 계약의 **순액 3**을 그대로 쓸 수 있는지 따진다.",
      narration: "받을 12와 지급할 7, 2를 상계하면 3이 남는다. 상대방이 파산한 상황에서 이 권리가 유효한지는 계약과 원문 사례의 조건을 따로 살핀다.",
      mentions: ["순액 3"],
    },
  ],
};
