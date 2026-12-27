// 장면 1 overview, 장면 2 transport-trait, 장면 3 swarm-loop, 장면 4 behaviour-trait, 장면 5 handler-trait, 장면 6 connection-poll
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
    zoom: { path: ["2권 요청과 수신", "상대 확인", "연결 관리"], origin: { x: 222, y: 25 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "pn-lib",
  tag: "연결 관리",
  question: "핑 응답은 어디로 올까?",
  scenes: [
    {
      label: "경로",
      title: "밥의 주소로 연결을 준비한다",
      subtitle: "핑 하나로 응답을 확인할 예시",
      diagram: trace(
        ["파일 한 조각", "상태 확인"], ["밥의 주소", "TCP 4001"],
        ["Noise", "상대 확인"], ["Yamux", "여러 통로"],
        ["연결 42", "등록"]),
      takeaway: "**연결 42**를 등록한 뒤 핑을 보낸다",
      narration: "파일을 받기 전에 밥의 주소로 연결을 준비한다. Noise로 상대를 확인하고 Yamux로 여러 통로를 열 준비가 되면 연결 42를 등록한다.",
      mentions: ["밥의 주소", "Noise", "Yamux", "연결 42"],
    },
    {
      label: "시작",
      title: "주소 세 개를 전부 쓸까?",
      subtitle: "첫 번째 주소에서 먼저 준비된 예",
      diagram: trace(
        ["파일 한 조각", "주소 후보"], ["주소 1·2", "첫 poll"],
        ["주소 3", "대기"], ["주소 1", "인증 완료"],
        ["주소 2", "취소와 정리"]),
      takeaway: "연결은 **첫 poll**에서 시작한다",
      narration: "주소 1·2의 작업만 시작하므로 주소 3에서는 통신이 없다. 주소 1에서 인증까지 끝나면 주소 2의 작업과 남은 자원을 정리한다.",
      mentions: ["주소 1·2", "주소 3", "주소 1", "주소 2"],
    },
    {
      label: "명령",
      title: "연결 42에 핑 요청을 보낸다",
      subtitle: "명령은 아래로 결과는 위로",
      diagram: trace(
        ["파일 한 조각", "요청 7"], ["Behaviour", "핑 결정"],
        ["Swarm", "연결 42 대기열"], ["Handler", "응답 수신"],
        ["결과", "위로 전달"]),
      takeaway: "**대기열**에 들어간 뒤에도 전달과 응답이 남는다",
      narration: "Behaviour가 핑을 요청하면 Swarm은 연결 42의 대기열에 명령을 넣는다. Handler가 응답을 받아야 결과를 돌려줄 수 있다.",
      mentions: ["Behaviour", "Swarm", "Handler"],
    },
    {
      label: "상태",
      title: "어느 요청의 응답인지 찾는다",
      subtitle: "같은 상대에게 다시 보낼 때",
      diagram: trace(
        ["파일 한 조각", "요청 기록"], ["밥", "논스 7"],
        ["연결 없음", "연결 요청"], ["연결 있음", "명령 전송"],
        ["응답 7", "요청 대조"]),
      takeaway: "밥과 **논스 7**을 함께 기록한다",
      narration: "밥에게 보낼 요청을 기록한다. 아직 연결이 없으면 먼저 연결한 뒤에 명령을 보낸다. 응답 7이 오면 기다리던 요청과 대조한다.",
      mentions: ["밥", "응답 7"],
    },
    {
      label: "통로",
      title: "핑에 쓸 하위 스트림을 연다",
      subtitle: "다른 통로도 연결 42를 공유한다",
      diagram: trace(
        ["파일 한 조각", "연결 선택"], ["연결 42", "전용 처리기"],
        ["하위 스트림", "통로 열기"], ["핑 규칙", "1.0.0 합의"],
        ["논스 7", "왕복 확인"]),
      takeaway: "**하위 스트림**을 연 뒤 쓸 규칙을 정한다",
      narration: "연결 42에 하위 스트림을 연다. 양쪽이 핑 규칙에 합의하면 그 통로에서 논스 7의 응답을 기다린다.",
      mentions: ["연결 42", "하위 스트림", "핑 규칙", "논스 7"],
    },
    {
      label: "시간",
      title: "100ms는 어디에 쓰였을까?",
      subtitle: "순서대로 더한 교육용 수치",
      diagram: trace(
        ["파일 한 조각", "첫 요청"], ["TCP", "28ms"],
        ["Noise", "17ms"], ["Yamux", "4ms"],
        ["대기", "6ms"], ["협상", "3ms"],
        ["왕복", "42ms"], ["합계", "100ms"]),
      takeaway: "연결 준비에 **49ms**, 이후에 51ms가 들었다",
      narration: "TCP와 Noise, Yamux까지 49ms가 걸렸다. 대기와 협상에 9ms를 쓰고 왕복 42ms를 더하면 합계 100ms다.",
      mentions: ["TCP", "Noise", "Yamux", "대기", "협상", "왕복"],
    },
  ],
};
