// 본문 대응: domain-finetuning #evidence
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

export const EVIDENCE_SHORT: ShortExplainerSpec = {
  id: "domain-evidence",
  tag: "7절 논문",
  question: "논문은 어디까지 말할까?",
  scenes: [
    {
      label: "RAG",
      title: "검색 기억과 생성기의 결합",
      subtitle: "Lewis 외",
      diagram: {
        nodes: [
          {"id": "r", "label": "RAG", "role": "외부 기억 결합", "x": 2, "y": 2, "tone": "accent"},
          {"id": "d", "label": "DAPT·TAPT", "role": "RoBERTa 실험", "x": 2, "y": 76, "tone": "muted"},
        ],
        edges: [],
        pulses: [],
        highlight: ["r"],
      },
      takeaway: "**RAG** 결과가 최신성까지 보장하지는 않는다",
      narration: "첫 논문 RAG는 parametric memory와 검색한 memory를 결합한다. Wikipedia index의 결과가 모든 citation 요구를 보장하지는 않는다.",
      mentions: ["RAG"],
    },
    {
      label: "적응",
      title: "네 domain의 적응 실험",
      subtitle: "Gururangan 외",
      diagram: {
        nodes: [
          {"id": "r", "label": "RAG", "role": "외부 기억 결합", "x": 2, "y": 2, "tone": "base"},
          {"id": "d", "label": "DAPT·TAPT", "role": "RoBERTa 실험", "x": 2, "y": 76, "tone": "accent"},
        ],
        edges: [],
        pulses: [],
        highlight: ["d"],
      },
      takeaway: "**DAPT·TAPT** 결과는 실험 범위 안의 것이다",
      narration: "DAPT·TAPT 연구는 RoBERTa를 네 domain과 여덟 task에서 비교했다. 모든 decoder LLM에 그대로 넓히지 않는다.",
      mentions: ["DAPT·TAPT"],
    },
    {
      label: "행동",
      title: "사람이 쓴 예시의 지도 학습",
      subtitle: "Ouyang 외",
      diagram: {
        nodes: [
          {"id": "r", "label": "RAG", "role": "외부 기억 결합", "x": 2, "y": 2, "tone": "base"},
          {"id": "d", "label": "DAPT·TAPT", "role": "RoBERTa 실험", "x": 2, "y": 76, "tone": "base"},
          {"id": "i", "label": "InstructGPT", "role": "demonstration", "x": 158, "y": 2, "tone": "accent"},
        ],
        edges: [],
        pulses: [],
        highlight: ["i"],
      },
      takeaway: "**InstructGPT**의 범위는 그 prompt와 모델이다",
      narration: "InstructGPT는 사람이 쓴 demonstration으로 supervised baseline을 학습했다. 모든 업무 행동을 대표하지는 않는다.",
      mentions: ["InstructGPT", "demonstration"],
    },
    {
      label: "LoRA",
      title: "고정한 weight에 작은 update",
      subtitle: "Hu 외",
      diagram: {
        nodes: [
          {"id": "r", "label": "RAG", "role": "외부 기억 결합", "x": 2, "y": 2, "tone": "base"},
          {"id": "d", "label": "DAPT·TAPT", "role": "RoBERTa 실험", "x": 2, "y": 76, "tone": "base"},
          {"id": "i", "label": "InstructGPT", "role": "demonstration", "x": 158, "y": 2, "tone": "base"},
          {"id": "l", "label": "LoRA", "role": "저랭크 update", "x": 158, "y": 76, "tone": "base"},
          {"id": "lim", "label": "범위 한계", "role": "자동 보장 아님", "x": 2, "y": 150, "tone": "accent"},
        ],
        edges: [{"from": "d", "to": "lim"}, {"from": "l", "to": "lim"}],
        pulses: [{ "from": "d", "to": "lim", "kind": "payload" as const }],
        highlight: ["lim"],
      },
      takeaway: "**LoRA**의 적은 parameter가 우위를 확정하진 않는다",
      narration: "LoRA는 고정한 base weight에 저랭크 update를 붙인다. parameter가 줄었다고 latency나 품질 우위가 확정되지 않으며, 이것이 범위 한계다.",
      mentions: ["LoRA", "저랭크 update", "범위 한계"],
    },
  ],
};
