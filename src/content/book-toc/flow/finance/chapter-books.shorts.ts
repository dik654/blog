import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { tradeDiagram } from "./trade-diagram.ts";

// 4권 계좌와 심사 › 장부와 심사 › 이자와 장부 · 도입 뒤 3.1 은행 이자 → 3.2 헤지 지정 → 3.3 손익 시점
const diagram = tradeDiagram([
  { label: "은행 이자", before: "예금금리 2%", after: "3%로 상승" },
  { label: "헤지 지정", before: "차입 100억 원", after: "차입의 80%" },
  { label: "손익 시점", before: "이익 12", after: "세전 순손익 7" },
], {
  path: ["4권 계좌와 심사", "장부와 심사", "이자와 장부"],
  origin: { x: 222, y: 25 },
});

export const FINANCE_BOOKS_FLOW_SHORT: ShortExplainerSpec = {
  id: "fi-books",
  tag: "3장 이자와 장부",
  question: "손익은 어느 장부에 남을까?",
  scenes: [
    {
      label: "출발",
      title: "은행의 이자를 두 쪽으로 가른다",
      subtitle: "본문의 예시로 보는 이자와 장부",
      diagram: diagram(0, "한 해의 이자", [
        "금리 변동 전", "대출 이자", "5", "예금에 지급", "1.6",
      ]),
      takeaway: "**대출 이자**로 5를 받고 예금에 이자 1.6을 준다.",
      narration: "은행의 이자 차액에서 출발해 헤지를 지정한 금액과 장부에 손익을 기록한 시점을 비교한다.",
      mentions: ["대출 이자"],
    },
    {
      label: "은행 이자",
      title: "예금 이자만 더 낸다면",
      subtitle: "3.1 · 은행 이자 (가정)",
      diagram: diagram(1, "대출 이자는 고정", [
        "연 이자 차액", "예금금리 2%", "3.4", "예금금리 3%", "2.6",
      ]),
      takeaway: "**연 이자 차액**이 3.4에서 2.6으로 0.8 줄어든다.",
      narration: "대출 100에서 연 5를 받고 예금 80에 이자를 준다. 예금금리가 2%에서 3%로 오르면 비용이 1.6에서 2.4로 늘어난다. 자산과 부채의 현재 가치 변화는 따로 계산한다.",
      mentions: ["연 이자 차액"],
    },
    {
      label: "헤지 지정",
      title: "차입의 일부만 지정했다",
      subtitle: "3.2 · 헤지 지정 (가정)",
      diagram: diagram(2, "얼마를 묶을까", [
        "금리 1%p 상승", "차입 비용 증가", "약 1억 원", "스왑 수취 증가", "약 8천만 원",
      ]),
      takeaway: "전체 100억 원 중 80억 원을 지정했다. **차입의 80%**다.",
      narration: "변동금리 차입 100억 원 중 80억 원을 금리스왑과 연결한다. 같은 폭으로 금리가 변하면 연 비용은 약 2천만 원 더 든다. 지급일과 기준금리가 다르면 차입 중 얼마를 지정했는지만으로는 실제 효과를 알기 어렵다.",
      mentions: ["차입의 80%"],
    },
    {
      label: "손익 시점",
      title: "장부에 언제 적었을까",
      subtitle: "3.3 · 손익 시점 (가정)",
      diagram: diagram(3, "인식일을 본다", [
        "계약 두 건", "이익", "12", "손실", "5",
      ]),
      takeaway: "**세전 순손익 7**을 어느 시점에 반영할지는 별도 문제다.",
      narration: "두 금액을 단순히 더하면 7이다. 계약의 성격과 손익을 기록할 시점, 당사자의 거주지에 따라 어떤 자료를 대조할지가 달라진다. 이 숫자로 납부액을 정할 수는 없다.",
      mentions: ["세전 순손익 7"],
    },
  ],
};
