// 본문 대응: rag-ingestion-and-chunking #parsing
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

export const PARSING_SHORT: ShortExplainerSpec = {
  id: "ingest-parse",
  tag: "2절 구조",
  question: "글자만 뽑으면 될까?",
  scenes: [
    {
      label: "읽기",
      title: "글자를 뽑는 것이 끝이 아니다",
      subtitle: "parser",
      diagram: {
        nodes: [
          {"id": "pdf", "label": "원본 PDF", "role": "policy-v17", "x": 2, "y": 2, "tone": "accent"},
          {"id": "el", "label": "element", "role": "제목·표·문단", "x": 2, "y": 76, "tone": "muted"},
        ],
        edges: [{"from": "pdf", "to": "el"}],
        pulses: [{ "from": "pdf", "to": "el", "kind": "request" as const }],
        highlight: ["pdf"],
      },
      takeaway: "**원본 PDF**의 순서와 표를 지켜야 한다",
      narration: "원본 PDF에서 문단 순서, 표의 머리글과 행의 관계를 잃으면 뒤에서 답할 수 없다.",
      mentions: ["원본 PDF"],
    },
    {
      label: "요소",
      title: "종류가 있는 조각으로",
      subtitle: "element",
      diagram: {
        nodes: [
          {"id": "pdf", "label": "원본 PDF", "role": "policy-v17", "x": 2, "y": 2, "tone": "base"},
          {"id": "el", "label": "element", "role": "제목·표·문단", "x": 2, "y": 76, "tone": "accent"},
        ],
        edges: [{"from": "pdf", "to": "el"}],
        pulses: [{ "from": "pdf", "to": "el", "kind": "payload" as const }],
        highlight: ["el"],
      },
      takeaway: "**element**는 구조와 종류를 가진다",
      narration: "제목, 문단, 표처럼 element로 뽑는다. 텍스트가 같아도 위치가 다르면 다른 element다.",
      mentions: ["element"],
    },
    {
      label: "좌표",
      title: "나중에 원문으로 돌아갈 길",
      subtitle: "provenance",
      diagram: {
        nodes: [
          {"id": "pdf", "label": "원본 PDF", "role": "policy-v17", "x": 2, "y": 2, "tone": "base"},
          {"id": "el", "label": "element", "role": "제목·표·문단", "x": 2, "y": 76, "tone": "base"},
          {"id": "pos", "label": "원문 좌표", "role": "1180~1540", "x": 158, "y": 76, "tone": "accent"},
          {"id": "c", "label": "c-8f31", "role": "§4.2로 복귀", "x": 158, "y": 150, "tone": "base"},
        ],
        edges: [{"from": "pdf", "to": "el"}, {"from": "el", "to": "pos"}, {"from": "pos", "to": "c"}],
        pulses: [{ "from": "el", "to": "pos", "kind": "payload" as const }],
        highlight: ["pos"],
      },
      takeaway: "**원문 좌표**가 있으면 c-8f31을 되돌린다",
      narration: "1180~1540 구간이라는 원문 좌표를 남기면 조각 c-8f31을 §4.2로 되돌릴 수 있다.",
      mentions: ["원문 좌표", "1180~1540", "c-8f31"],
    },
  ],
};
