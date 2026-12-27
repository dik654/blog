import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { tradeDiagram } from "./trade-diagram.ts";

// 5권 정산과 손실 › 원자료 대조 › 손익 추적 · 도입 뒤 5.1 하루 손익 → 5.2 신용 경매
const diagram = tradeDiagram([
  { label: "하루 손익", before: "옵션 손익", after: "1만 3천 달러" },
  { label: "신용 경매", before: "1억 200만 달러", after: "최종가격 91.5" },
], {
  path: ["5권 정산과 손실", "원자료 대조", "손익 추적"],
  origin: { x: 66, y: 99 },
});

export const FINANCE_TRACE_FLOW_SHORT: ShortExplainerSpec = {
  id: "fi-trace",
  tag: "5장 손익 추적",
  question: "같은 합계가 나오면 이유도 같을까?",
  scenes: [
    {
      label: "출발",
      title: "하루 손익을 거꾸로 추적한다",
      subtitle: "본문의 예시로 보는 손익 추적",
      diagram: diagram(0, "어디서 생겼나", [
        "두 합계의 비교", "변동성 효과", "1만 3천 달러", "모든 비용 반영", "1만 3천 달러",
      ]),
      takeaway: "**1만 3천 달러**가 두 번 나왔다. 그사이 무엇이 더해지고 빠졌을까?",
      narration: "옵션 손익에서 재조정 비용을 떼어 내고 신용사건 경매에서 마지막 체결 가격이 정해지는 과정을 복원한다.",
      mentions: ["1만 3천 달러"],
    },
    {
      label: "하루 손익",
      title: "같은 1만 3천 달러가 두 번",
      subtitle: "5.1 · 하루 손익 (가정)",
      diagram: diagram(1, "비용을 뺀다", [
        "변동성 몫 1만 3천", "가격·재조정", "+7천 달러", "시간·거래 비용", "−4천과 −3천",
      ]),
      takeaway: "비용까지 반영한 손익도 **1만 3천 달러**다.",
      narration: "종목과 지수의 변동성 변화에서 1만 3천 달러가 나온다. 재조정 등으로 번 7천 달러가 시간 경과의 4천 달러와 거래 비용 3천 달러로 상쇄됐다. 두 합계가 같아도 원인은 다르다.",
      mentions: ["1만 3천 달러"],
    },
    {
      label: "신용 경매",
      title: "마지막 4,200만 달러를 채운다",
      subtitle: "5.2 · 신용 경매 (경매 자료)",
      diagram: diagram(2, "마지막 주문은", [
        "단위는 백만 달러", "먼저 채운 주문", "60", "91.5에서 채움", "42",
      ]),
      takeaway: "공개 주문 60과 42를 합쳐 **최종가격 91.5**를 확인한다.",
      narration: "본문의 공개 경매에서 채울 물량은 1억 200만 달러다. 6천만 달러를 먼저 채우고 91.5에서 남은 4,200만 달러를 채웠다. 마지막으로 쓴 가격 91.5가 경매 결과가 된다.",
      mentions: ["최종가격 91.5"],
    },
  ],
};
