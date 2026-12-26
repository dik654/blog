// 본문 대응: sentence-embeddings #relation
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

export const RELATION_SHORT: ShortExplainerSpec = {
  id: "sentemb-relation",
  tag: "3절 관계",
  question: "무엇이 가까워야 할까?",
  scenes: [
    {
      label: "숫자만",
      title: "벡터가 있어도 거리의 뜻은 아직 없다",
      subtitle: "MLM BERT의 평균",
      diagram: {
        nodes: [
          {"id": "q", "label": "질문 벡터", "role": "연차는?", "x": 2, "y": 2, "tone": "base"},
          {"id": "d", "label": "규정 문단", "role": "답을 포함", "x": 2, "y": 76, "tone": "accent"},
        ],
        edges: [{"from": "q", "to": "d"}],
        pulses: [{ "from": "q", "to": "d", "kind": "payload" as const }],
        highlight: ["d"],
      },
      takeaway: "**질문 벡터**와 답의 거리는 채점된 적이 없다",
      narration: "MLM으로 배운 BERT도 질문 벡터와 규정 문단의 벡터를 내놓는다. 그러나 두 벡터가 가까워야 한다고 채점받은 적은 없다.",
      mentions: ["질문 벡터", "규정 문단"],
    },
    {
      label: "당기기",
      title: "답이 든 문단은 가깝게",
      subtitle: "positive pair",
      diagram: {
        nodes: [
          {"id": "q", "label": "질문 벡터", "role": "연차는?", "x": 2, "y": 2, "tone": "base"},
          {"id": "d", "label": "규정 문단", "role": "positive!", "x": 2, "y": 76, "tone": "base"},
          {"id": "loss", "label": "관계 loss", "role": "점수를 고침", "x": 158, "y": 2, "tone": "base"},
        ],
        edges: [{"from": "q", "to": "d"}, {"from": "loss", "to": "q"}],
        pulses: [{ "from": "loss", "to": "q", "kind": "request" as const }],
        highlight: [],
      },
      takeaway: "**관계 loss**가 positive 점수를 올린다",
      narration: "질문 벡터와 답을 포함한 규정 문단을 positive 쌍으로 두면, 관계 loss가 그 점수를 올리는 쪽으로 encoder를 고친다.",
      mentions: ["질문 벡터", "규정 문단", "관계 loss"],
    },
    {
      label: "밀기",
      title: "다른 글은 멀게, 다만 확인하고",
      subtitle: "negative pair",
      diagram: {
        nodes: [
          {"id": "q", "label": "질문 벡터", "role": "연차는?", "x": 2, "y": 2, "tone": "base"},
          {"id": "d", "label": "규정 문단", "role": "positive", "x": 2, "y": 76, "tone": "base"},
          {"id": "loss", "label": "관계 loss", "role": "점수를 고침", "x": 158, "y": 2, "tone": "base"},
          {"id": "o", "label": "다른 글", "role": "negative", "x": 158, "y": 76, "tone": "warn"},
        ],
        edges: [{"from": "q", "to": "d"}, {"from": "q", "to": "o"}, {"from": "loss", "to": "q"}],
        pulses: [{ "from": "q", "to": "o", "kind": "payload" as const }],
        highlight: ["o"],
      },
      takeaway: "label이 없다고 **다른 글**이 negative는 아니다",
      narration: "같은 batch의 다른 글은 negative로 밀어낸다. 하지만 label이 없다는 이유만으로 단정하면, 답이 맞는 글을 밀어내는 false negative가 생긴다.",
      mentions: ["다른 글", "negative"],
    },
  ],
};
