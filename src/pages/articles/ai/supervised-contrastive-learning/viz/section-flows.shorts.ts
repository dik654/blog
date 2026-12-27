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
  const nodes: ShortNode[] = [{ id: "start", label: "원본 3개", role, x: C[0], y: R[0], tone: on < 0 ? "accent" : "base" }];
  boxes.forEach(([label, r], i) => nodes.push({ id: SLOTS[i].id, label, role: r, x: SLOTS[i].x, y: SLOTS[i].y, tone: i === on ? "accent" : "base" }));
  const edges = boxes.map((_, i) => ({ from: i === 0 ? "start" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const active = on >= 0 ? edges[on] : undefined;
  return { nodes, edges, pulses: active ? [{ ...active, kind: "request" as const }] : [], highlight: [active ? active.to : "start"] };
}

export const SUPCON_RETURN: ShortExplainerSpec = {
  id: "supcon-return",
  tag: "SupCon 정리",
  question: "무엇이 남는가?",
  scenes: [
    {
      label: "입력",
      title: "원본 3개가 view 6개가 된다",
      subtitle: "입력",
      diagram: flow("신발 2, 가방 1", [["view 6개", "label 유지"]]),
      takeaway: "**view 6개**가 입력이다",
      narration: "원본 3개는 두 번씩 변환돼 view 6개가 된다.",
      mentions: ["원본 3개", "view 6개"],
    },
    {
      label: "관계",
      title: "A₁의 positive는 셋이다",
      subtitle: "관계",
      diagram: flow("신발 2, 가방 1", [["view 6개", "label 유지"], ["P(A₁)", "A₂·B₁·B₂"]]),
      takeaway: "**P(A₁)**은 같은 label 셋이다",
      narration: "view 6개에서 A₁의 P(A₁)은 A₂·B₁·B₂다.",
      mentions: ["view 6개", "P(A₁)", "A₂·B₁·B₂"],
    },
    {
      label: "계산",
      title: "positive마다 −log를 구해 평균한다",
      subtitle: "계산",
      diagram: flow("신발 2, 가방 1", [["view 6개", "label 유지"], ["P(A₁)", "A₂·B₁·B₂"], ["평균", "positive별 −log"]]),
      takeaway: "**평균**은 log를 구한 뒤에 한다",
      narration: "P(A₁)의 세 후보마다 positive별 −log를 구해 평균한다.",
      mentions: ["P(A₁)", "평균", "positive별 −log"],
    },
    {
      label: "경계",
      title: "two-view 구성과 label 뜻이 조건이다",
      subtitle: "경계",
      diagram: flow("신발 2, 가방 1", [["view 6개", "label 유지"], ["P(A₁)", "A₂·B₁·B₂"], ["평균", "positive별 −log"], ["두 경계", "view 수·label 뜻"]]),
      takeaway: "**두 경계**가 바뀌면 식의 뜻이 바뀐다",
      narration: "평균을 내는 식은 두 경계, 곧 view 수·label 뜻에 기대고 있다.",
      mentions: ["평균", "두 경계", "view 수·label 뜻"],
    },
  ],
};
