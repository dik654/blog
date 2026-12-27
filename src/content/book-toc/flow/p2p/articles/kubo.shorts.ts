// 장면 1 overview, 장면 2 routing-bitswap, 장면 3 pinning-gc, 장면 4 release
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
    zoom: { path: ["2권 요청과 수신", "공지와 요청", "블록 수신"], origin: { x: 222, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "pn-kubo",
  tag: "블록 수신",
  question: "CID 하나로 보고서를 받을까?",
  scenes: [
    {
      label: "시작",
      title: "밥이 아는 것은 루트 CID 하나다",
      subtitle: "앨리스가 가진 보고서를 찾아간다",
      diagram: trace(
        ["파일 한 조각", "루트 CID A"], ["밥", "블록 0개"],
        ["앨리스", "A와 B와 C"], ["링크", "A에서 B·C"],
        ["필요한 블록", "3개"]),
      takeaway: "루트의 **링크**를 따라 자식까지 받아야 한다",
      narration: "밥은 루트 CID A만 안다. 앨리스가 가진 루트의 링크를 따라가면 필요한 블록은 A와 B, C 세 개다.",
      mentions: ["밥", "앨리스", "링크", "필요한 블록"],
    },
    {
      label: "후보",
      title: "첫 후보가 답하지 않아도 CID는 같다",
      subtitle: "밥이 블록을 실제로 받기까지",
      diagram: trace(
        ["파일 한 조각", "CID A"], ["제공자 검색", "후보 2명"],
        ["P1", "시간 초과"], ["P2", "앨리스"],
        ["바이트 대조", "A 확인"], ["자식 요청", "B와 C"]),
      takeaway: "**P2**에서 A를 받으면 내용을 대조한다",
      narration: "제공자 검색으로 얻은 P1이 답하지 않아 P2에 같은 CID를 보낸다. 바이트 대조를 마친 뒤 자식 요청으로 넘어간다.",
      mentions: ["제공자 검색", "P1", "P2", "바이트 대조", "자식 요청"],
    },
    {
      label: "보존",
      title: "다섯 블록에서 남길 대상을 표시한다",
      subtitle: "밥의 저장소를 정리할 때",
      diagram: trace(
        ["파일 한 조각", "블록 키 5개"], ["재귀 고정", "A와 B와 C"],
        ["다른 루트", "E"], ["보호 집합", "4개"],
        ["삭제 후보", "D 하나"]),
      takeaway: "다른 곳에서도 닿지 않는 **D**만 지울 수 있다",
      narration: "재귀 고정으로 세 블록을 남긴다. 다른 루트에서 닿는 E까지 보호 집합에 넣으면 삭제 후보는 D 하나다.",
      mentions: ["재귀 고정", "다른 루트", "보호 집합", "삭제 후보"],
    },
    {
      label: "공개",
      title: "게이트웨이 응답에서 무엇을 확인할까?",
      subtitle: "여러 블록이 담긴 CAR를 받은 예",
      diagram: trace(
        ["파일 한 조각", "HTTP 200"], ["CAR", "블록별 CID"],
        ["경로 확인", "A에서 B·C"], ["정책 확인", "크기와 권한"],
        ["급여 시스템", "보고서 공개"]),
      takeaway: "**CAR**에 담긴 각 블록과 경로를 검증한다",
      narration: "HTTP 200을 받으면 CAR에 담긴 블록마다 CID를 대조한다. 경로 확인과 정책 확인을 마쳐야 급여 시스템에서 쓸 수 있다.",
      mentions: ["CAR", "경로 확인", "정책 확인", "급여 시스템"],
    },
  ],
};
