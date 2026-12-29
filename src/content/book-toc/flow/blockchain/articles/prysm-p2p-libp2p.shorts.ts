// 장면 1 overview, 장면 2 peer-discovery, 장면 3 connection-gating, 장면 4 peer-scoring
// N42는 본문이 설명용으로 둔 후보다.
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

type Box = readonly [label: string, role: string, column: 0 | 1, row: 0 | 1 | 2 | 3, from?: number];

// 첫 상자는 장 흐름 그림의 입력 "후보 목록"이다. 모든 장면에서 같은 자리와 색을 지킨다.
function view(boxes: readonly Box[]): ShortDiagram {
  const all: Box[] = [["후보 목록", "N42", 0, 0], ...boxes];
  const nodes: ShortNode[] = all.map(([label, role, column, row], i) => ({
    id: "n" + i, label, role, x: C[column], y: R[row], tone: i === 0 ? "accent" : "base",
  }));
  const edges = all.flatMap(([, , , , from], i) => (from === undefined ? [] : [{ from: "n" + from, to: "n" + i }]));
  return {
    zoom: { path: ["4권 합의 노드", "3부 저장과 조회", "5장 동기화"], origin: { x: 222, y: 25 } },
    nodes, edges,
    pulses: edges.map((edge, i) => ({ ...edge, kind: "payload" as const, delay: i * 0.18 })),
    highlight: ["n" + (all.length - 1)],
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc136",
  tag: "이웃 연결",
  question: "찾은 주소는 언제 이웃이 될까?",
  scenes: [
    {
      label: "전체",
      title: "후보 가운데 통과한 상대만 이웃이 된다",
      subtitle: "후보 목록 → 연결한 이웃",
      diagram: view([["차례 검사", "주소·신원·체인", 1, 0, 0], ["연결한 이웃", "Connected", 1, 1, 1]]),
      takeaway: "**연결한 이웃**은 검사를 차례로 통과한 상대다",
      narration: "후보 목록의 N42는 주소, 신원, 체인 상태를 차례로 검사받은 뒤에야 연결한 이웃이 된다.",
      mentions: ["후보 목록", "N42", "연결한 이웃"],
    },
    {
      label: "후보 거르기",
      title: "걸러서 남은 주소를 기억한다",
      subtitle: "Discv5 → peer store",
      diagram: view([["후보 필터", "filterPeer", 1, 0, 0], ["peer store", "아직 연결 전", 1, 1, 1]]),
      takeaway: "**peer store**에 넣어도 아직 연결한 것은 아니다",
      narration: "Discv5에서 찾은 주소를 후보 필터가 거른다. 남은 후보는 peer store에 기억해 둘 뿐이다.",
      mentions: ["후보 필터", "peer store"],
    },
    {
      label: "연결",
      title: "신원을 확인하고 체인도 맞춰 본다",
      subtitle: "libp2p 연결 → Status",
      diagram: view([["신원 확인", "PeerId", 1, 0, 0], ["Status", "fork·checkpoint", 1, 1, 1], ["연결한 이웃", "Connected", 0, 1, 2]]),
      takeaway: "**Status**까지 맞아야 Connected가 된다",
      narration: "libp2p 연결에서 신원 확인을 마치면 Status로 fork와 finalized checkpoint를 대조한다. 먼저 건 쪽에 따라 묻는 순서가 다르다.",
      mentions: ["신원 확인", "Status", "Connected"],
    },
    {
      label: "평가",
      title: "이웃이 된 뒤에도 행동을 본다",
      subtitle: "행동 기록 → 유지·퇴출",
      diagram: view([["연결한 이웃", "Connected", 1, 0, 0], ["점수 합계", "네 하위 점수", 0, 1, 1], ["bad 판정", "따로 확인", 1, 1, 1]]),
      takeaway: "**bad 판정**은 점수 합계와 따로 확인한다",
      narration: "연결한 이웃의 행동은 점수 합계에 쌓인다. 치명적인 오류는 bad 판정이 따로 확인한다.",
      mentions: ["연결한 이웃", "점수 합계", "bad 판정"],
    },
  ],
};
