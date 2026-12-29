import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * ai/search-based-reasoning-and-test-time-compute의 절 머리 흐름 그림.
 * 1절과 3절은 기존 그림(문제·예산 장면, 평가 횟수 그림)이 절 흐름을 보인다.
 * 숫자는 해당 절 본문 값(p=0.3·q=0.9 예시, GSM8K 95.5→89.0%)만 쓴다.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

/* 2절 best-of-n */
const BO_REQ = N("req", "요청 하나", "24 만들기", C[0], R[0], "accent");
const BO_CANDS = N("cands", "후보 N개", "따로따로 생성", C[0], R[1]);
const BO_VER = N("ver", "verifier", "점수를 매김", C[1], R[1], "store");
const BO_PICK = N("pick", "최고 점수", "하나를 고름", C[1], R[0], "accent");
export const SBR_BEST_OF_N: ShortExplainerSpec = {
  id: "sbr-bestofn",
  tag: "Best-of-N",
  question: "N개면 다 맞힐까?",
  scenes: [
    {
      label: "생성",
      title: "같은 문제로 후보를 N개 만든다",
      subtitle: "후보끼리는 정보를 안 나눈다",
      diagram: { nodes: [BO_REQ, BO_CANDS], edges: [{ from: "req", to: "cands" }], pulses: [{ from: "req", to: "cands", kind: "request" }] },
      takeaway: "**요청 하나**에서 **후보 N개**가 따로 나온다",
      narration: "요청 하나를 같은 prompt 로 여러 번 풀어 후보 N개를 서로 독립적으로 만든다.",
      mentions: ["요청 하나", "후보 N개"],
    },
    {
      label: "채점",
      title: "verifier가 후보마다 점수를 매긴다",
      subtitle: "PRM은 단계를, ORM은 답을 본다",
      diagram: { nodes: [BO_REQ, BO_CANDS, BO_VER], edges: [{ from: "req", to: "cands" }, { from: "cands", to: "ver" }], pulses: [{ from: "cands", to: "ver", kind: "payload" }], highlight: ["ver"] },
      takeaway: "**verifier**가 후보마다 점수를 매긴다",
      narration: "verifier 가 후보마다 점수를 매긴다. PRM 은 단계별 점수를 모으고 ORM 은 최종 답만 본다.",
      mentions: ["verifier"],
    },
    {
      label: "선택",
      title: "점수가 가장 높은 하나를 고른다",
      subtitle: "중간에 방향은 못 바꾼다",
      diagram: { nodes: [BO_REQ, BO_CANDS, BO_VER, BO_PICK], edges: [{ from: "req", to: "cands" }, { from: "cands", to: "ver" }, { from: "ver", to: "pick" }], pulses: [{ from: "ver", to: "pick", kind: "payload" }], highlight: ["pick"] },
      takeaway: "**최고 점수** 후보 하나가 답이 된다",
      narration: "최고 점수를 받은 후보 하나를 고른다. 다 만든 뒤에 고르므로 도중에 방향을 바꾸지는 못한다.",
      mentions: ["최고 점수"],
    },
    {
      label: "상한",
      title: "verifier가 틀리면 다 못 건진다",
      subtitle: "p=0.3, N=8, q=0.9 예시",
      diagram: { nodes: [BO_REQ, BO_CANDS, BO_VER, BO_PICK, N("acc", "실제 정답률", "0.942→0.848", C[1], R[2], "warn")], edges: [{ from: "req", to: "cands" }, { from: "cands", to: "ver" }, { from: "ver", to: "pick" }, { from: "ver", to: "acc" }], highlight: ["acc"] },
      takeaway: "**실제 정답률**은 verifier 정확도만큼 깎인다",
      narration: "p=0.3, N=8이면 하나라도 맞을 확률은 0.942지만 q=0.9인 verifier 로는 실제 정답률이 0.848이다. 예시 값이다.",
      mentions: ["실제 정답률", "verifier"],
    },
  ],
};

/* 4절 self-correction */
const SF_ANS = N("ans", "첫 답", "모델이 만듦", C[0], R[0]);
const SF_CRIT = N("crit", "자기 비평", "같은 모델", C[0], R[1], "accent");
const SF_FIX = N("fix", "고친 답", "비평을 반영", C[1], R[1]);
const SF_DOWN = N("down", "정확도 하락", "95.5→89.0%", C[1], R[0], "warn");
export const SBR_SELF_CORRECT: ShortExplainerSpec = {
  id: "sbr-selfcorr",
  tag: "Self-correction",
  question: "혼자 고치면 나아질까?",
  scenes: [
    {
      label: "비평",
      title: "같은 모델이 자기 답을 비평한다",
      subtitle: "생성자이자 평가자",
      diagram: { nodes: [SF_ANS, SF_CRIT], edges: [{ from: "ans", to: "crit" }], pulses: [{ from: "ans", to: "crit", kind: "payload" }] },
      takeaway: "**첫 답**을 **자기 비평**이 다시 본다",
      narration: "첫 답을 만든 모델이 그대로 자기 비평을 한다. 별도 학습이나 verifier 는 없다.",
      mentions: ["첫 답", "자기 비평"],
    },
    {
      label: "수정",
      title: "비평을 받아 답을 고친다",
      subtitle: "점검 기준이 있는 과제",
      diagram: { nodes: [SF_ANS, SF_CRIT, SF_FIX], edges: [{ from: "ans", to: "crit" }, { from: "crit", to: "fix" }], pulses: [{ from: "crit", to: "fix", kind: "payload" }], highlight: ["fix"] },
      takeaway: "**고친 답**이 나아지는 과제도 있다",
      narration: "Self-Refine 은 이렇게 고친 답이 7개 과제에서 평균 약 20%p 나아졌다고 보고했다. 저자 자기보고다.",
      mentions: ["고친 답"],
    },
    {
      label: "하락",
      title: "정답이 하나인 추론에서는 떨어진다",
      subtitle: "GPT-4 · GSM8K, 두 라운드 뒤",
      diagram: { nodes: [SF_ANS, SF_CRIT, SF_FIX, SF_DOWN], edges: [{ from: "ans", to: "crit" }, { from: "crit", to: "fix" }, { from: "fix", to: "down" }], highlight: ["down"] },
      takeaway: "신호 없이 고치면 **정확도 하락**이 나타났다",
      narration: "Huang 외는 외부 신호 없이 고쳤을 때 GPT-4의 GSM8K에서 정확도 하락을 보고했다. 95.5%에서 89.0%다.",
      mentions: ["정확도 하락"],
    },
    {
      label: "신호",
      title: "바깥 신호가 있으면 따라갈 수 있다",
      subtitle: "결정적 검사, 환경 관측",
      diagram: { nodes: [SF_ANS, SF_CRIT, SF_FIX, SF_DOWN, N("ext", "외부 verifier", "검사·관측", C[0], R[2], "store")], edges: [{ from: "ans", to: "crit" }, { from: "crit", to: "fix" }, { from: "fix", to: "down" }, { from: "ext", to: "crit" }], pulses: [{ from: "ext", to: "crit", kind: "request" }], highlight: ["ext"] },
      takeaway: "**외부 verifier**의 신호가 개선을 안정시킨다",
      narration: "결정적 검사나 환경 관측 같은 외부 verifier 가 있으면 그 신호를 따라 안정적으로 개선된다.",
      mentions: ["외부 verifier"],
    },
  ],
};

/* 5절 boundary */
const CH_SEE = N("see", "verifier 시야", "무엇을 채점하나", C[0], R[0], "accent");
const CH_BON = N("bon", "Best-of-N", "최종 답만", C[0], R[1]);
const CH_TREE = N("tree", "Tree search", "중간 단계도", C[1], R[1]);
const CH_REV = N("rev", "답 고치기", "외부 신호 있음", C[1], R[2], "store");
export const SBR_CHOICE: ShortExplainerSpec = {
  id: "sbr-choice",
  tag: "선택 기준",
  question: "어느 방법을 쓸까?",
  scenes: [
    {
      label: "최종 답",
      title: "답만 채점할 수 있다면",
      subtitle: "다 만든 뒤 고른다",
      diagram: { nodes: [CH_SEE, CH_BON], edges: [{ from: "see", to: "bon" }] },
      takeaway: "답만 보이면 **Best-of-N**이 자연스럽다",
      narration: "판단은 verifier 시야에서 시작한다. 최종 답만 채점할 수 있으면 ORM 기반 Best-of-N 이 자연스럽다.",
      mentions: ["verifier 시야", "Best-of-N"],
    },
    {
      label: "중간 단계",
      title: "중간 단계를 채점할 수 있다면",
      subtitle: "일찍 가지를 친다",
      diagram: { nodes: [CH_SEE, CH_BON, CH_TREE], edges: [{ from: "see", to: "bon" }, { from: "see", to: "tree" }], highlight: ["tree"] },
      takeaway: "중간이 보이면 **Tree search**가 맞는다",
      narration: "중간 step 을 채점할 수 있으면 PRM 기반 Tree search 나 beam search 가 자연스럽다.",
      mentions: ["Tree search"],
    },
    {
      label: "오류 신호",
      title: "바깥 신호가 있다면 고쳐 쓴다",
      subtitle: "컴파일러, 테스트",
      diagram: { nodes: [CH_SEE, CH_BON, CH_TREE, CH_REV], edges: [{ from: "see", to: "bon" }, { from: "see", to: "tree" }, { from: "tree", to: "rev", dashed: true }], highlight: ["rev"] },
      takeaway: "**답 고치기**는 외부 신호가 있을 때 더한다",
      narration: "컴파일러나 테스트 같은 외부 신호가 있으면 답 고치기(self-correction)를 더한다.",
      mentions: ["답 고치기"],
    },
    {
      label: "한계",
      title: "셋 다 채점의 신뢰도에 갇힌다",
      subtitle: "신호가 없는 추론은 위험",
      diagram: { nodes: [CH_SEE, CH_BON, CH_TREE, CH_REV, N("wall", "신뢰도의 벽", "셋 다 해당", C[0], R[2], "warn")], edges: [{ from: "see", to: "bon" }, { from: "see", to: "tree" }, { from: "tree", to: "rev", dashed: true }, { from: "bon", to: "wall" }], highlight: ["wall"] },
      takeaway: "세 방법 모두 **신뢰도의 벽**을 넘지 못한다",
      narration: "어느 방법도 verifier 나 self-evaluation 이 정하는 신뢰도의 벽을 넘지 못한다. 외부 신호 없는 추론에 self-correction 만 쓰는 것은 위험하다.",
      mentions: ["신뢰도의 벽"],
    },
  ],
};
