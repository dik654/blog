import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { tradeDiagram } from "./trade-diagram.ts";

// 1권 돈과 청구권 › 예금과 송금 › 돈과 시간 · 도입 뒤 1.1 예금과 빚 → 1.2 시간 가치
const diagram = tradeDiagram([
  { label: "예금과 빚", before: "통장 100만 원", after: "은행의 지급 약속" },
  { label: "시간 가치", before: "연 5%로 3년", after: "차이는 7,625원" },
], {
  path: ["1권 돈과 청구권", "예금과 송금", "돈과 시간"],
  origin: { x: 222, y: 25 },
});

export const FINANCE_MONEY_FLOW_SHORT: ShortExplainerSpec = {
  id: "fi-money",
  tag: "1장 돈과 시간",
  question: "통장 잔액은 누구의 약속일까?",
  scenes: [
    {
      label: "출발",
      title: "같은 100만 원을 두 번 본다",
      subtitle: "본문의 예시로 보는 돈과 시간",
      diagram: diagram(0, "주인과 날짜", [
        "통장의 100만 원", "누가 줄까", "예금한 은행", "언제 받을까", "오늘과 3년 뒤",
      ]),
      takeaway: "통장의 **100만 원**은 누가 언제 줄 돈일까?",
      narration: "통장의 100만 원은 누구의 약속일까? 같은 돈을 3년 뒤 받는다면 오늘 얼마인지 계산한다.",
      mentions: ["100만 원"],
    },
    {
      label: "예금과 빚",
      title: "통장을 양쪽에서 본다",
      subtitle: "1.1 · 예금과 빚 (가정)",
      diagram: diagram(1, "누구의 빚일까", [
        "같은 100만 원", "예금자", "받을 돈", "은행", "갚을 돈",
      ]),
      takeaway: "통장의 **100만 원**은 예금자가 은행에 청구할 돈이다.",
      narration: "통장을 가진 사람에게는 받을 돈이 있고, 은행에는 같은 돈을 내줄 의무가 있다. 예금자가 은행에 갖는 청구권과 은행이 중앙은행에 갖는 청구권은 별개다.",
      mentions: ["100만 원"],
    },
    {
      label: "시간 가치",
      title: "붙은 이자에도 이자가 붙는다",
      subtitle: "1.2 · 시간 가치 (가정)",
      diagram: diagram(2, "언제 받을까", [
        "100만 원을 3년", "단리", "115만 원", "연 복리", "115만 7,625원",
      ]),
      takeaway: "복리는 단리보다 이자가 **7,625원** 더 붙는다.",
      narration: "매년 원금 100만 원에만 5만 원씩 더하면 115만 원이다. 이자도 다시 맡겨 115만 7,625원이 됐다면 같은 연 5%로 할인한 오늘 값은 100만 원이다.",
      mentions: ["7,625원"],
    },
  ],
};
