// 장면 1 overview, 장면 2 geometry, 장면 3 margin, 장면 4 mining, 장면 5 return-map
/** 글 머리 큰 그림: ai/triplet-metric-learning. 10장 대조 학습 글의 곁가지다. 구체물은 기준 사진(SKU-42 정면 사진 A₁)이고 거리는 본문의 설명용 가정이다. */
import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM: ShortZoom = { path: ["4권 만들기", "임베딩 검색", "대조 학습", "삼중 손실"], origin: { x: 66, y: 80 } };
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
  const nodes: ShortNode[] = [{ id: "start", label: "기준 사진", role, x: C[0], y: R[0], tone: on < 0 ? "accent" : "base" }];
  boxes.forEach(([label, r], i) => nodes.push({ id: SLOTS[i].id, label, role: r, x: SLOTS[i].x, y: SLOTS[i].y, tone: i === on ? "accent" : "base" }));
  const edges = boxes.map((_, i) => ({ from: i === 0 ? "start" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const active = on >= 0 ? edges[on] : undefined;
  return { nodes, edges, pulses: active ? [{ ...active, kind: "request" as const }] : [], highlight: [active ? active.to : "start"], zoom: ZOOM };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-triplet-art",
  tag: "10.2 더 읽기",
  question: "얼마나 더 멀어야 할까?",
  scenes: [
    {
      label: "세 장",
      title: "A₁에서 두 거리를 잰다",
      subtitle: "1절 · anchor와 두 후보",
      diagram: flow("SKU-42 정면", [["A₂와 D₁", "d² 0.4와 0.5"]]),
      takeaway: "**A₂와 D₁**의 거리를 견준다",
      narration: "SKU-42 정면을 찍은 사진을 기준 사진으로 삼는다. 여기서 A₂와 D₁까지 거리를 재면 d² 0.4와 0.5가 나온다.",
      mentions: ["SKU-42 정면", "A₂와 D₁", "d² 0.4와 0.5"],
    },
    {
      label: "거리",
      title: "cosine 0.8은 squared distance 0.4다",
      subtitle: "2절 · unit embedding",
      diagram: flow("SKU-42 정면", [["A₂와 D₁", "d² 0.4와 0.5"], ["unit 벡터", "cos 0.8→0.4"]]),
      takeaway: "**unit 벡터**라서 바꿔 쓸 수 있다",
      narration: "SKU-42 정면과 A₂를 unit 벡터로 맞추면 cos 0.8→0.4, 곧 squared distance 0.4로 바뀐다.",
      mentions: ["SKU-42 정면", "unit 벡터", "cos 0.8→0.4"],
    },
    {
      label: "margin",
      title: "부족한 0.1이 loss로 남는다",
      subtitle: "3절 · hinge",
      diagram: flow("SKU-42 정면", [["A₂와 D₁", "d² 0.4와 0.5"], ["unit 벡터", "cos 0.8→0.4"], ["margin 0.2", "loss 0.1"]]),
      takeaway: "**margin 0.2**를 못 채운 만큼이 loss다",
      narration: "D₁은 A₂보다 0.1 멀 뿐이라 margin 0.2에 모자라고, loss 0.1이 남는다.",
      mentions: ["margin 0.2", "loss 0.1"],
    },
    {
      label: "mining",
      title: "같은 상품 B₁을 먼저 뺀다",
      subtitle: "4절 · 후보 고르기",
      diagram: flow("SKU-42 정면", [["A₂와 D₁", "d² 0.4와 0.5"], ["unit 벡터", "cos 0.8→0.4"], ["margin 0.2", "loss 0.1"], ["관계 필터", "B₁ 제외"], ["semi-hard", "D₁ 선택"]]),
      takeaway: "**semi-hard**는 거리보다 관계를 먼저 본다",
      narration: "가장 가까운 B₁은 같은 SKU-42라서 관계 필터에서 B₁ 제외로 빠지고, 남은 것 가운데 semi-hard인 D₁ 선택이 된다.",
      mentions: ["관계 필터", "B₁ 제외", "semi-hard", "D₁ 선택"],
    },
    {
      label: "함께",
      title: "거리 조건과 선택 조건을 함께 본다",
      subtitle: "5절 · 지도에 놓기",
      diagram: flow("SKU-42 정면", [["A₂와 D₁", "d² 0.4와 0.5"], ["unit 벡터", "cos 0.8→0.4"], ["margin 0.2", "loss 0.1"], ["관계 필터", "B₁ 제외"], ["semi-hard", "D₁ 선택"], ["두 조건", "거리와 선택"]]),
      takeaway: "**두 조건**이 있어야 계산의 뜻이 산다",
      narration: "SKU-42 정면의 triplet은 상대 거리와 후보 선택이라는 두 조건을 함께 본다.",
      mentions: ["SKU-42 정면", "두 조건"],
    },
  ],
};
