import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/imbalanced-data의 절 머리 흐름 그림. 구체물은 글 머리 그림과 같은 자료 한 행이고, 숫자는 해당 절 본문의 값이다. */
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

export const IM_BASELINE: ShortExplainerSpec = {
  id: "im-baseline",
  tag: "2절 baseline",
  question: "95%는 잘한 것일까?",
  scenes: [
    scene("비율", "positive는 1,000명 중 50명이다", "비율부터 센다", "1,000명 중 한 명", [["positive 비율", "50/1,000=5%"]], "**positive 비율**이 출발점이다", "1,000명 가운데 positive가 50명이면 positive 비율은 5%다. 자료 한 행을 평가하기 전에 이 값부터 센다.", ["positive 비율"]),
    scene("전부 음성", "모두 negative라고만 답한다", "아무것도 배우지 않은 답", "negative로 답", [["positive 비율", "50/1,000=5%"], ["전부 음성 답", "950명 적중"]], "**전부 음성 답**도 950명을 맞힌다", "전부 음성 답은 negative 950명을 맞힌다. 분모가 1,000명이므로 accuracy는 95%가 된다.", ["전부 음성 답"]),
    scene("recall", "그런데 positive는 하나도 못 찾는다", "분모가 다른 지표", "positive 0명 발견", [["positive 비율", "50/1,000=5%"], ["전부 음성 답", "950명 적중"], ["recall 값", "0/50 = 0"]], "**recall 값**은 0이다", "recall 값은 실제 positive 50명 중 찾은 비율이라 0이다. 95%는 model 성능이 아니라 class 비율만으로 얻는 baseline이다.", ["recall 값"]),
  ],
};
