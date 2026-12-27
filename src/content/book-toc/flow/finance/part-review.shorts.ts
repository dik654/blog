import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { tradeDiagram } from "./trade-diagram.ts";

// 금융 › 4권 계좌와 심사 › 장부와 심사 · 도입 뒤 3장 이자와 장부 → 4장 감시와 증거 → 5장 담보와 심사
const diagram = tradeDiagram([
  { label: "이자와 장부", before: "예금 이자", after: "비용 0.8 증가" },
  { label: "감시와 증거", before: "계좌 기록", after: "함께 600계약" },
  { label: "담보와 심사", before: "담보 요청", after: "인정된 5.4" },
], {
  path: ["금융", "4권 계좌와 심사", "장부와 심사"],
  origin: { x: 222, y: 99 },
});

export const FINANCE_REVIEW_FLOW_SHORT: ShortExplainerSpec = {
  id: "fi-review",
  tag: "2부 장부와 심사",
  question: "거래 기록이 다르면 어디부터 맞출까?",
  scenes: [
    {
      label: "출발",
      title: "같은 거래에 금리 두 개가 적혔다",
      subtitle: "거래 한 건으로 보는 장부와 심사",
      diagram: diagram(0, "자료를 맞춘다", [
        "명목금액 100", "보낼 쪽", "3.00%", "받을 쪽", "3.05%",
      ]),
      takeaway: "**받을 쪽**의 기록대로라면 0.05가 더 필요하다.",
      narration: "같은 기간에 적용할 금리가 두 장부에서 다르면 다시 맞춰야 한다. 언제 정한 조건이고 어느 계좌의 거래인지 확인하는 과정도 살핀다.",
      mentions: ["받을 쪽"],
    },
    {
      label: "3장",
      title: "예금 80에 붙는 이자",
      subtitle: "3장 · 이자와 장부 (가정)",
      diagram: diagram(1, "금리가 바뀐다", [
        "대출금리는 고정", "연 2%", "1.6", "연 3%", "2.4",
      ]),
      takeaway: "예금금리가 **연 3%**로 오르면 이자 차액은 0.8 준다.",
      narration: "대출에서 받을 이자는 5로 같고 예금에 줄 이자만 늘었다. 금리 상승이 장부 어디에 얼마나 반영됐는지 확인한다.",
      mentions: ["연 3%"],
    },
    {
      label: "4장",
      title: "두 계좌를 함께 센다",
      subtitle: "4장 · 감시와 증거 (가정)",
      diagram: diagram(2, "연관성을 본다", [
        "한도 500의 예", "첫 계좌", "400계약", "둘째 계좌", "200계약",
      ]),
      takeaway: "**600계약**을 한 묶음으로 볼 근거가 무엇일까?",
      narration: "두 계좌를 함께 세면 한도보다 100계약 많다. 계좌가 어떤 관계인지, 적용되는 예외가 있는지를 기록과 대조해야 한다.",
      mentions: ["600계약"],
    },
    {
      label: "5장",
      title: "시장가와 인정액을 가른다",
      subtitle: "5장 · 담보와 심사 (가정)",
      diagram: diagram(3, "직접 대조한다", [
        "요청액 5", "채권 시장가", "6", "공제율", "10%",
      ]),
      takeaway: "6에서 10%를 공제한 **5.4**를 요청액과 비교한다.",
      narration: "약정한 공제율과 적격 조건을 확인한 뒤 담보가 실제 결제됐는지를 확인한다. 요청한 기록만으로는 얼마나 받았는지 알 수 없다.",
      mentions: ["5.4"],
    },
  ],
};
