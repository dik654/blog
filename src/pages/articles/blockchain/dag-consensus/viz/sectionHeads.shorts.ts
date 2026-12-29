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

export const TOTAL: ShortExplainerSpec = {
  id: "bc91-stotal",
  tag: "처리 시간",
  question: "어디서 기다리는 걸까?",
  scenes: [
    {
      label: "인증",
      title: "먼저 거래 원문을 동시에 퍼뜨린다",
      subtitle: "Narwhal · A1의 인증",
      diagram: trace([["묶음 대기", "T1과 다른 거래"], ["작업자", "원문 전파"], ["대표", "해시와 부모 참조"], ["인증 완료", "서명 세 개"]]),
      takeaway: "**작업자**가 원문을 퍼뜨리고 대표가 작은 참조를 다룬다",
      narration: "묶음 대기 뒤 작업자가 원문을 퍼뜨린다. 대표는 해시와 부모를 참조해 A1을 제안한다. 인증 완료 시점에는 아직 실행 차례를 모른다.",
      mentions: ["작업자", "대표", "인증 완료"],
    },
    {
      label: "결정",
      title: "A1은 언제 실행 순서에 들어갈까?",
      subtitle: "부분 동기식 Bullshark",
      diagram: trace([["다음 라운드", "B3와 C3"], ["두 표", "A2를 가리킴"], ["앵커 결정", "A2 확정"], ["공통 정렬", "A1의 차례"]]),
      takeaway: "**앵커 결정** 뒤에는 공통 정렬 규칙을 적용할 수 있다",
      narration: "A2를 가리키는 두 표를 확인해 앵커 결정을 마친다. 공통 정렬 규칙을 적용하면 도착 시각이 달라도 같은 차례를 얻는다.",
      mentions: ["두 표", "앵커 결정", "공통 정렬"],
    },
    {
      label: "실행",
      title: "처리량을 잴 때 마지막까지 포함한다",
      subtitle: "거래의 결과를 확인하는 단계",
      diagram: trace([["원문 회수", "빠진 묶음 받기"], ["검증", "중복 제거"], ["상태 전이", "T1 한 번 실행"], ["완료 확인", "실행 영수증"]]),
      takeaway: "**원문 회수**와 상태 전이에 걸린 시간도 전체 지연에 들어간다",
      narration: "원문 회수와 검증을 마친 뒤에야 상태 전이 결과를 알 수 있다. 인증된 블록 수만 보고 이미 확정된 초당 거래 수를 짐작할 수는 없다.",
      mentions: ["원문 회수", "상태 전이"],
    },
  ],
};
