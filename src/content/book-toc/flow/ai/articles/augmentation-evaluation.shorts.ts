// 장면 1 overview, 장면 2 clean-robust, 장면 3 tta, 장면 4 release
import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/augmentation-evaluation. 1장 data-features의 곁가지이며 data-augmentation에서 갈라진다. 구체물은 검증 사진 한 장이다. */
const ZOOM = { path: ["4권 만들기", "입력 만들기", "허용 변화", "정책 평가"], origin: { x: 66, y: 99 } } as const;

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
  const nodes: ShortNode[] = [{ id: "row", label: "자료 한 행", role: row, x: C[0], y: R[0], tone: "base" }];
  boxes.forEach(([l, role], i) => {
    nodes.push({ id: SLOTS[i].id, label: l, role, x: SLOTS[i].x, y: SLOTS[i].y, tone: i === boxes.length - 1 ? "accent" : "base" });
  });
  const edges = boxes.map((_, i) => ({ from: i === 0 ? "row" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = edges[edges.length - 1];
  return {
    label,
    title,
    subtitle,
    diagram: { nodes, edges, pulses: [{ ...last, kind: "request" as const }], zoom, highlight: [last.to] },
    takeaway,
    narration,
    mentions,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-augeval-art",
  tag: "1.3 더 읽기",
  question: "배포해도 되나?",
  scenes: [
    scene("고정", "평가는 고정한 policy에서 시작한다", "1절 · 후보 A", "검증 사진", [["고정 policy", "seed 17"]], "**고정 policy**여야 비교된다", "자료 한 행에 적용할 변환을 flip·brightness·normalize와 seed까지 고정 policy 하나로 묶는다.", ["고정 policy"], ZOOM),
    scene("두 점수", "clean과 low-light는 다른 질문이다", "2절 · .86과 .71", "검증 사진", [["고정 policy", "seed 17"], ["두 점수", "clean·어둠"]], "**두 점수**를 섞지 않는다", "자료 한 행의 후보 A는 clean .86이지만 고정 low-light slice에서는 .71이다. 두 점수는 따로 보고한다.", ["두 점수"], ZOOM),
    scene("TTA", "view의 출력은 좌표를 되돌려 합친다", "3절 · inverse map", "검증 사진", [["고정 policy", "seed 17"], ["두 점수", "clean·어둠"], ["좌표 되돌림", "p95 31ms"]], "**좌표 되돌림** 뒤에 평균한다", "자료 한 행을 네 view로 추론하면 좌표 되돌림 뒤에야 평균할 수 있고, 후보 A의 p95는 12ms에서 31ms가 된다.", ["좌표 되돌림"], ZOOM),
    scene("release", "한 family씩 바꿔 배포를 정한다", "4절 · gate", "검증 사진", [["고정 policy", "seed 17"], ["두 점수", "clean·어둠"], ["좌표 되돌림", "p95 31ms"], ["release gate", "한 항목씩"]], "**release gate**는 모두 통과해야 한다", "자료 한 행의 평가 결과는 family 하나씩 바꾼 paired run으로 모아, release gate에서 slice와 latency까지 확인한다.", ["release gate"], ZOOM),
  ],
};
