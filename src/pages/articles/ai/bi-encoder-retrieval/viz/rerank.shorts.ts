// 본문 대응: bi-encoder-retrieval #reranking
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

export const RERANK_SHORT: ShortExplainerSpec = {
  id: "biencoder-rerank",
  tag: "4절 두 번 읽기",
  question: "무엇을 앞에 둘까?",
  scenes: [
    {
      label: "모으기",
      title: "빠른 첫 검색이 후보를 모은다",
      subtitle: "recall",
      diagram: {
        nodes: [
          {"id": "wide", "label": "넓은 검색", "role": "빠르게 k개", "x": 2, "y": 2, "tone": "accent"},
          {"id": "set", "label": "후보 k개", "role": "정답을 담기", "x": 2, "y": 76, "tone": "base"},
        ],
        edges: [{"from": "wide", "to": "set"}],
        pulses: [{ "from": "wide", "to": "set", "kind": "request" as const }],
        highlight: ["wide"],
      },
      takeaway: "**넓은 검색**의 일은 정답을 담는 것이다",
      narration: "넓은 검색은 모든 문서를 완벽히 줄 세우지 않고, 제한된 후보 k개 안에 정답이 들도록 빠르게 모은다.",
      mentions: ["넓은 검색", "후보 k개"],
    },
    {
      label: "읽기",
      title: "후보만 질문과 함께 읽는다",
      subtitle: "token interaction",
      diagram: {
        nodes: [
          {"id": "wide", "label": "넓은 검색", "role": "빠르게 k개", "x": 2, "y": 2, "tone": "base"},
          {"id": "set", "label": "후보 k개", "role": "정답을 담기", "x": 2, "y": 76, "tone": "base"},
          {"id": "pair", "label": "함께 읽기", "role": "후보만", "x": 158, "y": 76, "tone": "accent"},
        ],
        edges: [{"from": "wide", "to": "set"}, {"from": "set", "to": "pair"}],
        pulses: [{ "from": "set", "to": "pair", "kind": "payload" as const }],
        highlight: ["pair"],
      },
      takeaway: "**함께 읽기**는 후보에만 쓴다",
      narration: "비싼 함께 읽기는 후보 k개에만 건다. 예를 들어 top-100을 만든 뒤 pair 100개만 다시 읽는다.",
      mentions: ["후보 k개", "함께 읽기"],
    },
    {
      label: "순서",
      title: "위쪽을 정교하게 고친다",
      subtitle: "precision",
      diagram: {
        nodes: [
          {"id": "wide", "label": "넓은 검색", "role": "빠르게 k개", "x": 2, "y": 2, "tone": "base"},
          {"id": "set", "label": "후보 k개", "role": "정답을 담기", "x": 2, "y": 76, "tone": "base"},
          {"id": "pair", "label": "함께 읽기", "role": "후보만", "x": 158, "y": 76, "tone": "base"},
          {"id": "top", "label": "위쪽 순서", "role": "top-10", "x": 158, "y": 150, "tone": "accent"},
        ],
        edges: [{"from": "wide", "to": "set"}, {"from": "set", "to": "pair"}, {"from": "pair", "to": "top"}],
        pulses: [{ "from": "pair", "to": "top", "kind": "payload" as const }],
        highlight: ["top"],
      },
      takeaway: "**위쪽 순서**만 더 정확해진다",
      narration: "다시 읽은 점수로 위쪽 순서를 고친다. top-10을 정해도 후보에 없던 문서는 생기지 않는다.",
      mentions: ["위쪽 순서", "top-10"],
    },
  ],
};
