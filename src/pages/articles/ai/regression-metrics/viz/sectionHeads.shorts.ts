import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/regression-metrics의 절 머리 흐름 그림. 절 안 기존 그림이 절 전체를 보이지 않는 절에만 둔다. 숫자는 해당 절 본문의 가정 값이다. */
const SLOTS = [
  { id: "a", x: C[0], y: R[0] },
  { id: "b", x: C[0], y: R[2] },
  { id: "c", x: C[1], y: R[2] },
  { id: "d", x: C[1], y: R[0] },
] as const;

type Box = readonly [label: string, role: string];
type Step = readonly [label: string, title: string, subtitle: string, takeaway: string, narration: string];

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();

/** 장면마다 상자 하나가 더 붙는다. 첫 장면은 두 상자, 마지막 장면은 네 상자다. */
function chain(boxes: readonly Box[], steps: readonly Step[]) {
  return steps.map(([label, title, subtitle, takeaway, narration], k) => {
    const nodes: ShortNode[] = boxes.slice(0, k + 2).map(([name, role], i) => ({ ...SLOTS[i], label: name, role, tone: i === k + 1 ? "accent" : "base" }));
    const edges = nodes.slice(1).map((node, i) => ({ from: SLOTS[i].id, to: node.id }));
    const text = norm(takeaway + narration);
    return {
      label,
      title,
      subtitle,
      diagram: { nodes, edges, pulses: [{ ...edges[edges.length - 1], kind: "payload" as const }], highlight: [SLOTS[k + 1].id] },
      takeaway,
      narration,
      mentions: nodes.map((node) => node.label).filter((name) => text.includes(norm(name))),
    };
  });
}

export const RG_INTERVAL: ShortExplainerSpec = {
  id: "rgh-interval",
  tag: "4절 예측 구간",
  question: "어느 구간이 나을까?",
  scenes: chain(
    [["구간 후보", "[0,30]·[0,100]"], ["포함률", "75%와 100%"], ["목표 90%", "통과 여부"], ["폭 비교", "30분과 100분"]],
    [
      ["포함", "실제값이 구간에 드는 비율을 센다", "네 건 중 몇 건", "**구간 후보**마다 **포함률**을 센다", "구간 후보 두 개에서 포함률은 각각 3/4과 4/4다."],
      ["목표", "정해 둔 목표를 넘는지 먼저 본다", "결과 전에 정한 값", "**목표 90%**는 [0,100]만 넘는다", "포함률을 목표 90%와 견주면 네 건에서는 넓은 후보만 통과한다."],
      ["폭", "통과한 후보끼리 폭을 견준다", "표본은 네 건뿐", "**폭 비교**는 목표 90% 통과 다음이다", "목표 90%를 넘은 후보 사이에서만 폭 비교를 한다. 네 건으로 90%를 보장하지는 못한다."],
    ],
  ),
};
