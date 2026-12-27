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
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const QUIC_PEER: ShortExplainerSpec = {
  id: "pn-lq-peer",
  tag: "상대 확인",
  question: "밥이 응답한 게 맞을까?",
  scenes: [
    {
      label: "대상",
      title: "제공자 기록에서 기대한 ID를 읽는다",
      subtitle: "주소에 상대의 ID가 있는 예",
      diagram: trace(
        ["주소", "UDP 4001"], ["기대한 ID", "밥"],
        ["연결 요청", "TLS 준비"]),
      takeaway: "**기대한 ID**는 연결 전에 정한다",
      narration: "제공자 기록의 주소에 밥의 ID가 있다. 이 값을 기대한 ID로 둔다.",
      mentions: ["주소", "기대한 ID"],
    },
    {
      label: "인증",
      title: "인증서에서 실제 상대를 확인한다",
      subtitle: "TLS 핸드셰이크를 마친 뒤",
      diagram: trace(
        ["주소", "UDP 4001"], ["기대한 ID", "밥"],
        ["인증서", "실제 ID"], ["상위 계층", "두 ID 대조"]),
      takeaway: "**상위 계층**에서 두 ID가 같아야 받아들인다",
      narration: "주소에서 얻은 기대한 ID와 인증서로 확인한 상대를 상위 계층이 대조한다. 다르면 요청한 연결로 넘기지 않는다.",
      mentions: ["기대한 ID", "인증서", "상위 계층"],
    },
    {
      label: "요청",
      title: "스트림 위에서 보고서를 요청한다",
      subtitle: "양쪽이 지원하는 규칙에 합의한다",
      diagram: trace(
        ["상위 계층", "밥 확인"], ["양방향 통로", "열기"],
        ["응용 규칙", "합의"], ["보고서 요청", "제한 시간"],
        ["CID A", "내용 확인"]),
      takeaway: "**CID A**와 대조해야 블록까지 확인한 셈이다",
      narration: "양방향 통로에서 응용 규칙을 합의한 뒤 보고서 요청을 보낸다. 시간 안에 받은 블록을 CID A와 대조한다.",
      mentions: ["양방향 통로", "응용 규칙", "보고서 요청", "CID A"],
    },
  ],
};
