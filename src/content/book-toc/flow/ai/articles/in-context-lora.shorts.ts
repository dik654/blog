// 장면 1 overview, 장면 2 training, 장면 3 applications
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/in-context-lora(1권 6부 26장 26.3절). 장 층(flow-image-model-adaptation)의 "IC-LoRA" 칸(C0·R1)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(3개, 순서 그대로): 위 주석의 목록과 같다.
 * 무대 틀: 주인공 "덧붙임 가중치"(속이 빈 분홍 원, IC-LoRA의 저랭크 A·B)는 장 층과 같은 자리(C0·R0)에 있고, 첫 장면에서만 accent이며 이후는 base이다.
 * 이 글의 구체물은 규칙 하나다: 참조(reference)는 noise 없이 t=0에 고정, 대상(target)만 직선 보간 x_t=(1−t)x₀+t·x₁을 적용하고 둘을 이어 붙인다. 숫자 예는 없다.
 * 질문 하나: 조건을 넣으려고 새 module을 만들어야 할까?
 */
const ZOOM = { path: ["1권 이론", "필요할 때 읽는 주제", "이미지·영상 모델 고쳐 쓰기"], origin: { x: 66, y: 99 } } as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "s1", x: C[1], y: R[0] },
  { id: "s2", x: C[1], y: R[1] },
  { id: "s3", x: C[0], y: R[1] },
  { id: "s4", x: C[0], y: R[2] },
] as const;

/** 덧붙임 가중치(req)에서 시작해 s1→s2→s3→s4로 이어지는 같은 길. 마지막 상자가 이번 장면의 새 요소다. */
function scene(
  label: string,
  title: string,
  subtitle: string,
  reqRole: string,
  steps: readonly Spec[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
  first = false,
) {
  const nodes: ShortNode[] = [{ id: "req", label: "덧붙임 가중치", role: reqRole, x: C[0], y: R[0], tone: first ? "accent" : "base" }];
  steps.forEach(([l, role, tone], i) => {
    const slot = SLOTS[i];
    nodes.push({ id: slot.id, label: l, role, x: slot.x, y: slot.y, tone: tone ?? (i === steps.length - 1 ? "accent" : "base") });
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
      highlight: [last],
    },
    takeaway,
    narration,
    mentions: mentions.filter((m) => norm(takeaway + narration).includes(norm(m))),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-iclora",
  tag: "IC-LoRA",
  question: "조건에 새 module이 필요할까?",
  scenes: [
    scene(
      "개요",
      "새 조건 module 대신 원래 모델의 self-attention을 다시 쓴다",
      "1절 · 한 줄로 잇기",
      "저랭크 A·B",
      [["원래 모델", "얼린 DiT", "muted"], ["참조+대상", "한 sequence"], ["attention", "기존 그대로"]],
      "기존 **attention**이 참조와 대상의 대응을 찾는다",
      "덧붙임 가중치는 얼린 DiT 옆에 붙는 저랭크 A·B뿐이다. 참조와 대상을 한 sequence로 이어 붙이면 원래 모델의 self-attention이 두 구간의 대응 관계를 스스로 찾으므로, 조건을 넣는 별도 cross-attention module이나 adapter를 만들 필요가 없다.",
      ["원래 모델", "참조+대상", "attention"],
      true,
    ),
    scene(
      "학습",
      "대상에만 noise를 섞고 참조는 깨끗한 채로 이어 붙인다",
      "2절 · 한 sequence 안의 두 처리",
      "저랭크 A·B",
      [["참조", "t=0에 고정"], ["대상", "직선 보간"], ["이은 입력", "concat"]],
      "**대상**만 직선 보간하고 **참조**는 그대로 둔다",
      "학습 목적함수는 flow matching 그대로이고 바뀌는 것은 적용할 latent뿐이다. 참조는 t=0에 고정해 noise를 섞지 않고, 대상에만 x_t=(1−t)x₀+t·x₁을 적용한 뒤 둘을 concat해 모델에 넣는다.",
      ["참조", "대상", "이은 입력"],
    ),
    scene(
      "응용",
      "참조 있음과 없음의 예측 차이로 identity를 밀고 비싼 계산은 앞 단계에만 둔다",
      "3절 · ID-LoRA",
      "저랭크 A·B",
      [["참조 있음", "예측 하나"], ["참조 없음", "예측 둘"], ["w_id 더함", "차이 × w_id"], ["2단계", "distilled"]],
      "**w_id**를 곱한 차이를 더하고 **2단계**에서는 뺀다",
      "ID-LoRA의 identity guidance는 참조를 넣은 예측과 뺀 예측의 차이에 w_id를 곱해 더하며, 매 step 예측을 한 번 더 계산해야 한다. 이 비용은 identity가 자리 잡는 첫 단계에만 두고, 두 번째 단계는 distilled LoRA로 짧게 다듬는다.",
      ["참조 있음", "참조 없음", "w_id 더함", "2단계"],
    ),
  ],
};
