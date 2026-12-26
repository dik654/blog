// 장면 1 overview, 장면 2 target-map, 장면 3 objective, 장면 4 boundary
import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/data-augmentation. 장 층의 '허용 변화' 칸을 확대한다. 구체물은 640×480 상품 사진 row 하나다. */
const ZOOM = { path: ["4권 만들기", "자료에서 모델", "입력 만들기", "허용 변화"], origin: { x: 66, y: 99 } } as const;

type Box = readonly [label: string, role: string];
const SLOTS = [
  { id: "s1", x: C[1], y: R[1] },
  { id: "s2", x: C[0], y: R[1] },
  { id: "s3", x: C[0], y: R[2] },
  { id: "s4", x: C[1], y: R[2] },
  { id: "s5", x: C[1], y: R[3] },
  { id: "s6", x: C[0], y: R[3] },
] as const;

/** 자료 한 행에서 시작해 상자를 하나씩 잇는다. 마지막 상자가 이번 장면의 새 요소다. */
function scene(label: string, title: string, subtitle: string, row: string, boxes: readonly Box[], takeaway: string, narration: string, mentions: readonly string[], zoom?: ShortZoom) {
  const nodes: ShortNode[] = [{ id: "row", label: "자료 한 행", role: row, x: C[0], y: R[0], tone: boxes.length ? "base" : "accent" }];
  boxes.forEach(([l, role], i) => {
    nodes.push({ id: SLOTS[i].id, label: l, role, x: SLOTS[i].x, y: SLOTS[i].y, tone: i === boxes.length - 1 ? "accent" : "base" });
  });
  const edges = boxes.map((_, i) => ({ from: i === 0 ? "row" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = edges[edges.length - 1];
  return {
    label,
    title,
    subtitle,
    diagram: { nodes, edges, pulses: last ? [{ ...last, kind: "request" as const }] : [], zoom, highlight: [last ? last.to : "row"] },
    takeaway,
    narration,
    mentions,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-augmentation",
  tag: "허용 변화",
  question: "무엇을 바꿔도 되나?",
  scenes: [
    scene("허용 범위", "사진을 뒤집으면 box도 옮긴다", "1절 · 640×480 사진", "상품 사진 한 장", [["뜻이 같은 변화", "box도 함께"]], "**뜻이 같은 변화**만 학습에 넣는다", "자료 한 행은 640×480 상품 사진과 box (80,120)–(240,360)이다. 뜻이 같은 변화라도 좌우 flip이면 box를 (400,120)–(560,360)으로 옮긴다.", ["뜻이 같은 변화"], ZOOM),
    scene("함께 바꿈", "input과 target이 같은 parameter를 쓴다", "2절 · target map", "flip 한 번", [["뜻이 같은 변화", "box도 함께"], ["같은 parameter", "x=400~560"]], "**같은 parameter**로 사진과 정답을 바꾼다", "x₁′=640−240=400이고 x₂′=640−80=560이다. 같은 parameter를 쓰지 않고 image와 box를 따로 뽑으면 정답이 어긋난 pair가 생긴다.", ["같은 parameter"], ZOOM),
    scene("평균", "파일 수가 아니라 평균을 최적화한다", "3절 · expectation", "step마다 새로", [["뜻이 같은 변화", "box도 함께"], ["같은 parameter", "x=400~560"], ["허용 변화 평균", "확률 0.5 flip"]], "**허용 변화 평균**이 학습 목표다", "확률 0.5 flip이라면 loss를 변화마다 확률로 곱해 더하고 원본끼리 다시 평균한다. 허용 변화 평균이 training objective가 된다.", ["허용 변화 평균"], ZOOM),
    scene("반례", "강한 policy보다 반례 검사가 먼저다", "4절 · release gate", "반례를 넣어 봄", [["뜻이 같은 변화", "box도 함께"], ["같은 parameter", "x=400~560"], ["허용 변화 평균", "확률 0.5 flip"], ["label 반례", "먼저 실패"]], "**label 반례**가 통과하면 policy를 내지 않는다", "뜻이 바뀌는 label 반례, 어긋난 annotation, validation source를 먼저 실패시킨다. 그 뒤에야 강도와 확률을 조정한다.", ["label 반례"], ZOOM),
  ],
};
