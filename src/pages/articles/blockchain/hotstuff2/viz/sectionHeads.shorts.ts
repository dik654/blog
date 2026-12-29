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

export const COST: ShortExplainerSpec = {
  id: "bc88-scost",
  tag: "검증 조건",
  question: "두 단계면 항상 빠를까?",
  scenes: [
    {
      label: "정상",
      title: "직전 뷰의 이중 인증서가 도착했다",
      subtitle: "두 번 정족수를 채운 경우",
      diagram: trace([["뷰 20", "이중 인증서"], ["뷰 21", "직전 증거 확인"], ["제안 전 대기", "별도 Δ 없음"], ["측정 대상", "정상 경로 지연"]]),
      takeaway: "**뷰 21**에서 직전 증거가 유효하면 제안 전 대기를 줄인다",
      narration: "뷰 21의 주 노드는 뷰 20의 이중 인증서를 확인한다. 제안 전 대기를 줄일 수 있는 이 경우의 지연을 따로 잰다.",
      mentions: ["뷰 21", "제안 전 대기"],
    },
    {
      label: "복구",
      title: "이전 주 노드가 멈춰 증거를 받지 못했다",
      subtitle: "정상 복제본의 보고 대기",
      diagram: trace([["시간 초과", "이동 증거 확인"], ["잠금 보고", "늦은 보고 대기"], ["제안 전 대기", "Ppc + Δ"], ["측정 대상", "복구 지연과 비용"]]),
      takeaway: "**잠금 보고**를 모으는 시간이 제안 전 대기에 들어간다",
      narration: "잠금 보고를 모두 받을 시간이 필요하므로 제안 전 대기가 길다. 메시지와 인증자 수, 본문 크기, 서명 검증과 시간 초과 인증서 비용도 기록한다.",
      mentions: ["잠금 보고", "제안 전 대기"],
    },
    {
      label: "결과",
      title: "어느 경로로 왔든 실행 결과를 대조한다",
      subtitle: "응답하기 전 확인",
      diagram: trace([["기록 복구", "뷰와 잠금"], ["빠진 블록", "해시로 찾기"], ["요청 순서", "마지막 위치 확인"], ["상태 전이", "결과 대조"]]),
      takeaway: "**빠진 블록**을 받은 뒤 요청 순서와 결과까지 확인해야 한다",
      narration: "복구 뒤에는 빠진 블록을 받고 요청 순서를 확인한다. 상태 전이 결과가 같은지 살핀 다음 클라이언트에게 답한다.",
      mentions: ["빠진 블록", "요청 순서"],
    },
  ],
};
