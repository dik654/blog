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

export const V4_PROOF: ShortExplainerSpec = {
  id: "pn-vproof",
  tag: "응답 경로",
  question: "누가 누구를 확인했을까?",
  scenes: [
    {
      label: "먼저",
      title: "Alice가 Bob에게 먼저 묻는다",
      subtitle: "서명과 만료 시각도 확인",
      diagram: trace(
        ["Alice", "PING H_A"], ["Bob", "PONG H_A"],
        ["확인한 주소", "Bob의 주소"]),
      takeaway: "**H_A**를 돌려받은 Alice가 Bob의 주소를 확인한다",
      narration: "Alice는 PING 해시 H_A를 보관했다. Bob이 PONG으로 같은 H_A를 돌려주면 Bob의 주소에서 응답한 것을 확인한다.",
      mentions: ["Alice", "Bob", "H_A"],
    },
    {
      label: "반대",
      title: "Bob도 Alice에게 물어본다",
      subtitle: "새 요청의 해시는 H_B",
      diagram: trace(
        ["Alice", "PING H_A"], ["Bob", "PONG H_A"],
        ["확인한 주소", "Bob의 주소"], ["반대 방향", "PING H_B"],
        ["Alice의 답", "PONG H_B"]),
      takeaway: "Bob도 **H_B**를 돌려받아야 한다",
      narration: "반대 방향의 질문에는 다른 해시 H_B가 있다. Bob은 Alice의 답이 H_B를 담고 있는지 확인한다.",
      mentions: ["반대 방향", "H_B", "Alice의 답"],
    },
    {
      label: "기한",
      title: "Bob이 최근 기록을 확인한다",
      subtitle: "최근 12시간",
      diagram: trace(
        ["Alice", "PING H_A"], ["Bob", "PONG H_A"],
        ["확인한 주소", "Bob의 주소"], ["반대 방향", "PING H_B"],
        ["Alice의 답", "PONG H_B"], ["응답 기록", "12시간 이내"]),
      takeaway: "최근 **12시간**에 유효한 PONG을 받은 쪽에만 답한다",
      narration: "Bob은 Alice의 답이 최근 12시간 안의 유효한 응답인지 확인한다. 필요한 응답 기록이 없으면 큰 답을 보내지 않는다.",
      mentions: ["Bob", "Alice의 답", "응답 기록"],
    },
  ],
};

export const V4_RECORD: ShortExplainerSpec = {
  id: "pn-vrecord",
  tag: "기록 갱신",
  question: "7을 8로 바꿔도 될까?",
  scenes: [
    {
      label: "알림",
      title: "C가 8번 기록을 알린다",
      subtitle: "7번 기록을 저장한 상태",
      diagram: trace(
        ["후보 C", "기존 7"], ["새 번호", "8 알림"],
        ["기록 요청", "H_R 보관"]),
      takeaway: "**새 번호**만으로 저장한 주소를 바꾸지 않는다",
      narration: "후보 C가 새 번호 8을 알린다. 기록 요청을 보내고 요청의 해시 H_R을 남긴다.",
      mentions: ["후보 C", "새 번호", "H_R"],
    },
    {
      label: "응답",
      title: "토큰과 기록의 주인을 확인한다",
      subtitle: "서명과 노드 ID 검증",
      diagram: trace(
        ["후보 C", "기존 7"], ["새 번호", "8 알림"],
        ["기록 요청", "H_R 보관"], ["응답 토큰", "H_R 일치"],
        ["서명과 ID", "C와 일치"]),
      takeaway: "**응답 토큰**과 서명, ID가 모두 맞아야 한다",
      narration: "응답 토큰이 H_R과 맞는지 확인한다. 기록의 서명과 ID도 확인해 요청한 후보 C의 기록인지 살핀다.",
      mentions: ["응답 토큰", "H_R", "서명과 ID"],
    },
    {
      label: "저장",
      title: "검증한 8번 기록을 저장한다",
      subtitle: "접속 가능성은 따로 확인",
      diagram: trace(
        ["후보 C", "기존 7"], ["새 번호", "8 알림"],
        ["기록 요청", "H_R 보관"], ["응답 토큰", "H_R 일치"],
        ["서명과 ID", "C와 일치"], ["주소 검사", "전달 규칙"],
        ["갱신", "8번 저장"]),
      takeaway: "**주소 검사**도 끝나야 연결을 시도할 수 있다",
      narration: "후보 C의 새 번호가 이전보다 크고 주소 검사도 통과한 예다. 실제로 접속할 수 있는지는 갱신 뒤에 확인한다.",
      mentions: ["주소 검사", "후보 C", "갱신"],
    },
  ],
};
