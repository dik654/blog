import type { ShortDiagram, ShortNode, ShortScene, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

export { headScenes } from "./adapt-head-flow-bd14-15.ts";

// 4권 19~21장 글 머리 큰 그림의 굽는 길. 0번 자리는 장 그림에서 이어받는 주인공 ‘지연 주문’(SO-1042/2)이다.
const PATH = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

export interface OntoStep {
  /** 새 상자(길의 다음 자리) */
  add?: readonly [string, string];
  /** 이미 있는 상자(자리 번호)의 이름·역할 바꾸기 */
  set?: Readonly<Record<number, readonly [string, string]>>;
  label: string;
  title: string;
  subtitle: string;
  takeaway: string;
  narration: string;
  mentions: readonly string[];
  textOnly?: readonly string[];
  /** 상자가 첫 줄에만 있는 장면의 무대 가운데 메모(최대 두 줄) */
  notes?: readonly string[];
}

export function ontoScenes(zoom: ShortZoom, steps: readonly OntoStep[]): ShortScene[] {
  const boxes: [string, string][] = [["지연 주문", "SO-1042/2"]];
  return steps.map((step) => {
    if (step.add) boxes.push([step.add[0], step.add[1]]);
    let active = boxes.length - 1;
    for (const [key, value] of Object.entries(step.set ?? {})) {
      boxes[Number(key)] = [value[0], value[1]];
      if (!step.add) active = Number(key);
    }
    const nodes = boxes.map(([label, role], i): ShortNode => ({
      id: "s" + i,
      label,
      role,
      x: C[PATH[i][0]],
      y: R[PATH[i][1]],
      tone: i === active ? "accent" : "base",
    }));
    const diagram: ShortDiagram = {
      nodes,
      edges: nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id })),
      pulses: active > 0 ? [{ from: "s" + (active - 1), to: "s" + active, kind: "request" }] : [],
      highlight: ["s" + active],
      zoom,
      ...(step.notes ? { marks: step.notes.map((text, i) => ({ x: 144, y: 108 + i * 28, text, anchor: "middle" as const, tone: "muted" as const })) } : {}),
    };
    return {
      label: step.label,
      title: step.title,
      subtitle: step.subtitle,
      diagram,
      takeaway: step.takeaway,
      narration: step.narration,
      mentions: step.mentions,
      ...(step.textOnly ? { textOnly: step.textOnly } : {}),
    };
  });
}
