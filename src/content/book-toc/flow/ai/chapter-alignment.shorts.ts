import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 4부 13장 ‘정렬’ 흐름. 부 층 13장 칸(C1·R1)의 확대다: zoom.origin이 그 상자 가운데(222, 99)이고 경로는 "1권 이론 › 학습시키기 › 정렬"이다.
 * 장면 i ↔ 본문 절: 13.1 rlhf, 13.2 dpo (맨 앞 장면은 도입, target null).
 * 숫자는 모두 해당 글에 있는 값이다: 13.1은 reward 1.0과 −0.5, 차이 1.5, 선택 확률 0.82, 순서가 뒤집히면 벌점 1.70(맞으면 0.20),
 * 13.2는 chosen의 log-prob −42.0→−40.5, rejected의 −38.0→−39.0, 차이 2.5, β 0.5, 손실 0.25.
 * 주인공 ‘응답 쌍’은 같은 질문에 답한 A·B 두 응답과 사람이 남긴 “A가 낫다”는 비교 한 건이다. 이 장에서는 비교가 점수를 거쳐 정책을 고치는 값이 되거나, 점수 없이 정책 확률의 차이로 곧바로 손실이 된다.
 * 무대 틀: 상자 3개를 시계 방향 한 길로 처음부터 모두 놓는다(응답 쌍 C0·R0 → RLHF C1·R0 → DPO C1·R1). 장면마다 켜지는 칸은 하나라 이전 칸은 흐리게 남고 이어진 선만 늘어난다.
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
  const edges = SLOTS.slice(1, index + 1).map((slot, i) => ({ from: SLOTS[i].id, to: slot.id }));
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
  scenes: [
    {
      label: "응답 쌍",
      title: "같은 질문의 두 응답 중 하나를 고른 비교가 학습 신호가 된다",
      subtitle: "장의 흐름: 비교에서 정책 갱신까지",
      diagram: scene(0, "A가 B보다 낫다"),
      takeaway: "**응답 쌍**의 비교가 모델을 고치는 신호로 바뀐다",
      narration: "사전학습과 지도 미세조정만으로는 두 응답 중 어느 쪽이 나은지 정할 수 없다. 사람은 같은 질문에 대한 응답 A와 B를 보고 A가 낫다고 고른다. 이 장은 그 비교 한 건을 학습에 쓰는 두 길을 따라간다. RLHF는 비교를 점수로 압축한 뒤 정책을 고치고, DPO는 점수를 만들지 않고 정책의 확률 차이로 바로 손실을 만든다.",
      mentions: ["응답 쌍", "RLHF", "DPO"],
    },
    {
      label: "RLHF",
      title: "응답 쌍의 점수 차이 1.5가 선택 확률 0.82를 만들고 정책은 그 점수를 따라 고쳐진다",
      subtitle: "13.1절 · 비교를 점수로 압축하고 정책을 반복 갱신하기",
      diagram: scene(1, "A가 B보다 낫다", "차이 1.5 → 0.82"),
      takeaway: "**RLHF**는 비교를 점수 모델로 압축한 뒤 정책을 반복해서 고친다",
      narration: "응답마다 점수를 매기게 하기보다 두 응답 중 어느 쪽이 나은지 묻는 편이 기준을 맞추기 쉽다. 점수 모델은 선택된 응답 1.0과 밀려난 응답 −0.5의 차이 1.5를 시그모이드에 넣어 선택될 확률 0.82로 읽는다. 순서를 맞게 매기면 벌점이 0.20이고 거꾸로 매기면 1.70이다. 정책은 새로 만든 응답에 이 점수를 받되, 기준 정책에서 너무 멀어지면 감점을 받으며 갱신된다.",
      mentions: ["RLHF", "0.82"],
    },
    {
      label: "DPO",
      title: "점수 모델 없이 선택·밀려난 응답의 확률 변화 차이 2.5로 손실 0.25를 만든다",
      subtitle: "13.2절 · 정책과 기준 정책의 확률 비율에서 직접 학습하기",
      diagram: scene(2, "A가 B보다 낫다", "2.5 → 손실 0.25"),
      takeaway: "**DPO**는 기준 정책 대비 확률 변화의 차이로 곧바로 손실을 만든다",
      narration: "DPO는 점수 모델과 새 응답 생성을 빼고, 학습하는 정책이 두 응답에 준 확률을 고정한 기준 정책과 비교한다. 선택된 응답의 log-prob이 −42.0에서 −40.5로 1.5 올랐고 밀려난 응답은 −38.0에서 −39.0으로 1.0 내려갔으므로 차이는 2.5다. β 0.5를 곱한 1.25를 −log σ에 넣으면 손실은 0.25다. 비교에 담긴 오류는 점수 모델이 없어도 그대로 남아서 마지막에는 배포 행동을 다시 평가한다.",
      mentions: ["DPO", "2.5", "0.25"],
    },
  ].map(withBranches("alignment")),
};
