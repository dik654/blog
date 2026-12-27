// 장면 1 overview, 장면 2 protocols, 장면 3 gossipsub, 장면 4 reliability
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];
const positions = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

// 왼쪽 위에서 시작해 줄마다 방향을 바꾼다. 마지막 칸에는 이번에 확인한 결과를 둔다.
function trace(...cells: Cell[]): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([label, role], i) => ({
    id: "step" + i, x: C[positions[i][0]], y: R[positions[i][1]], label, role,
    tone: i === 0 ? "accent" : i === cells.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    zoom: { path: ["1권 발견과 연결", "소식과 내용", "소식 전파"], origin: { x: 222, y: 25 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "pn-gossip",
  tag: "소식 전파",
  question: "m42는 어떻게 도착할까?",
  scenes: [
    {
      label: "전파",
      title: "소식을 두 곳씩 전해 본다",
      subtitle: "여덟 노드에서 한 번 실행한 예",
      diagram: trace(
        ["파일 한 조각", "소식 m42"], ["P0", "처음 1개"],
        ["P1·P2", "합계 3개"], ["P4", "중복 수신"],
        ["세 번째 전달", "8개가 앎"]),
      takeaway: "**P4**에 같은 소식이 두 번 올 수 있다",
      narration: "P0가 처음 소식을 전한 곳은 P1·P2다. 둘 다 P4를 골라 중복이 생긴다. 이번에는 여덟 곳이 모두 알았지만 매번 그렇지는 않다.",
      mentions: ["P0", "P1·P2", "P4"],
    },
    {
      label: "복구",
      title: "P3의 답이 늦으면 무엇을 확인할까?",
      subtitle: "서로 다른 세 가지 역할",
      diagram: trace(
        ["파일 한 조각", "연락 상태"], ["P3", "응답 지연"],
        ["SWIM", "장애 의심"], ["HyParView", "예비 연결"],
        ["Plumtree", "빠진 본문"]),
      takeaway: "**장애 의심**과 끊긴 연결의 복구는 별개다",
      narration: "SWIM은 P3의 응답 지연을 살핀다. 연결이 끊기면 HyParView가 예비 연결을 고르고 Plumtree는 빠진 본문을 복구한다.",
      mentions: ["SWIM", "HyParView", "Plumtree"],
    },
    {
      label: "요청",
      title: "P4는 본문을 어디에 물어볼까?",
      subtitle: "GossipSub에서 D=3인 예시",
      diagram: trace(
        ["파일 한 조각", "소식 m42"], ["P0", "본문 발행"],
        ["P1·P2·P3", "본문 수신"], ["P1 → P4", "IHAVE"],
        ["P4 → P1", "IWANT"], ["P4", "본문 수신"]),
      takeaway: "처음 본 **m42**라면 P4가 P1에 본문을 요청한다",
      narration: "P0가 발행한 m42를 받은 P1이 P4에 IHAVE로 알린다. P4가 IWANT로 요청하면 P1이 허용된 범위에서 답한다.",
      mentions: ["m42", "P1", "P4", "IHAVE", "IWANT"],
    },
    {
      label: "검증",
      title: "P4가 받은 본문을 바로 전해도 될까?",
      subtitle: "처음 보는 메시지인 경우",
      diagram: trace(
        ["파일 한 조각", "전달 전 검사"], ["P4", "수신"],
        ["크기와 주제", "제한 확인"], ["메시지 ID", "중복 확인"],
        ["서명과 규칙", "본문 검증"], ["검증 통과", "다음 이웃"]),
      takeaway: "**검증 통과** 후에만 다음 이웃에게 전한다",
      narration: "P4는 크기와 주제, 메시지 ID부터 확인한다. 서명과 규칙까지 확인한 뒤에야 다음 이웃에게 보낸다.",
      mentions: ["P4", "메시지 ID", "서명과 규칙"],
    },
  ],
};
