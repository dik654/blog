// 본문 대응: vector-search-and-ann-indexes #dense-retrieval-embedding-space
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

export const SPACE_SHORT: ShortExplainerSpec = {
  id: "ann-space",
  tag: "3절 같은 공간",
  question: "거리를 언제 믿을까?",
  scenes: [
    {
      label: "변환",
      title: "같은 함수로 좌표를 만든다",
      subtitle: "임베딩 모델",
      diagram: {
        nodes: [
          {"id": "t", "label": "원문", "role": "검색어와 문서", "x": 2, "y": 2, "tone": "accent"},
          {"id": "m", "label": "같은 모델", "role": "같은 전처리", "x": 2, "y": 76, "tone": "muted"},
        ],
        edges: [{"from": "t", "to": "m"}],
        pulses: [{ "from": "t", "to": "m", "kind": "request" as const }],
        highlight: ["t"],
      },
      takeaway: "**원문**을 고정 길이 좌표로 바꾼다",
      narration: "검색어와 문서 원문을 임베딩 모델에 넣으면 고정 길이 벡터가 된다.",
      mentions: ["원문", "검색어와 문서"],
    },
    {
      label: "조건",
      title: "모델과 버전이 같아야 한다",
      subtitle: "계약",
      diagram: {
        nodes: [
          {"id": "t", "label": "원문", "role": "검색어와 문서", "x": 2, "y": 2, "tone": "base"},
          {"id": "m", "label": "같은 모델", "role": "같은 전처리", "x": 2, "y": 76, "tone": "accent"},
          {"id": "s", "label": "768차원", "role": "하나의 좌표계", "x": 158, "y": 76, "tone": "base"},
        ],
        edges: [{"from": "t", "to": "m"}, {"from": "m", "to": "s"}],
        pulses: [{ "from": "t", "to": "m", "kind": "payload" as const }],
        highlight: ["m"],
      },
      takeaway: "**같은 모델**이라야 같은 좌표계다",
      narration: "같은 모델, 같은 전처리, 같은 버전으로 바꿔야 두 벡터가 768차원의 같은 좌표계에 놓인다. 버전이 달라지면 문서를 다시 임베딩한다.",
      mentions: ["같은 모델", "같은 전처리", "768차원"],
    },
    {
      label: "거리",
      title: "가까움은 학습한 유사성이다",
      subtitle: "정답 아님",
      diagram: {
        nodes: [
          {"id": "t", "label": "원문", "role": "검색어와 문서", "x": 2, "y": 2, "tone": "base"},
          {"id": "m", "label": "같은 모델", "role": "같은 전처리", "x": 2, "y": 76, "tone": "base"},
          {"id": "s", "label": "768차원", "role": "하나의 좌표계", "x": 158, "y": 76, "tone": "base"},
          {"id": "d", "label": "거리", "role": "관련성 근사", "x": 158, "y": 150, "tone": "accent"},
        ],
        edges: [{"from": "t", "to": "m"}, {"from": "m", "to": "s"}, {"from": "s", "to": "d"}],
        pulses: [{ "from": "s", "to": "d", "kind": "payload" as const }],
        highlight: ["d"],
      },
      takeaway: "**거리**는 사실성이나 최신성 보증이 아니다",
      narration: "그때 두 점의 거리를 관련성의 근사로 쓴다. 학습한 관계 안에서만 뜻이 있다.",
      mentions: ["거리"],
    },
  ],
};
