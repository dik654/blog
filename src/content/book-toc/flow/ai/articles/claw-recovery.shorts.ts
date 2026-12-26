// 장면 1 overview, 장면 2 recipes, 장면 3 stale-branch, 장면 4 escalation
/** 글 머리 큰 그림: ai/claw-recovery(3권 곁가지). 16장 흐름의 '실패 복구' 칸에서 갈라진다. 구체물은 lane-17의 로그인 401 patch다. */
import type { ShortDiagram, ShortExplainerSpec, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["3권 에이전트", "실패 복구", "갈라짐"], origin: { x: 222, y: 25 } };
type Box = [label: string, role: string, tone?: ShortTone];
/** 상자를 차례대로 잇는 흐름. 마지막 상자가 이번 장면의 주인공이다. */
function chain(boxes: Box[], zoom?: ShortDiagram["zoom"]): ShortDiagram {
  const nodes = boxes.map(([label, role, tone], i) => ({ id: `n${i}`, label, role, x: 44, y: R[i], w: 200, tone: tone ?? (i === boxes.length - 1 ? ("accent" as const) : ("base" as const)) }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: [{ ...last, kind: "request" }], highlight: [last.to], zoom };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-claw-recov",
  tag: "자동 복구",
  question: "그냥 다시 돌릴까?",
  scenes: [
    {
      label: "갈라짐",
      title: "같은 명령 반복이 복구는 아니다",
      subtitle: "16장 실패 복구 칸에서 갈라짐",
      diagram: chain([["요청 하나", "lane-17"], ["실패 복구", "16장 칸", "muted"], ["상태 확인", "재시도 전에"]], ZOOM),
      takeaway: "**상태 확인** 없이 다시 돌리지 않는다",
      narration: "16장 실패 복구 칸에서 갈라지는 글이다. 로그인 patch를 만든 lane-17에서 test가 끝나기 전에 연결이 끊긴 요청 하나를 따라간다(가정). 먼저 상태 확인이다.",
      mentions: ["요청 하나", "실패 복구", "상태 확인", "lane-17"],
    },
    {
      label: "레시피",
      title: "전제, 보존, 실행, 검증을 묶는다",
      subtitle: "한 번에 한 단계",
      diagram: chain([["요청 하나", "lane-17"], ["checkpoint", "상태 보존"], ["한 단계", "budget 안"], ["verifier", "성공 확인"]], ZOOM),
      takeaway: "**verifier**가 통과해야 복구다",
      narration: "실패를 분류한 recipe는 checkpoint를 남기고 budget 안에서 한 단계만 실행한 뒤 verifier로 확인한다.",
      mentions: ["checkpoint", "한 단계", "verifier"],
    },
    {
      label: "branch",
      title: "오래됐다고 지우지 않는다",
      subtitle: "신호를 모아 owner가 판단",
      diagram: chain([["요청 하나", "lane-17"], ["stale 신호", "나이·뒤처짐"], ["작업 상태", "owner 확인"], ["보존 ref", "삭제 전에"]], ZOOM),
      takeaway: "**stale 신호**는 삭제 명령이 아니다",
      narration: "branch가 뒤처졌다는 stale 신호가 나오면 작업 상태와 owner를 확인하고, 정리하더라도 보존 ref를 먼저 만든다.",
      mentions: ["stale 신호", "작업 상태", "보존 ref"],
    },
    {
      label: "인계",
      title: "멈춘 이유와 선택지를 넘긴다",
      subtitle: "보냈다와 인수했다는 다름",
      diagram: chain([["요청 하나", "lane-17"], ["자동화 멈춤", "budget 소진"], ["evidence", "시도와 상태"], ["담당자", "ack 확인"]], ZOOM),
      takeaway: "**담당자**의 ack까지가 인계다",
      narration: "budget이 다하면 자동화 멈춤 상태에서 evidence를 묶어 담당자에게 보낸다. 전송됐다고 인수된 것은 아니다.",
      mentions: ["자동화 멈춤", "evidence", "담당자"],
    },
  ],
};
