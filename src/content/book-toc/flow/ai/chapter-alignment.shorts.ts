import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 4부 13장 ‘정렬’ 흐름. 부 층 13장 칸(C1·R1)의 확대다: zoom.origin이 그 상자 가운데(222, 99)이고 경로는 "1권 이론 › 학습시키기 › 정렬"이다.
 * 장면 i ↔ 본문 절: 13.1 rlhf, 13.2 dpo (맨 앞 장면은 도입, target null).
 * 숫자는 모두 해당 글에 있는 값이다: 13.1은 reward 1.0과 −0.5, 차이 1.5, 선택 확률 0.82, 순서가 뒤집히면 벌점 1.70(맞으면 0.20),
 * 13.2는 chosen의 log-prob −42.0→−40.5, rejected의 −38.0→−39.0, 차이 2.5, β 0.5, 손실 0.25.
 * 주인공 ‘응답 쌍’은 같은 질문에 답한 A·B 두 응답과 사람이 남긴 “A가 낫다”는 비교 한 건이다. 이 장에서는 비교가 점수를 거쳐 정책을 고치는 값이 되거나, 점수 없이 정책 확률의 차이로 곧바로 손실이 된다.
 * 응답 쌍 하나에서 RLHF와 DPO로 각각 출발한다.
 */
const ZOOM = { path: ["1권 이론", "학습시키기", "정렬"], origin: { x: 222, y: 99 } } as const;

const SLOTS = [
  { id: "pair", label: "응답 쌍", x: C[0], y: R[0] },
  { id: "rlhf", label: "RLHF", x: C[1], y: R[0] },
  { id: "dpo", label: "DPO", x: C[1], y: R[1] },
] as const;

const ROLES = ["점수를 거쳐 고치기", "점수 없이 곧바로"];

/** index번째 칸을 켠다(0이면 도입). 응답 쌍 칸의 role은 장면마다 바꾼다. */
function scene(index: number, pairRole: string, activeRole?: string) {
  const nodes = SLOTS.map((slot, i): ShortNode => {
    if (i === 0) return { ...slot, role: pairRole, tone: "base" };
    return { ...slot, role: i === index && activeRole ? activeRole : ROLES[i - 1], tone: i === index ? "accent" : "muted" };
  });
  const edges = index ? [{ from: SLOTS[0].id, to: SLOTS[index].id }] : [];
  const last = edges[edges.length - 1];
  return {
    nodes,
    edges,
    pulses: last ? [{ ...last, kind: "request" as const }] : [],
    zoom: ZOOM,
    highlight: [SLOTS[index].id],
  };
}

export const ALIGNMENT_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-alignment",
  tag: "13장 정렬",
  question: "사람이 남긴 비교 한 건을 어떻게 모델을 고치는 신호로 바꿀까?",
  scenes: ([
    {
      label: "응답 쌍",
      title: "같은 질문의 두 응답 중 하나를 고른 비교가 학습 신호가 된다",
      subtitle: "장의 흐름: 비교에서 정책 갱신까지",
      diagram: scene(0, "A가 B보다 낫다"),
      takeaway: "**응답 쌍**의 비교가 모델을 고치는 신호로 바뀐다",
      narration: "같은 질문에 나온 두 답 가운데 사람이 A를 B보다 낫다고 골랐다. 이 응답 쌍을 학습에 쓰는 두 방법을 비교한다. 여기서 다룰 RLHF는 먼저 두 답에 점수를 매기는 법을 배운다. DPO는 별도 점수 모델을 훈련하지 않고, 각 답의 로그 확률이 기준 정책에 비해 얼마나 달라졌는지 비교한다.",
      mentions: ["응답 쌍", "RLHF", "DPO"],
    },
    {
      label: "RLHF",
      title: "점수가 1.5 더 높은 답을 사람이 고를 확률을 약 0.82로 예측한다",
      subtitle: "13.1절 · 비교를 점수로 압축하고 정책을 반복 갱신하기",
      diagram: scene(1, "A가 B보다 낫다", "차이 1.5 → 0.82"),
      takeaway: "**RLHF**는 비교를 점수 모델로 압축한 뒤 정책을 반복해서 고친다",
      narration: "사람이 고른 A에 1.0점, B에 −0.5점을 준다고 가정하자. 차이 1.5를 시그모이드에 넣으면 사람이 A를 더 좋게 볼 확률을 약 0.82로 예측한다. 이때 벌점은 약 0.20이고, 두 점수를 바꾸면 약 1.70이다. 여기서 다루는 RLHF는 이렇게 학습한 보상 모델로 새 응답을 채점한다. 기준 정책에서 멀어진 데 따른 감점도 반영해 정책을 고친다.",
      mentions: ["RLHF", "0.82"],
    },
    {
      label: "DPO",
      title: "두 답의 로그 확률 변화량이 2.5만큼 다르면 이 예의 손실은 약 0.25다",
      subtitle: "13.2절 · 정책과 기준 정책의 확률 비율에서 직접 학습하기",
      diagram: scene(2, "A가 B보다 낫다", "2.5 → 손실 0.25"),
      takeaway: "**DPO**는 두 정책이 같은 응답 쌍에 부여한 로그 확률 네 개로 손실을 구한다",
      narration: "기준 정책과 학습 중인 정책을 비교하자. 선택한 A의 로그 확률은 −42.0에서 −40.5로 1.5 올랐다. B는 −38.0에서 −39.0으로 1.0 내렸다. B의 로그 확률이 여전히 더 높지만 변화량을 비교하면 A가 2.5만큼 앞선다. DPO는 이 차이에 β=0.5를 곱한 1.25로 손실 −log σ(1.25)를 구한다. 약 0.25다. 비교에 오류가 섞일 수 있으므로 학습한 모델의 실제 응답도 평가한다.",
      mentions: ["DPO", "2.5", "0.25"],
    },
  ] satisfies ShortScene[]).map(withBranches("alignment")).map((scene) => {
    // DPO를 볼 때는 응답 쌍에서 나온 점선 하나만 둔다. RLHF에서 내려온 점선과 DPO 화살표가 교차하지 않는다.
    if (!scene.diagram.highlight?.includes("dpo")) return scene;
    const edges = scene.diagram.edges?.filter((edge) => edge.from !== "rlhf" || edge.to !== "b1");
    return { ...scene, diagram: { ...scene.diagram, edges } };
  }),
};
