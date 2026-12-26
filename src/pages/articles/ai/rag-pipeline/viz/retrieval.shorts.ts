// 본문 대응: rag-pipeline #retrieval
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

export const RETRIEVAL_SHORT: ShortExplainerSpec = {
  id: "ragp-retrieval",
  tag: "4절 후보",
  question: "무엇이 넘어오나?",
  scenes: [
    {
      label: "입력",
      title: "질문에 권한을 붙여 보낸다",
      subtitle: "검색 경계",
      diagram: {
        nodes: [
          {"id": "q", "label": "질문과 권한", "role": "employee", "x": 2, "y": 2, "tone": "accent"},
          {"id": "s", "label": "색인", "role": "같은 좌표", "x": 2, "y": 76, "tone": "base"},
        ],
        edges: [{"from": "q", "to": "s"}],
        pulses: [{ "from": "q", "to": "s", "kind": "request" as const }],
        highlight: ["q"],
      },
      takeaway: "**질문과 권한**이 함께 검색에 들어간다",
      narration: "질문 문자열만이 아니라 user와 employee 권한, 요청 시각을 질문과 권한으로 함께 넘긴다.",
      mentions: ["질문과 권한", "employee"],
    },
    {
      label: "출력",
      title: "색인이 후보 조각을 낸다",
      subtitle: "내부는 다음 글",
      diagram: {
        nodes: [
          {"id": "q", "label": "질문과 권한", "role": "employee", "x": 2, "y": 2, "tone": "base"},
          {"id": "s", "label": "색인", "role": "같은 좌표", "x": 2, "y": 76, "tone": "base"},
          {"id": "c", "label": "후보 조각", "role": "c-8f31", "x": 158, "y": 76, "tone": "accent"},
        ],
        edges: [{"from": "q", "to": "s"}, {"from": "s", "to": "c"}],
        pulses: [{ "from": "s", "to": "c", "kind": "payload" as const }],
        highlight: ["c"],
      },
      takeaway: "**후보 조각**이 여기의 출력이다",
      narration: "색인은 c-8f31 같은 후보 조각을 돌려준다. BM25, HNSW, RRF가 줄이는 속은 별도 글에서 본다.",
      mentions: ["색인", "후보 조각", "c-8f31"],
    },
    {
      label: "넘김",
      title: "다음에 근거를 고른다",
      subtitle: "context",
      diagram: {
        nodes: [
          {"id": "q", "label": "질문과 권한", "role": "employee", "x": 2, "y": 2, "tone": "base"},
          {"id": "s", "label": "색인", "role": "같은 좌표", "x": 2, "y": 76, "tone": "base"},
          {"id": "c", "label": "후보 조각", "role": "c-8f31", "x": 158, "y": 76, "tone": "base"},
          {"id": "g", "label": "문맥 조립", "role": "근거 선택", "x": 158, "y": 150, "tone": "accent"},
        ],
        edges: [{"from": "q", "to": "s"}, {"from": "s", "to": "c"}, {"from": "c", "to": "g"}],
        pulses: [{ "from": "c", "to": "g", "kind": "payload" as const }],
        highlight: ["g"],
      },
      takeaway: "**문맥 조립**은 받은 후보 안에서만 고른다",
      narration: "문맥 조립은 후보를 중복 없이 합쳐 예산 안에 놓는다. 후보에 없는 문서는 쓸 수 없다.",
      mentions: ["문맥 조립"],
    },
  ],
};
