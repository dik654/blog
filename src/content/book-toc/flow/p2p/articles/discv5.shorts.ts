// 장면 1 overview, 장면 2 wire, 장면 3 handshake, 장면 4 session, 장면 5 findnode, 장면 6 talk, 장면 7 limits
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
    zoom: { path: ["1권 발견과 연결", "주소 확인", "discv5"], origin: { x: 222, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "pn-vfive",
  tag: "discv5",
  question: "첫 질문은 어떻게 보낼까?",
  scenes: [
    {
      label: "보류",
      title: "첫 패킷에 질문을 싣지 않는다",
      subtitle: "Alice와 Bob 사이에 키가 없다",
      diagram: trace(
        ["파일 한 조각", "연락처 찾기"], ["Alice", "질문 R₁"],
        ["보류 목록", "R₁ 저장"], ["첫 패킷", "무작위 값"],
        ["Bob", "N₀ 확인"]),
      takeaway: "**R₁**을 보관하고 첫 패킷에는 무작위 값을 넣는다",
      narration: "Alice는 첫 패킷과 질문 R₁을 N₀로 연결해 기억한다. Bob은 아직 질문을 받지 않았다.",
      mentions: ["Alice", "R₁", "첫 패킷"],
    },
    {
      label: "형식",
      title: "메시지를 보호하는 범위는 어디까지일까?",
      subtitle: "메시지를 담는 경우",
      diagram: trace(
        ["파일 한 조각", "패킷 확인"], ["헤더", "마스킹"],
        ["메시지", "세션 키"], ["인증 태그", "변경 확인"],
        ["패킷 전체", "63–1280 B"]),
      takeaway: "**메시지**는 세션 키로 보호한다",
      narration: "헤더의 형식을 가리는 일과 메시지를 보호하는 일은 다르다. 세션 키로 메시지를 보호하고 인증 태그로 변경 여부를 확인한다.",
      mentions: ["헤더", "메시지", "인증 태그"],
    },
    {
      label: "확인",
      title: "Bob이 보낸 번호는 왜 7일까?",
      subtitle: "WHOAREYOU의 세 값",
      diagram: trace(
        ["파일 한 조각", "요청 확인"], ["N₀", "R₁ 찾기"],
        ["확인 값 C", "16바이트"], ["Bob의 사본", "7번"],
        ["Alice의 기록", "8번 첨부"]),
      takeaway: "**Bob의 사본**이 7번이라 8번 기록을 함께 보낸다",
      narration: "N₀로 R₁을 찾는다. 확인 값 C와 Bob의 사본 번호를 확인한 뒤 Alice의 기록 8번을 첨부한다.",
      mentions: ["N₀", "확인 값 C", "Bob의 사본"],
    },
    {
      label: "방향",
      title: "질문과 답에 쓸 키를 나눈다",
      subtitle: "방향마다 16바이트",
      diagram: trace(
        ["파일 한 조각", "메시지 보호"], ["키 유도 결과", "32바이트"],
        ["앞 16바이트", "Alice → Bob"], ["뒤 16바이트", "Bob → Alice"]),
      takeaway: "질문과 답이 오가는 **방향**에 따라 키가 다르다",
      narration: "키 유도 결과에서 앞 16바이트는 Alice가 묻는 방향에, 뒤 16바이트는 Bob이 답하는 방향에 쓴다.",
      mentions: ["앞 16바이트", "뒤 16바이트"],
    },
    {
      label: "수신",
      title: "기록 16개가 한 패킷에 들어갈까?",
      subtitle: "한 기록이 300바이트인 예시",
      diagram: trace(
        ["파일 한 조각", "연락처 수신"], ["기록 16개", "각 300바이트"],
        ["4800바이트", "1280 초과"], ["NODES", "여러 패킷"],
        ["R₁", "응답 확인"]),
      takeaway: "**4800바이트**여서 여러 패킷에 나눠 받는다",
      narration: "기록 16개를 합치면 4800바이트다. 여러 NODES를 R₁로 묶고 받은 기록을 각각 확인한다.",
      mentions: ["기록 16개", "4800바이트", "NODES"],
    },
    {
      label: "협의",
      title: "다음에 쓸 프로토콜을 짧게 묻는다",
      subtitle: "모르는 프로토콜인 경우",
      diagram: trace(
        ["파일 한 조각", "연결 준비"], ["TALKREQ", "프로토콜"],
        ["TALKRESP", "빈 응답"], ["전송 계층", "별도 연결"]),
      takeaway: "**빈 응답**을 받으면 상위 요청의 성공 여부를 따로 본다",
      narration: "TALKREQ에 적힌 프로토콜을 모르므로 TALKRESP에 빈 응답이 온다. 전송 계층의 연결은 따로 확인해야 한다.",
      mentions: ["TALKREQ", "TALKRESP", "빈 응답"],
    },
    {
      label: "이동",
      title: "주소가 바뀌면 다시 확인한다",
      subtitle: "노드 ID는 같은 예시",
      diagram: trace(
        ["파일 한 조각", "주소 이동"], ["노드 ID", "같은 값"],
        ["IP와 포트", "주소 변경"], ["기존 세션", "재사용 안 함"],
        ["WHOAREYOU", "다시 확인"]),
      takeaway: "**주소 변경**이 있으면 새 주소에서 다시 확인한다",
      narration: "노드 ID가 같아도 IP와 포트로 확인한 주소가 달라졌다. 기존 세션을 그대로 쓰지 않고 WHOAREYOU를 보낸다.",
      mentions: ["노드 ID", "기존 세션", "WHOAREYOU"],
    },
  ],
};
