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

const cells2 = [["조회할 값", "주소와 블록"], ["상태 루트", "R"], ["계정 증명", "주소 A"], ["네 항목", "대조"], ["저장소 루트", "S"], ["저장소 증명", "슬롯 5"], ["기대값", "7"], ["대조 결과", "일치"]] as const;

export const SECTION_2: ShortExplainerSpec = {
  id: "bc24-s2",
  tag: "대조",
  question: "두 증명은 어떻게 이을까?",
  scenes: [
    {
      label: "네 항목",
      title: "계정 하나를 구성한다",
      subtitle: "같은 블록 H의 응답",
      diagram: trace(cells2.slice(0, 4)),
      takeaway: "**네 항목**을 모아 한 계정 값으로 비교한다.",
      narration: "상태 루트 R에서 주소 A의 계정 증명을 확인한다. 네 항목은 논스와 잔액, 저장소 해시와 코드 해시다.",
      mentions: ["상태 루트", "계정 증명", "주소 A", "네 항목"],
    },
    {
      label: "저장소 증명",
      title: "저장소로 기준을 옮긴다",
      subtitle: "같은 블록 H의 응답",
      diagram: trace(cells2.slice(0, 6)),
      takeaway: "앞에서 얻은 **저장소 루트**로 다음 증명을 확인한다.",
      narration: "저장소 루트 S는 계정 증명이 확인해 준 값이다. S 아래에서 슬롯 5를 찾는다.",
      mentions: ["계정 증명", "저장소 루트", "슬롯 5"],
    },
    {
      label: "대조 결과",
      title: "저장값을 대조한다",
      subtitle: "같은 블록 H의 응답",
      diagram: trace(cells2),
      takeaway: "**기대값** 7까지 맞아야 한다.",
      narration: "두 증명을 모두 확인하고 기대값도 일치하면 이 블록의 슬롯 5에서 7을 읽을 수 있다.",
      mentions: ["슬롯 5", "기대값", "일치"],
    },
  ],
};
