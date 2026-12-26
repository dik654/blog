/** ai/claw-telemetry의 session-tracer 절 머리 흐름 그림. overview와 usage 절은 기존 그림이 절 머리에 있다. */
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

export const TELEM_TRACE: ShortExplainerSpec = {
  id: "telem-trace",
  tag: "Session trace",
  question: "실패를 어떻게 되짚나?",
  scenes: [
    {
      label: "생성",
      title: "만들 때 ID와 parent를 함께 정한다",
      subtitle: "나중에 문자열로 맞추지 않음",
      diagram: chain([["turn-12", "요청 하나"], ["span 시작", "parent 확정"]]),
      takeaway: "**span 시작** 때 parent를 정한다",
      narration: "turn-12에서 호출이 생길 때 trace ID와 span ID를 함께 넘기고, span 시작 때 parent와 operation을 확정한다.",
      mentions: ["turn-12", "span 시작"],
    },
    {
      label: "종료",
      title: "status와 duration은 한 번만 적는다",
      subtitle: "취소·panic 경로도 포함",
      diagram: chain([["turn-12", "요청 하나"], ["span 시작", "parent 확정"], ["span 종료", "status 한 번"]]),
      takeaway: "**span 종료**는 어느 경로에서도 빠지지 않는다",
      narration: "span 종료 때 status와 duration을 한 번만 적는다. 취소나 panic에서도 빠지지 않게 guard를 둔다.",
      mentions: ["span 종료"],
    },
    {
      label: "내보냄",
      title: "고유 값은 trace에, 분포는 metric에",
      subtitle: "sampling과 bounded queue",
      diagram: chain([["turn-12", "요청 하나"], ["span 시작", "parent 확정"], ["span 종료", "status 한 번"], ["bounded 큐", "넘치면 drop"]]),
      takeaway: "**bounded 큐**에서 버린 수도 남긴다",
      narration: "끝난 span은 bounded 큐를 거쳐 나간다. 가득 차면 버리고, 버린 수를 남겨야 관측하지 못한 것과 오류가 없었던 것이 구분된다.",
      mentions: ["bounded 큐"],
    },
  ],
};
