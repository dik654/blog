// 장면 1 overview, 장면 2 handshake, 장면 3 streams, 장면 4 migration, 장면 5 security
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
    zoom: { path: ["1권 발견과 연결", "연결과 전송", "QUIC 전송"], origin: { x: 66, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "pn-quic",
  tag: "QUIC 전송",
  question: "어떤 데이터가 먼저 올까?",
  scenes: [
    {
      label: "손실",
      title: "18번에 실은 바이트는 어디로 갈까?",
      subtitle: "스트림 0의 대화 내용",
      diagram: trace(
        ["파일 한 조각", "앱에서 전송"], ["스트림 0", "100–199번"],
        ["패킷 18", "손실 확인"], ["패킷 25", "같은 바이트"]),
      takeaway: "전송할 때 **패킷 25**에 필요한 바이트를 다시 싣는다",
      narration: "스트림 0에서 패킷 18로 보냈던 바이트가 빠졌다. 필요한 내용은 새 패킷 25에 담는다.",
      mentions: ["스트림 0", "패킷 18", "패킷 25"],
    },
    {
      label: "번호",
      title: "같은 2번이 두 번 나와도 될까?",
      subtitle: "새 연결의 핸드셰이크",
      diagram: trace(
        ["파일 한 조각", "보안 연결"], ["Initial", "2번 패킷"],
        ["Handshake", "별도의 2번"], ["응용 데이터", "1-RTT"]),
      takeaway: "**Initial**과 Handshake는 번호를 따로 센다",
      narration: "Initial의 2번 패킷과 Handshake의 2번 패킷은 다르다. 이 예에서는 응용 데이터를 1-RTT로 보낸다.",
      mentions: ["Initial", "Handshake", "응용 데이터"],
    },
    {
      label: "순서",
      title: "스트림 0이 기다리는 동안",
      subtitle: "미리보기 0–299번이 연속 도착",
      diagram: trace(
        ["파일 한 조각", "빈 구간 확인"], ["스트림 0", "100–199 누락"],
        ["스트림 4", "0–299 도착"], ["미리보기", "먼저 전달"],
        ["패킷 25", "빈 구간 보충"], ["대화 내용", "이어서 전달"]),
      takeaway: "**스트림 4**의 미리보기를 먼저 보낼 수 있다",
      narration: "스트림 0에 빈 구간이 있어도 스트림 4는 이어져 있다. 미리보기를 먼저 전달하고 패킷 25로 대화 내용을 잇는다.",
      mentions: ["스트림 0", "스트림 4", "패킷 25"],
    },
    {
      label: "이동",
      title: "와이파이에서 LTE로 바뀐다",
      subtitle: "연결 상태는 유지",
      diagram: trace(
        ["파일 한 조각", "경로 이동"], ["와이파이", "이전 경로"],
        ["LTE", "새 주소"], ["CID", "기존 연결"],
        ["8바이트", "응답 대조"], ["왕복 확인", "새 경로"]),
      takeaway: "**CID**로 찾은 연결에서 새 경로를 다시 확인한다",
      narration: "와이파이에서 LTE로 바뀌면 CID로 기존 연결을 찾는다. 새 주소에서 8바이트 값이 그대로 돌아오는지 확인한다.",
      mentions: ["와이파이", "LTE", "CID", "8바이트"],
    },
    {
      label: "검증",
      title: "어디에서 멈췄는지 구분한다",
      subtitle: "앱에 넘기기 전",
      diagram: trace(
        ["파일 한 조각", "수신 확인"], ["인증서", "상대 확인"],
        ["인증 태그", "패킷 검사"], ["전송 규칙", "크기와 형식"],
        ["앱 전달", "검사 통과 후"]),
      takeaway: "**인증 태그**와 전송 규칙을 따로 확인한다",
      narration: "인증서와 인증 태그, 전송 규칙 가운데 어디에서 실패했는지 남긴다. 검증하지 못한 데이터는 앱에 넘기지 않는다.",
      mentions: ["인증서", "인증 태그", "전송 규칙"],
    },
  ],
};
