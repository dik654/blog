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

export const IROH_ENDPOINT: ShortExplainerSpec = {
  id: "pn-ir-end",
  tag: "연결 준비",
  question: "밥의 주소가 비어 있으면?",
  scenes: [
    {
      label: "조회",
      title: "밥에게 연결할 주소를 구한다",
      subtitle: "응용 프로그램이 ID를 알고 있다",
      diagram: trace(
        ["밥의 ID", "공개키"], ["주소 목록", "비어 있음"],
        ["주소 조회", "ID 사용"], ["중계 주소", "후보 추가"]),
      takeaway: "**주소 조회**로 경로 후보를 보탠다",
      narration: "밥의 ID만 있고 주소 목록이 비어 있다. 설정한 주소 조회 기능으로 중계 주소를 찾은 경우다.",
      mentions: ["밥의 ID", "주소 목록", "주소 조회", "중계 주소"],
    },
    {
      label: "인증",
      title: "연결 시도에서 인증까지 기다린다",
      subtitle: "QUIC 핸드셰이크를 거친다",
      diagram: trace(
        ["중계 주소", "연결 요청"], ["Connecting", "시도 중"],
        ["밥의 ID", "상대 확인"], ["Connection", "인증 완료"]),
      takeaway: "**Connection**을 얻어야 상대를 확인한 셈이다",
      narration: "중계 주소로 연결을 시작하면 Connecting을 받는다. 밥의 ID를 확인하고 핸드셰이크가 끝나면 Connection을 얻는다.",
      mentions: ["중계 주소", "Connecting", "밥의 ID", "Connection"],
    },
    {
      label: "권한",
      title: "급여 보고서 처리기가 권한을 확인한다",
      subtitle: "합의한 프로토콜로 요청을 전달한다",
      diagram: trace(
        ["ALPN", "보고서 규칙"], ["처리기", "요청 확인"],
        ["앨리스", "권한 확인"], ["해시 H", "허용 목록"],
        ["응답 크기", "한도 이내"], ["보고서", "전송 시작"]),
      takeaway: "**ALPN**을 확인한 뒤에도 나머지 조건이 있다",
      narration: "ALPN을 보고 고른 처리기가 앨리스의 권한과 해시 H를 확인한다. 응답 크기도 한도 안에 들어야 보고서를 보낸다.",
      mentions: ["ALPN", "처리기", "앨리스", "해시 H", "응답 크기", "보고서"],
    },
  ],
};
