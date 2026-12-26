import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/dropout-regularization의 절 머리 흐름 그림. 구체물은 글 머리 그림과 같은 자료 한 행이고, 숫자는 해당 절 본문의 값이다. */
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

export const DROP_MODE: ShortExplainerSpec = {
  id: "drop-mode",
  tag: "3절 두 모드",
  question: "누가 mask를 뽑나?",
  scenes: [
    scene("train", "train에서는 매번 새로 뽑는다", "3절 · 학습 때", "h=2", [["train()", "mask 새로 뽑음"]], "**train()**은 forward마다 mask를 뽑는다", "자료 한 행의 h=2는 train()에서 forward마다 새 mask를 만나 0 또는 8/3이 된다.", ["train()"]),
    scene("eval", "eval에서는 mask를 뽑지 않는다", "3절 · 평가 때", "평가 입력", [["train()", "mask 새로 뽑음"], ["eval()", "mask 없이 2"]], "**eval()**은 모든 경로를 그대로 쓴다", "자료 한 행을 평가하면 eval()은 mask 없이 2를 그대로 내보낸다.", ["eval()"]),
    scene("MC", "일부러 켜는 MC dropout은 따로", "3절 · 별도 절차", "추론 입력", [["train()", "mask 새로 뽑음"], ["eval()", "mask 없이 2"], ["MC dropout", "여러 번 모음"]], "**MC dropout**은 횟수와 합치는 법을 적는다", "자료 한 행을 추론하며 일부러 mask를 켜는 MC dropout은 표본 수, 합치는 방식, 보정을 명시한 별도 절차다.", ["MC dropout"]),
  ],
};
