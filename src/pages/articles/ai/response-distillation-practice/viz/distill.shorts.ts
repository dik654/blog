import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(1절)와 steps~human-eval(3~6절). 숫자는 ../../response-distillation-practice.tsx 머리 주석의 공유 숫자(모두 가정):
 * 학습용 입력 5,700건 → 교사 두 번 → 일치 4,845건, 갈린 855건 → 사람이 400건 고침 → 학습 5,148건 → 사람 정답 300건으로 채점.
 */
const IN: ShortNode = { id: "in", label: "실제 입력", role: "5,700건", x: C[0], y: R[0], tone: "store" };
const TEACH: ShortNode = { id: "teach", label: "교사 모델", role: "두 번 답함", x: C[1], y: R[0], tone: "accent" };
const ANS: ShortNode = { id: "ans", label: "교사 답", role: "일치 4,845", x: C[1], y: R[1] };
const TERM: ShortNode = { id: "term", label: "이용 조건", role: "약관·라이선스", x: C[0], y: R[1], tone: "warn" };
const REVIEW: ShortNode = { id: "review", label: "사람 검수", role: "갈린 855건", x: C[1], y: R[2] };
const STUDENT: ShortNode = { id: "student", label: "학생", role: "5,148건 학습", x: C[0], y: R[2], tone: "accent" };
const EVAL: ShortNode = { id: "eval", label: "사람 정답", role: "300건", x: C[0], y: R[3], tone: "store" };

export const RESPONSE_DISTILL_SHORT: ShortExplainerSpec = {
  id: "distill",
  tag: "응답 증류 · 절차",
  question: "큰 모델의 답으로 작은 모델을 가르칠 때 무엇을 확인할까?",
  scenes: [
    {
      label: "입력",
      title: "실제 입력을 교사에게 보냅니다",
      subtitle: "평가용 300건은 이 전에 따로 떼어 둡니다",
      diagram: {
        nodes: [IN, TEACH],
        edges: [{ from: "in", to: "teach" }],
        pulses: [{ from: "in", to: "teach", kind: "request" }],
        marks: [{ x: 144, y: 118, text: "운영에서 온 입력 사용", anchor: "middle" }],
        highlight: ["in", "teach"],
      },
      takeaway: "입력은 **실제 운영 입력**에서 가져옵니다",
      narration: "학습에 쓸 실제 입력 5,700건을 교사 모델에게 보냅니다. 합성한 입력보다 운영에서 실제로 오는 입력이 분포가 맞습니다.",
      mentions: ["실제 입력", "교사 모델"],
    },
    {
      label: "두 번",
      title: "같은 입력에 교사가 두 번 답합니다",
      subtitle: "두 답이 같은 것과 갈린 것으로 나뉩니다",
      diagram: {
        nodes: [IN, TEACH, ANS],
        edges: [{ from: "in", to: "teach", dir: "none" }, { from: "teach", to: "ans", label: "×2" }],
        pulses: [{ from: "teach", to: "ans", kind: "payload" }],
        highlight: ["ans"],
      },
      takeaway: "두 번이 같으면 **4,845건**이 남습니다",
      narration: "교사 답을 두 번씩 받아 모으면 5,700건 중 두 번이 같은 것이 4,845건입니다. 이것이 학습 후보인 교사 답입니다.",
      mentions: ["교사 답"],
    },
    {
      label: "갈림",
      title: "갈린 855건은 사람이 읽고 고칩니다",
      subtitle: "교사가 헷갈린 입력이 어려운 예입니다",
      diagram: {
        nodes: [IN, TEACH, ANS, REVIEW],
        edges: [{ from: "in", to: "teach", dir: "none" }, { from: "teach", to: "ans", dir: "none" }, { from: "ans", to: "review", label: "갈림" }],
        pulses: [{ from: "ans", to: "review", kind: "payload" }],
        highlight: ["review"],
      },
      takeaway: "갈린 것 중 **400건**은 사람이 정답을 답니다",
      narration: "답이 갈린 855건 가운데 사람 검수가 닿는 400건은 사람이 직접 정답을 적고, 나머지는 이번 학습에서 뺍니다.",
      mentions: ["사람 검수"],
    },
    {
      label: "학습",
      title: "일치분과 사람이 단 답으로 학생을 가르칩니다",
      subtitle: "지시문 없이 짧은 입력으로 배웁니다",
      diagram: {
        nodes: [IN, TEACH, ANS, REVIEW, STUDENT],
        edges: [{ from: "in", to: "teach", dir: "none" }, { from: "teach", to: "ans", dir: "none" }, { from: "ans", to: "review", dir: "none" }, { from: "review", to: "student" }],
        pulses: [{ from: "review", to: "student", kind: "payload" }],
        highlight: ["student"],
      },
      takeaway: "학습 파일은 **5,148건**입니다",
      narration: "형식 검사를 통과한 일치분 4,748건과 사람이 단 400건을 합한 5,148건으로 학생을 학습시킵니다.",
      mentions: ["학생"],
    },
    {
      label: "채점",
      title: "채점은 사람이 단 정답으로 합니다",
      subtitle: "교사 답으로 채점하면 교사의 오답도 정답이 됩니다",
      diagram: {
        nodes: [IN, TEACH, ANS, REVIEW, STUDENT, EVAL],
        edges: [{ from: "in", to: "teach", dir: "none" }, { from: "teach", to: "ans", dir: "none" }, { from: "ans", to: "review", dir: "none" }, { from: "review", to: "student", dir: "none" }, { from: "student", to: "eval", label: "채점" }],
        pulses: [{ from: "student", to: "eval", kind: "request" }],
        highlight: ["eval"],
      },
      takeaway: "교사 답으로는 **93%**, 사람 정답으로는 84%입니다",
      narration: "사람 정답 300건으로 채점하면 학생은 84%이고, 교사 답을 정답으로 삼으면 93%로 부풀어 보입니다.",
      mentions: ["사람 정답"],
    },
    {
      label: "조건",
      title: "교사 답에는 이용 조건이 따라붙습니다",
      subtitle: "쓰기 전에 약관이나 라이선스를 열어 확인합니다",
      diagram: {
        nodes: [IN, TEACH, ANS, REVIEW, STUDENT, EVAL, TERM],
        edges: [{ from: "in", to: "teach", dir: "none" }, { from: "teach", to: "ans", dir: "none" }, { from: "ans", to: "review", dir: "none" }, { from: "review", to: "student", dir: "none" }, { from: "student", to: "eval", dir: "none" }, { from: "term", to: "ans" }],
        pulses: [{ from: "term", to: "ans", kind: "payload" }],
        highlight: ["term"],
      },
      takeaway: "교사의 답으로 가르치되 **채점은 사람의 정답**으로 합니다",
      narration: "교사 답을 학습에 써도 되는지는 이용 조건이 정하므로, 교사를 고를 때 약관이나 라이선스를 열어 읽고 근거를 남깁니다.",
      mentions: ["이용 조건"],
    },
  ],
};
