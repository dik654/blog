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

export const CHECK: ShortExplainerSpec = {
  id: "bc89-scheck",
  tag: "근거 확인",
  question: "무엇을 다시 재야 할까?",
  scenes: [
    {
      label: "이론",
      title: "논문이 설명하는 두 경로를 나눈다",
      subtitle: "진행 증명과 당시 실험",
      diagram: trace([["정상 경로", "선형 통신"], ["지연 구간", "대체 경로"], ["평가 시점", "오래된 구현"], ["현재 검증", "같은 버전 필요"]]),
      takeaway: "**정상 경로**와 대체 경로의 평가 시점이 다르다",
      narration: "논문은 정상 경로에 쓰는 구현과 별개로 비동기 대체 경로의 구현과 평가가 오래됐다고 밝혔다. 평가 시점을 확인하고 실제 적용할 버전에서 다시 잰다.",
      mentions: ["정상 경로", "평가 시점"],
    },
    {
      label: "코드",
      title: "Aptos 한 버전의 처리 경로를 따라간다",
      subtitle: "태그 v1.48.6 · 고정한 예",
      diagram: trace([["버전 고정", "코드 위치 확인"], ["제안과 투표", "메시지별 처리"], ["시간 초과", "인증서 확인"], ["분석 범위", "이 버전의 동작"]]),
      takeaway: "**제안과 투표**를 처리한 기록이 곧 논문 속 대체 경로의 구현 증거는 아니다",
      narration: "버전 고정 뒤 제안과 투표, 시간 초과를 어떤 함수가 처리하는지 확인한다. 이 기록만으로 논문의 Ditto 전체가 구현됐다고 말할 수 없다.",
      mentions: ["버전 고정", "제안과 투표"],
    },
    {
      label: "관찰",
      title: "같은 버전에서 처음부터 다시 확인한다",
      subtitle: "시간 초과에서 재시작까지",
      diagram: trace([["정상 진행", "제안과 응답"], ["시간 초과", "대체 경로 진입"], ["블록 결정", "MVBA 확인"], ["다시 인증", "정상 경로 복귀"], ["재시작", "저장한 상태 확인"]]),
      takeaway: "**블록 결정** 뒤 다시 인증하고 재시작하는 과정까지 구분해 잰다",
      narration: "시간 초과 이후 대체 경로에 들어간 시점과 블록 결정 시점을 구분한다. 결정한 블록을 다시 인증한 뒤의 진행과 재시작 과정도 같은 버전에서 확인한다.",
      mentions: ["시간 초과", "블록 결정", "다시 인증"],
    },
  ],
};
