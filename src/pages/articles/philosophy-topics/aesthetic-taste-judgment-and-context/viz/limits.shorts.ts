/** 본문 대응: #limits 절 머리 흐름. 사례의 수는 설명용 가정이다. */
import type { ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

export const AE_LIMITS_SHORT: ShortExplainerSpec = {
  id: "ph-ae-lim",
  tag: "판단의 경계",
  question: "누가 가치를 정하나?",
  scenes: [
    {
      label: "두 쪽",
      title: "두 쪽 모두 영향을 받는다",
      subtitle: "전문가와 대중",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "합의면 끝인가", 0, 0, "accent"), N("exp", "전문가", "이해·편견", 0, 1, "base"), N("pub", "대중 반응", "홍보·익숙", 1, 1, "base")],
        edges: [{ from: "claim", to: "exp", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "exp", kind: "request" }],
        highlight: ["exp"],
      },
      takeaway: "**전문가**도 **대중 반응**도 혼자 못 정한다.",
      narration: "전문가는 비교와 지식이 많아도 이해관계와 편견이 있다. 대중 반응은 수용을 보여 주지만 홍보와 익숙함의 영향을 받는다.",
      mentions: ["전문가", "대중 반응"],
    },
    {
      label: "약한 평가",
      title: "모든 평가의 힘이 같지는 않다",
      subtitle: "비판할 수 있는 것",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "다 똑같은가", 0, 0, "accent"), N("exp", "전문가", "이해·편견", 0, 2, "muted"), N("pub", "대중 반응", "홍보·익숙", 1, 1, "muted"), N("bad", "비판 대상", "안 보고 평가", 0, 1, "warn")],
        edges: [{ from: "claim", to: "bad", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "bad", kind: "request" }],
        highlight: ["bad"],
      },
      takeaway: "보지 않고 낸 평가는 **비판 대상**이다.",
      narration: "작품을 보지 않은 판단, 사실과 다른 설명, 반례를 무시하는 평가는 비판 대상이다.",
      mentions: ["비판 대상"],
    },
    {
      label: "좋은 논쟁",
      title: "반응과 근거를 함께 내놓는다",
      subtitle: "공유할 수 있는 이유",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "무엇을 내놓나", 0, 0, "accent"), N("bad", "비판 대상", "안 보고 평가", 0, 2, "muted"), N("feel", "솔직한 반응", "좋다·싫다", 0, 1, "accent"), N("ev", "특징·맥락", "비교 범위", 1, 1, "accent")],
        edges: [{ from: "claim", to: "ev", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "ev", kind: "request" }],
        highlight: ["ev"],
      },
      takeaway: "**솔직한 반응**에 **특징·맥락**을 붙인다.",
      narration: "좋은 논쟁은 솔직한 반응을 밝히고 확인할 수 있는 특징·맥락과 비교 범위를 함께 제시한다.",
      mentions: ["솔직한 반응", "특징·맥락"],
    },
  ],
};
