// 본문 대응: retrieval-ranking-funnel #retrieval
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

export const FUNNEL_SHORT: ShortExplainerSpec = {
  id: "funnel-stages",
  tag: "1절 깔때기",
  question: "왜 좁혀 가며 읽나?",
  scenes: [
    {
      label: "범위",
      title: "먼저 볼 수 있는 것만",
      subtitle: "ACL",
      diagram: {
        nodes: [
          {"id": "all", "label": "허가 문서", "role": "검색 범위", "x": 2, "y": 2, "tone": "accent"},
          {"id": "cand", "label": "넓은 후보", "role": "싼 검색", "x": 2, "y": 76, "tone": "muted"},
        ],
        edges: [{"from": "all", "to": "cand"}],
        pulses: [{ "from": "all", "to": "cand", "kind": "request" as const }],
        highlight: ["all"],
      },
      takeaway: "**허가 문서**가 검색의 출발점이다",
      narration: "권한 조건을 먼저 걸어 허가 문서만 검색 범위에 넣는다. 뒤에 걸면 정답이 이미 밀렸을 수 있다.",
      mentions: ["허가 문서", "검색 범위"],
    },
    {
      label: "모으기",
      title: "놓치지 않게 넓게",
      subtitle: "후보 생성",
      diagram: {
        nodes: [
          {"id": "all", "label": "허가 문서", "role": "검색 범위", "x": 2, "y": 2, "tone": "base"},
          {"id": "cand", "label": "넓은 후보", "role": "싼 검색", "x": 2, "y": 76, "tone": "accent"},
          {"id": "few", "label": "좁은 창", "role": "비싼 판단", "x": 2, "y": 150, "tone": "muted"},
        ],
        edges: [{"from": "all", "to": "cand"}, {"from": "cand", "to": "few"}],
        pulses: [{ "from": "all", "to": "cand", "kind": "payload" as const }],
        highlight: ["cand"],
      },
      takeaway: "**넓은 후보**가 품질의 상한이다",
      narration: "싼 검색으로 넓은 후보를 모은다. 여기서 빠진 정답은 뒤에서 새로 찾아올 수 없다.",
      mentions: ["넓은 후보", "싼 검색"],
    },
    {
      label: "읽기",
      title: "비싼 판단은 조금만",
      subtitle: "rerank",
      diagram: {
        nodes: [
          {"id": "all", "label": "허가 문서", "role": "검색 범위", "x": 2, "y": 2, "tone": "base"},
          {"id": "cand", "label": "넓은 후보", "role": "싼 검색", "x": 2, "y": 76, "tone": "base"},
          {"id": "few", "label": "좁은 창", "role": "비싼 판단", "x": 2, "y": 150, "tone": "accent"},
          {"id": "out", "label": "최종 근거", "role": "d-17·d-04", "x": 158, "y": 150, "tone": "accent"},
        ],
        edges: [{"from": "all", "to": "cand"}, {"from": "cand", "to": "few"}, {"from": "few", "to": "out"}],
        pulses: [{ "from": "cand", "to": "few", "kind": "payload" as const }],
        highlight: ["few", "out"],
      },
      takeaway: "**좁은 창**만 질의와 함께 읽는다",
      narration: "비용이 큰 재정렬기는 좁은 창 안의 후보만 읽는다. 예에서는 d-17과 d-04가 최종 근거로 남는다.",
      mentions: ["좁은 창", "최종 근거"],
    },
  ],
};
