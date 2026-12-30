// 본문 대응: contrastive-learning #return-map
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

export const RETURN_SHORT: ShortExplainerSpec = {
  id: "contrast-return",
  tag: "5절 기록",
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
      narration: "업무에 맞춰 두 사진의 관계를 정한다. 같은 상품인지, 다른 상품인지, 아직 모르는지 구분하고 그 근거도 적는다.",
      mentions: ["관계"],
    },
    {
      label: "불변성",
      title: "사진을 변환해도 같은 관계가 유지될까?",
      subtitle: "변환 방법과 버전",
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
      narration: "무엇을 같게 볼지 정하고 변환 방법과 버전을 적는다. 변환 뒤에도 사진의 관계가 그대로인지 반례를 찾아 불변성을 확인한다.",
      mentions: ["불변성"],
    },
    {
      label: "표현",
      title: "입력 x에서 표현 h와 z가 나오는 과정을 적는다",
      subtitle: "인코더의 출력과 손실 계산",
      diagram: {
        nodes: [
          {"id": "r", "label": "관계", "role": "근거를 남김", "x": 2, "y": 2, "tone": "base"},
          {"id": "i", "label": "불변성", "role": "반례로 확인", "x": 2, "y": 76, "tone": "base"},
          {"id": "p", "label": "표현", "role": "h와 z를 구분", "x": 2, "y": 150, "tone": "accent"},
          {"id": "m", "label": "학습 기록", "role": "임베딩 학습", "x": 158, "y": 150, "tone": "base"},
        ],
        edges: [{"from": "r", "to": "i"}, {"from": "i", "to": "p"}, {"from": "p", "to": "m"}],
        pulses: [{ "from": "i", "to": "p", "kind": "payload" as const }],
        highlight: ["p"],
      },
      takeaway: "인코더의 **표현** h와 손실을 계산할 때 비교하는 z를 구분한다",
      narration: "입력 x에서 인코더가 만든 표현 h를 투영하면 z̃가 된다. 길이를 1로 맞추면 z가 된다. 학습 기록에는 어느 표현을 실제로 쓸지도 적는다.",
      mentions: ["표현", "학습 기록"],
    },
  ],
};
