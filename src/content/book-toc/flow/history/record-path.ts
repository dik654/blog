import type { ShortDiagram, ShortNode, ShortZoom } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];

/** 분홍 원은 기록 한 줄을 따라가며 던지는 질문, 하늘색 네모는 아래에서 대조하는 값이다.
 * 위 두세 줄은 왼쪽 위부터 지그재그로 읽는다. 하위 그림은 각 칸의 중심에서 시작한다.
 * 아래 한 줄은 매 장면의 사료 대조나 계산이다. 다른 지역의 사례끼리 인과로 잇지 않는다.
 */
export function recordPath(steps: readonly Cell[], zoom?: ShortZoom) {
  const cells = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2]] as const;
  const bottom = R[Math.ceil((steps.length + 1) / 2)];
  const nodeId = (i: number) => (i === 0 ? "record" : `step${i}`);

  return (active: number, note: string, before: Cell, after: Cell, mode: "trace" | "compare" = "trace"): ShortDiagram => {
    const path: Cell[] = [["기록 한 줄", note], ...steps];
    const nodes = path.map(([label, role], index): ShortNode => {
      const [col, row] = cells[index];
      return {
        id: nodeId(index), x: C[col], y: R[row], label, role,
        tone: index === active || index === 0 ? "accent" : index < active ? "base" : "muted",
      };
    });
    const link = { from: "before", to: "after" };
    const jump = active ? { from: nodeId(active - 1), to: nodeId(active) } : null;
    return {
      nodes: [
        ...nodes,
        { id: "before", x: C[0], y: bottom, label: before[0], role: before[1], tone: "base" },
        { id: "after", x: C[1], y: bottom, label: after[0], role: after[1], tone: "store" },
      ],
      edges: [
        ...steps.map((_, i) => ({ from: nodeId(i), to: nodeId(i + 1), dashed: i >= active })),
        mode === "compare" ? { ...link, dir: "none" as const } : link,
      ],
      pulses: [
        ...(jump ? [{ ...jump, kind: "request" as const }] : []),
        ...(mode === "compare" ? [] : [{ ...link, kind: "payload" as const, delay: jump ? 0.32 : 0 }]),
      ],
      highlight: [nodeId(active), "after"],
      ...(zoom ? { zoom } : {}),
    };
  };
}
