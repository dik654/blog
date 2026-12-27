import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/self-distillation의 절 머리 흐름 그림. G0·G1은 본문의 세대 이름이다. */
type Box = readonly [label: string, role: string, x: number, y: number];

/** 앞 장면의 상자를 그대로 두고 상자를 하나씩 잇는다. 마지막 상자가 새 요소다. */
function flow(boxes: readonly Box[], count: number) {
  const nodes: ShortNode[] = boxes.slice(0, count).map(([label, role, x, y], i) => ({ id: `b${i}`, label, role, x, y, tone: i === count - 1 ? "accent" : "base" }));
  const edges = nodes.slice(1).map((node, i) => ({ from: `b${i}`, to: node.id }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: last ? [{ ...last, kind: "payload" as const }] : [], highlight: [`b${count - 1}`] };
}

const GEN: readonly Box[] = [
  ["G0 teacher", "freeze", C[0], R[0]],
  ["새 G1", "처음부터 초기화", C[0], R[1]],
  ["두 target", "정답+G0 신호", C[1], R[1]],
  ["다음 후보", "승인된 G1", C[1], R[2]],
];

export const SELF_GENERATION: ShortExplainerSpec = {
  id: "self-gen",
  tag: "1절 세대 계약",
  question: "누가 움직이나?",
  scenes: [
    {
      label: "새로",
      title: "다음 세대는 새 초기값에서 시작한다",
      subtitle: "같은 architecture·family",
      diagram: flow(GEN, 2),
      takeaway: "**새 G1**만 갱신 대상이다",
      narration: "G0 checkpoint를 freeze해 G0 teacher로 삼고, student인 새 G1은 새로 initialization해서 학습한다.",
      mentions: ["G0 teacher", "새 G1"],
    },
    {
      label: "target",
      title: "정답 기준에 이전 세대 신호를 얹는다",
      subtitle: "같은 split·label",
      diagram: flow(GEN, 3),
      takeaway: "**두 target**을 α로 섞는다",
      narration: "같은 data split과 label anchor 위에 G0의 soft target을 더해 두 target으로 학습한다.",
      mentions: ["두 target"],
    },
    {
      label: "승격",
      title: "승인 뒤에야 다음 teacher가 된다",
      subtitle: "세대 번호 올리기",
      diagram: flow(GEN, 4),
      takeaway: "**다음 후보**는 승인된 G1뿐이다",
      narration: "승인을 받은 G1만 다음 후보가 된다. 둘이 함께 움직이면 어느 세대의 신호인지 알 수 없다.",
      mentions: ["다음 후보"],
    },
  ],
};

const STOP: readonly Box[] = [
  ["평균 gain", "ε 이상인가", C[0], R[0]],
  ["나쁜 slice", "−δ 안인가", C[0], R[1]],
  ["상속 간격", "R≤τ인가", C[1], R[1]],
  ["판정", "승격·rollback", C[1], R[2]],
];

export const SELF_STOP: ShortExplainerSpec = {
  id: "self-stop",
  tag: "3절 중단 조건",
  question: "언제 멈추나?",
  scenes: [
    {
      label: "slice",
      title: "가장 나쁜 보호 slice를 확인한다",
      subtitle: "최소 ΔQ ≥ −δ",
      diagram: flow(STOP, 2),
      takeaway: "**나쁜 slice**가 평균에 묻히지 않게 한다",
      narration: "평균 gain ΔQ가 최소값 ε를 넘는지 보고, 보호 slice 가운데 나쁜 slice의 하락도 δ 안인지 확인한다.",
      mentions: ["평균 gain", "나쁜 slice"],
    },
    {
      label: "상속",
      title: "닮음이 품질을 앞선 정도를 본다",
      subtitle: "R = ΔA − ΔQ",
      diagram: flow(STOP, 3),
      takeaway: "**상속 간격**에 상한 τ를 둔다",
      narration: "닮음 변화에서 품질 변화를 뺀 상속 간격 R이 τ 이하여야 한다.",
      mentions: ["상속 간격"],
    },
    {
      label: "결정",
      title: "하나라도 걸리면 이전 것으로 돌아간다",
      subtitle: "세 조건 모두",
      diagram: flow(STOP, 4),
      takeaway: "**판정**은 셋을 모두 통과해야 승격이다",
      narration: "세 조건의 판정을 모으고, 통과하지 못하면 직전에 승인한 checkpoint로 rollback한다.",
      mentions: ["판정"],
    },
  ],
};
