import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { tradeDiagram } from "./trade-diagram.ts";

// 금융 › 1권 돈과 청구권 › 예금과 송금 · 도입 뒤 1장 돈과 시간 → 2장 은행과 결제
const diagram = tradeDiagram([
  { label: "돈과 시간", before: "약속한 금액", after: "3년 뒤의 값" },
  { label: "은행과 결제", before: "지급 지시", after: "순이체 10" },
], {
  path: ["금융", "1권 돈과 청구권", "예금과 송금"],
  origin: { x: 222, y: 25 },
});

export const FINANCE_CASH_FLOW_SHORT: ShortExplainerSpec = {
  id: "fi-cash",
  tag: "1부 예금과 송금",
  question: "이 돈은 어느 은행의 빚일까?",
  scenes: [
    {
      label: "출발",
      title: "통장과 은행의 기록을 잇는다",
      subtitle: "거래 한 건으로 보는 예금과 송금",
      diagram: diagram(0, "통장과 장부", [
        "예금 한 건", "고객", "받을 권리", "은행", "지급할 의무",
      ]),
      takeaway: "고객의 **통장**이 늘어난 순간 은행에는 무슨 일이 생길까?",
      narration: "예금은 은행에 돈을 달라고 할 수 있는 권리다. 이 권리가 생긴 뒤 다른 은행 고객에게 지급하면 어떤 기록이 더 필요할까?",
      mentions: ["통장"],
    },
    {
      label: "1장",
      title: "100만 원을 3년 맡긴다",
      subtitle: "1장 · 돈과 시간 (가정)",
      diagram: diagram(1, "시간을 더한다", [
        "연 5%", "원금에만 이자", "115만 원", "이자에도 이자", "115만 7,625원",
      ]),
      takeaway: "**연 5%**로 계산해도 이자가 붙는 방식에 따라 금액이 갈린다.",
      narration: "원금에만 이자를 더하는 조건과 이자도 다시 맡기는 조건을 비교한다. 같은 원금 100만 원에서 출발해도 3년 뒤 받는 금액은 7,625원 차이가 난다.",
      mentions: ["연 5%"],
    },
    {
      label: "2장",
      title: "세 은행의 송금 여섯 건",
      subtitle: "2장 · 은행과 결제 (가정)",
      diagram: diagram(2, "서로 정리한다", [
        "상계할 때", "지시 총액", "260", "옮길 금액", "10",
      ]),
      takeaway: "은행끼리 받을 돈과 줄 돈을 맞추면 **순이체 10**만 남는다.",
      narration: "여섯 건을 모두 더한 260은 은행 사이에서 매번 옮길 수도 있고 상계할 수도 있다. A가 보내고 C가 받는 10을 양쪽에서 중복해 세지 않는다.",
      mentions: ["순이체 10"],
    },
  ],
};
