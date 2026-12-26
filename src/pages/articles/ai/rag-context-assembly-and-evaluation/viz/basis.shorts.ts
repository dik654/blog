// 본문 대응: rag-context-assembly-and-evaluation #official-basis
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

export const BASIS_SHORT: ShortExplainerSpec = {
  id: "ctx-basis",
  tag: "6절 근거 문서",
  question: "어디까지 확인했나?",
  scenes: [
    {
      label: "지표",
      title: "논문과 library를 나눠 읽는다",
      subtitle: "2023",
      diagram: {
        nodes: [
          {"id": "rag", "label": "RAGAS 논문", "role": "세 지표", "x": 2, "y": 2, "tone": "accent"},
          {"id": "doc", "label": "Ragas 문서", "role": "v0.4.3", "x": 158, "y": 2, "tone": "accent"},
          {"id": "pos", "label": "위치 실험", "role": "75.8·53.8%", "x": 2, "y": 76, "tone": "muted"},
        ],
        edges: [{"from": "rag", "to": "doc"}, {"from": "rag", "to": "pos"}],
        pulses: [{ "from": "rag", "to": "doc", "kind": "payload" as const }],
        highlight: ["rag", "doc"],
      },
      takeaway: "**Ragas 문서**의 지표는 논문과 다르다",
      narration: "RAGAS 논문은 세 지표를 제안했고, context precision과 recall은 v0.4.3인 Ragas 문서에서 확인했다.",
      mentions: ["RAGAS 논문", "세 지표", "Ragas 문서", "v0.4.3"],
    },
    {
      label: "실험",
      title: "조건 안의 수치만",
      subtitle: "2023·2020",
      diagram: {
        nodes: [
          {"id": "rag", "label": "RAGAS 논문", "role": "세 지표", "x": 2, "y": 2, "tone": "base"},
          {"id": "doc", "label": "Ragas 문서", "role": "v0.4.3", "x": 158, "y": 2, "tone": "muted"},
          {"id": "pos", "label": "위치 실험", "role": "75.8·53.8%", "x": 2, "y": 76, "tone": "accent"},
          {"id": "abl", "label": "검색 비교", "role": "36.6과 44.5", "x": 158, "y": 76, "tone": "accent"},
        ],
        edges: [{"from": "rag", "to": "doc"}, {"from": "rag", "to": "pos"}, {"from": "doc", "to": "abl"}],
        pulses: [{ "from": "rag", "to": "pos", "kind": "payload" as const }],
        highlight: ["pos", "abl"],
      },
      takeaway: "**위치 실험**은 그 모델의 결과다",
      narration: "위치 실험의 75.8%와 53.8%, 검색 비교의 36.6과 44.5는 각 논문의 모델과 데이터에서 나온 값이다.",
      mentions: ["위치 실험", "검색 비교", "36.6과 44.5"],
    },
    {
      label: "한계",
      title: "조건이 다르면 다시 잰다",
      subtitle: "적용 범위",
      diagram: {
        nodes: [
          {"id": "rag", "label": "RAGAS 논문", "role": "세 지표", "x": 2, "y": 2, "tone": "accent"},
          {"id": "doc", "label": "Ragas 문서", "role": "v0.4.3", "x": 158, "y": 2, "tone": "base"},
          {"id": "pos", "label": "위치 실험", "role": "75.8·53.8%", "x": 2, "y": 76, "tone": "muted"},
          {"id": "abl", "label": "검색 비교", "role": "36.6과 44.5", "x": 158, "y": 76, "tone": "muted"},
        ],
        edges: [{"from": "rag", "to": "doc"}, {"from": "rag", "to": "pos"}, {"from": "doc", "to": "abl"}],
        pulses: [{ "from": "doc", "to": "abl", "kind": "request" as const }],
        highlight: ["rag"],
      },
      takeaway: "**RAGAS 논문**의 agreement도 조건부다",
      narration: "RAGAS 논문의 WikiEval agreement 0.95는 다른 언어와 도메인의 정확도를 보장하지 않는다.",
      mentions: ["RAGAS 논문"],
    },
  ],
};
