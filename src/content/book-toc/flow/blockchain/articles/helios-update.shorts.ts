// 장면 1 overview, 장면 2 store-transition, 장면 3 candidate-order
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];
const positions = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

function trace(cells: readonly Cell[]): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([label, role], i) => ({
    id: "step" + i, x: C[positions[i][0]], y: R[positions[i][1]], label, role,
    tone: i === 0 ? "accent" : i === cells.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    zoom: { path: ["2권 이더리움", "2부 외부 결과", "4장 시작점"], origin: { x: 222, y: 173 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc23",
  tag: "저장 반영",
  question: "T0에서 무엇이 바뀔까?",
  scenes: [
    {
      label: "입력",
      title: "검증을 끝낸 한 건을 받았다",
      subtitle: "u-8193을 반영하기 전",
      diagram: trace([["기준 블록", "확인한 자료"], ["보관 상태", "T0"], ["기존 헤더", "8,191"], ["현재 명단", "K0"], ["다음 명단", "K1"], ["새 헤더", "8,192"], ["참여 수", "342칸"], ["새 명단", "K2"]]),
      takeaway: "**8,191**에 머문 두 헤더를 따로 살핀다.",
      narration: "T0에는 K0와 K1이 있다. 342칸이 참여한 자료에 새 헤더 8,192와 새 명단 K2가 들어 있다.",
      mentions: ["T0", "K0", "K1", "새 헤더"],
    },
    {
      label: "갱신",
      title: "잠정 헤더와 확정 헤더를 따로 본다",
      subtitle: "342칸이 참여한 경우",
      diagram: trace([["기준 블록", "확인한 자료"], ["참여 최대", "380과 400"], ["안전 기준", "200"], ["잠정 헤더", "8,192"], ["정족수", "1,026≥1,024"], ["확정 헤더", "8,192"], ["명단 교체", "K1과 K2"], ["체크포인트", "루트 반환"]]),
      takeaway: "**200**은 잠정 헤더에 쓰는 기준이다. 확정에는 별도 판정이 따른다.",
      narration: "참여 최대 380과 400에서 안전 기준 200을 구한다. 잠정 헤더를 옮긴 뒤 정족수와 확정 슬롯을 보고 확정 헤더도 바꾼다.",
      mentions: ["참여 최대", "380과 400", "안전 기준", "200"],
    },
    {
      label: "후보",
      title: "슬롯이 더 큰 B보다 A가 앞서는 까닭은?",
      subtitle: "두 후보를 별도로 비교하는 예",
      diagram: trace([["기준 블록", "확인한 자료"], ["후보 A", "8,192"], ["참여 A", "342칸"], ["후보 B", "8,200"], ["참여 B", "341칸"], ["2/3 이상", "A만 충족"], ["보관 대상", "후보 A"], ["바뀐 기록", "A를 선택"]]),
      takeaway: "**후보 A**가 참여 기준에서 앞서면 슬롯까지 비교할 필요가 없다.",
      narration: "후보 B의 슬롯은 8,200으로 더 크지만 341칸만 참여했다. 후보 A만 2/3 이상이므로 A를 선택한다.",
      mentions: ["후보 A", "후보 B", "8,200", "341칸"],
    },
  ],
};
