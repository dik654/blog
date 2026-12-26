// 본문 대응: contrastive-learning #return-map
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

export const RETURN_SHORT: ShortExplainerSpec = {
  id: "contrast-return",
  tag: "5절 지도",
  question: "무엇을 남겨야 할까?",
  scenes: [
    {
      label: "관계",
      title: "세 갈래와 그 근거",
      subtitle: "positive, negative, unknown",
      diagram: {
        nodes: [
          {"id": "r", "label": "관계", "role": "근거를 남김", "x": 2, "y": 2, "tone": "accent"},
          {"id": "i", "label": "불변성", "role": "반례로 확인", "x": 2, "y": 76, "tone": "muted"},
        ],
        edges: [{"from": "r", "to": "i"}],
        pulses: [{ "from": "r", "to": "i", "kind": "request" as const }],
        highlight: ["r"],
      },
      takeaway: "**관계**는 업무상 의미와 근거로 남긴다",
      narration: "첫 칸은 관계다. positive, negative, unknown을 업무의 뜻으로 나누고 근거를 함께 적는다.",
      mentions: ["관계"],
    },
    {
      label: "불변성",
      title: "변환이 target을 지키는가",
      subtitle: "revision 기록",
      diagram: {
        nodes: [
          {"id": "r", "label": "관계", "role": "근거를 남김", "x": 2, "y": 2, "tone": "base"},
          {"id": "i", "label": "불변성", "role": "반례로 확인", "x": 2, "y": 76, "tone": "accent"},
        ],
        edges: [{"from": "r", "to": "i"}],
        pulses: [{ "from": "r", "to": "i", "kind": "payload" as const }],
        highlight: ["i"],
      },
      takeaway: "**불변성**은 반례를 대 봐야 확인된다",
      narration: "둘째 칸은 불변성이다. target과 변환 revision을 적고, 반례로 뜻이 보존되는지 확인한다.",
      mentions: ["불변성"],
    },
    {
      label: "표현",
      title: "x에서 z까지의 넘김",
      subtitle: "handoff",
      diagram: {
        nodes: [
          {"id": "r", "label": "관계", "role": "근거를 남김", "x": 2, "y": 2, "tone": "base"},
          {"id": "i", "label": "불변성", "role": "반례로 확인", "x": 2, "y": 76, "tone": "base"},
          {"id": "p", "label": "표현", "role": "h와 z를 구분", "x": 2, "y": 150, "tone": "accent"},
          {"id": "m", "label": "부모 지도", "role": "임베딩 학습", "x": 158, "y": 150, "tone": "base"},
        ],
        edges: [{"from": "r", "to": "i"}, {"from": "i", "to": "p"}, {"from": "p", "to": "m"}],
        pulses: [{ "from": "i", "to": "p", "kind": "payload" as const }],
        highlight: ["p"],
      },
      takeaway: "**표현**을 h와 z로 나눠 넘긴다",
      narration: "셋째 칸은 표현이다. 입력에서 h, z̃, z로 가는 넘김을 적어 부모 지도에 되돌려 놓는다.",
      mentions: ["표현", "부모 지도"],
    },
  ],
};
