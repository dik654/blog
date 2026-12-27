/** 본문 대응: #names 절 머리 흐름. 사례의 수는 설명용 가정이다. */
import type { ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

export const AE_NAMES_SHORT: ShortExplainerSpec = {
  id: "ph-ae-name",
  tag: "세 이름",
  question: "이유는 어디서?",
  scenes: [
    {
      label: "판단",
      title: "작품의 성격을 평가한다",
      subtitle: "첫 번째 이름",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "우아한가", 0, 0, "accent"), N("j", "미적 판단", "성격 평가", 0, 1, "accent")],
        edges: [{ from: "claim", to: "j", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "j", kind: "request" }],
        highlight: ["j"],
      },
      takeaway: "**미적 판단**은 성격을 평가한다.",
      narration: "미적 판단은 형식·표현·아름다움·추함 같은 성격을 평가한다.",
      mentions: ["미적 판단"],
    },
    {
      label: "취향",
      title: "차이를 알아보고 편견을 살핀다",
      subtitle: "두 번째 이름",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "차이가 들리나", 0, 0, "accent"), N("j", "미적 판단", "성격 평가", 0, 1, "base"), N("t", "훈련된 취향", "차이·편견", 1, 1, "accent")],
        edges: [{ from: "claim", to: "t", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "t", kind: "request" }],
        highlight: ["t"],
      },
      takeaway: "**훈련된 취향**은 편견도 점검한다.",
      narration: "훈련된 취향은 반복 관찰과 다양한 비교로 미세한 차이를 알아보고 자기 편견을 점검하는 능력이다.",
      mentions: ["훈련된 취향"],
    },
    {
      label: "맥락",
      title: "같은 침묵도 자리에 따라 다르다",
      subtitle: "세 번째 이름",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "이 침묵은 왜", 0, 0, "accent"), N("j", "미적 판단", "성격 평가", 0, 2, "base"), N("t", "훈련된 취향", "차이·편견", 1, 1, "base"), N("x", "미적 맥락", "전통·조건", 0, 1, "accent")],
        edges: [{ from: "claim", to: "x", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "x", kind: "request" }],
        highlight: ["x"],
      },
      takeaway: "**미적 맥락**은 변명이 아니라 자료다.",
      narration: "교향곡 악장 사이, 추모 의식, 실험 공연의 침묵은 다르게 작동한다. 미적 맥락은 어느 특징이 왜 중요한지 알려 준다.",
      mentions: ["미적 맥락"],
    },
  ],
};
