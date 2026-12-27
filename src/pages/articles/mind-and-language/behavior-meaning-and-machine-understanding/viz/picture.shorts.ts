/** 본문 대응: #picture 절 머리 흐름. 점수와 문항 수는 설명용 가정이다. */
import type { ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

export const MU_PICTURE_SHORT: ShortExplainerSpec = {
  id: "ph-mu-pic",
  tag: "겉과 속",
  question: "점수가 말하는 것은?",
  scenes: [
    {
      label: "증거",
      title: "90점은 거짓 자료가 아니다",
      subtitle: "정해진 조건의 성공",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "잘 답한다", 0, 0, "accent"), N("score", "중국어 90점", "강한 증거", 1, 0, "accent"), N("cond", "정해진 조건", "시험의 범위", 0, 1, "muted")],
        edges: [{ from: "claim", to: "score", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "score", kind: "request" }],
        highlight: ["score"],
      },
      takeaway: "**중국어 90점**은 답을 잘 고른다는 강한 증거다.",
      narration: "중국어 90점은 정해진 조건에서 시스템이 답을 잘 고른다는 강한 증거다.",
      mentions: ["중국어 90점"],
    },
    {
      label: "원인 후보",
      title: "성공을 만든 것은 여럿일 수 있다",
      subtitle: "추가 검사가 필요한 자리",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "무엇이 만들었나", 0, 0, "accent"), N("score", "중국어 90점", "강한 증거", 1, 0, "base"), N("a", "외움·일반화", "답과 통계", 0, 1, "accent"), N("b", "표현·의식", "세계와 경험", 1, 1, "accent")],
        edges: [{ from: "claim", to: "a", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "a", kind: "request" }],
        highlight: ["a"],
      },
      takeaway: "**외움·일반화**인지 **표현·의식**인지는 모른다.",
      narration: "외움·일반화가 성공을 만들었을 수도, 세계에 대한 표현·의식적 이해가 만들었을 수도 있다. 점수만으로는 가리지 못한다.",
      mentions: ["외움·일반화", "표현·의식"],
    },
    {
      label: "행동",
      title: "행동을 버릴 수도 없다",
      subtitle: "사람도 말과 행동으로 드러난다",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "행동은 쓸모없나", 0, 0, "accent"), N("score", "중국어 90점", "강한 증거", 1, 0, "store"), N("a", "행동 증거", "계속 쓴다", 0, 1, "accent"), N("b", "시험 한 번", "정의는 아니다", 1, 1, "warn")],
        edges: [{ from: "claim", to: "a", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "a", kind: "request" }],
        highlight: ["a"],
      },
      takeaway: "**행동 증거**를 쓰되 **시험 한 번**이 정의는 아니다.",
      narration: "사람의 이해도 말과 행동으로 드러난다. 행동 증거를 쓰는 일과 시험 한 번을 이해의 완전한 정의로 삼는 일은 다르다.",
      mentions: ["행동 증거", "시험 한 번"],
    },
  ],
};
