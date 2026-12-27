import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortNode, type ShortZoom } from "../../../../components/viz/short-explainer-types.ts";

type Step = { label: string; before: string; after: string };
type Comparison = readonly [axis: string, left: string, leftValue: string, right: string, rightValue: string];

/**
 * 거래 한 건이 출발점이다. 분홍 원이 다음 칸에 닿으면 그 칸에 적힌
 * 단서가 검토 결과로 바뀐다. 앞서 확인한 결과와 경로는 남겨 비교할 수 있게 한다.
 * 칸의 중심은 차례로 (222,25), (222,99), (66,99), (66,173), (222,173)이다. 아래 층은 그 자리에서 열린다.
 */
export function tradeDiagram(steps: readonly [Step, Step, Step?, Step?, Step?], zoom?: ShortZoom) {
  const slots = [
    { id: "first", x: C[1], y: R[0] },
    { id: "second", x: C[1], y: R[1] },
    { id: "third", x: C[0], y: R[1] },
    { id: "fourth", x: C[0], y: R[2] },
    { id: "fifth", x: C[1], y: R[2] },
  ] as const;
  return (step: number, state: string, comparison: Comparison): ShortDiagram => {
    const nodes: ShortNode[] = [
      { id: "state", x: C[0], y: R[0], label: "거래 한 건", role: state, tone: "accent" },
    ];
    for (const [i, item] of steps.entries()) {
      if (!item) continue;
      nodes.push({
        ...slots[i],
        label: item.label,
        role: step > i ? item.after : item.before,
        tone: step === i + 1 ? "accent" : step > i ? "base" : "muted",
      });
    }
    const edges = nodes.slice(1, step + 1).map((to, i) => ({
      from: nodes[i].id,
      to: to.id,
      dashed: i + 1 < step,
    }));
    // 맨 아래 두 칸은 이동 경로와 따로 읽는 비교다. 같은 질문에 답하는 두 값을 나란히 둔다.
    const [axis, left, leftValue, right, rightValue] = comparison;
    const row = steps.length > 3 ? R[3] : R[2];
    nodes.push(
      { id: "left", x: C[0], y: row, label: left, role: leftValue, tone: "store" },
      { id: "right", x: C[1], y: row, label: right, role: rightValue, tone: "store" },
    );
    return {
      nodes,
      marks: [{ x: 144, y: row - 14, text: axis }],
      edges,
      pulses: step ? [{ from: nodes[step - 1].id, to: nodes[step].id, kind: "request" }] : [],
      highlight: [nodes[step].id],
      zoom,
    };
  };
}
