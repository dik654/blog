import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { tradeDiagram } from "./trade-diagram.ts";

// 4권 계좌와 심사 › 장부와 심사 › 감시와 증거 · 도입 뒤 4.1 관련 계좌 → 4.2 자금 경로 → 4.3 민원 증거
const diagram = tradeDiagram([
  { label: "관련 계좌", before: "400과 200계약", after: "합계 600계약" },
  { label: "자금 경로", before: "예상 입금 100", after: "차이 900" },
  { label: "민원 증거", before: "처음 100", after: "부족액 10" },
], {
  path: ["4권 계좌와 심사", "장부와 심사", "감시와 증거"],
  origin: { x: 222, y: 99 },
});

export const FINANCE_EVIDENCE_FLOW_SHORT: ShortExplainerSpec = {
  id: "fi-evidence",
  tag: "4장 감시와 증거",
  question: "어느 계좌의 어떤 기록이 필요할까?",
  scenes: [
    {
      label: "출발",
      title: "한 계좌만 보면 빠지는 것",
      subtitle: "본문의 예시로 보는 감시와 증거",
      diagram: diagram(0, "합쳐서 볼까", [
        "두 계좌의 합", "첫 계좌", "400계약", "둘째 계좌", "200계약",
      ]),
      takeaway: "따로 보면 500보다 작은 **두 계좌**를 합치면 어떨까?",
      narration: "관련 계좌의 계약 수와 자금 출처를 살핀 뒤 민원이 생긴 계좌의 손실·통지·주문 기록을 시간순으로 맞춘다.",
      mentions: ["두 계좌"],
    },
    {
      label: "관련 계좌",
      title: "함께 계산하는 두 계좌",
      subtitle: "4.1 · 관련 계좌 (가정)",
      diagram: diagram(1, "계좌를 묶는다", [
        "예시 한도 500", "첫 계좌", "400계약", "둘째 계좌", "200계약",
      ]),
      takeaway: "**합계 600계약**은 예시 한도보다 100계약 많다.",
      narration: "두 계좌를 함께 세는 예다. 각각은 500보다 작지만 합치면 600이다. 어떤 계좌를 묶는지와 헤지 예외, 관련 주문 기록을 확인하기 전에는 위반 여부를 정할 수 없다.",
      mentions: ["합계 600계약"],
    },
    {
      label: "자금 경로",
      title: "평소보다 큰 금액이 들어왔다",
      subtitle: "4.2 · 자금 경로 (가정)",
      diagram: diagram(2, "자금이 어디로", [
        "실제 입금 1,000", "비용", "20", "출금", "980",
      ]),
      takeaway: "예상과의 **차이 900**은 자금 경로를 확인할 단서다.",
      narration: "평소 예상한 월 거래는 100이다. 1,000이 들어와 반대 방향의 거래를 거치고 비용 20을 뺀 980이 빠져나간다. 차이만으로 자동 신고나 동결 여부가 정해지지 않는다.",
      mentions: ["차이 900"],
    },
    {
      label: "민원 증거",
      title: "손실 30 뒤 남은 돈",
      subtitle: "4.3 · 민원 증거 (가정)",
      diagram: diagram(3, "통지 시각을 본다", [
        "손실 30", "남은 자금", "70", "필요한 증거금", "80",
      ]),
      takeaway: "**부족액 10**을 찾은 뒤 통지와 청산의 순서를 맞춘다.",
      narration: "처음 100에서 30을 빼면 70이다. 필요한 증거금이 80이면 10이 모자란다. 가격과 통지, 주문 시각을 복원해야 민원이 어느 과정에서 생겼는지 확인할 수 있다.",
      mentions: ["부족액 10"],
    },
  ],
};
