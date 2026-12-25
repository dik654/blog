import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: doc-to-qa(3절) → machine-filter(4절) → sample-review(5절). 숫자는 ../../synthetic-training-data-recipes.tsx 머리 주석의 공유 숫자(모두 가정):
 * 학습용 문서 조각 1,800 × 질문 3 = 5,400 → (형식·겹침 거르기 4,050) → 왕복 통과 2,835 → 답·인용 검사 통과 2,268 → 사람 표본 150건 중 138건 합격.
 */
const DOC: ShortNode = { id: "doc", label: "문서 조각", role: "1,800개", x: C[0], y: R[0], tone: "store" };
const BIG: ShortNode = { id: "big", label: "큰 모델", role: "질문 만들기", x: C[1], y: R[0], tone: "accent" };
const Q: ShortNode = { id: "q", label: "후보 질문", role: "5,400개", x: C[1], y: R[1] };
const SEARCH: ShortNode = { id: "search", label: "검색", role: "원본이 나오나", x: C[0], y: R[1] };
const ANS: ShortNode = { id: "ans", label: "답 만들기", role: "인용 포함", x: C[0], y: R[2] };
const CHECK: ShortNode = { id: "check", label: "기계 검사", role: "인용 대조", x: C[1], y: R[2] };
const HUMAN: ShortNode = { id: "human", label: "사람 표본", role: "150건", x: C[1], y: R[3] };
const STACK: ShortNode = { id: "stack", label: "쌓기", role: "실제 자료 위", x: C[0], y: R[3], tone: "store" };

export const SYNTHETIC_DOCQA_SHORT: ShortExplainerSpec = {
  id: "synthetic-doc-to-qa",
  tag: "합성 자료 · 만들고 거르기",
  question: "문서 조각으로 학습용 문답을 만들 때 무엇을 거를까?",
  scenes: [
    {
      label: "만들기",
      title: "문서 조각마다 큰 모델이 질문 세 개를 만듭니다",
      subtitle: "조각에서 답이 나오는 질문만 만들게 합니다",
      diagram: {
        nodes: [DOC, BIG],
        edges: [{ from: "doc", to: "big", label: "조각" }],
        pulses: [{ from: "doc", to: "big", kind: "payload" }],
        marks: [{ x: 144, y: 118, text: "조각당 질문 3개", anchor: "middle" }],
        highlight: ["doc", "big"],
      },
      takeaway: "조각 **1,800**개가 질문 후보가 됩니다",
      narration: "학습용으로 떼어 둔 문서 조각 1,800개를 큰 모델에게 하나씩 보여 주고 질문을 만들게 합니다.",
      mentions: ["문서 조각", "큰 모델"],
    },
    {
      label: "후보",
      title: "후보 질문이 5,400개 쌓입니다",
      subtitle: "1,800 × 3입니다",
      diagram: {
        nodes: [DOC, BIG, Q],
        edges: [{ from: "doc", to: "big", dir: "none" }, { from: "big", to: "q", label: "×3", labelSide: "flip" }],
        pulses: [{ from: "big", to: "q", kind: "payload" }],
        highlight: ["q"],
      },
      takeaway: "후보 질문은 **5,400**개입니다",
      narration: "조각마다 질문 세 개씩이니 후보 질문은 1,800 × 3으로 5,400개입니다. 아직 쓸 수 있는지는 모릅니다.",
      mentions: ["후보 질문"],
    },
    {
      label: "왕복",
      title: "그 질문으로 검색해 원래 조각이 나와야 남깁니다",
      subtitle: "나오지 않으면 모호하거나 엉뚱한 질문입니다",
      diagram: {
        nodes: [DOC, BIG, Q, SEARCH],
        edges: [{ from: "doc", to: "big", dir: "none" }, { from: "big", to: "q", dir: "none" }, { from: "q", to: "search", label: "왕복" }],
        pulses: [{ from: "q", to: "search", kind: "request" }],
        highlight: ["search"],
      },
      takeaway: "원본이 나오면 남아 **2,835**개입니다",
      narration: "후보 질문으로 검색을 돌려 원본이 상위에 나오는 것만 남깁니다. 형식과 겹침을 먼저 거른 4,050개 중 2,835개가 통과합니다.",
      mentions: ["검색"],
    },
    {
      label: "답",
      title: "남은 질문에 답을 만들고 인용을 대조합니다",
      subtitle: "답에 적은 근거 문장이 조각에 실제로 있어야 합니다",
      diagram: {
        nodes: [DOC, BIG, Q, SEARCH, ANS, CHECK],
        edges: [
          { from: "doc", to: "big", dir: "none" },
          { from: "big", to: "q", dir: "none" },
          { from: "q", to: "search", dir: "none" },
          { from: "search", to: "ans", label: "통과" },
          { from: "ans", to: "check", label: "대조" },
        ],
        pulses: [{ from: "ans", to: "check", kind: "payload" }],
        highlight: ["ans", "check"],
      },
      takeaway: "인용이 맞는 **2,268**개만 남습니다",
      narration: "남은 질문에 답을 만들게 하고 기계 검사로 인용한 문장이 조각에 있는지 대조하면 2,268개가 남습니다.",
      mentions: ["기계 검사"],
    },
    {
      label: "표본",
      title: "사람이 150건을 읽어 합격률을 잽니다",
      subtitle: "전부 읽는 것이 아니라 비율을 재는 일입니다",
      diagram: {
        nodes: [DOC, BIG, Q, SEARCH, ANS, CHECK, HUMAN],
        edges: [
          { from: "doc", to: "big", dir: "none" },
          { from: "big", to: "q", dir: "none" },
          { from: "q", to: "search", dir: "none" },
          { from: "search", to: "ans", dir: "none" },
          { from: "ans", to: "check", dir: "none" },
          { from: "check", to: "human", label: "뽑기", labelSide: "flip" },
        ],
        pulses: [{ from: "check", to: "human", kind: "payload" }],
        highlight: ["human"],
      },
      takeaway: "150건 중 138건이면 합격률 **92%**입니다",
      narration: "사람 표본 150건을 읽어 138건이 합격이면 합격률은 92%입니다. 목표인 90%를 넘으면 통과이고 못 넘으면 지시문을 고칩니다.",
      mentions: ["사람 표본"],
    },
    {
      label: "쌓기",
      title: "통과분은 실제 자료를 바꾸지 않고 위에 쌓습니다",
      subtitle: "합성은 실제 자료를 대신하지 않습니다",
      diagram: {
        nodes: [DOC, BIG, Q, SEARCH, ANS, CHECK, HUMAN, STACK],
        edges: [
          { from: "doc", to: "big", dir: "none" },
          { from: "big", to: "q", dir: "none" },
          { from: "q", to: "search", dir: "none" },
          { from: "search", to: "ans", dir: "none" },
          { from: "ans", to: "check", dir: "none" },
          { from: "check", to: "human", dir: "none" },
          { from: "human", to: "stack", label: "합격" },
        ],
        pulses: [{ from: "human", to: "stack", kind: "payload" }],
        highlight: ["stack"],
      },
      takeaway: "합성은 실제 자료 **위에 쌓아** 씁니다",
      narration: "합격한 문답은 실제 자료를 버리지 않고 그 위에 쌓기 방식으로 학습 자료에 더합니다.",
      mentions: ["쌓기"],
    },
  ],
};
