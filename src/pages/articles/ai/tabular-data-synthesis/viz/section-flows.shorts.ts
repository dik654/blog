import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/tabular-data-synthesis의 절 머리 흐름 그림. 구체물은 글 머리 그림과 같은 자료 한 행이고, 숫자는 해당 절 본문의 값이다. */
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

export const TAB_AUDIT: ShortExplainerSpec = {
  id: "tabsyn-audit",
  tag: "4절 감사",
  question: "무엇을 따로 보나?",
  scenes: [
    scene("통과율", "형식과 관계를 통과한 비율을 본다", "schema·관계", "합성 row", [["통과율", "형식·관계"]], "**통과율**은 첫 검사일 뿐이다", "자료 한 행의 합성본은 schema와 relational 통과율을 먼저 확인한다.", ["통과율"]),
    scene("유용성", "학습에 도움이 되는지 잰다", "downstream", "합성 row", [["통과율", "형식·관계"], ["유용성", "downstream"]], "**유용성**만으로 release하지 않는다", "자료 한 행의 합성본을 학습에 썼을 때 downstream metric과 subgroup 분포로 유용성을 잰다.", ["유용성"]),
    scene("노출", "실제 사람이 드러나는지 본다", "복제·membership", "합성 row", [["통과율", "형식·관계"], ["유용성", "downstream"], ["정보 노출", "복제·거리"]], "**정보 노출**은 따로 검사한다", "자료 한 행의 합성본이 실제 row와 너무 가까운지 nearest-real 거리, exact duplicate, membership attack으로 정보 노출을 본다.", ["정보 노출"]),
    scene("분리", "두 결과를 평균으로 합치지 않는다", "별도 gate", "합성 row", [["통과율", "형식·관계"], ["유용성", "downstream"], ["정보 노출", "복제·거리"], ["따로 gate", "평균 금지"]], "**따로 gate**를 두어야 안전하다", "자료 한 행의 유용성과 노출 위험은 따로 gate를 두고, 높은 utility로 privacy 실패를 덮지 않는다.", ["따로 gate"]),
  ],
};
