import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

type Step = readonly [label: string, role: string];
const path = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

function trace(steps: readonly Step[]): ShortDiagram {
  const nodes: ShortNode[] = steps.map(([label, role], i) => ({
    id: "s" + i, label, role, x: C[path[i][0]], y: R[path[i][1]],
    tone: i === 0 ? "accent" : i === steps.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const RESUME: ShortExplainerSpec = {
  id: "bc87-sresume",
  tag: "재시작",
  question: "증서만 남았다면?",
  scenes: [
    {
      label: "기록",
      title: "마지막으로 어디까지 실행했을까?",
      subtitle: "복제본을 재시작한 직후",
      diagram: trace([["영구 저장소", "남은 기록 읽기"], ["최고 QC", "가장 높은 증서"], ["잠금 QC", "지킬 가지 확인"], ["실행 위치", "처리한 요청 확인"]]),
      takeaway: "**최고 QC**를 알아도 실행 위치까지 알 수 있는 것은 아니다",
      narration: "영구 저장소에 남은 최고 QC와 잠금 QC를 먼저 읽는다. 어느 요청까지 처리했는지 알려면 실행 위치도 따로 찾아야 한다.",
      mentions: ["최고 QC", "실행 위치"],
    },
    {
      label: "복구",
      title: "증서가 가리키는 블록을 찾는다",
      subtitle: "블록 본문이 비어 있다",
      diagram: trace([["남은 QC", "인증한 해시"], ["빠진 블록", "본문 수신"], ["부모 블록", "빠진 가지 복구"], ["실행 보류", "검증 전까지"]]),
      takeaway: "**빠진 블록**과 부모 블록을 받을 때까지 실행을 보류한다",
      narration: "남은 QC에 담긴 해시를 따라 빠진 블록을 받는다. 부모 블록을 따라가다 비어 있는 곳이 나오면 그 블록도 받아야 한다.",
      mentions: ["빠진 블록", "부모 블록"],
    },
    {
      label: "검증",
      title: "요청을 실행할 차례를 지킨다",
      subtitle: "본문과 부모를 확보한 뒤",
      diagram: trace([["QC 검증", "서명과 뷰"], ["블록 해시", "본문과 대조"], ["조상 관계", "부모 확인"], ["확정된 요청", "순서대로 실행"]]),
      takeaway: "**QC 검증**을 마쳐도 블록 해시와 조상 관계를 더 확인해야 한다",
      narration: "QC 검증으로 서명과 뷰를 확인하고 블록 해시와 조상 관계도 대조한다. 그 뒤 확정된 요청을 같은 순서로 실행한다.",
      mentions: ["QC 검증", "블록 해시", "조상 관계"],
    },
  ],
};
