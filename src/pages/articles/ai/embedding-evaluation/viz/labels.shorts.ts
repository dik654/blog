// 본문 대응: embedding-evaluation #labels
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

export const LABELS_SHORT: ShortExplainerSpec = {
  id: "embeval-labels",
  tag: "2절 정답 라벨",
  question: "정답이 둘이면?",
  scenes: [
    {
      label: "하나",
      title: "A만 정답으로 두면",
      subtitle: "single-positive",
      diagram: {
        nodes: [
          {"id": "q", "label": "질문 q1", "role": "연차는?", "x": 2, "y": 2, "tone": "base"},
          {"id": "a", "label": "문서 A", "role": "grade 3", "x": 2, "y": 76, "tone": "accent"},
        ],
        edges: [{"from": "q", "to": "a"}],
        pulses: [{ "from": "q", "to": "a", "kind": "payload" as const }],
        highlight: ["a"],
      },
      takeaway: "**문서 A**만 적으면 B가 오답이 된다",
      narration: "질문 q1에 문서 A만 positive로 두면 FAQ를 올린 모델이 틀렸다고 셈해진다.",
      mentions: ["질문 q1", "문서 A"],
    },
    {
      label: "여럿",
      title: "답이 되는 문서를 모두 적는다",
      subtitle: "multi-positive",
      diagram: {
        nodes: [
          {"id": "q", "label": "질문 q1", "role": "연차는?", "x": 2, "y": 2, "tone": "base"},
          {"id": "a", "label": "문서 A", "role": "grade 3", "x": 2, "y": 76, "tone": "base"},
          {"id": "b", "label": "문서 B", "role": "grade 2", "x": 158, "y": 76, "tone": "accent"},
        ],
        edges: [{"from": "q", "to": "a"}, {"from": "q", "to": "b"}],
        pulses: [{ "from": "q", "to": "b", "kind": "payload" as const }],
        highlight: ["b"],
      },
      takeaway: "**문서 B**도 grade를 붙여 남긴다",
      narration: "문서 B도 답이므로 grade를 매겨 함께 둔다. 이 예에서는 A가 3, B가 2다.",
      mentions: ["문서 B"],
    },
    {
      label: "미해결",
      title: "모르면 negative로 보지 않는다",
      subtitle: "unresolved",
      diagram: {
        nodes: [
          {"id": "q", "label": "질문 q1", "role": "연차는?", "x": 2, "y": 2, "tone": "base"},
          {"id": "a", "label": "문서 A", "role": "grade 3", "x": 2, "y": 76, "tone": "base"},
          {"id": "b", "label": "문서 B", "role": "grade 2", "x": 158, "y": 76, "tone": "base"},
          {"id": "c", "label": "문서 C", "role": "아직 모름", "x": 158, "y": 150, "tone": "warn"},
          {"id": "s", "label": "label 판", "role": "c17 · 규칙 r4", "x": 2, "y": 150, "tone": "accent"},
        ],
        edges: [{"from": "q", "to": "a"}, {"from": "q", "to": "b"}, {"from": "a", "to": "s"}],
        pulses: [{ "from": "a", "to": "s", "kind": "payload" as const }],
        highlight: ["c", "s"],
      },
      takeaway: "**문서 C**는 모름으로 두고 판을 남긴다",
      narration: "확인하지 못한 문서 C는 negative로 확정하지 않는다. corpus 판과 규칙을 label 판에 함께 적는다.",
      mentions: ["문서 C", "label 판"],
    },
  ],
};
