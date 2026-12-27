// 장면 1 overview, 장면 2 expected-cost, 장면 3 capacity-policy, 장면 4 release-receipt
import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/cost-sensitive-thresholding. 1장 data-features의 곁가지이며 imbalanced-data에서 갈라진다. 구체물은 fraud 후보 하나이다. */
const ZOOM = { path: ["4권 만들기", "입력 만들기", "드문 양성", "행동 기준"], origin: { x: 66, y: 173 } } as const;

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
  id: "flow-thresh-art",
  tag: "1.4 더 읽기",
  question: "어디서 알릴까?",
  scenes: [
    scene("행동", "score를 행동으로 바꾸는 정책", "1절 · 1,000건", "거래 후보", [["임계 정책", "비용과 용량"]], "**임계 정책**은 모델 밖에 있다", "자료 한 행의 확률을 알림으로 바꾸는 것은 비용과 처리 용량을 담은 임계 정책이다.", ["임계 정책"], ZOOM),
    scene("교차점", "두 행동의 비용이 같은 곳", "2절 · FP 1·FN 9", "거래 후보", [["임계 정책", "비용과 용량"], ["교차점 .1", "1/(1+9)"]], "**교차점 .1**은 비용만의 답이다", "자료 한 행의 FP 비용 1과 FN 비용 9에서 두 행동의 기대비용은 교차점 .1에서 같다.", ["교차점 .1"], ZOOM),
    scene("두 검사", "용량과 recall을 먼저 거른다", "3절 · 200건", "거래 후보", [["임계 정책", "비용과 용량"], ["교차점 .1", "1/(1+9)"], ["두 검사", "200건·.90"]], "**두 검사**를 통과해야 고른다", "자료 한 행이 속한 window에서 하루 200건과 recall .90의 두 검사를 통과한 후보 중 비용 최소를 고른다.", ["두 검사"], ZOOM),
    scene("release", "임계값 변경은 따로 승인한다", "4절 · receipt", "거래 후보", [["임계 정책", "비용과 용량"], ["교차점 .1", "1/(1+9)"], ["두 검사", "200건·.90"], ["따로 승인", "receipt"]], "**따로 승인**해야 되돌린다", "자료 한 행의 판정 기준을 바꾸는 것은 model 변경과 별개라 receipt를 남기고 따로 승인한다.", ["따로 승인"], ZOOM),
  ],
};
