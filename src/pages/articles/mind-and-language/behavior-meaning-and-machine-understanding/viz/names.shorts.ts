/** 본문 대응: #names 절 머리 흐름. 점수와 문항 수는 설명용 가정이다. */
import type { ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

export const MU_NAMES_SHORT: ShortExplainerSpec = {
  id: "ph-mu-names",
  tag: "네 가지 말",
  question: "이해는 어느 말일까?",
  scenes: [
    {
      label: "행동",
      title: "드러난 반응으로 판정한다",
      subtitle: "행동 기준",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "대화를 해낸다", 0, 0, "accent"), N("act", "행동 기준", "드러난 반응", 1, 0, "accent"), N("talk", "텍스트 대화", "판정의 자리", 0, 1, "muted")],
        edges: [{ from: "claim", to: "act", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "act", kind: "request" }],
        highlight: ["act"],
      },
      takeaway: "**행동 기준**은 속을 보지 않고 반응을 잰다.",
      narration: "행동 기준은 내부를 직접 보지 않고 과제에서 드러난 반응으로 능력을 판정한다.",
      mentions: ["행동 기준"],
    },
    {
      label: "구문",
      title: "모양을 바꾸는 규칙",
      subtitle: "중국어 글자를 옮긴다",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "글자를 잘 옮긴다", 0, 0, "accent"), N("act", "행동 기준", "드러난 반응", 1, 0, "base"), N("syn", "구문", "모양 규칙", 0, 1, "accent")],
        edges: [{ from: "claim", to: "syn", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "syn", kind: "request" }],
        highlight: ["syn"],
      },
      takeaway: "**구문**은 모양과 배열을 바꾸는 규칙이다.",
      narration: "구문은 기호의 모양과 배열을 바꾸는 규칙이다. 뜻은 이 규칙만으로 주어지지 않을 수 있다.",
      mentions: ["구문"],
    },
    {
      label: "의미",
      title: "대상과 쓰임에 닿는 관계",
      subtitle: "‘비’가 가리키는 것",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "‘비’는 날씨", 0, 0, "accent"), N("act", "행동 기준", "드러난 반응", 1, 0, "base"), N("syn", "구문", "모양 규칙", 0, 1, "base"), N("sem", "의미", "대상과 쓰임", 1, 1, "accent")],
        edges: [{ from: "claim", to: "sem", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "sem", kind: "request" }],
        highlight: ["sem"],
      },
      takeaway: "**의미**는 기호가 대상·상황과 맺는 관계다.",
      narration: "의미는 기호와 문장이 대상, 상황, 쓰임과 맺는 관계다.",
      mentions: ["의미"],
    },
    {
      label: "의도성",
      title: "믿음이 무언가를 향한다",
      subtitle: "비가 온다는 믿음",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "비가 온다", 0, 0, "accent"), N("act", "행동 기준", "드러난 반응", 1, 0, "base"), N("syn", "구문", "모양 규칙", 0, 1, "base"), N("sem", "의미", "대상과 쓰임", 1, 1, "base"), N("int", "의도성", "무엇을 향함", 0, 2, "accent")],
        edges: [{ from: "sem", to: "int", dashed: true, dir: "none" }],
        pulses: [{ from: "sem", to: "int", kind: "request" }],
        highlight: ["int"],
      },
      takeaway: "**의도성**은 생각이 무언가에 관한 성질이다.",
      narration: "의도성은 믿음·바람·생각이 어떤 대상이나 상태를 향하는 성질이다. 일상어의 ‘의도’와는 다르다.",
      mentions: ["의도성"],
    },
  ],
};
