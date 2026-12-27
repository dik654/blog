// 장면 1 overview, 장면 2 peer-piece, 장면 3 piece-verify, 장면 4 range-release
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
    zoom: { path: ["2권 요청과 수신", "수신과 검증", "구간 읽기"], origin: { x: 222, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "pn-rq",
  tag: "구간 읽기",
  question: "언제 200 KiB를 읽을까?",
  scenes: [
    {
      label: "담당",
      title: "토렌트의 한 구간을 읽는다",
      subtitle: "700 KiB 중 400 KiB부터 시작한다",
      diagram: trace(
        ["파일 한 조각", "길이 200 KiB"], ["1번 조각", "A가 담당"],
        ["블록 저장", "모두 수신"], ["해시 대조", "검증 완료"],
        ["스트림", "읽기 시작"]),
      takeaway: "**블록 저장**을 마친 뒤 조각을 검사한다",
      narration: "A가 맡은 1번 조각에서 시작한다. 블록 저장을 마치고 해시 대조를 통과하면 스트림에서 첫 부분을 읽을 수 있다.",
      mentions: ["1번 조각", "블록 저장", "해시 대조", "스트림"],
    },
    {
      label: "교대",
      title: "B가 A의 일을 넘겨받는다",
      subtitle: "피어 B가 조각을 가졌고 잠금도 얻는 경우",
      diagram: trace(
        ["파일 한 조각", "1번 조각"], ["B의 평균", "4초"],
        ["10배 기준", "40초"], ["A의 시간", "44초"],
        ["담당 변경", "B"], ["취소", "A의 요청"]),
      takeaway: "**A의 시간**이 40초를 넘어 B가 맡는다",
      narration: "B의 평균은 4초다. 10배 기준인 40초보다 A의 시간이 더 길다. 담당 변경 뒤 A에게 보낸 요청을 취소한다.",
      mentions: ["B의 평균", "10배 기준", "A의 시간", "담당 변경", "취소"],
    },
    {
      label: "검사",
      title: "마지막 블록을 쓰고도 왜 기다릴까?",
      subtitle: "검사 결과가 나오는 시점",
      diagram: trace(
        ["파일 한 조각", "16 KiB씩"], ["블록 16개", "256 KiB"],
        ["진행 목록", "항목 제거"], ["조각 검사", "SHA-1 일치"],
        ["HAVE", "보유 알림"]),
      takeaway: "**조각 검사**에 통과해야 보유를 알린다",
      narration: "블록 16개를 모은 뒤 진행 목록에서 빼고 조각 검사를 한다. 이 예에서는 해시가 일치해 HAVE로 보유 사실을 알린다.",
      mentions: ["블록 16개", "진행 목록", "조각 검사", "HAVE"],
    },
    {
      label: "읽기",
      title: "검증한 구간부터 읽고 나머지를 기다린다",
      subtitle: "512 KiB에서 조각이 바뀐다",
      diagram: trace(
        ["파일 한 조각", "길이 200 KiB"], ["1번 조각", "112 KiB"],
        ["대기", "Pending"], ["2번 조각", "검증 완료"],
        ["남은 구간", "88 KiB"], ["읽기 완료", "200 KiB"]),
      takeaway: "**1번 조각**에서 먼저 112 KiB를 읽는다",
      narration: "1번 조각을 읽고 대기한다. 2번 조각을 확인하면 남은 구간 88 KiB를 이어 읽어 200 KiB를 채운다.",
      mentions: ["1번 조각", "대기", "2번 조각", "남은 구간"],
    },
  ],
};
