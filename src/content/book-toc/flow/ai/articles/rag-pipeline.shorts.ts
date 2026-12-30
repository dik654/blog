// 장면 1 overview, 장면 2 chunking, 장면 3 embedding, 장면 4 retrieval, 장면 5 generation, 장면 6 evaluation
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = {"path": ["4권 만들기", "문서 RAG", "RAG 전체"], "origin": {"x": 222, "y": 25}} as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-ragpipe",
  tag: "RAG 전체",
  question: "답은 어느 원문에서 왔나?",
  scenes: [
    {
      label: "개요",
      title: "질문에서 원문까지 한 줄로 잇는다",
      subtitle: "1절 · 답에서 원문까지",
      diagram: {
        nodes: [
          {"id": "req", "label": "환불 질문", "role": "환불 규정은?", "x": 2, "y": 2, "tone": "base"},
          {"id": "doc", "label": "원문 v17", "role": "권한과 함께", "x": 158, "y": 2, "tone": "accent"},
          {"id": "ch", "label": "chunk", "role": "원문 위치", "x": 158, "y": 76, "tone": "muted"},
        ],
        edges: [{"from": "req", "to": "doc"}, {"from": "doc", "to": "ch"}],
        pulses: [{ "from": "req", "to": "doc", "kind": "payload" as const }],
        highlight: ["doc"],
        zoom: ZOOM,
      },
      takeaway: "답의 주장은 **원문 v17**까지 거슬러 올라가야 한다",
      narration: "환불 질문에 답하려면 지난달에 바뀐 환불 규정을 알아야 한다. 모델 파라미터만으로는 확인하기 어려워, 원문 v17을 찾아 모델 입력에 넣고 주장과 잇는다.",
      mentions: ["환불 질문", "원문 v17"],
    },
    {
      label: "검색 단위",
      title: "원문을 위치가 남는 조각으로 나눈다",
      subtitle: "2절 · chunk",
      diagram: {
        nodes: [
          {"id": "req", "label": "환불 질문", "role": "환불 규정은?", "x": 2, "y": 2, "tone": "base"},
          {"id": "doc", "label": "원문 v17", "role": "권한과 함께", "x": 158, "y": 2, "tone": "base"},
          {"id": "ch", "label": "chunk", "role": "원문 위치", "x": 158, "y": 76, "tone": "accent"},
        ],
        edges: [{"from": "req", "to": "doc"}, {"from": "doc", "to": "ch"}],
        pulses: [{ "from": "doc", "to": "ch", "kind": "payload" as const }],
        highlight: ["ch"],
        zoom: ZOOM,
      },
      takeaway: "**chunk**는 원문 위치를 달고 다닌다",
      narration: "문서 하나를 통째로 vector로 만들면 주제가 섞인다. 제목과 표를 지켜 chunk로 나누고 source ID와 offset을 남긴다.",
      mentions: ["chunk", "원문 위치"],
    },
    {
      label: "검색 공간",
      title: "질문과 문서를 같은 좌표에 둔다",
      subtitle: "3절 · version tuple",
      diagram: {
        nodes: [
          {"id": "req", "label": "환불 질문", "role": "환불 규정은?", "x": 2, "y": 2, "tone": "base"},
          {"id": "doc", "label": "원문 v17", "role": "권한과 함께", "x": 158, "y": 2, "tone": "base"},
          {"id": "ch", "label": "chunk", "role": "원문 위치", "x": 158, "y": 76, "tone": "base"},
          {"id": "sp", "label": "검색 공간", "role": "같은 tuple", "x": 158, "y": 150, "tone": "accent"},
        ],
        edges: [{"from": "req", "to": "doc"}, {"from": "doc", "to": "ch"}, {"from": "ch", "to": "sp"}],
        pulses: [{ "from": "ch", "to": "sp", "kind": "payload" as const }],
        highlight: ["sp"],
        zoom: ZOOM,
      },
      takeaway: "**같은 tuple**이라야 거리를 견줄 수 있다",
      narration: "encoder와 pooling, 정규화, source snapshot을 묶어 검색 공간을 만든다. 하나라도 바뀌면 shadow index를 만들어 비교한 뒤 alias를 옮긴다.",
      mentions: ["검색 공간", "같은 tuple"],
    },
    {
      label: "후보",
      title: "허가된 것만 골라 온다",
      subtitle: "4절 · 후보 선택",
      diagram: {
        nodes: [
          {"id": "req", "label": "환불 질문", "role": "환불 규정은?", "x": 2, "y": 2, "tone": "base"},
          {"id": "doc", "label": "원문 v17", "role": "권한과 함께", "x": 158, "y": 2, "tone": "base"},
          {"id": "ch", "label": "chunk", "role": "원문 위치", "x": 158, "y": 76, "tone": "base"},
          {"id": "sp", "label": "검색 공간", "role": "같은 tuple", "x": 158, "y": 150, "tone": "base"},
          {"id": "cand", "label": "후보", "role": "허가된 것만", "x": 2, "y": 150, "tone": "accent"},
        ],
        edges: [{"from": "req", "to": "doc"}, {"from": "doc", "to": "ch"}, {"from": "ch", "to": "sp"}, {"from": "sp", "to": "cand"}, {"from": "req", "to": "cand"}],
        pulses: [{ "from": "sp", "to": "cand", "kind": "payload" as const }],
        highlight: ["cand"],
        zoom: ZOOM,
      },
      takeaway: "**후보**에 없는 문서는 뒤에서 생기지 않는다",
      narration: "질문과 권한을 검색 경계에 함께 넘겨 허가된 것만 후보로 받는다. 후보를 만들고 줄이는 속은 다음 글에서 본다.",
      mentions: ["후보", "허가된 것만"],
    },
    {
      label: "문맥",
      title: "예산 안에 근거를 놓는다",
      subtitle: "5절 · token 장부",
      diagram: {
        nodes: [
          {"id": "req", "label": "환불 질문", "role": "환불 규정은?", "x": 2, "y": 2, "tone": "base"},
          {"id": "sp", "label": "검색 공간", "role": "같은 tuple", "x": 158, "y": 150, "tone": "base"},
          {"id": "cand", "label": "후보", "role": "허가된 것만", "x": 2, "y": 150, "tone": "base"},
          {"id": "ctx", "label": "문맥", "role": "4,992 token", "x": 2, "y": 224, "tone": "accent"},
        ],
        edges: [{"from": "sp", "to": "cand"}, {"from": "req", "to": "cand"}, {"from": "cand", "to": "ctx"}],
        pulses: [{ "from": "cand", "to": "ctx", "kind": "payload" as const }],
        highlight: ["ctx"],
        zoom: ZOOM,
      },
      takeaway: "**문맥**은 최대 길이에서 다른 몫을 뺀 나머지다",
      narration: "8,192 token에서 system, history, query, output 예약을 빼면 4,992 token이다. 중복을 합친 근거를 이 문맥 안에 놓는다.",
      mentions: ["문맥", "4,992 token"],
    },
    {
      label: "평가",
      title: "어디가 처음 깨졌나",
      subtitle: "6절 · 나눠 평가",
      diagram: {
        nodes: [
          {"id": "req", "label": "환불 질문", "role": "환불 규정은?", "x": 2, "y": 2, "tone": "base"},
          {"id": "sp", "label": "검색 공간", "role": "같은 tuple", "x": 158, "y": 150, "tone": "base"},
          {"id": "cand", "label": "후보", "role": "허가된 것만", "x": 2, "y": 150, "tone": "base"},
          {"id": "ctx", "label": "문맥", "role": "4,992 token", "x": 2, "y": 224, "tone": "base"},
          {"id": "eval", "label": "나눠 판정", "role": "첫 실패 찾기", "x": 158, "y": 224, "tone": "accent"},
        ],
        edges: [{"from": "sp", "to": "cand"}, {"from": "req", "to": "cand"}, {"from": "cand", "to": "ctx"}, {"from": "ctx", "to": "eval"}],
        pulses: [{ "from": "ctx", "to": "eval", "kind": "payload" as const }],
        highlight: ["eval"],
        zoom: ZOOM,
      },
      takeaway: "**나눠 판정**은 고칠 곳을 가리킨다",
      narration: "후보의 recall, 문맥의 근거 coverage, 답의 인용 precision과 recall을 따로 재는 나눠 판정으로 첫 실패를 찾는다.",
      mentions: ["후보", "문맥", "나눠 판정"],
    },
  ],
};
