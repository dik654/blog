// 본문 대응: rag-ingestion-and-chunking #official-basis
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

export const BASIS_SHORT: ShortExplainerSpec = {
  id: "ingest-basis",
  tag: "7절 근거",
  question: "무엇을 확인했나?",
  scenes: [
    {
      label: "실험",
      title: "자기보고 수치의 범위",
      subtitle: "top-20",
      diagram: {
        nodes: [
          {"id": "a", "label": "Anthropic", "role": "실패율 실험", "x": 2, "y": 2, "tone": "accent"},
          {"id": "l", "label": "LangChain", "role": "splitter 계약", "x": 2, "y": 76, "tone": "muted"},
        ],
        edges: [{"from": "a", "to": "l"}],
        pulses: [{ "from": "a", "to": "l", "kind": "request" as const }],
        highlight: ["a"],
      },
      takeaway: "**Anthropic** 수치는 그 실험의 결과다",
      narration: "Anthropic은 top-20 검색 실패율이 5.7%에서 1.9%까지 낮아졌다고 보고했다. 그 데이터와 설정의 값이다.",
      mentions: ["Anthropic"],
    },
    {
      label: "API",
      title: "분할기의 계약을 확인한다",
      subtitle: "parameter",
      diagram: {
        nodes: [
          {"id": "a", "label": "Anthropic", "role": "실패율 실험", "x": 2, "y": 2, "tone": "base"},
          {"id": "l", "label": "LangChain", "role": "splitter 계약", "x": 2, "y": 76, "tone": "accent"},
          {"id": "i", "label": "LlamaIndex", "role": "의미 분할 API", "x": 158, "y": 76, "tone": "accent"},
        ],
        edges: [{"from": "a", "to": "l"}, {"from": "a", "to": "i"}],
        pulses: [{ "from": "a", "to": "l", "kind": "payload" as const }],
        highlight: ["l", "i"],
      },
      takeaway: "**LangChain**과 LlamaIndex는 동작 계약이다",
      narration: "LangChain의 chunk_size와 overlap, LlamaIndex의 percentile 95 기본값을 확인했다. 권장값은 아니다.",
      mentions: ["LangChain", "LlamaIndex"],
    },
    {
      label: "적용",
      title: "크기와 경계는 직접 고른다",
      subtitle: "평가",
      diagram: {
        nodes: [
          {"id": "a", "label": "Anthropic", "role": "실패율 실험", "x": 2, "y": 2, "tone": "base"},
          {"id": "l", "label": "LangChain", "role": "splitter 계약", "x": 2, "y": 76, "tone": "base"},
          {"id": "i", "label": "LlamaIndex", "role": "의미 분할 API", "x": 158, "y": 76, "tone": "base"},
          {"id": "own", "label": "우리 문서", "role": "따로 평가", "x": 158, "y": 150, "tone": "accent"},
        ],
        edges: [{"from": "a", "to": "l"}, {"from": "a", "to": "i"}, {"from": "i", "to": "own"}],
        pulses: [{ "from": "i", "to": "own", "kind": "payload" as const }],
        highlight: ["own"],
      },
      takeaway: "**우리 문서**의 질문으로 다시 잰다",
      narration: "조각 크기와 경계 방식은 우리 문서와 질문 집합에서 따로 평가해야 한다.",
      mentions: ["우리 문서", "따로 평가"],
    },
  ],
};
