import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { tradeDiagram } from "./trade-diagram.ts";

// 5권 정산과 손실 › 거래와 정리 › 계약 정리 · 도입 뒤 2.1 거래 압축 → 2.2 담보 선택 → 2.3 부도 경매
const diagram = tradeDiagram([
  { label: "거래 압축", before: "총 명목 200", after: "남은 명목 0" },
  { label: "담보 선택", before: "담보 10 필요", after: "시장가가 다르다" },
  { label: "부도 경매", before: "민감도 +80", after: "남은 위험 +20" },
], {
  path: ["5권 정산과 손실", "거래와 정리", "계약 정리"],
  origin: { x: 222, y: 99 },
});

export const FINANCE_CLOSE_FLOW_SHORT: ShortExplainerSpec = {
  id: "fi-close",
  tag: "2장 계약 정리",
  question: "거래를 줄이면 위험도 사라질까?",
  scenes: [
    {
      label: "출발",
      title: "받을 돈과 낼 돈이 같다",
      subtitle: "본문의 예시로 보는 계약 정리",
      diagram: diagram(0, "계약 세 건", [
        "세 계약의 방향", "수취", "100", "지급", "60과 40",
      ]),
      takeaway: "**수취**와 지급이 같아도 만기와 금리가 다르면 어떻게 될까?",
      narration: "거래를 줄이거나 담보를 바꾸거나 부도 난 회원의 계약을 넘길 때 남는 위험을 수치로 확인한다.",
      mentions: ["수취"],
    },
    {
      label: "거래 압축",
      title: "반대 방향인 세 계약",
      subtitle: "2.1 · 거래 압축 (가정)",
      diagram: diagram(1, "조건을 맞춘다", [
        "총 명목 200", "수취", "100", "지급", "60과 40",
      ]),
      takeaway: "**총 명목 200**을 없애도 순액은 0으로 같다.",
      narration: "수취 100과 지급 60, 40을 더하면 순액은 0이다. 다른 조건이 같을 때 세 계약을 함께 끝낼 수 있다. 만기나 금리가 다르면 현금흐름과 민감도를 따로 맞춰야 한다.",
      mentions: ["총 명목 200"],
    },
    {
      label: "담보 선택",
      title: "같은 담보액을 채운다면",
      subtitle: "2.2 · 담보 선택 (가정)",
      diagram: diagram(2, "공제율을 비교한다", [
        "인정액 10", "5% 공제", "약 10.53", "15% 공제", "약 11.76",
      ]),
      takeaway: "**5% 공제**로 10을 채우려면 시장가 약 10.53이 든다.",
      narration: "10을 0.95로 나눈다. 15%를 공제하는 자산이라면 10을 0.85로 나눠 약 11.76이 된다. 어떤 담보를 쓸지는 기회비용과 쓸 수 있는 물량도 함께 고려한다.",
      mentions: ["5% 공제"],
    },
    {
      label: "부도 경매",
      title: "부도 뒤 남은 계약을 넘긴다",
      subtitle: "2.3 · 부도 경매 (가정)",
      diagram: diagram(3, "경매 전 줄인다", [
        "내부 위험 단위", "처음 민감도", "+80", "반대 거래", "−60",
      ]),
      takeaway: "**반대 거래**로 60을 줄이고 경매 전에는 +20이 남는다.",
      narration: "부도 난 회원이 남긴 계약의 민감도 +80에 반대 방향의 −60을 더한다. +20은 경매에 넘기기 전에 남은 민감도다. 실제 손실액과는 단위가 다르다.",
      mentions: ["반대 거래"],
    },
  ],
};
