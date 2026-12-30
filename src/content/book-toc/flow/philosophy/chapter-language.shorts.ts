import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { claimDiagram } from "./claim-diagram.ts";

// 2권 주제와 전통 › 생활 속 판단 › 말과 경험 · 도입 뒤 2.1 말의 효력 → 2.2 타인의 통증
const diagram = claimDiagram([
  { label: "말의 효력", before: "10만 원 상환", after: "약속 또는 대사" },
  { label: "타인의 통증", before: "통증 8점", after: "8점에서 5점" },
], {
  path: ["2권 주제와 전통", "생활 속 판단", "말과 경험"],
  origin: { x: 222, y: 99 },
});

export const PHILOSOPHY_LANGUAGE_FLOW_SHORT: ShortExplainerSpec = {
  id: "ph-language",
  tag: "2장 말과 경험",
  question: "한마디로 무엇을 알까?",
  scenes: [
    {
      label: "첫 판단",
      title: "내일 10만 원을 갚겠다는 말",
      subtitle: "(가정) 같은 대사를 배우가 읽는다면",
      diagram: diagram(0, "내일 갚겠다", [
        "내일 10만 원을 갚겠다는 말", "실제 거래", "채무자의 말", "무대에서", "대사 읽기",
      ], "말 한마디"),
      takeaway: "무대에서 한 말도 **10만 원**을 갚겠다는 약속일까?",
      narration: "채무자가 채권자에게 내일 10만 원을 갚겠다고 말한다. 배우가 무대에서 같은 대사를 했을 때와 무엇이 다를까?",
      mentions: ["10만 원"],
    },
    {
      label: "말의 효력",
      title: "말을 주고받은 사이부터 본다",
      subtitle: "2.1 · 말의 효력 (가정)",
      diagram: diagram(1, "내일 갚겠다", [
        "약속을 한 직후", "이미 생긴 것", "상대의 기대", "아직 안 한 일", "돈 건네기",
      ], "말 한마디"),
      takeaway: "**약속**이 되려면 말하는 이의 뜻을 상대도 알아야 한다.",
      narration: "돈을 갚을 수 있는 채무자가 진지하게 한 말을 채권자도 약속으로 받아들였다고 하자. 아직 돈을 받기 전이지만 채권자는 내일 돈이 들어오리라 기대한다. 무대 위 대사로는 이런 기대가 생기지 않는다. 만날 장소를 정하는 말 한마디도 앞선 대화에 따라 뜻이 달라진다.",
      mentions: ["약속", "대사"],
    },
    {
      label: "타인의 통증",
      title: "맥박으로 통증을 읽을까?",
      subtitle: "2.2 · 타인의 통증 (가정)",
      diagram: diagram(2, "누구의 느낌일까", [
        "통증을 바라보는 두 자리", "당사자의 말", "8점에서 5점", "관찰한 변화", "걸음과 맥박",
      ]),
      takeaway: "**통증**이 8점에서 5점으로 줄었다. 걸음은 어떨까?",
      narration: "통증을 8점이라고 말한 환자가 진통 뒤에는 5점이라고 한다. 걸음과 맥박도 함께 나아졌다면 그 말을 뒷받침하지만, 맥박만으로 당사자가 느낀 강도를 계산할 수는 없다.",
      mentions: ["8점", "5점"],
    },
  ],
};
