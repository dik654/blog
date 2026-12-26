import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/weight-decay의 절 머리 흐름 그림. 구체물은 글 머리 그림과 같은 자료 한 행이고, 숫자는 해당 절 본문의 값이다. */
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

export const WD_GROUPS: ShortExplainerSpec = {
  id: "wd-groups",
  tag: "4절 group 검사",
  question: "한 곳에만 있나?",
  scenes: [
    scene("두 집합", "decay와 no-decay로 나눈다", "4절 · 분류", "갱신 대상", [["decay D", "matrix weight"]], "**decay D**에만 직접 축소를 건다", "자료 한 행의 gradient를 받는 weight 행렬은 decay D에 넣어 직접 축소를 적용한다.", ["decay D"]),
    scene("제외", "bias와 norm scale은 제외 쪽에", "4절 · 예외", "갱신 대상", [["decay D", "matrix weight"], ["no-decay N", "bias·norm"]], "**no-decay N**은 recipe가 정한 제외다", "자료 한 행의 gradient를 받는 bias와 normalization scale은 recipe에 따라 no-decay N에 둔다.", ["no-decay N"]),
    scene("검사", "합치면 전체, 겹침은 없음", "4절 · 빠짐 없이", "identity 비교", [["decay D", "matrix weight"], ["no-decay N", "bias·norm"], ["검사", "∪=전체, ∩=∅"]], "**검사**는 객체 identity로 센다", "자료 한 행이 갱신하는 모든 parameter가 정확히 한 번 나오는지 객체 identity로 검사한다.", ["검사"]),
  ],
};
