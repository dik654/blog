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

const cells6 = [["보낸 주문", "받은 블록"], ["배포 조건", "버전 고정"], ["같은 L1", "결과 대조"], ["갈래 교체", "공통 조상"], ["다시 실행", "상태 비교"], ["불일치", "배포 중단"], ["복구 대상", "직전 호환판"]] as const;

export const SECTION_6: ShortExplainerSpec = {
  id: "bc165-s6",
  tag: "배포",
  question: "어느 버전을 배포할까?",
  scenes: [
    {
      label: "갈래 교체",
      title: "기준 노드와 비교한다",
      subtitle: "시험 배포에서 확인할 항목",
      diagram: trace(cells6.slice(0, 4)),
      takeaway: "**배포 조건**을 먼저 고정한다",
      narration: "같은 L1 입력에서 영수증과 상태 루트가 일치하는지 결과를 대조한다. 갈래 교체에 대비해 공통 조상도 찾는다.",
      mentions: ["같은 L1", "갈래 교체", "공통 조상"],
    },
    {
      label: "불일치",
      title: "되감고 다시 실행한다",
      subtitle: "시험 배포에서 확인할 항목",
      diagram: trace(cells6.slice(0, 6)),
      takeaway: "**불일치**가 남으면 배포를 중단한다",
      narration: "공통 조상부터 다시 실행한 뒤 결과가 같은지 확인한다. 불일치가 남으면 배포를 중단한다.",
      mentions: ["공통 조상", "다시 실행", "불일치"],
    },
    {
      label: "복구 대상",
      title: "호환되는 버전으로 복귀한다",
      subtitle: "시험 배포에서 확인할 항목",
      diagram: trace(cells6),
      takeaway: "**직전 호환판**이 복구 기준이다",
      narration: "새 기록을 멈추고 직전 호환판으로 돌아간다. 외부로 처리한 결과는 따로 대조한다.",
      mentions: ["직전 호환판"],
    },
  ],
};
