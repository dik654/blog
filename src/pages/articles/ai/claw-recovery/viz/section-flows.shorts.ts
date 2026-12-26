/** ai/claw-recovery의 recipes 절 머리 흐름 그림. 다른 절은 기존 그림이 절 머리에 있다. */
import type { ShortDiagram, ShortExplainerSpec, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Box = [label: string, role: string, tone?: ShortTone];
/** 상자를 차례대로 잇는 흐름. 마지막 상자가 이번 장면의 주인공이다. */
function chain(boxes: Box[], zoom?: ShortDiagram["zoom"]): ShortDiagram {
  const nodes = boxes.map(([label, role, tone], i) => ({ id: `n${i}`, label, role, x: 44, y: R[i], w: 200, tone: tone ?? (i === boxes.length - 1 ? ("accent" as const) : ("base" as const)) }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: [{ ...last, kind: "request" }], highlight: [last.to], zoom };
}

export const RECOV_RECIPE: ShortExplainerSpec = {
  id: "recov-recipe",
  tag: "Recovery recipe",
  question: "명령 목록이면 될까?",
  scenes: [
    {
      label: "전제",
      title: "이 실패가 대상인지부터 본다",
      subtitle: "evidence로 분류",
      diagram: chain([["실패 하나", "test timeout"], ["전제 확인", "대상인가"]]),
      takeaway: "**전제 확인**을 통과해야 recipe를 쓴다",
      narration: "test timeout 같은 실패 하나를 evidence로 분류하고, 현재 상태가 전제 확인을 통과할 때만 recipe를 고른다.",
      mentions: ["실패 하나", "전제 확인"],
    },
    {
      label: "보존",
      title: "바꾸기 전 상태를 남긴다",
      subtitle: "되돌릴 수 없으면 제외",
      diagram: chain([["실패 하나", "test timeout"], ["전제 확인", "대상인가"], ["checkpoint", "diff·job ID"]]),
      takeaway: "**checkpoint**가 없으면 자동 복구도 없다",
      narration: "실행 전에 diff와 branch, 외부 job ID를 checkpoint로 남긴다.",
      mentions: ["checkpoint"],
    },
    {
      label: "검증",
      title: "한 단계 실행하고 따로 확인한다",
      subtitle: "일부 적용은 새 state",
      diagram: chain([["실패 하나", "test timeout"], ["전제 확인", "대상인가"], ["checkpoint", "diff·job ID"], ["verifier", "성공 조건"]]),
      takeaway: "**verifier**가 확인해야 Recovered다",
      narration: "side effect가 가장 작은 한 단계만 실행하고 verifier가 성공 조건을 따로 확인한다. 일부만 적용되면 새 state로 기록한다.",
      mentions: ["verifier"],
    },
  ],
};
