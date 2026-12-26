// 본문 대응: rag-ingestion-and-chunking #contextual-retrieval
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

export const CONTEXTUAL_SHORT: ShortExplainerSpec = {
  id: "ingest-context",
  tag: "5절 문맥",
  question: "조각만 보면 뭘 알까?",
  scenes: [
    {
      label: "빈틈",
      title: "주어가 사라진 조각",
      subtitle: "chunk만 보면",
      diagram: {
        nodes: [
          {"id": "raw", "label": "원문 조각", "role": "7일 안에 가능", "x": 2, "y": 2, "tone": "accent"},
          {"id": "keep", "label": "인용 원문", "role": "그대로 보존", "x": 2, "y": 76, "tone": "muted"},
        ],
        edges: [{"from": "raw", "to": "keep"}],
        pulses: [{ "from": "raw", "to": "keep", "kind": "request" as const }],
        highlight: ["raw"],
      },
      takeaway: "**원문 조각**만으로는 무엇의 요청인지 모른다",
      narration: "“요청 뒤 7일 안에 가능합니다”라는 원문 조각은 무엇을 요청했는지 알려 주지 않는다.",
      mentions: ["원문 조각", "7일 안에 가능"],
    },
    {
      label: "보충",
      title: "문서 전체로 설명을 만든다",
      subtitle: "Contextual Retrieval",
      diagram: {
        nodes: [
          {"id": "raw", "label": "원문 조각", "role": "7일 안에 가능", "x": 2, "y": 2, "tone": "base"},
          {"id": "pre", "label": "짧은 설명", "role": "무엇의 요청인지", "x": 158, "y": 2, "tone": "accent"},
          {"id": "keep", "label": "인용 원문", "role": "그대로 보존", "x": 2, "y": 76, "tone": "muted"},
        ],
        edges: [{"from": "raw", "to": "pre"}, {"from": "raw", "to": "keep"}],
        pulses: [{ "from": "raw", "to": "pre", "kind": "payload" as const }],
        highlight: ["pre"],
      },
      takeaway: "**짧은 설명**을 조각 앞에 붙인다",
      narration: "문서 전체를 보고 만든 짧은 설명을 조각 앞에 붙인다. 보통 50~100 token이다.",
      mentions: ["짧은 설명"],
    },
    {
      label: "색인",
      title: "검색 입력과 인용 원문을 나눈다",
      subtitle: "분리",
      diagram: {
        nodes: [
          {"id": "raw", "label": "원문 조각", "role": "7일 안에 가능", "x": 2, "y": 2, "tone": "base"},
          {"id": "pre", "label": "짧은 설명", "role": "무엇의 요청인지", "x": 158, "y": 2, "tone": "base"},
          {"id": "ix", "label": "색인 입력", "role": "embed·BM25", "x": 158, "y": 76, "tone": "accent"},
          {"id": "keep", "label": "인용 원문", "role": "그대로 보존", "x": 2, "y": 76, "tone": "base"},
        ],
        edges: [{"from": "raw", "to": "pre"}, {"from": "pre", "to": "ix"}, {"from": "raw", "to": "keep"}],
        pulses: [{ "from": "pre", "to": "ix", "kind": "payload" as const }],
        highlight: ["ix"],
      },
      takeaway: "**인용 원문**은 따로 그대로 둔다",
      narration: "붙인 텍스트는 embedding과 BM25의 색인 입력에만 쓰고, 인용 원문은 raw 조각으로 확인한다.",
      mentions: ["색인 입력", "인용 원문"],
    },
  ],
};
