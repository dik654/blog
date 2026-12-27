import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { civicDiagram } from "../civic-diagram.ts";

// 2권 형벌과 분쟁 › 사건의 두 갈래 › 합의와 재판 · 도입 뒤 2.1 합의 범위
const diagram = civicDiagram("사건 한 건", [
  { label: "합의 범위", before: "1,200만 원 청구", after: "456만~848만 원" },
  { label: "합의의 한계", before: "승소 전망 변화", after: "672만 > 524만" },
], {
  path: ["2권 형벌과 분쟁", "사건의 두 갈래", "합의와 재판"],
  origin: { x: 222, y: 99 },
});

export const LAW_SETTLEMENT_FLOW_SHORT: ShortExplainerSpec = {
  id: "law-map-settlement",
  tag: "2장 합의와 재판",
  question: "어떤 금액에 양쪽이 동의할 수 있을까?",
  scenes: [
    {
      label: "출발",
      title: "1,200만 원을 요구했다",
      subtitle: "(가정) 주인 M과 업체 V의 재판 전망",
      diagram: diagram(0, "계약 위반 다툼", [
        "M의 승소 전망", "M의 예상", "70%", "V의 예상", "60%",
      ]),
      takeaway: "M은 **70%**, V는 60%로 M의 승소 가능성을 본다.",
      narration: "주인 M은 경보기 업체 V가 계약대로 알리지 않아 손해가 커졌다고 주장한다. M이 이기면 1,200만 원을 받는다고 하자. 그 가능성을 M은 70%, V는 60%로 본다.",
      mentions: ["1,200만 원", "70%", "60%"],
    },
    {
      label: "합의 범위",
      title: "재판 비용까지 계산한다",
      subtitle: "2.1 · 합의 범위 (가정)",
      diagram: diagram(1, "합의할 여지", [
        "시간 할인 0.9", "M의 최소액", "456만 원", "V의 한도", "848만 원",
      ]),
      takeaway: "**456만~848만 원**이면 양쪽이 합의할 여지가 있다.",
      narration: "1,200만 원에 각자가 보는 M의 승소 가능성과 시간 할인계수 0.9를 곱한다. M은 소송 부담 300만 원을 빼고 V는 아낄 비용 200만 원을 더한다. 판결금을 받을 수 있다면 456만~848만 원에서 두 쪽의 조건이 겹친다.",
      mentions: ["456만~848만 원", "M", "V"],
    },
    {
      label: "합의의 한계",
      title: "승소 전망이 더 벌어진다면",
      subtitle: "정리 · 합의의 한계 (가정)",
      diagram: diagram(2, "겹치지 않는다", [
        "M의 승소 전망", "M은 90%", "672만 원", "V는 30%", "524만 원",
      ]),
      takeaway: "M은 **672만 원**부터, V는 524만 원까지만 동의한다.",
      narration: "다른 조건은 그대로 두고 M의 승소 가능성을 M은 90%, V는 30%로 본다고 하자. M은 672만 원 이상을 원하고 V는 524만 원까지만 낼 생각이다. 이 계산에서 겹치는 금액은 사라진다.",
      mentions: ["672만 원", "524만 원"],
    },
  ],
};
