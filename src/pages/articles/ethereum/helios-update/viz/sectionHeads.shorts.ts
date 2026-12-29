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
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

const cells2 = [["기준 블록", "확인한 자료"], ["참여 최대", "380과 400"], ["안전 기준", "200"], ["잠정 헤더", "8,192"], ["정족수", "1,026≥1,024"], ["확정 헤더", "8,192"], ["명단 교체", "K1과 K2"], ["체크포인트", "루트 반환"]] as const;

export const SECTION_2: ShortExplainerSpec = {
  id: "bc23-s2",
  tag: "갱신",
  question: "헤더 둘은 언제 바뀔까?",
  scenes: [
    {
      label: "잠정 헤더",
      title: "잠정 헤더부터 확인한다",
      subtitle: "342칸이 참여한 경우",
      diagram: trace(cells2.slice(0, 4)),
      takeaway: "참여 수 342가 **200**보다 크다.",
      narration: "참여 최대 380과 400 중 큰 값의 절반은 200이다. 서명 대상 슬롯도 더 커서 잠정 헤더는 8,192가 된다.",
      mentions: ["참여 최대", "380과 400", "200", "잠정 헤더"],
    },
    {
      label: "확정 헤더",
      title: "확정 기록을 따로 대조한다",
      subtitle: "342칸이 참여한 경우",
      diagram: trace(cells2.slice(0, 6)),
      takeaway: "342칸은 **정족수**를 채운다.",
      narration: "1,026≥1,024로 정족수 기준이 맞고 새 확정 슬롯 8,192가 더 크므로 확정 헤더도 움직인다.",
      mentions: ["8,192", "정족수", "1,026≥1,024", "확정 헤더"],
    },
    {
      label: "체크포인트",
      title: "기간과 에포크가 바뀐다",
      subtitle: "342칸이 참여한 경우",
      diagram: trace(cells2),
      takeaway: "**체크포인트**로 쓸 루트를 돌려준다.",
      narration: "명단 교체로 K1과 K2가 남는다. 8,192는 에포크의 시작이어서 체크포인트 루트도 나온다.",
      mentions: ["8,192", "8,192", "명단 교체", "K1과 K2"],
    },
  ],
};
