import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { tradeDiagram } from "./trade-diagram.ts";

// 4권 계좌와 심사 › 장부와 심사 › 담보와 심사 · 도입 뒤 5.1 개시증거금 → 5.2 장부 대조 → 5.3 담보 교체 → 5.4 상품 심사
const diagram = tradeDiagram([
  { label: "개시증거금", before: "민감도 6과 4", after: "합산값 8" },
  { label: "장부 대조", before: "기록 차이 5bp", after: "연 차액 0.05" },
  { label: "담보 교체", before: "채권 시장가 6", after: "인정 가치 5.4" },
  { label: "상품 심사", before: "처음 100", after: "손실 가능액 40" },
], {
  path: ["4권 계좌와 심사", "장부와 심사", "담보와 심사"],
  origin: { x: 66, y: 99 },
});

export const FINANCE_CONTROL_FLOW_SHORT: ShortExplainerSpec = {
  id: "fi-control",
  tag: "5장 담보와 심사",
  question: "계약이 이행됐는지 어떻게 알까?",
  scenes: [
    {
      label: "출발",
      title: "요청액과 실제 담보를 나눈다",
      subtitle: "본문의 예시로 보는 담보와 심사",
      diagram: diagram(0, "확인할 금액", [
        "담보를 바꿀 때", "요청액", "5", "제시한 채권", "시장가 6",
      ]),
      takeaway: "**시장가 6**인 채권이 요청액 5를 전부 채울까?",
      narration: "장부의 금리 차이와 담보 부족액을 계산하고 판매 전에 손실 시나리오를 어떻게 확인하는지 본다.",
      mentions: ["시장가 6"],
    },
    {
      label: "개시증거금",
      title: "두 위험을 어떻게 묶을까",
      subtitle: "5.1 · 개시증거금 (가정)",
      diagram: diagram(1, "상관을 반영한다", [
        "상관 0.25", "단순 합", "10", "상관 반영", "8",
      ]),
      takeaway: "**상관 0.25**를 반영한 교육용 계산에서는 8이 나온다.",
      narration: "가중 민감도 6과 4의 제곱을 더하고 두 값의 곱에 상관의 두 배를 곱해 더한다. 64의 제곱근은 8이다. 실제 증거금 모형의 가중치와 세부 절차는 생략했다.",
      mentions: ["상관 0.25"],
    },
    {
      label: "장부 대조",
      title: "한쪽에 금리가 다르게 적혔다",
      subtitle: "5.2 · 장부 대조 (가정)",
      diagram: diagram(2, "두 장부를 맞춘다", [
        "명목금액 100", "A의 기록", "3.00%", "B의 기록", "3.05%",
      ]),
      takeaway: "금리 기록의 차이 5bp가 **연 차액 0.05**를 만든다.",
      narration: "명목금액 100에 같은 기간을 적용한다. 지급할 쪽은 연 3.00을, 받을 쪽은 3.05를 계산한다. 어느 기록이 맞는지 확인하고 정산과 담보 계산에도 수정이 반영됐는지 본다.",
      mentions: ["연 차액 0.05"],
    },
    {
      label: "담보 교체",
      title: "요청액 5를 채울 수 있을까",
      subtitle: "5.3 · 담보 교체 (가정)",
      diagram: diagram(3, "공제 후 비교", [
        "10% 공제", "요청액", "5", "채권 인정액", "5.4",
      ]),
      takeaway: "시장가 6에 **10% 공제**를 적용하면 인정액은 5.4다.",
      narration: "요청액 5와 비교할 금액은 채권의 인정 가치다. 적격 채권의 시장가 6에서 10%를 공제하면 5.4다. 담보를 교체하고 결제가 끝났는지도 확인한다.",
      mentions: ["10% 공제"],
    },
    {
      label: "상품 심사",
      title: "표시한 이익 8의 다른 쪽",
      subtitle: "5.4 · 상품 심사 (가정)",
      diagram: diagram(4, "이익 8과 비교", [
        "처음 100", "조건을 지키면", "108 수령", "보호선이 깨지면", "지수 60에 60",
      ]),
      takeaway: "**이익 8**을 보려면 40을 잃는 경우도 함께 따진다.",
      narration: "예시의 조건을 지키면 108을 받는다. 보호선이 깨지고 최종 지수가 60이면 60을 받아 40을 잃는다. 상품 심사에서는 누가 이 조건을 이해하고 손실을 감당할 수 있는지도 살핀다.",
      mentions: ["이익 8"],
    },
  ],
};
