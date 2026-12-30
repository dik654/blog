// 장면 1 overview, 장면 2 pooling, 장면 3 relation, 장면 4 similarity
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = {"path": ["4권 만들기", "임베딩 검색", "문장 벡터"], "origin": {"x": 222, "y": 22}} as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-sentemb",
  tag: "문장 임베딩",
  question: "문장을 어떻게 견줄까?",
  scenes: [
    {
      label: "개요",
      title: "길이가 다른 두 문장을 같은 크기로 만든다",
      subtitle: "1절 · token에서 벡터 하나로",
      diagram: {
        nodes: [
          {"id": "req", "label": "문장 쌍", "role": "문장 A와 B", "x": 2, "y": 2, "tone": "base"},
          {"id": "st", "label": "token 상태", "role": "A 3개, B 5개", "x": 158, "y": 2, "tone": "base"},
          {"id": "vec", "label": "문장 벡터", "role": "길이 고정", "x": 158, "y": 76, "tone": "accent"},
        ],
        edges: [{"from": "req", "to": "st"}, {"from": "st", "to": "vec"}],
        pulses: [{ "from": "st", "to": "vec", "kind": "payload" as const }],
        highlight: ["vec"],
        zoom: ZOOM,
      },
      takeaway: "**문장 벡터**는 길이가 다른 문장을 견줄 수 있게 한다",
      narration: "문장 A와 B로 이루어진 문장 쌍을 비교한다. encoder는 token 상태를 A에 3개, B에 5개 내놓는데, 이대로는 견주기 어려워 길이가 고정된 문장 벡터 하나씩으로 줄인다.",
      mentions: ["문장 쌍", "문장 A와 B", "token 상태", "문장 벡터"],
    },
    {
      label: "pooling",
      title: "빈 칸을 빼고 실제 token만 평균한다",
      subtitle: "2절 · mask pooling",
      diagram: {
        nodes: [
          {"id": "req", "label": "문장 쌍", "role": "문장 A와 B", "x": 2, "y": 2, "tone": "base"},
          {"id": "st", "label": "token 상태", "role": "(1,1) (3,1) (9,9)", "x": 158, "y": 2, "tone": "base"},
          {"id": "pad", "label": "PAD 칸", "role": "mask 0", "x": 2, "y": 76, "tone": "base"},
          {"id": "mean", "label": "평균 (2,1)", "role": "유효 token 2개", "x": 158, "y": 150, "tone": "accent"},
        ],
        edges: [{"from": "req", "to": "st"}, {"from": "pad", "to": "mean"}, {"from": "st", "to": "mean"}],
        pulses: [{ "from": "pad", "to": "mean", "kind": "payload" as const }],
        highlight: ["mean"],
        zoom: ZOOM,
      },
      takeaway: "**PAD 칸**은 합에도 나누는 수에도 넣지 않는다",
      narration: "token 상태 (1,1), (3,1), (9,9) 가운데 (9,9)는 길이를 맞춘 PAD 칸이다. mask 0을 곱해 빼고 2로 나누면 평균 (2,1)이 된다.",
      mentions: ["token 상태", "PAD 칸", "mask 0", "평균 (2,1)"],
    },
    {
      label: "관계",
      title: "가까움의 뜻은 학습에 쓴 쌍이 정한다",
      subtitle: "3절 · positive와 negative",
      diagram: {
        nodes: [
          {"id": "req", "label": "문장 쌍", "role": "문장 A와 B", "x": 2, "y": 2, "tone": "base"},
          {"id": "vec", "label": "문장 벡터", "role": "길이 고정", "x": 158, "y": 76, "tone": "base"},
          {"id": "pair", "label": "가까울 쌍", "role": "질문과 답", "x": 2, "y": 150, "tone": "accent"},
          {"id": "neg", "label": "멀어질 쌍", "role": "다른 글", "x": 158, "y": 150, "tone": "warn"},
        ],
        edges: [{"from": "pair", "to": "vec"}, {"from": "neg", "to": "vec"}],
        pulses: [{ "from": "neg", "to": "vec", "kind": "request" as const }],
        highlight: ["pair", "neg"],
        zoom: ZOOM,
      },
      takeaway: "**가까울 쌍**과 **멀어질 쌍**이 거리의 뜻을 만든다",
      narration: "문장 벡터를 만들었다고 가까움이 뜻을 갖지는 않는다. 질문과 답 같은 가까울 쌍은 당기고, 멀어질 쌍은 밀어내도록 encoder를 학습한다.",
      mentions: ["문장 벡터", "가까울 쌍", "질문과 답", "멀어질 쌍"],
    },
    {
      label: "유사도",
      title: "점수는 방향이 맞는 정도일 뿐이다",
      subtitle: "4절 · cosine",
      diagram: {
        nodes: [
          {"id": "req", "label": "문장 쌍", "role": "q=(1,0)", "x": 2, "y": 2, "tone": "base"},
          {"id": "vec", "label": "문장 벡터", "role": "d=(0.6,0.8)", "x": 158, "y": 76, "tone": "base"},
          {"id": "cos", "label": "cosine 0.6", "role": "q와 d의 방향", "x": 158, "y": 224, "tone": "accent"},
        ],
        edges: [{"from": "vec", "to": "cos"}],
        pulses: [{ "from": "vec", "to": "cos", "kind": "payload" as const }],
        highlight: ["cos"],
        zoom: ZOOM,
      },
      takeaway: "**cosine 0.6**은 사실이라는 증명이 아니다",
      narration: "길이를 1로 맞춘 q=(1,0)과 d=(0.6,0.8)은 내적만으로 cosine 0.6이 나온다. 이 값은 학습한 관계에서 방향이 얼마나 가까운지를 말할 뿐이다.",
      mentions: ["q=(1,0)", "d=(0.6,0.8)", "cosine 0.6"],
    },
  ],
};
