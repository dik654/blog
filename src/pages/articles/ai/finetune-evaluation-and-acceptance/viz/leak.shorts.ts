import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: leakage(8절). 가상 법령 문서 단위로 나눈 뒤 질문을 만들고, 겹침을 검사해 평가 문항을 지킨다.
 * 단어 겹침 예(손 계산)는 본문 8절: 5단어 중 4개 공유, 합집합 6, 0.67.
 */
const SRC: ShortNode = { id: "src", label: "원본 문서", role: "가상 법령 100개", x: C[0], y: R[0], tone: "store" };
const EDOC: ShortNode = { id: "edoc", label: "평가 문서", role: "20개", x: C[1], y: R[0], tone: "store" };
const TDOC: ShortNode = { id: "tdoc", label: "학습 문서", role: "80개", x: C[0], y: R[1], tone: "store" };
const EQ: ShortNode = { id: "eq", label: "평가 질문", role: "문서에서 만듦", x: C[1], y: R[1], tone: "accent" };
const TQ: ShortNode = { id: "tq", label: "학습 질문", role: "문서에서 만듦", x: C[0], y: R[2], tone: "base" };
const CHECK: ShortNode = { id: "check", label: "겹침 검사", role: "0.5 이상이면 걸림", x: C[1], y: R[2], tone: "accent" };

export const EVAL_LEAK_SHORT: ShortExplainerSpec = {
  id: "eval-leak-prevention",
  tag: "평가 · 누출 막기",
  question: "평가 질문이 학습에 새지 않게 하려면?",
  scenes: [
    {
      label: "원본",
      title: "질문을 만들기 전에 문서 단위로 나눕니다",
      subtitle: "같은 문서의 질문은 같은 쪽에만 둡니다",
      diagram: { nodes: [SRC], marks: [{ x: 144, y: 110, text: "나누는 일이 먼저, 질문 만들기는 나중", anchor: "middle", tone: "muted" }], highlight: ["src"] },
      takeaway: "**원본 문서**를 먼저 나누고 나서 질문을 만듭니다",
      narration: "가상 법령 100개를 질문으로 바꾸기 전에 문서 단위로 나눕니다. 질문을 만든 뒤에 나누면 같은 조문에서 나온 질문이 양쪽에 갈립니다.",
      mentions: ["원본 문서"],
      textOnly: ["질문을 만들기"],
    },
    {
      label: "분할",
      title: "평가 문서 20개를 따로 떼어 둡니다",
      subtitle: "나머지 80개가 학습 문서입니다",
      diagram: {
        nodes: [SRC, EDOC, TDOC],
        edges: [{ from: "src", to: "edoc", label: "20%" }, { from: "src", to: "tdoc", label: "80%", labelSide: "flip" }],
        pulses: [{ from: "src", to: "edoc", kind: "payload" }],
        highlight: ["edoc", "tdoc"],
      },
      takeaway: "**평가 문서**와 **학습 문서**는 서로 문서가 겹치지 않습니다",
      narration: "원본 문서를 평가 문서 20개와 학습 문서 80개로 나눕니다. 이후 만드는 모든 질문은 자기 문서가 속한 쪽에만 들어갑니다.",
      mentions: ["평가 문서", "학습 문서"],
    },
    {
      label: "평가 질문",
      title: "평가 질문은 평가 문서에서만 만듭니다",
      subtitle: "사람이 쓰면 가장 좋습니다",
      diagram: {
        nodes: [SRC, EDOC, TDOC, EQ],
        edges: [{ from: "edoc", to: "eq", label: "질문 작성" }],
        pulses: [{ from: "edoc", to: "eq", kind: "request" }],
        highlight: ["eq"],
      },
      takeaway: "**평가 질문**은 평가 문서에서만 나옵니다",
      narration: "평가 문서 20개에서 평가 질문을 씁니다. 학습 문서에서 나온 질문이 평가에 섞이지 않게 문서 쪽을 기준으로 가릅니다.",
      mentions: ["평가 질문", "평가 문서"],
    },
    {
      label: "학습 질문",
      title: "학습 질문은 학습 문서에서만 만듭니다",
      subtitle: "큰 모델로 합성해도 같은 규칙입니다",
      diagram: {
        nodes: [SRC, EDOC, TDOC, EQ, TQ],
        edges: [{ from: "tdoc", to: "tq", label: "질문 합성" }],
        pulses: [{ from: "tdoc", to: "tq", kind: "request" }],
        highlight: ["tq"],
      },
      takeaway: "**학습 질문**도 자기 문서가 속한 쪽에서만 만듭니다",
      narration: "학습 문서 80개에서 학습 질문을 합성합니다. 합성에 쓰는 모델에게 평가 문서를 보여 주지 않는 것까지 같은 규칙입니다.",
      mentions: ["학습 질문", "학습 문서"],
    },
    {
      label: "검사",
      title: "그래도 비슷한 질문이 있는지 겹침을 잽니다",
      subtitle: "다른 문서에 같은 규정이 반복될 수 있습니다",
      diagram: {
        nodes: [SRC, EDOC, TDOC, EQ, TQ, CHECK],
        edges: [{ from: "tq", to: "check", label: "비교" }, { from: "eq", to: "check", label: "비교" }],
        pulses: [{ from: "tq", to: "check", kind: "payload" }, { from: "eq", to: "check", kind: "payload", delay: 0.6 }],
        highlight: ["check"],
      },
      takeaway: "**겹침 검사**는 두 질문의 단어 겹침을 0과 1 사이로 잽니다",
      narration: "학습 질문과 평가 질문의 단어 겹침을 모든 짝에 대해 잽니다. 서로 다른 문서라도 같은 규정을 반복하면 질문이 거의 같아질 수 있습니다.",
      mentions: ["겹침 검사", "학습 질문", "평가 질문"],
    },
    {
      label: "제거",
      title: "걸린 문항은 학습 쪽에서 뺍니다",
      subtitle: "평가 문항은 그대로 두어야 비교가 이어집니다",
      diagram: {
        nodes: [
          SRC, EDOC, TDOC, EQ, TQ, CHECK,
          { id: "drop", label: "걸린 학습 질문", role: "학습에서 제거", x: C[1], y: R[3], tone: "warn" },
        ],
        edges: [{ from: "check", to: "drop", label: "걸림" }],
        pulses: [{ from: "check", to: "drop", kind: "request" }],
        highlight: ["drop"],
      },
      takeaway: "**걸린 학습 질문**은 학습에서 지웁니다",
      narration: "겹침이 0.5 이상으로 걸린 짝은 평가 질문을 두고 걸린 학습 질문을 뺍니다. 평가 문항을 바꾸면 이전 모델과의 비교가 끊깁니다.",
      mentions: ["걸린 학습 질문", "학습 질문"],
    },
  ],
};
