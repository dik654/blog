import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: eval(7절)의 판정 연습. 숫자는 판정 규칙을 연습하기 위한 가상 값이고 측정이 아니다.
 * 시험 200 = 답 가능 168(뺀 법 100 + 학습한 법 68) + 답 불가 32. 인용 일치 154/168 = 91.7%, 뺀 법 87/100, 학습한 법 67/68.
 */
const ALL: ShortNode = { id: "all", label: "시험 200", role: "사람이 쓴 질문", x: C[0], y: R[0], tone: "store" };
const CAN: ShortNode = { id: "can", label: "답 가능 168", role: "인용 154건 일치", x: C[0], y: R[1], tone: "base" };
const NO: ShortNode = { id: "no", label: "답 불가 32", role: "29건 없다고 답", x: C[1], y: R[0], tone: "base" };
const HELD: ShortNode = { id: "held", label: "뺀 법", role: "100건 중 87건", x: C[0], y: R[2], tone: "warn" };
const SEEN: ShortNode = { id: "seen", label: "학습한 법", role: "68건 중 67건", x: C[1], y: R[2], tone: "base" };
const GAP: ShortNode = { id: "gap", label: "격차 11.5점", role: "기준 5점 초과", x: C[0], y: R[3], tone: "warn" };

export const GROUNDED_QA_SLICES_SHORT: ShortExplainerSpec = {
  id: "grounded-qa-slices",
  tag: "판정 연습(가상 숫자)",
  question: "전체 인용 일치가 합격선을 넘는데 왜 불합격일 수 있을까?",
  scenes: [
    {
      label: "시험",
      title: "시험은 사람이 쓴 200문항",
      subtitle: "학습 자료의 질문과 말투가 다릅니다",
      diagram: { nodes: [ALL], marks: [{ x: 144, y: 110, text: "학습 자료와 말투가 다른 질문", anchor: "middle", tone: "muted" }, { x: 144, y: 160, text: "고정하고 해시를 남김", anchor: "middle", tone: "muted" }], highlight: ["all"] },
      takeaway: "채점은 **사람이 쓴** 200문항으로 합니다",
      narration: "합성 질문으로 채점하면 질문을 만든 모델의 말투를 닮을수록 점수가 오릅니다. 시험 200문항은 사람이 직접 쓰고 고정한 뒤 해시를 남깁니다.",
      mentions: ["시험 200"],
    },
    {
      label: "답 가능",
      title: "168문항은 근거 안에 답이 있다",
      subtitle: "인용한 조가 정답 조각과 같은지 셉니다",
      diagram: { nodes: [ALL, CAN], edges: [{ from: "all", to: "can", label: "168" }], pulses: [{ from: "all", to: "can", kind: "payload" }], highlight: ["can"] },
      takeaway: "인용 일치는 **154/168 = 91.7%**입니다",
      narration: "답 가능 168문항에서 인용한 법령명과 조 번호가 정답 조각과 같은 답이 154건이면 91.7%입니다. 합격선 90%를 점 추정으로는 넘습니다.",
      mentions: ["답 가능 168"],
    },
    {
      label: "답 불가",
      title: "32문항은 없다고 답해야 맞다",
      subtitle: "근거를 다른 조각으로 바꾼 문항입니다",
      diagram: { nodes: [ALL, CAN, NO], edges: [{ from: "all", to: "can", label: "168" }, { from: "all", to: "no", label: "32" }], highlight: ["no"] },
      takeaway: "없다고 답한 것은 **29/32 = 90.6%**입니다",
      narration: "답 불가 32문항에서 주어진 근거에는 없다고 답한 것이 29건입니다. 문항이 32건뿐이라 이 비율의 95% 반폭은 약 10점으로 거칩니다.",
      mentions: ["답 불가 32"],
    },
    {
      label: "뺀 법",
      title: "인용 일치를 법률별로 갈라 보면",
      subtitle: "통째로 뺀 법의 답 가능 문항입니다",
      diagram: { nodes: [ALL, CAN, NO, HELD], edges: [{ from: "all", to: "can", label: "168" }, { from: "all", to: "no", label: "32" }, { from: "can", to: "held", label: "갈라 봄" }], highlight: ["held"] },
      takeaway: "학습에 없던 뺀 법은 **100건 중 87건**만 맞습니다",
      narration: "답 가능 168문항을 학습에 통째로 뺀 법과 나머지로 갈라 봅니다. 뺀 법의 답 가능 100문항에서는 인용이 일치한 것이 87건입니다.",
      mentions: ["뺀 법"],
    },
    {
      label: "학습한 법",
      title: "학습한 법은 거의 다 맞는다",
      subtitle: "나머지 68문항입니다",
      diagram: { nodes: [ALL, CAN, NO, HELD, SEEN], edges: [{ from: "all", to: "can", label: "168" }, { from: "all", to: "no", label: "32" }, { from: "can", to: "held", label: "갈라 봄" }, { from: "held", to: "seen", dir: "none", label: "비교" }], highlight: ["seen"] },
      takeaway: "학습한 법은 **68건 중 67건**을 맞힙니다",
      narration: "학습한 법의 답 가능 68문항에서는 67건이 맞습니다. 뺀 법과 학습한 법의 인용 일치를 나란히 놓으면 차이가 보입니다.",
      mentions: ["학습한 법"],
    },
    {
      label: "격차",
      title: "격차 11.5점, 기준은 5점",
      subtitle: "전체 점수가 합격선을 넘어도 불합격입니다",
      diagram: { nodes: [ALL, CAN, NO, HELD, SEEN, GAP], edges: [{ from: "all", to: "can", label: "168" }, { from: "all", to: "no", label: "32" }, { from: "can", to: "held", label: "갈라 봄" }, { from: "held", to: "seen", dir: "none", label: "비교" }, { from: "held", to: "gap", label: "차이" }], highlight: ["gap"] },
      takeaway: "법률별 격차 **11.5점**은 암기의 신호일 수 있습니다",
      narration: "98.5%에서 87%를 빼면 격차 11.5점이고 기준은 5점입니다. 학습한 법만 잘 맞으니 형식을 배운 것이 아니라 그 법의 조문을 외웠을 가능성이 있어 불합격으로 판정합니다.",
      mentions: ["격차 11.5점"],
    },
  ],
};
