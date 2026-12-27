// 장면 1 overview, 장면 2 endpoint-alpn, 장면 3 path-selection, 장면 4 release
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
    zoom: { path: ["2권 요청과 수신", "수신과 검증", "Iroh"], origin: { x: 66, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "pn-iroh",
  tag: "Iroh",
  question: "보고서를 공개해도 될까?",
  scenes: [
    {
      label: "요청",
      title: "앨리스가 밥의 급여 보고서를 요청한다",
      subtitle: "예상 해시 H를 아는 경우",
      diagram: trace(
        ["파일 한 조각", "밥의 ID"], ["주소 후보", "연결 시도"],
        ["QUIC", "상대 확인"], ["ALPN", "처리기 선택"],
        ["요청 권한", "허용"], ["해시 대조", "H 일치"]),
      takeaway: "**요청 권한**과 받은 내용도 확인한다",
      narration: "주소 후보로 밥과 QUIC 연결을 만들고 ALPN으로 처리기를 고른다. 요청 권한을 확인하고 받은 바이트로 해시 대조를 마친다.",
      mentions: ["주소 후보", "QUIC", "ALPN", "요청 권한", "해시 대조"],
    },
    {
      label: "연결",
      title: "연결 시도와 완료를 구분한다",
      subtitle: "주소가 없으면 ID로 찾는다",
      diagram: trace(
        ["파일 한 조각", "밥의 ID"], ["주소 조회", "후보 추가"],
        ["Connecting", "시도 중"], ["Connection", "인증 완료"],
        ["처리기", "요청 확인"]),
      takeaway: "**Connecting** 단계에서는 아직 기다린다",
      narration: "주소 조회로 후보를 얻는다. Connecting 상태에서 핸드셰이크를 마쳐야 Connection을 얻고 처리기가 요청자를 확인할 수 있다.",
      mentions: ["주소 조회", "Connecting", "Connection", "처리기"],
    },
    {
      label: "선택",
      title: "숫자가 작은 중계보다 직접 연결을 우선한다",
      subtitle: "IPv6에는 3 ms 이점을 준다",
      diagram: trace(
        ["파일 한 조각", "경로 선택"], ["중계", "12 ms"],
        ["IPv4", "20 ms 우선"], ["IPv6 21 ms", "보정 후 18"],
        ["2 ms 차이", "유지"], ["IPv6 14 ms", "보정 후 11"],
        ["9 ms 차이", "전환"]),
      takeaway: "같은 순위라면 **5 ms 이상** 줄어야 바꾼다",
      narration: "중계보다 IPv4가 우선이다. IPv6 21 ms는 보정해도 2 ms 차이라 유지한다. IPv6 14 ms가 되면 9 ms 차이라 바꾼다.",
      mentions: ["중계", "IPv4", "IPv6 21 ms", "2 ms 차이", "IPv6 14 ms", "9 ms 차이"],
    },
    {
      label: "기록",
      title: "연결에 성공해도 공개를 멈추는 경우",
      subtitle: "예상한 내용과 다를 때",
      diagram: trace(
        ["파일 한 조각", "경로 기록"], ["밥의 ID", "일치"],
        ["ALPN", "합의"], ["수신 해시", "H와 다름"],
        ["오류 기록", "내용 불일치"], ["보고서", "공개 중단"]),
      takeaway: "**수신 해시**가 예상과 달라 공개를 멈춘다",
      narration: "밥의 ID가 맞고 ALPN도 합의했다. 수신 해시가 H와 다르면 오류 기록에 내용을 확인하지 못했다고 남기고 보고서를 공개하지 않는다.",
      mentions: ["밥의 ID", "ALPN", "수신 해시", "오류 기록", "보고서"],
    },
  ],
};
