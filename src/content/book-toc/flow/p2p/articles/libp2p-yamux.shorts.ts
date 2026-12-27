// 장면 1 overview, 장면 2 stream-open, 장면 3 stream-credit, 장면 4 connection-poll, 장면 5 release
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
    zoom: { path: ["2권 요청과 수신", "여러 스트림", "Yamux"], origin: { x: 222, y: 25 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "pn-yamux",
  tag: "Yamux",
  question: "보고서를 보내면서 답도 받을까?",
  scenes: [
    {
      label: "번호",
      title: "한 연결에서 두 가지 일을 한다",
      subtitle: "보고서 요청과 짧은 확인 응답",
      diagram: trace(
        ["파일 한 조각", "보고서 전송"], ["TCP", "바이트 순서"],
        ["Noise", "상대 인증"], ["Yamux", "번호 구분"],
        ["스트림 1", "200 KiB"], ["스트림 3", "확인 응답"]),
      takeaway: "**스트림 1**과 스트림 3이 연결을 공유한다",
      narration: "TCP와 Noise로 준비한 연결 위에 Yamux가 번호를 붙인다. 스트림 1은 보고서를, 스트림 3은 확인 응답을 맡는다.",
      mentions: ["TCP", "Noise", "Yamux", "스트림 1", "스트림 3"],
    },
    {
      label: "시작",
      title: "요청을 먼저 보낼 수 있을까?",
      subtitle: "앨리스가 여는 홀수 번호",
      diagram: trace(
        ["파일 한 조각", "전송 준비"], ["스트림 1", "홀수 번호"],
        ["SYN", "열기 요청"], ["첫 DATA", "함께 전송"],
        ["ACK 또는 RST", "수락과 거절"]),
      takeaway: "**SYN**과 함께 요청을 보내도 뒤늦게 거절될 수 있다",
      narration: "앨리스는 스트림 1을 여는 SYN에 첫 DATA를 실을 수 있다. 밥은 ACK 또는 RST로 답한다.",
      mentions: ["스트림 1", "SYN", "첫 DATA", "ACK 또는 RST"],
    },
    {
      label: "창",
      title: "받은 200 KiB 중 얼마를 읽었을까?",
      subtitle: "스트림 1에서 자동 확대를 뺀 예",
      diagram: trace(
        ["파일 한 조각", "수신 창 계산"], ["최대 창", "256 KiB"],
        ["도착 뒤", "56 KiB"], ["첫 읽기", "72 KiB"],
        ["더 읽기", "64 KiB"], ["갱신", "136 KiB"],
        ["남은 창", "192 KiB"]),
      takeaway: "읽은 양이 **128 KiB** 이상일 때 갱신한다",
      narration: "처음 72 KiB를 읽을 때는 최대 창의 절반에 못 미친다. 64 KiB를 더 읽고 136 KiB 갱신을 보내면 남은 창은 192 KiB가 된다.",
      mentions: ["최대 창", "갱신", "남은 창"],
    },
    {
      label: "소켓",
      title: "작은 확인 응답은 언제 지나갈까?",
      subtitle: "40 KiB를 보내는 예",
      diagram: trace(
        ["파일 한 조각", "같은 연결"], ["스트림 1", "16 KiB"],
        ["다음 프레임", "16 KiB"], ["스트림 3", "확인 응답"],
        ["마지막 부분", "8 KiB"], ["TCP", "한 소켓"]),
      takeaway: "두 스트림 모두 **TCP** 소켓이 막히면 기다린다",
      narration: "스트림 1에 쓴 40 KiB를 16, 16, 8 KiB로 나눈다. 그 사이에 스트림 3의 응답을 넣을 수 있지만 TCP 소켓은 하나다.",
      mentions: ["스트림 1", "스트림 3", "TCP"],
    },
    {
      label: "종료",
      title: "어디까지 다시 보내야 할까?",
      subtitle: "스트림 1에서 RST가 온 예",
      diagram: trace(
        ["파일 한 조각", "범위 확인"], ["스트림 1", "RST"],
        ["보고서 요청", "미완료"], ["스트림 3", "진행 가능"],
        ["연결 종료", "둘 다 확인"]),
      takeaway: "**연결 종료**가 미치는 범위는 더 넓다",
      narration: "스트림 1이 초기화되면 보고서 요청을 다시 살핀다. 여유가 있는 스트림 3은 계속 진행할 수 있지만 연결 종료 때는 두 요청을 모두 확인한다.",
      mentions: ["스트림 1", "보고서 요청", "스트림 3", "연결 종료"],
    },
  ],
};
