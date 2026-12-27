// 장면 1 overview, 장면 2 socket-creation, 장면 3 dial-listen, 장면 4 upgrade-chain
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
    zoom: { path: ["2권 요청과 수신", "상대 확인", "TCP 준비"], origin: { x: 66, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "pn-tcp",
  tag: "TCP 준비",
  question: "연결 뒤에 무엇이 남을까?",
  scenes: [
    {
      label: "주소",
      title: "밥의 주소를 읽어 연결한다",
      subtitle: "TCP로 연결을 시작한 예",
      diagram: trace(
        ["파일 한 조각", "연결 요청"], ["주소", "IPv4"],
        ["밥의 포트", "4001"], ["첫 poll", "연결 시작"],
        ["TcpStream", "순서 보장"]),
      takeaway: "**TcpStream**을 받아도 상대 인증은 남는다",
      narration: "밥의 포트 4001을 골라 첫 poll에서 연결을 시작한다. TcpStream이 생기면 바이트를 순서대로 보낼 수 있다.",
      mentions: ["밥의 포트", "첫 poll", "TcpStream"],
    },
    {
      label: "설정",
      title: "같은 포트를 다시 쓸 수 있을까?",
      subtitle: "재사용할 주소에 소켓을 묶은 뒤",
      diagram: trace(
        ["파일 한 조각", "소켓 준비"], ["Reuse", "재사용 요청"],
        ["연결 시도", "주소 사라짐"], ["New", "한 번 재시도"],
        ["실제 포트", "기록"]),
      takeaway: "**Reuse**를 요청해도 새 포트를 쓸 수 있다",
      narration: "Reuse를 요청했지만 연결 시도 중 해당 주소를 쓸 수 없다는 오류가 났다. New로 한 번 더 시도하고 실제 포트를 기록한다.",
      mentions: ["Reuse", "연결 시도", "New", "실제 포트"],
    },
    {
      label: "수신",
      title: "수신 포트 0은 누가 정할까?",
      subtitle: "들어오는 연결을 기다릴 때",
      diagram: trace(
        ["파일 한 조각", "받을 준비"], ["포트 0", "배정 요청"],
        ["운영체제", "포트 배정"], ["NewAddress", "주소 알림"],
        ["수락", "아직 후보"], ["핸드셰이크", "상대 확인"]),
      takeaway: "연결을 **수락**한 뒤에도 상대를 확인해야 한다",
      narration: "포트 0을 요청하면 운영체제가 번호를 정한다. 리스너가 NewAddress로 주소를 알린다. 수락한 연결은 핸드셰이크를 거친다.",
      mentions: ["포트 0", "운영체제", "NewAddress", "수락"],
    },
    {
      label: "시간",
      title: "49.4ms를 어디에 썼을까?",
      subtitle: "처음 보내는 요청의 누적 시간",
      diagram: trace(
        ["파일 한 조각", "연결 시간"], ["준비", "0.4ms"],
        ["TCP", "28.4ms"], ["Noise", "45.4ms"],
        ["Yamux", "49.4ms"], ["연결 풀", "ID 대조"]),
      takeaway: "**28.4ms**에 TCP가 연결돼도 21ms가 더 든다",
      narration: "준비에 0.4ms, TCP에 28ms가 걸렸다. Noise 17ms와 Yamux 4ms를 더하면 49.4ms다. 연결 풀에서 상대를 확인한다.",
      mentions: ["준비", "TCP", "Noise", "Yamux", "연결 풀"],
    },
  ],
};
