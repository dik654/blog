import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortNode, type ShortZoom } from "../../../../components/viz/short-explainer-types.ts";

type Step = { label: string; before: string; after: string; payload?: true };
type Comparison = readonly [axis: string, left: string, leftValue: string, right: string, rightValue: string];

/**
 * 분홍 원은 조각을 받기 위한 요청과 제어 신호, 하늘색 네모는 돌아온 데이터를 나타낸다.
 * 각 칸은 통신을 시작할 때의 조건에서 처리 결과로 바뀐다. 앞선 결과는 그대로 남긴다.
 * 칸의 중심은 차례로 (222,25), (222,99), (66,99)다. 아래 층은 그 자리에서 열린다.
 */
export function pieceDiagram(steps: readonly [Step, Step, Step?], zoom?: ShortZoom) {
  const slots = [
    { id: "first", x: C[1], y: R[0] },
    { id: "second", x: C[1], y: R[1] },
    { id: "third", x: C[0], y: R[1] },
  ] as const;
  return (step: number, state: string, comparison: Comparison): ShortDiagram => {
    const nodes: ShortNode[] = [
      { id: "state", x: C[0], y: R[0], label: "파일 한 조각", role: state, tone: "accent" },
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
    const row = R[2];
    nodes.push(
      { id: "left", x: C[0], y: row, label: left, role: leftValue, tone: "store" },
      { id: "right", x: C[1], y: row, label: right, role: rightValue, tone: "store" },
    );
    return {
      nodes,
      marks: [{ x: 144, y: row - 14, text: axis }],
      edges,
      pulses: step ? [{ from: nodes[step - 1].id, to: nodes[step].id, kind: steps[step - 1]?.payload ? "payload" : "request" }] : [],
      highlight: [nodes[step].id],
      zoom,
    };
  };
}
