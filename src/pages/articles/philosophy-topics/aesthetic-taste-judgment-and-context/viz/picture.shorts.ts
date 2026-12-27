/** 본문 대응: #picture 절 머리 흐름. 사례의 수는 설명용 가정이다. */
import type { ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

export const AE_PICTURE_SHORT: ShortExplainerSpec = {
  id: "ph-ae-pic",
  tag: "세 종류의 말",
  question: "무엇을 말한 걸까?",
  scenes: [
    {
      label: "보고",
      title: "내 반응을 알리는 말",
      subtitle: "첫 번째 문장",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "난 이 곡이 좋다", 0, 0, "accent"), N("mine", "내 반응", "자기 보고", 0, 1, "accent")],
        edges: [{ from: "claim", to: "mine", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "mine", kind: "request" }],
        highlight: ["mine"],
      },
      takeaway: "‘좋아한다’는 **내 반응**의 보고다.",
      narration: "‘나는 이 곡을 좋아한다’는 내 반응을 알리는 말이다.",
      mentions: ["내 반응"],
    },
    {
      label: "분포",
      title: "여럿의 반응을 세는 말",
      subtitle: "두 번째 문장",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "많이들 좋대", 0, 0, "accent"), N("mine", "내 반응", "자기 보고", 0, 1, "base"), N("crowd", "집단 분포", "몇이 좋나", 1, 1, "accent")],
        edges: [{ from: "claim", to: "crowd", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "crowd", kind: "request" }],
        highlight: ["crowd"],
      },
      takeaway: "‘많이 좋아한다’는 **집단 분포**다.",
      narration: "‘많은 사람이 좋아한다’는 집단 분포를 말한다.",
      mentions: ["집단 분포"],
    },
    {
      label: "평가",
      title: "남이 확인할 특징을 대는 말",
      subtitle: "세 번째 문장",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "주제를 변형한다", 0, 0, "accent"), N("mine", "내 반응", "자기 보고", 0, 2, "base"), N("crowd", "집단 분포", "몇이 좋나", 1, 1, "base"), N("eval", "작품 평가", "특징·기준", 0, 1, "accent")],
        edges: [{ from: "claim", to: "eval", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "eval", kind: "request" }],
        highlight: ["eval"],
      },
      takeaway: "**작품 평가**만 확인할 특징을 내놓는다.",
      narration: "‘이 연주는 주제를 분명하게 변형한다’는 작품 평가다. 셋은 함께 참일 수도 갈릴 수도 있다.",
      mentions: ["작품 평가"],
    },
  ],
};
