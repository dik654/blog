// 장면 1 problem, 장면 2 pretraining, 장면 3 post-training, 장면 4 agentic-training, 장면 5 limits
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/llm-training-stages(1권 4부 12장 12.1절). 장 층(chapter-training-stages)의 "학습 단계" 칸(C1·R0)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(5개, 순서 그대로): 위 주석의 목록과 같다. mid-training은 pretraining 절 안의 h3라 장면이 아니다.
 * 무대 틀: 주인공 "코딩 요청"(속이 빈 분홍 원)은 장 층과 같은 자리(C0·R0)에서 말뭉치로 시작하고, 상자 하나씩 같은 길(C0·R0 → C1·R0 → C1·R1 → C0·R1 → …)을 따라 늘어난다.
 * 장면 하나가 새 상자 1~2개를 더하고, 마지막 상자가 이번 장면의 새 요소다.
 * 숫자는 모두 글에 있는 값이다: 세 예측의 답 예·예·아니요, code 비중 10%를 40%로 올리고 수백억 token을 더 학습, 사후 학습 신호 SFT·선호·RLVR·OPD.
 * 질문 하나: 같은 코딩 능력은 어느 단계가 바꾸나?
 */
const ZOOM = { path: ["1권 이론", "학습시키기", "학습 단계"], origin: { x: 222, y: 25 } } as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "s1", x: C[1], y: R[0] },
  { id: "s2", x: C[1], y: R[1] },
  { id: "s3", x: C[0], y: R[1] },
  { id: "s4", x: C[0], y: R[2] },
  { id: "s5", x: C[1], y: R[2] },
  { id: "s6", x: C[1], y: R[3] },
  { id: "s7", x: C[0], y: R[3] },
] as const;

/** 코딩 요청(req)에서 시작해 s1→s2→…로 이어지는 같은 길. `steps`는 지금까지 놓인 상자 전부, 새 상자는 `added`개다. */
function scene(
  label: string,
  title: string,
  subtitle: string,
  steps: readonly Spec[],
  added: number,
  takeaway: string,
  narration: string,
  mentions: readonly string[],
) {
  const nodes: ShortNode[] = [{ id: "req", label: "코딩 요청", role: "말뭉치로 시작", x: C[0], y: R[0], tone: "base" }];
  steps.forEach(([l, role, tone], i) => {
    const slot = SLOTS[i];
    nodes.push({ id: slot.id, label: l, role, x: slot.x, y: slot.y, tone: tone ?? (i >= steps.length - added ? "accent" : "base") });
  });
  const edges = steps.map((_, i) => ({ from: i === 0 ? "req" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = SLOTS[steps.length - 1].id;
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges,
      pulses: [{ from: steps.length > 1 ? SLOTS[steps.length - 2].id : "req", to: last, kind: "request" as const }],
      zoom: ZOOM,
      highlight: SLOTS.slice(steps.length - added, steps.length).map((slot) => slot.id),
    },
    takeaway,
    narration,
    mentions: mentions.filter((m) => norm(takeaway + narration).includes(norm(m))),
  };
}

const STATE: Spec = ["바뀌는 상태", "가중치·실행 조건"];
const PREDICT: Spec = ["세 예측", "예·예·아니요"];
const NEXT: Spec = ["다음 token", "−log p 평균"];
const CONTINUED: Spec = ["이어 학습", "code 10% → 40%"];
const POST: Spec = ["사후 학습", "SFT·RLVR·OPD"];
const TRAJ: Spec = ["trajectory", "turn마다 늘어남"];
const TEST: Spec = ["개입 실험", "같은 budget"];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-llm-training-stages",
  tag: "LLM 학습 단계",
  question: "같은 코딩 능력은 어느 단계가 바꾸나?",
  scenes: [
    scene(
      "문제",
      "같은 코딩 능력도 바꾸는 자리가 다르다",
      "1절 · 세 예측으로 경계 긋기",
      [STATE, PREDICT],
      2,
      "**세 예측**의 답은 예, 예, 아니요다",
      "코딩 요청 하나가 말뭉치에서 학습되고, 피드백으로 행동이 조정된 뒤, 실행 환경에서 동작한다. 그 사이에 바뀌는 상태가 가중치인지 실행 조건인지를 세 예측으로 묻는다. 사전학습과 같은 목표를 이어 가는 학습은 가중치를 바꾸고, shell과 verifier를 붙이는 harness는 바꾸지 않는다. 실행 기록을 나중에 학습에 쓰는 일은 별도의 학습 run이다.",
      ["코딩 요청", "바뀌는 상태", "세 예측"],
    ),
    scene(
      "사전학습",
      "다음 token 손실로 시작해 같은 목표로 이어 간다",
      "2절 · 사전학습과 mid-training",
      [STATE, PREDICT, NEXT, CONTINUED],
      2,
      "**다음 token** 손실은 두고 **code 10% → 40%**로 이어 간다",
      "사전학습은 앞 token만 보고 실제 다음 token에 준 확률의 −log를 위치마다 구해 길이 T로 평균하고, 이 손실로 가중치 전체를 반복해서 바꾼다. 이어 학습은 같은 목표에 corpus만 좁힌 것이고, 예를 들어 code 비중을 10%에서 40%로 올려 수백억 token을 더 학습한다. labeled instruction-response 쌍은 아직 쓰지 않는다.",
      ["다음 token", "이어 학습", "code 10% → 40%"],
    ),
    scene(
      "사후 학습",
      "사후 학습은 신호가 서로 다른 방법의 묶음이다",
      "3절 · 좋은 응답, 선호, 검증 결과",
      [STATE, PREDICT, NEXT, CONTINUED, POST],
      1,
      "**사후 학습**은 방법마다 받는 신호가 다르다",
      "SFT는 좋은 demonstration response로 response token의 NLL을 줄이고, 선호는 chosen·rejected 쌍이나 binary feedback을 쓴다. RLVR은 검증 가능한 결과를 한 번의 실행 전체에 주는 reward로 받고, OPD는 student가 방문한 prefix에서 teacher의 token별 feedback을 받는다. PTQ와 LoRA는 학습 신호가 아니라 변환과 방식이라 구분한다.",
      ["사후 학습", "SFT", "RLVR", "OPD"],
    ),
    scene(
      "에이전트",
      "sample이 turn마다 길어지는 기록이 된다",
      "4절 · action과 observation의 열",
      [STATE, PREDICT, NEXT, CONTINUED, POST, TRAJ],
      1,
      "**trajectory**는 action과 observation이 이어진 기록이다",
      "에이전트 학습의 sample은 prompt와 답 한 쌍이 아니라 turn마다 길어지는 기록이다. 새 environment에서 model이 action을 고르면 environment가 observation과 실제 effect를 돌려주고, 실패한 observation도 다음 판단의 조건으로 남는다. verifier가 최종 결과와 실행 흔적, side effect를 분리해 채점한 뒤, 받아들인 기록을 SFT·RL·OPD 신호로 바꾼다.",
      ["trajectory", "turn마다 늘어남"],
    ),
    scene(
      "한계",
      "어느 한계인지는 개입 실험으로 가린다",
      "5절 · soft limit과 hard limit",
      [STATE, PREDICT, NEXT, CONTINUED, POST, TRAJ, TEST],
      1,
      "**개입 실험**은 **같은 budget**으로 맞춰 비교한다",
      "soft limit과 hard limit은 편리한 대화 표현이지 합의된 학술 분류가 아니다. data·search·RL·harness를 먼저 바꿔 실패가 줄면 곧바로 Transformer의 hard limit이라 부를 수 없고, 줄지 않을 때 architecture나 learning rule을 바꿔 본다. 두 쪽을 같은 budget과 평가로 맞춰야 하며, 현재 evidence로는 어느 쪽 결론도 지나치다.",
      ["개입 실험", "같은 budget"],
    ),
  ],
};
