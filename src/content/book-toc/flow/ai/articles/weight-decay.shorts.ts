// 장면 1 overview, 장면 2 sgd-equivalence, 장면 3 adamw, 장면 4 parameter-groups
import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/weight-decay. 5장 곁가지(더 읽기). 구체물은 자료 한 행이 만든 gradient로 갱신되는 weight 하나이고, 값(10·.1·.02·3)은 본문의 설명용 가정이다. */
const ZOOM = { path: ["4권 만들기", "학습 돌리기", "벌어진 오차", "Weight decay"], origin: { x: 66, y: 142 } } as const;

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
  id: "flow-wd-art",
  tag: "5.4 더 읽기",
  question: "무엇이 줄어드나?",
  scenes: [
    scene("두 경로", "weight 10에 두 몫이 걸린다", "1절 · 갱신 경로", "gradient g=3", [["weight 10", "η=.1, λ=.02"]], "**weight 10**은 task와 축소를 함께 받는다", "자료 한 행이 만든 gradient 3과 축소 0.02가 weight 10에 따로 걸린다.", ["weight 10"], ZOOM),
    scene("같은 식", "SGD에서는 9.68에 함께 닿는다", "2절 · L2와 축소", "gradient g=3", [["weight 10", "η=.1, λ=.02"], ["w=9.68", ".998×10−.3"]], "**w=9.68**은 두 계산이 같다", "자료 한 행의 gradient를 쓰는 plain SGD에서는 L2 penalty를 더해도, 먼저 줄여도 w=9.68이다.", ["w=9.68"], ZOOM),
    scene("분리", "AdamW는 축소를 밖에 둔다", "3절 · moment 밖", "task만 moment", [["weight 10", "η=.1, λ=.02"], ["w=9.68", ".998×10−.3"], ["shrink 0.02", "ηλw 직접"]], "**shrink 0.02**는 moment를 거치지 않는다", "자료 한 행의 gradient만 Adam의 moment에 들어가고, shrink 0.02는 moment를 거치지 않은 채 weight에서 직접 빠진다.", ["shrink 0.02"], ZOOM),
    scene("명단", "모든 parameter는 한 명단에만", "4절 · 빠짐 없이", "갱신 대상", [["weight 10", "η=.1, λ=.02"], ["w=9.68", ".998×10−.3"], ["shrink 0.02", "ηλw 직접"], ["두 group", "합은 전체"]], "**두 group**은 겹치지도 빠지지도 않는다", "자료 한 행의 gradient를 받는 parameter는 decay와 no-decay 두 group 중 정확히 한 곳에 속해야 한다.", ["두 group"], ZOOM),
  ],
};
