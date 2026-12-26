// 장면 1 overview, 장면 2 session-tracer, 장면 3 usage
/** 글 머리 큰 그림: ai/claw-telemetry(3권 곁가지). 15장 흐름의 '결과 검증' 칸에서 갈라진다. 구체물은 session-7의 turn-12다. */
import type { ShortDiagram, ShortExplainerSpec, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["3권 에이전트", "결과 검증", "갈라짐"], origin: { x: 222, y: 25 } };
type Box = [label: string, role: string, tone?: ShortTone];
/** 상자를 차례대로 잇는 흐름. 마지막 상자가 이번 장면의 주인공이다. */
function chain(boxes: Box[], zoom?: ShortDiagram["zoom"]): ShortDiagram {
  const nodes = boxes.map(([label, role, tone], i) => ({ id: `n${i}`, label, role, x: 44, y: R[i], w: 200, tone: tone ?? (i === boxes.length - 1 ? ("accent" as const) : ("base" as const)) }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: [{ ...last, kind: "request" }], highlight: [last.to], zoom };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-claw-telem",
  tag: "관측 기록",
  question: "무슨 일이 있었나?",
  scenes: [
    {
      label: "갈라짐",
      title: "답이 아니라 실행 기록으로 확인한다",
      subtitle: "15장 결과 검증 칸에서 갈라짐",
      diagram: chain([["요청 하나", "로그인 401"], ["결과 검증", "15장 칸", "muted"], ["실행 증거", "무엇이 돌았나"]], ZOOM),
      takeaway: "**실행 증거**가 있어야 결과를 따진다",
      narration: "15장 결과 검증 칸에서 갈라지는 글이다. 로그인 401을 고치는 요청 하나가 test timeout을 냈을 때, 최종 답변이 아니라 실행 증거로 무슨 일이 있었는지 되짚는다(가정).",
      mentions: ["요청 하나", "결과 검증", "실행 증거"],
    },
    {
      label: "추적",
      title: "원인 관계를 parent-child로 남긴다",
      subtitle: "세 호출을 한 trace로",
      diagram: chain([["요청 하나", "turn-12"], ["model-1", "수정안"], ["tool-edit-1", "파일 변경"], ["test-1", "timeout"]], ZOOM),
      takeaway: "세 span을 이어야 **test-1**의 원인이 보인다",
      narration: "turn-12 안에서 model-1이 수정안을 만들고 tool-edit-1이 파일을 바꾼 뒤 test-1이 timeout된다. 이 순서를 parent 관계로 남긴다.",
      mentions: ["model-1", "tool-edit-1", "test-1"],
    },
    {
      label: "원장",
      title: "사용량과 비용을 다시 계산할 수 있게",
      subtitle: "관측·추정·청구를 분리",
      diagram: chain([["요청 하나", "같은 turn"], ["응답 usage", "관측값"], ["버전 단가", "추정 비용"], ["청구서", "최종 금액"]], ZOOM),
      takeaway: "**응답 usage**와 **청구서**는 다른 값이다",
      narration: "응답 usage를 원장에 한 번만 적고 버전 단가를 곱해 추정 비용을 낸 다음 청구서와 대조한다.",
      mentions: ["응답 usage", "버전 단가", "청구서"],
    },
  ],
};
