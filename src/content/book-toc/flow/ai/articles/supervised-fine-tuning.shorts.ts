// 장면 1 overview, 장면 2 data-contract, 장면 3 response-loss, 장면 4 teacher-forcing, 장면 5 packing, 장면 6 evaluation
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/supervised-fine-tuning(1권 4부 12장 12.2절). 장 층(chapter:training-stages)의 "SFT" 칸(C1·R1)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(6개, 순서 그대로): 위 주석의 목록과 같다. paper-flan·paper-self-instruct·paper-instructgpt-sft는 절이 아니라 절 안 인용 블록이다.
 * 무대 틀: 주인공 "코딩 요청"(속이 빈 분홍 원)은 장 층과 같은 자리(C0·R0)에 있다. 이 글에서는 프롬프트와 원하는 응답을 이어 붙인 한 열이다.
 * 숫자는 모두 글에 있는 값이다: prompt mask 0·response mask 1, 짧은 답(유효 token 1개·loss 2)과 긴 답(유효 token 9개·loss 모두 0)의
 * token 평균 0.2·답 평균 1.0, packing 그림의 B가 A를 읽는 칸 12개.
 * 질문 하나: 프롬프트와 응답을 이은 열에서 어느 token만 정답으로 채점할까?
 */
const ZOOM = { path: ["1권 이론", "학습시키기", "SFT"], origin: { x: 222, y: 99 } } as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "s1", x: C[1], y: R[0] },
  { id: "s2", x: C[1], y: R[1] },
  { id: "s3", x: C[0], y: R[1] },
] as const;

/** 학습과 생성의 조건은 같은 요청에서 두 갈래로 나누어 비교한다. */
function scene(
  label: string,
  title: string,
  subtitle: string,
  reqRole: string,
  steps: readonly Spec[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
  comparePrefixes = false,
) {
  const nodes: ShortNode[] = [{ id: "req", label: "코딩 요청", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
  steps.forEach(([l, role, tone], i) => {
    const slot = SLOTS[i];
    nodes.push({ id: slot.id, label: l, role, x: slot.x, y: slot.y, tone: tone ?? (i === steps.length - 1 ? "accent" : "base") });
  });
  if (comparePrefixes) {
    nodes[2].x = C[0];
    nodes[3].x = C[1];
  }
  const edges = comparePrefixes
    ? [{ from: "req", to: "s1" }, { from: "req", to: "s2" }, { from: "s1", to: "s3" }, { from: "s2", to: "s3" }]
    : steps.map((_, i) => ({ from: i === 0 ? "req" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = SLOTS[steps.length - 1].id;
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges,
      pulses: edges.filter(({ to }) => to === last).map((edge) => ({ ...edge, kind: "payload" as const })),
      zoom: ZOOM,
      highlight: [last],
    },
    takeaway,
    narration,
    mentions: mentions.filter((m) => norm(takeaway + narration).includes(norm(m))),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-sft",
  tag: "SFT",
  question: "프롬프트와 응답을 이은 열에서 어느 token만 정답으로 채점할까?",
  scenes: [
    scene(
      "개요",
      "SFT는 구조보다 어느 token을 정답으로 삼는지부터 정한다",
      "1절 · data와 loss의 경계",
      "프롬프트+응답",
      [["사전학습 모델", "다음 token 확률"], ["SFT", "응답 토큰 채점"]],
      "핵심은 모델 구조가 아니라 **data와 loss의 경계**다",
      "코딩 요청을 프롬프트와 원하는 응답으로 이은 열로 보여 주면, 사전학습 모델이 다음 token 확률을 낸다. SFT는 이 열에서 선택한 응답 토큰의 음의 로그 우도를 줄인다. 어떤 token을 loss에 넣는지가 같은 SFT를 재현할 수 있게 한다.",
      ["코딩 요청", "사전학습 모델", "SFT"],
    ),
    scene(
      "데이터",
      "시연 한 건은 role과 출처가 붙은 학습 example이다",
      "2절 · role·template·provenance",
      "시연 한 건",
      [["role 직렬화", "chat template"], ["출처 기록", "작성자·filter"]],
      "문장이 같아도 **template과 출처**가 다르면 다른 example이다",
      "코딩 요청 하나가 system instruction, user request, assistant response로 나뉘고 chat template이 이를 special token과 구분자로 직렬화한다. 사람이 썼는지 model이 합성했는지, 어떤 filter를 거쳤는지는 출처 기록으로 남는다. serving template이 다르면 같은 문장도 다른 token sequence가 된다.",
      ["코딩 요청", "role 직렬화", "출처 기록"],
    ),
    scene(
      "응답 손실",
      "손실 마스크에서 프롬프트는 0, 응답 토큰은 1이다",
      "3절 · response-only loss",
      "이은 열",
      [["프롬프트", "mask 0, 읽기만"], ["응답 token", "mask 1, 채점"], ["평균 손실", "채점한 토큰 수로"]],
      "프롬프트도 **context**로 남지만 정답은 **응답 token**뿐이다",
      "코딩 요청의 프롬프트도 문맥으로 읽지만 손실 마스크는 0으로 둔다. 응답 token은 마스크가 1이다. 토큰 평균은 채점한 토큰의 손실 합을 그 개수로 나눈다. 짧은 답 한 토큰의 손실이 2이고 긴 답 아홉 토큰의 손실이 모두 0이면 토큰 평균은 2÷10=0.2다. 답별로 먼저 평균하면 두 답의 평균은 (2+0)÷2=1.0이다.",
      ["코딩 요청", "프롬프트", "응답 token", "평균 손실"],
    ),
    scene(
      "정답 prefix",
      "학습은 정답 prefix에서, 생성은 model이 만든 prefix에서 진행된다",
      "4절 · teacher forcing과 exposure bias",
      "학습·생성 비교",
      [["정답 prefix", "학습 때의 조건"], ["생성 prefix", "추론 때의 조건", "warn"], ["exposure bias", "두 prefix의 차이"]],
      "학습과 생성의 **prefix 차이**를 따로 평가한다",
      "코딩 요청의 정답 응답을 학습할 때는 앞 token이 모두 dataset의 정답 prefix다. 추론에서는 model이 한 번 틀린 token이 생성 prefix에 남아 뒤 위치의 조건이 된다. 이 차이가 exposure bias이며, 그래서 실제 생성의 task success와 error recovery를 따로 평가한다.",
      ["코딩 요청", "정답 prefix", "생성 prefix", "exposure bias"],
      true,
    ),
    scene(
      "packing",
      "짧은 시연을 한 열에 이어 붙이면 경계를 새로 관리한다",
      "5절 · attention과 label shift",
      "짧은 시연 둘",
      [["packing", "padding을 줄임"], ["block 격리", "B가 A를 못 읽음"], ["label shift", "경계에서 끊김"]],
      "구분자 하나로는 **뒤 example이 앞 example을 읽는 것**을 막지 못한다",
      "짧은 코딩 요청 두 건을 packing하면 padding에 쓰던 compute가 줄어든다. 표준 causal mask만 쓰면 B 행이 A 열을 읽는 칸이 12개 생기므로 block 격리가 필요하다. 경계에서 label shift를 끊지 않으면 다음 example 첫 token이 앞 example의 target이 된다.",
      ["코딩 요청", "packing", "block 격리", "label shift"],
    ),
    scene(
      "평가",
      "loss가 내려갔다는 사실과 제품 행동이 좋아졌다는 결론을 분리한다",
      "6절 · 독립 평가와 선호 학습",
      "SFT를 거친 요청",
      [["held-out NLL", "모방 정도"], ["제품 행동", "성공·형식·사실성"], ["선호 학습", "RLHF·DPO"]],
      "**NLL**은 모방 정도만 말하므로 행동을 따로 잰다",
      "SFT를 마친 코딩 요청에 대해 held-out NLL은 demonstration distribution을 얼마나 모방하는지까지만 말한다. 제품 행동은 base checkpoint와 같은 decoding·prompt suite로 task success·factuality·refusal을 따로 잰다. 두 응답의 상대 선호는 다음 글의 선호 학습이 맡는다.",
      ["코딩 요청", "held-out NLL", "제품 행동", "선호 학습"],
    ),
  ],
};
