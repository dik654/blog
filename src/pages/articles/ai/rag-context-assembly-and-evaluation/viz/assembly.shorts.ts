// 본문 대응: rag-context-assembly-and-evaluation #context-assembly
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

export const ASSEMBLY_SHORT: ShortExplainerSpec = {
  id: "ctx-assembly",
  tag: "2절 조립",
  question: "무엇을 남기고 어떻게?",
  scenes: [
    {
      label: "예산",
      title: "먼저 남는 자리를 센다",
      subtitle: "budget",
      diagram: {
        nodes: [
          {"id": "win", "label": "문맥 창", "role": "4,096토큰", "x": 2, "y": 2, "tone": "accent"},
          {"id": "bud", "label": "근거 예산", "role": "2,048토큰", "x": 2, "y": 76, "tone": "accent"},
        ],
        edges: [{"from": "win", "to": "bud"}],
        pulses: [{ "from": "win", "to": "bud", "kind": "payload" as const }],
        highlight: ["win", "bud"],
      },
      takeaway: "**근거 예산**은 2,048토큰이다",
      narration: "문맥 창에서 시스템·대화 1,024토큰과 출력 예약 1,024토큰을 빼면 근거 예산이 남는다.",
      mentions: ["문맥 창", "근거 예산", "2,048토큰"],
    },
    {
      label: "선택",
      title: "직접 지지하는 조각만",
      subtitle: "selection",
      diagram: {
        nodes: [
          {"id": "win", "label": "문맥 창", "role": "4,096토큰", "x": 2, "y": 2, "tone": "muted"},
          {"id": "bud", "label": "근거 예산", "role": "2,048토큰", "x": 2, "y": 76, "tone": "base"},
          {"id": "sel", "label": "선택한 둘", "role": "620+580", "x": 158, "y": 76, "tone": "accent"},
        ],
        edges: [{"from": "win", "to": "bud"}, {"from": "bud", "to": "sel"}],
        pulses: [{ "from": "bud", "to": "sel", "kind": "payload" as const }],
        highlight: ["sel"],
      },
      takeaway: "**선택한 둘**은 1,200토큰이다",
      narration: "질문을 직접 지지하는 d-17의 620토큰과 d-04의 580토큰만 남긴다. 예산을 다 채우려 하지 않는다.",
      mentions: ["선택한 둘"],
    },
    {
      label: "조립",
      title: "출처 경계를 지켜 잇는다",
      subtitle: "packing",
      diagram: {
        nodes: [
          {"id": "win", "label": "문맥 창", "role": "4,096토큰", "x": 2, "y": 2, "tone": "muted"},
          {"id": "bud", "label": "근거 예산", "role": "2,048토큰", "x": 2, "y": 76, "tone": "base"},
          {"id": "sel", "label": "선택한 둘", "role": "620+580", "x": 158, "y": 76, "tone": "base"},
          {"id": "ser", "label": "직렬화", "role": "[d-17] [d-04]", "x": 158, "y": 150, "tone": "accent"},
        ],
        edges: [{"from": "win", "to": "bud"}, {"from": "bud", "to": "sel"}, {"from": "sel", "to": "ser"}],
        pulses: [{ "from": "sel", "to": "ser", "kind": "payload" as const }],
        highlight: ["ser"],
      },
      takeaway: "**직렬화** 결과에 문서 ID가 남는다",
      narration: "설정 위치를 앞에, 공용 기기 주의를 뒤에 놓고 문서 ID를 붙여 직렬화한다. 순서 정책은 따로 검증한다.",
      mentions: ["직렬화"],
    },
  ],
};
