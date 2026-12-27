// 장면 1 overview, 장면 2 fold-local, 장면 3 smote-geometry, 장면 4 release-boundary
import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/imbalance-resampling. 1장 data-features의 곁가지이며 imbalanced-data에서 갈라진다. 구체물은 minority 행 하나이다. */
const ZOOM = { path: ["4권 만들기", "입력 만들기", "드문 양성", "표본 노출"], origin: { x: 66, y: 173 } } as const;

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
  id: "flow-resample-art",
  tag: "1.4 더 읽기",
  question: "새 점은 어디서?",
  scenes: [
    scene("새 점", "두 점 사이에 새 점을 만든다", "1절 · λ=.25", "minority 행", [["새 점", "(3,5)"]], "**새 점**은 두 점 사이에 있다", "자료 한 행 (2,4)와 이웃 (6,8)에서 λ=.25를 쓰면 새 점 (3,5)를 만든다.", ["새 점"], ZOOM),
    scene("fold", "sampler는 split 뒤 train만 본다", "2절 · fold-local", "minority 행", [["새 점", "(3,5)"], ["split 먼저", "train만 fit"]], "**split 먼저** 해야 누출이 없다", "자료 한 행의 이웃을 고르는 sampler는 split 먼저 한 뒤 training fold 안에서만 fit한다.", ["split 먼저"], ZOOM),
    scene("선분", "방향을 줄여 seed에 더한다", "3절 · 선분", "minority 행", [["새 점", "(3,5)"], ["split 먼저", "train만 fit"], ["선분 위", "x_i + λd"]], "**선분 위**의 점이 SMOTE다", "자료 한 행의 seed에서 neighbor로 가는 방향을 λ만큼 줄여 더하면 선분 위에 점이 생긴다.", ["선분 위"], ZOOM),
    scene("release", "geometry와 lineage를 함께 본다", "4절 · 승인", "minority 행", [["새 점", "(3,5)"], ["split 먼저", "train만 fit"], ["선분 위", "x_i + λd"], ["계보 기록", "되돌림 판정"]], "**계보 기록**이 있어야 되돌린다", "자료 한 행에서 만든 synthetic 점은 split digest와 source ID 같은 계보 기록을 남기고, 못 이기면 되돌린다.", ["계보 기록"], ZOOM),
  ],
};
