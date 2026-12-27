// 장면 1 overview, 장면 2 identity-stream, 장면 3 hole-punching, 장면 4 release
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
    zoom: { path: ["2권 요청과 수신", "여러 스트림", "QUIC 연결"], origin: { x: 222, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "pn-lquic",
  tag: "QUIC 연결",
  question: "주소에서 블록까지 무엇을 볼까?",
  scenes: [
    {
      label: "주소",
      title: "밥의 주소에서 QUIC을 찾는다",
      subtitle: "제공자 기록에 나온 UDP 포트 4001",
      diagram: trace(
        ["파일 한 조각", "보고서 요청"], ["주소", "quic-v1"],
        ["UDP", "4001"], ["TLS", "실제 상대"],
        ["QUIC", "양방향 통로"], ["CID A", "블록 확인"]),
      takeaway: "상대를 확인한 다음 **CID A**와 대조한다",
      narration: "밥의 주소에서 UDP 포트 4001을 읽는다. TLS로 상대를 확인하고 QUIC에서 받은 보고서 블록을 CID A와 대조한다.",
      mentions: ["주소", "UDP", "TLS", "QUIC", "CID A"],
    },
    {
      label: "확인",
      title: "통신할 상대와 요청한 상대를 대조한다",
      subtitle: "인증서와 제공자 기록을 함께 본다",
      diagram: trace(
        ["파일 한 조각", "연결 요청"], ["밥의 ID", "기대값"],
        ["인증서", "실제 ID"], ["ID 대조", "일치 확인"],
        ["양방향 통로", "요청 준비"]),
      takeaway: "**ID 대조**가 끝나야 밥에게 요청할 수 있다",
      narration: "인증서로 확인한 ID를 기대한 밥의 ID와 맞춘다. ID 대조를 통과하면 양방향 통로를 열고 응용 프로토콜을 정한다.",
      mentions: ["인증서", "밥의 ID", "ID 대조", "양방향 통로"],
    },
    {
      label: "경로",
      title: "직접 연결을 얼마나 기다릴까?",
      subtitle: "주소를 맞춘 두 기기의 예",
      diagram: trace(
        ["파일 한 조각", "통신 경로"], ["기존 소켓", "재사용"],
        ["직접 연결", "한 번에 한 건"], ["5초 경과", "시간 초과"],
        ["중계", "경로 전환"]),
      takeaway: "**5초** 안에 연결을 받지 못한 경우다",
      narration: "기존 소켓으로 직접 연결을 기다린다. 이 예에서는 제한 시간 5초가 지나 대기를 마치고 중계 경로로 넘어간다.",
      mentions: ["기존 소켓", "직접 연결", "중계"],
    },
    {
      label: "한도",
      title: "지금 더 보낼 수 있는 양은 얼마일까?",
      subtitle: "세 곳의 남은 양을 비교한다",
      diagram: trace(
        ["파일 한 조각", "전송 한도"], ["스트림", "64 KiB"],
        ["연결", "256 KiB"], ["네트워크", "96 KiB"],
        ["최솟값", "64 KiB"]),
      takeaway: "**스트림**이 허용한 양이 가장 작다",
      narration: "스트림과 연결, 네트워크의 남은 양을 비교한다. 최솟값은 64 KiB다. 이 수치만으로는 전송이 언제 끝날지 알 수 없다.",
      mentions: ["스트림", "연결", "네트워크", "최솟값"],
    },
  ],
};
