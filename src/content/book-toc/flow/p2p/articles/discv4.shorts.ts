// 장면 1 overview, 장면 2 wire, 장면 3 handshake, 장면 4 findnode, 장면 5 enr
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
    zoom: { path: ["1권 발견과 연결", "주소 확인", "discv4"], origin: { x: 222, y: 25 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "pn-vfour",
  tag: "discv4",
  question: "주소 하나로 누굴 찾을까?",
  scenes: [
    {
      label: "출발",
      title: "Alice가 아는 곳은 Bob뿐이다",
      subtitle: "연결 후보를 찾는 예시",
      diagram: trace(
        ["파일 한 조각", "연락처 찾기"], ["Alice", "첫 문의"],
        ["Bob", "UDP 주소"], ["목표 K", "가까운 후보"]),
      takeaway: "**Bob**에게 목표 K에 가까운 연락처를 묻는다",
      narration: "Alice가 아는 주소는 Bob 하나다. 주소를 확인한 뒤 목표 K에 가까운 연락처를 받을 수 있다.",
      mentions: ["Alice", "Bob", "목표 K"],
    },
    {
      label: "길이",
      title: "한 패킷에 데이터가 얼마나 들어갈까?",
      subtitle: "패킷 상한 1280바이트",
      diagram: trace(
        ["파일 한 조각", "패킷 확인"], ["해시", "32바이트"],
        ["서명", "65바이트"], ["종류", "1바이트"],
        ["고정 부분", "98바이트"], ["데이터", "최대 1182"]),
      takeaway: "**고정 부분**이 98바이트여서 최대 1182바이트가 남는다",
      narration: "해시와 서명, 종류 표시의 크기를 더하면 98바이트다. 1280에서 빼면 데이터는 최대 1182바이트다.",
      mentions: ["해시", "서명", "고정 부분"],
    },
    {
      label: "왕복",
      title: "양쪽에서 보낸 질문이 다르다",
      subtitle: "최근 12시간 기록 확인",
      diagram: trace(
        ["파일 한 조각", "응답 확인"], ["Alice", "PING H_A"],
        ["Bob", "PONG H_A"], ["Bob의 질문", "PING H_B"],
        ["Alice의 답", "PONG H_B"], ["양방향 확인", "주소별 기록"]),
      takeaway: "**H_A**와 H_B는 서로 다른 요청을 가리킨다",
      narration: "Alice는 Bob이 돌려준 H_A로 응답을 확인한다. Bob은 반대로 Alice의 답에서 H_B를 확인한다.",
      mentions: ["Alice", "Bob", "H_A", "H_B"],
    },
    {
      label: "분할",
      title: "두 패킷에 몇 개씩 들어갈까?",
      subtitle: "Geth v1.17.8",
      diagram: trace(
        ["파일 한 조각", "연락처 수신"], ["Bob", "16개 선택"],
        ["첫 패킷", "12개"], ["둘째 패킷", "4개"],
        ["받은 수", "16개"], ["유효한 수", "따로 계산"]),
      takeaway: "연락처 16개가 **12개와 4개**로 나뉜다",
      narration: "Bob이 첫 패킷에 12개, 둘째 패킷에 4개를 보낸다. 받은 수와 유효한 수는 따로 센다.",
      mentions: ["첫 패킷", "둘째 패킷", "받은 수"],
    },
    {
      label: "갱신",
      title: "후보 C가 새 기록을 알린다",
      subtitle: "저장해 둔 번호는 7",
      diagram: trace(
        ["파일 한 조각", "주소 갱신"], ["후보 C", "7에서 8로"],
        ["응답 토큰", "H_R 대조"], ["새 기록", "서명과 ID"],
        ["주소 확인", "전달 규칙"], ["연결 후보", "접속은 별도"]),
      takeaway: "번호 **8**은 새 기록을 요청할 신호다",
      narration: "후보 C가 8을 알리면 새 기록을 요청한다. 응답 토큰과 서명, ID와 주소를 확인한 뒤 연결 후보로 넘긴다.",
      mentions: ["후보 C", "새 기록", "응답 토큰"],
    },
  ],
};
