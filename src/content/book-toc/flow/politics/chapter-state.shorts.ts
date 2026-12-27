import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { civicDiagram } from "../civic-diagram.ts";

// 1권 공동 결정 › 힘과 견제 › 국가와 정당성 · 도입 뒤 1.1 공동 부담 → 1.2 국가의 힘
const diagram = civicDiagram("공동 결정", [
  { label: "공동 부담", before: "기여 비용 10", after: "내 몫 20 또는 1" },
  { label: "국가의 힘", before: "인구 1천만 명", after: "최소 순응률 95%" },
], {
  path: ["1권 공동 결정", "힘과 견제", "국가와 정당성"],
  origin: { x: 222, y: 25 },
});

export const POLITICS_STATE_FLOW_SHORT: ShortExplainerSpec = {
  id: "pol-map-state",
  tag: "1장 국가와 정당성",
  question: "다 같이 이득인데 왜 안 낼까?",
  scenes: [
    {
      label: "출발",
      title: "한 명이 내고 모두 나눈다",
      subtitle: "(가정) 한 번만 기여하고 똑같이 나눈다",
      diagram: diagram(0, "비용은 혼자 낸다", [
        "기여 한 번", "개인 비용", "10", "전체 이익", "100",
      ]),
      takeaway: "이익 **100**을 나눠 가질 때 기여한 사람 몫은 얼마일까?",
      narration: "한 사람이 기여하면 비용 10이 들고 전체 이익은 100이라고 하자. 모두 똑같이 나눠 갖고 이번 한 번으로 끝난다면 혼자 내는 비용과 돌아오는 몫을 어떻게 비교할까?",
      mentions: ["100", "10"],
    },
    {
      label: "공동 부담",
      title: "5명일 때와 100명일 때",
      subtitle: "1.1 · 공동 부담 (가정)",
      diagram: diagram(1, "선택이 갈린다", [
        "내 몫", "5명", "100 ÷ 5 = 20", "100명", "100 ÷ 100 = 1",
      ]),
      takeaway: "**5명**이면 내 몫이 20이지만 100명이면 1뿐이다.",
      narration: "같은 이익을 5명이 나누면 20씩, 100명이 나누면 1씩이다. 혼자 낼 비용 10을 빼면 선택이 갈린다. 반복해서 만나고 서로 지켜볼 수 있다면 자발적 협력이 남을 수 있다.",
      mentions: ["5명", "100명"],
    },
    {
      label: "국가의 힘",
      title: "규칙을 따르게 하는 비용",
      subtitle: "1.2 · 국가의 힘 (가정)",
      diagram: diagram(2, "강제에는 한계", [
        "인구 1천만 명", "강제로", "최대 50만 명", "스스로", "최소 95%",
      ]),
      takeaway: "강제로 따르게 할 수 있는 인원은 **50만 명**이다.",
      narration: "인구 1천만 명에 한 사람당 강제 비용 1, 가용 자원이 50만이면 50만 명에게만 강제할 수 있다. 최소 순응률 95%는 체제 유지 조건이다. 사람들이 동의했는지 두려워했는지는 이 수치만으로 가릴 수 없다.",
      mentions: ["50만 명", "95%"],
    },
  ],
};
