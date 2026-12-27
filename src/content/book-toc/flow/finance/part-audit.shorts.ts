import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { tradeDiagram } from "./trade-diagram.ts";

// 금융 › 5권 정산과 손실 › 원자료 대조 · 도입 뒤 3장 거래의 근거 → 4장 가격과 증빙 → 5장 손익 추적
const diagram = tradeDiagram([
  { label: "거래의 근거", before: "판매 시각", after: "녹취 뒤 2분" },
  { label: "가격과 증빙", before: "송장 대금", after: "112.50달러 추가" },
  { label: "손익 추적", before: "경매 주문", after: "마지막 값 91.5" },
], {
  path: ["금융", "5권 정산과 손실", "원자료 대조"],
  origin: { x: 222, y: 99 },
});

export const FINANCE_AUDIT_FLOW_SHORT: ShortExplainerSpec = {
  id: "fi-audit",
  tag: "2부 원자료 대조",
  question: "합계를 원자료에서 찾을 수 있을까?",
  scenes: [
    {
      label: "출발",
      title: "기록된 주문 한 건을 펼친다",
      subtitle: "거래 한 건으로 보는 원자료 대조",
      diagram: diagram(0, "시간을 맞춘다", [
        "고객의 기록", "설명", "18분", "자료부터 주문", "22분",
      ]),
      takeaway: "**설명**이 끝난 뒤 주문까지 어떤 기록이 더 필요할까?",
      narration: "주문을 낸 시각과 그 전에 받은 자료를 다시 찾는다. 거래 가격이나 손익도 같은 방식으로 원래 조건을 찾아 대조해 보자.",
      mentions: ["설명"],
    },
    {
      label: "3장",
      title: "설명이 끝난 뒤까지 본다",
      subtitle: "3장 · 거래의 근거 (가정)",
      diagram: diagram(1, "기록을 잇는다", [
        "14시 12분부터 설명", "설명 종료", "14시 30분", "주문", "14시 32분",
      ]),
      takeaway: "**녹취 뒤 2분** 동안 질문이나 변경이 있었는지 확인한다.",
      narration: "고객 정보를 확정한 뒤 2분 지나 설명을 시작하고 18분 동안 녹음했다. 주문 시각과 당시 설명서도 같은 건으로 묶는다.",
      mentions: ["녹취 뒤 2분"],
    },
    {
      label: "4장",
      title: "옥수수 한 부셸의 조정액",
      subtitle: "4장 · 가격과 증빙 (가정)",
      diagram: diagram(2, "인도 조건을 본다", [
        "5,000부셸 기준", "품질 할인", "4센트", "지역 가산", "6.25센트",
      ]),
      takeaway: "**5,000부셸**을 인도하면 조정액은 112.50달러다.",
      narration: "가격을 낮춘 4센트와 높인 6.25센트의 차이는 2.25센트다. 한 부셸의 차이를 계약 전체 수량에 곱한다.",
      mentions: ["5,000부셸"],
    },
    {
      label: "5장",
      title: "마지막 물량을 채운 가격",
      subtitle: "5장 · 손익 추적 (경매 자료)",
      diagram: diagram(3, "체결을 되짚는다", [
        "단위는 백만 달러", "앞선 주문", "60", "마지막 물량", "42",
      ]),
      takeaway: "**마지막 물량** 42를 91.5에 채워 합계 102가 됐다.",
      narration: "본문의 공개 경매에서 먼저 6천만 달러를 채운 뒤 마지막 4,200만 달러를 채웠다. 어느 가격에서 남은 물량이 사라졌는지 자료에서 확인한다.",
      mentions: ["마지막 물량"],
    },
  ],
};
