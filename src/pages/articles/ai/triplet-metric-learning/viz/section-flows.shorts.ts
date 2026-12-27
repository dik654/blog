/** 본문 대응: #return-map 절 머리 흐름 그림. 값은 본문의 설명용 가정이다. */
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Box = readonly [label: string, role: string];
const SLOTS = [
  { id: "s1", x: C[1], y: R[1] },
  { id: "s2", x: C[0], y: R[1] },
  { id: "s3", x: C[0], y: R[2] },
  { id: "s4", x: C[1], y: R[2] },
  { id: "s5", x: C[1], y: R[3] },
  { id: "s6", x: C[0], y: R[3] },
] as const;

/** 첫 상자에서 시작해 상자를 하나씩 잇는다. on은 이번 장면에서 강조할 상자 번호(0부터)이고, 생략하면 마지막 상자다. */
function flow(role: string, boxes: readonly Box[], on = boxes.length - 1) {
  const nodes: ShortNode[] = [{ id: "start", label: "anchor A₁", role, x: C[0], y: R[0], tone: on < 0 ? "accent" : "base" }];
  boxes.forEach(([label, r], i) => nodes.push({ id: SLOTS[i].id, label, role: r, x: SLOTS[i].x, y: SLOTS[i].y, tone: i === on ? "accent" : "base" }));
  const edges = boxes.map((_, i) => ({ from: i === 0 ? "start" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const active = on >= 0 ? edges[on] : undefined;
  return { nodes, edges, pulses: active ? [{ ...active, kind: "request" as const }] : [], highlight: [active ? active.to : "start"] };
}

export const TRIPLET_RETURN: ShortExplainerSpec = {
  id: "triplet-return",
  tag: "Triplet 정리",
  question: "무엇을 함께 볼까?",
  scenes: [
    {
      label: "순서",
      title: "같은 anchor에서 두 거리를 본다",
      subtitle: "상대 거리",
      diagram: flow("SKU-42", [["거리 순서", "0.4와 0.5"]]),
      takeaway: "**거리 순서**를 따진다",
      narration: "anchor A₁에서 잰 거리 순서는 0.4와 0.5다. 절대 좌표는 묻지 않는다.",
      mentions: ["anchor A₁", "거리 순서", "0.4와 0.5"],
    },
    {
      label: "margin",
      title: "margin을 채웠는지 본다",
      subtitle: "hinge",
      diagram: flow("SKU-42", [["거리 순서", "0.4와 0.5"], ["margin 0.2", "loss 0.1"]]),
      takeaway: "**margin 0.2**에 모자란 몫이 남는다",
      narration: "거리 순서가 맞아도 margin 0.2에 모자라면 loss 0.1이 남는다.",
      mentions: ["거리 순서", "margin 0.2", "loss 0.1"],
    },
    {
      label: "후보",
      title: "들어갈 negative는 mining이 정한다",
      subtitle: "별도 과정",
      diagram: flow("SKU-42", [["거리 순서", "0.4와 0.5"], ["margin 0.2", "loss 0.1"], ["관계 필터", "난이도 분류"]]),
      takeaway: "**관계 필터**가 난이도보다 먼저다",
      narration: "어떤 negative가 margin 0.2 식에 들어갈지는 관계 필터를 거친 뒤 난이도 분류로 정한다.",
      mentions: ["margin 0.2", "관계 필터", "난이도 분류"],
    },
    {
      label: "평가",
      title: "선택은 평가 글에서 이어 본다",
      subtitle: "남는 질문",
      diagram: flow("SKU-42", [["거리 순서", "0.4와 0.5"], ["margin 0.2", "loss 0.1"], ["관계 필터", "난이도 분류"], ["함께 고정", "평가에서 판단"]]),
      takeaway: "**함께 고정**해야 비교가 된다",
      narration: "encoder snapshot, candidate pool, 관계 filter, downstream 평가를 함께 고정해야 하고, 그 선택은 평가에서 판단한다.",
      mentions: ["함께 고정", "평가에서 판단"],
    },
  ],
};
