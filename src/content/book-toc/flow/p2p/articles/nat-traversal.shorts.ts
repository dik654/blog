// 장면 1 overview, 장면 2 stun, 장면 3 turn, 장면 4 ice, 장면 5 hole-punching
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
    zoom: { path: ["1권 발견과 연결", "연결과 전송", "경로 선택"], origin: { x: 222, y: 25 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "pn-nat-traversal",
  tag: "경로 선택",
  question: "어느 주소로 보낼까?",
  scenes: [
    {
      label: "주소",
      title: "안쪽과 바깥쪽의 주소가 다르다",
      subtitle: "서로 다른 공유기 뒤에 있는 예시",
      diagram: trace(
        ["파일 한 조각", "전송 준비"], ["Alice", "내부 포트 5000"],
        ["주소 변환", "외부 포트 40000"], ["수신 허용", "따로 확인"]),
      takeaway: "**주소 변환**과 수신 허용은 따로 확인한다",
      narration: "Alice가 외부에 보일 주소는 주소 변환으로 정한다. 그쪽에서 답이 들어올지는 수신 허용 규칙에 달렸다.",
      mentions: ["Alice", "주소 변환", "수신 허용"],
    },
    {
      label: "관측",
      title: "외부에서 본 내 주소를 받는다",
      subtitle: "STUN 서버에서 관측한 예시",
      diagram: trace(
        ["파일 한 조각", "주소 찾기"], ["Alice", "포트 5000"],
        ["STUN 서버", "포트 40000"], ["응답 확인", "96비트 ID"],
        ["외부 주소", "후보로 저장"]),
      takeaway: "**STUN 서버**에 보인 포트는 40000이다",
      narration: "Alice가 보낸 요청에 STUN 서버가 외부 주소를 알려 준다. 96비트 ID로 응답을 맞춘다.",
      mentions: ["Alice", "STUN 서버", "외부 주소"],
    },
    {
      label: "중계",
      title: "서버의 주소를 빌린다",
      subtitle: "TURN의 기본 할당 시간",
      diagram: trace(
        ["파일 한 조각", "중계 준비"], ["중계 주소", "포트 55000"],
        ["기본 할당", "600초"], ["상대 IP 허가", "300초"],
        ["갱신", "따로 관리"]),
      takeaway: "**600초** 할당과 300초 허가를 따로 갱신한다",
      narration: "중계 주소의 기본 할당 시간은 600초이고 상대 IP 허가는 300초다. 데이터만 보내면 자동으로 갱신되지 않는다.",
      mentions: ["중계 주소", "기본 할당", "상대 IP 허가"],
    },
    {
      label: "검사",
      title: "무엇을 먼저 시험할까?",
      subtitle: "ICE의 예시 값",
      diagram: trace(
        ["파일 한 조각", "후보 비교"], ["주소 쌍", "100과 80"],
        ["낮은 값 80", "먼저 비교"], ["검사 순서", "우선순위"],
        ["왕복 확인", "유효한 쌍"], ["경로 지명", "사용할 쌍"]),
      takeaway: "우선순위가 정하는 것은 **검사 순서**다",
      narration: "주소 쌍의 우선순위가 100과 80이면 낮은 값 80부터 비교한다. 검사 순서대로 왕복 확인을 마친 쌍에서 경로를 고른다.",
      mentions: ["주소 쌍", "낮은 값 80", "검사 순서"],
    },
    {
      label: "전환",
      title: "직접 연결이 안 되면 어떻게 할까?",
      subtitle: "DCUtR의 중계 연결 예시",
      diagram: trace(
        ["파일 한 조각", "전송 경로"], ["기존 중계", "주소 교환"],
        ["왕복 시간", "시점 조정"], ["직접 연결", "양쪽에서 시도"],
        ["실패한 경우", "중계 유지"]),
      takeaway: "**직접 연결**에 실패해도 기존 중계로 이어 간다",
      narration: "기존 중계에서 왕복 시간을 재고 양쪽이 직접 연결을 시도한다. 성공하면 새 연결을 우선한다. 실패한 경우에는 중계를 유지한다.",
      mentions: ["기존 중계", "왕복 시간", "직접 연결"],
    },
  ],
};
