/** 본문 대응: #black-box 절 머리 흐름. 사례의 수는 설명용 가정이다. */
import type { ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

export const AE_BOX_SHORT: ShortExplainerSpec = {
  id: "ph-ae-box",
  tag: "네 요소",
  question: "‘좋다’ 안에는?",
  scenes: [
    {
      label: "반응",
      title: "반응은 작품의 무언가를 향한다",
      subtitle: "느낌에서 특징으로",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "왜 지루한가", 0, 0, "accent"), N("feel", "반응", "지루함·놀라움", 0, 1, "accent"), N("feat", "작품 특징", "속도·반복", 1, 1, "base")],
        edges: [{ from: "claim", to: "feat", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "feat", kind: "request" }],
        highlight: ["feat"],
      },
      takeaway: "**반응**은 **작품 특징**을 향한다.",
      narration: "즐거움·지루함·놀라움 같은 반응은 음색·속도·반복 같은 작품 특징을 향한다.",
      mentions: ["반응", "작품 특징"],
    },
    {
      label: "주의",
      title: "견줘 본 경험이 주의를 옮긴다",
      subtitle: "비교 경험과 맥락",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "어디를 듣나", 0, 0, "accent"), N("feel", "반응", "지루함·놀라움", 0, 2, "base"), N("feat", "작품 특징", "속도·반복", 1, 1, "base"), N("cmp", "비교 경험", "주의를 바꿈", 0, 1, "accent"), N("his", "장소·역사", "기대를 만듦", 1, 2, "base")],
        edges: [{ from: "claim", to: "cmp", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "cmp", kind: "request" }],
        highlight: ["cmp"],
      },
      takeaway: "**비교 경험**과 **장소·역사**가 듣기를 바꾼다.",
      narration: "비슷한 공연과 견준 비교 경험은 주의할 차이를 바꾸고, 장소·역사도 기대를 만든다.",
      mentions: ["비교 경험", "장소·역사"],
    },
    {
      label: "논쟁",
      title: "같은 특징을 두고도 말이 갈린다",
      subtitle: "계산식은 아니다",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "긴장인가 단조", 0, 0, "accent"), N("feat", "작품 특징", "같은 반복", 1, 1, "base"), N("a", "한 사람", "긴장을 만듦", 0, 1, "accent"), N("b", "다른 사람", "변화 부족", 1, 2, "warn")],
        edges: [{ from: "claim", to: "a", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "a", kind: "request" }],
        highlight: ["a"],
      },
      takeaway: "느낌은 두고 **작품 특징**과 이유를 확인한다.",
      narration: "같은 반복을 한 사람은 긴장이라 하고 다른 사람은 변화 부족이라 한다. 어느 작품 특징을 어떤 비교와 맥락에서 봤는지 확인한다.",
      mentions: ["작품 특징", "한 사람", "다른 사람"],
    },
  ],
};
