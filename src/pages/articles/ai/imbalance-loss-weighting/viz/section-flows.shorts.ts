import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/imbalance-loss-weighting의 절 머리 흐름 그림. 구체물은 글 머리 그림과 같은 자료 한 행이고, 숫자는 해당 절 본문의 값이다. */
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

export const LW_NOISE: ShortExplainerSpec = {
  id: "lossw-noise",
  tag: "4절 noise",
  question: "무엇이 함께 커지나?",
  scenes: [
    scene("낮은 pt", "오표기 행은 pt가 계속 낮다", "mislabeled", "오표기 행", [["낮은 pt", "계속 남음"]], "**낮은 pt**가 어려움처럼 보인다", "자료 한 행의 label이 잘못됐다면 낮은 pt가 계속 남는다.", ["낮은 pt"]),
    scene("배점", "focal weight가 커질 수 있다", "hard로 보임", "오표기 행", [["낮은 pt", "계속 남음"], ["배점 커짐", "focal weight"]], "**배점 커짐**은 noise를 키운다", "자료 한 행의 낮은 pt 때문에 focal weight에서 배점 커짐이 일어날 수 있다.", ["배점 커짐"]),
    scene("비교", "CE·weight·focal을 한 축씩", "slice별 확인", "오표기 행", [["낮은 pt", "계속 남음"], ["배점 커짐", "focal weight"], ["한 축씩", "CE와 비교"]], "**한 축씩** 바꿔 원인을 본다", "자료 한 행들을 cleaned subset과 high-disagreement slice로 나눠 ordinary CE, class weight, focal을 한 축씩 비교한다.", ["한 축씩"]),
    scene("중복", "resampling과 겹쳐 보정되는지 센다", "노출×weight", "오표기 행", [["낮은 pt", "계속 남음"], ["배점 커짐", "focal weight"], ["한 축씩", "CE와 비교"], ["중복 보정", "노출×weight"]], "**중복 보정**까지 계산한다", "자료 한 행의 노출 횟수와 weight를 함께 켜면 exposure×weight가 중복 보정되는지 계산한다.", ["중복 보정"]),
  ],
};
