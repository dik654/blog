import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { tradeDiagram } from "./trade-diagram.ts";

// 금융 › 5권 정산과 손실 › 만기와 손실 · 도입 뒤 6장 인도와 기록 → 7장 손실과 자본
const diagram = tradeDiagram([
  { label: "인도와 기록", before: "아연 25.3톤", after: "비용 1,518달러" },
  { label: "손실과 자본", before: "담보와 빚", after: "남은 몫 10억 원" },
], {
  path: ["금융", "5권 정산과 손실", "만기와 손실"],
  origin: { x: 66, y: 99 },
});

export const FINANCE_FINISH_FLOW_SHORT: ShortExplainerSpec = {
  id: "fi-finish",
  tag: "3부 만기와 손실",
  question: "계약이 끝날 때 무엇이 남을까?",
  scenes: [
    {
      label: "출발",
      title: "원유가 시설을 옮긴다",
      subtitle: "거래 한 건으로 보는 만기와 손실",
      diagram: diagram(0, "두 종류의 비용", [
        "원유 1,000배럴", "배럴당 값", "70달러", "배럴당 이동비", "0.12달러",
      ]),
      takeaway: "**원유 1,000배럴**을 사면 대금 외에 옮기는 비용도 든다.",
      narration: "계약에서 정한 가격과 수량만 알아도 기본 대금은 계산할 수 있다. 실제로 인도할 때와 만기 전에 현금이 필요할 때는 어떤 비용이 더 들까?",
      mentions: ["원유 1,000배럴"],
    },
    {
      label: "6장",
      title: "창고에서 아연을 꺼낸다",
      subtitle: "6장 · 인도와 기록 (가정)",
      diagram: diagram(1, "출고일에 맞춘다", [
        "20일 보관", "보관료", "253달러", "출고비", "1,265달러",
      ]),
      takeaway: "**보관료**와 출고비를 더하면 1,518달러다.",
      narration: "톤당 하루 0.50달러로 25.3톤을 20일 보관했다. 여기에 톤당 50달러로 가정한 출고비를 더한다. 이 사례에서는 보관 일수와 실제 무게를 함께 쓴다.",
      mentions: ["보관료"],
    },
    {
      label: "7장",
      title: "빚 80억 원이 그대로라면",
      subtitle: "7장 · 손실과 자본 (가정)",
      diagram: diagram(2, "손실을 떠안는다", [
        "자산가치 하락", "처음 자산", "100억 원", "나중 자산", "90억 원",
      ]),
      takeaway: "자산이 줄어도 빚은 같아 **남은 몫**은 절반이다.",
      narration: "처음 빚을 빼고 20억 원이 남았지만 나중에는 10억 원만 남는다. 이 금액만으로 지금 담보를 더 낼 수 있는 현금이 얼마인지는 알 수 없다.",
      mentions: ["남은 몫"],
    },
  ],
};
