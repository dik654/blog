import type { ShortDiagram, ShortNode, ShortZoom } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];

/** 분홍 원은 선택할 때 드는 비용과 돌아오는 몫을 묻는 질문, 하늘색 네모는 아래에서 대조하는 값이다.
 * 위 두세 줄은 왼쪽 위부터 지그재그로 읽는다. 하위 그림은 각 칸의 중심에서 시작한다.
 * 아래 한 줄은 매 장면의 계산이나 비교다. 대안끼리 견줄 때는 방향이나 이동을 표시하지 않는다.
 */
export function choicePath(steps: readonly Cell[], zoom?: ShortZoom) {
  const cells = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2]] as const;
  const bottom = R[Math.ceil((steps.length + 1) / 2)];
  const nodeId = (i: number) => (i === 0 ? "choice" : `step${i}`);

  return (active: number, note: string, before: Cell, after: Cell, mode: "trace" | "compare" = "trace"): ShortDiagram => {
    const path: Cell[] = [["한 번의 선택", note], ...steps];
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
