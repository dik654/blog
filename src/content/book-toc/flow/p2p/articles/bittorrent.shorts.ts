// 장면 1 overview, 장면 2 peer-discovery, 장면 3 piece-verify, 장면 4 release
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
    zoom: { path: ["2권 요청과 수신", "수신과 검증", "조각 검증"], origin: { x: 222, y: 25 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "pn-bt",
  tag: "조각 검증",
  question: "첫 조각을 언제 알릴까?",
  scenes: [
    {
      label: "첫 조각",
      title: "여러 피어가 첫 조각을 나눠 보낸다",
      subtitle: "700 KiB를 나눠 받는 예",
      diagram: trace(
        ["파일 한 조각", "256 KiB"], ["세 피어", "A와 B와 C"],
        ["블록 16개", "각 16 KiB"], ["조립", "위치 맞추기"],
        ["조각 해시", "첫 조각 확인"]),
      takeaway: "**블록 16개**를 모두 모은 뒤 검사한다",
      narration: "세 피어에게 받은 블록 16개를 정해진 위치에 놓는다. 조립을 마치면 조각 해시를 대조한다.",
      mentions: ["세 피어", "블록 16개", "조립", "조각 해시"],
    },
    {
      label: "연결",
      title: "연결한 피어는 같은 자료를 말할까?",
      subtitle: "68바이트 핸드셰이크를 읽는다",
      diagram: trace(
        ["파일 한 조각", "메타정보"], ["주소 후보", "트래커와 DHT"],
        ["연결", "응답 확인"], ["앞 28바이트", "이름과 예약"],
        ["info_hash", "20바이트"], ["피어 ID", "20바이트"]),
      takeaway: "**info_hash**가 같은 연결에 블록을 요청한다",
      narration: "주소 후보를 찾아 연결한다. 앞 28바이트 뒤의 info_hash를 메타정보와 대조한다. 피어 ID로 실제 사람의 신원을 알 수는 없다.",
      mentions: ["주소 후보", "연결", "앞 28바이트", "info_hash", "피어 ID"],
    },
    {
      label: "횟수",
      title: "왜 요청은 44번이고 검증은 3번일까?",
      subtitle: "중복이나 재전송이 없는 경우",
      diagram: trace(
        ["파일 한 조각", "총 700 KiB"], ["첫 256 KiB", "요청 16번"],
        ["둘째 256 KiB", "요청 16번"], ["끝 188 KiB", "요청 12번"],
        ["요청 44번", "검증 3번"]),
      takeaway: "**끝 188 KiB**에는 짧은 블록이 하나 있다",
      narration: "첫 256 KiB와 둘째 256 KiB는 16번씩 요청한다. 끝 188 KiB는 12번에 나눠 받으니 요청 44번으로 세 조각을 채운다.",
      mentions: ["첫 256 KiB", "둘째 256 KiB", "끝 188 KiB", "요청 44번"],
    },
    {
      label: "재시도",
      title: "어느 구간을 다시 받을까?",
      subtitle: "9번부터 11번 블록까지 늦은 경우",
      diagram: trace(
        ["파일 한 조각", "첫 조각"], ["미수신 3개", "48 KiB"],
        ["다른 피어", "빈 곳 채우기"], ["해시 불일치", "256 KiB 폐기"],
        ["다시 조립", "일치 확인"], ["HAVE", "보유 알림"]),
      takeaway: "**미수신 3개**와 검증에 실패한 조각의 크기는 다르다",
      narration: "미수신 3개는 다른 피어에게 맡긴다. 조각 전체에서 해시 불일치가 나오면 전부 받아 다시 조립한다. 이번에 일치하면 HAVE로 알린다.",
      mentions: ["미수신 3개", "다른 피어", "해시 불일치", "다시 조립", "HAVE"],
    },
  ],
};
