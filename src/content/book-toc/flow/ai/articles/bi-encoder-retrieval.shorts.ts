// 장면 1 overview, 장면 2 offline-index, 장면 3 candidate, 장면 4 reranking
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = {"path": ["4권 만들기", "임베딩 검색", "이중 인코더"], "origin": {"x": 222, "y": 192}} as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-biencoder",
  tag: "이중 인코더",
  question: "문서를 매번 다시 읽을까?",
  scenes: [
    {
      label: "개요",
      title: "함께 읽으면 질문마다 문서를 다 읽는다",
      subtitle: "1절 · 읽는 방식 둘",
      diagram: {
        nodes: [
          {"id": "req", "label": "검색 질문", "role": "새 질문 하나", "x": 2, "y": 2, "tone": "base"},
          {"id": "cr", "label": "함께 읽기", "role": "pair 10,000번", "x": 158, "y": 2, "tone": "warn"},
          {"id": "idx", "label": "문서 벡터", "role": "미리 저장", "x": 158, "y": 76, "tone": "accent"},
        ],
        edges: [{"from": "req", "to": "cr"}],
        pulses: [{ "from": "req", "to": "cr", "kind": "payload" as const }],
        highlight: ["cr", "idx"],
        zoom: ZOOM,
      },
      takeaway: "**문서 벡터**를 미리 만들면 질문마다 다시 읽지 않는다",
      narration: "새 검색 질문과 문서 10,000개가 있다고 하자. 함께 읽기 방식은 질문마다 pair 10,000번을 계산하지만, 이중 인코더는 문서 벡터를 미리 저장한다.",
      mentions: ["검색 질문", "함께 읽기", "pair 10,000번", "문서 벡터", "미리 저장"],
    },
    {
      label: "색인",
      title: "선불한 계산을 여러 질문이 나눠 쓴다",
      subtitle: "2절 · offline과 online",
      diagram: {
        nodes: [
          {"id": "req", "label": "검색 질문", "role": "새 질문 하나", "x": 2, "y": 2, "tone": "base"},
          {"id": "idx", "label": "문서 벡터", "role": "미리 저장", "x": 158, "y": 76, "tone": "base"},
          {"id": "q", "label": "질문 벡터", "role": "요청 때 1번", "x": 2, "y": 76, "tone": "accent"},
        ],
        edges: [{"from": "req", "to": "q"}],
        pulses: [{ "from": "req", "to": "q", "kind": "payload" as const }],
        highlight: ["q"],
        zoom: ZOOM,
      },
      takeaway: "요청 때는 **질문 벡터** 하나만 만든다",
      narration: "문서 10,000개의 forward는 corpus 세대를 만들 때 끝낸다. 요청이 오면 질문 벡터를 1번 만들고 저장한 벡터 속에서 후보를 찾는다.",
      mentions: ["질문 벡터"],
    },
    {
      label: "후보",
      title: "reranker는 받은 것만 본다",
      subtitle: "3절 · 상한",
      diagram: {
        nodes: [
          {"id": "req", "label": "검색 질문", "role": "새 질문 하나", "x": 2, "y": 2, "tone": "base"},
          {"id": "idx", "label": "문서 벡터", "role": "미리 저장", "x": 158, "y": 76, "tone": "base"},
          {"id": "q", "label": "질문 벡터", "role": "요청 때 1번", "x": 2, "y": 76, "tone": "base"},
          {"id": "c5", "label": "후보 5개", "role": "A D E F G", "x": 2, "y": 150, "tone": "accent"},
          {"id": "miss", "label": "B·C", "role": "후보 밖", "x": 158, "y": 150, "tone": "warn"},
        ],
        edges: [{"from": "req", "to": "q"}, {"from": "q", "to": "c5"}, {"from": "idx", "to": "c5"}, {"from": "c5", "to": "miss"}],
        pulses: [{ "from": "q", "to": "c5", "kind": "payload" as const }],
        highlight: ["c5", "miss"],
        zoom: ZOOM,
      },
      takeaway: "**B·C**가 후보 밖이면 상한은 1/3이다",
      narration: "정답이 A, B, C인데 후보 5개가 A, D, E, F, G라고 하자. B·C는 후보 밖에 남아 뒤에서 아무리 정렬해도 상한은 1/3이다.",
      mentions: ["후보 5개", "B·C", "후보 밖"],
    },
    {
      label: "재정렬",
      title: "앞에서 모으고 뒤에서 다듬는다",
      subtitle: "4절 · 두 번 읽기",
      diagram: {
        nodes: [
          {"id": "req", "label": "검색 질문", "role": "새 질문 하나", "x": 2, "y": 2, "tone": "base"},
          {"id": "idx", "label": "문서 벡터", "role": "미리 저장", "x": 158, "y": 76, "tone": "base"},
          {"id": "q", "label": "질문 벡터", "role": "요청 때 1번", "x": 2, "y": 76, "tone": "base"},
          {"id": "c5", "label": "후보 5개", "role": "A D E F G", "x": 2, "y": 150, "tone": "base"},
          {"id": "rr", "label": "재정렬", "role": "순서만 바꿈", "x": 2, "y": 224, "tone": "accent"},
        ],
        edges: [{"from": "req", "to": "q"}, {"from": "q", "to": "c5"}, {"from": "idx", "to": "c5"}, {"from": "c5", "to": "rr"}],
        pulses: [{ "from": "c5", "to": "rr", "kind": "payload" as const }],
        highlight: ["rr"],
        zoom: ZOOM,
      },
      takeaway: "**재정렬**은 후보 안의 위쪽 순서만 고친다",
      narration: "이중 인코더로 후보 5개를 고른다. 재정렬 모델은 질문과 각 후보를 함께 읽고 순서를 바꾼다. 이미 빠진 B와 C는 되살릴 수 없다. 후보 수 k를 늘리면 놓친 정답을 더 담을 수 있지만 비교할 문서도 늘어난다.",
      mentions: ["후보 5개", "재정렬"],
    },
  ],
};
