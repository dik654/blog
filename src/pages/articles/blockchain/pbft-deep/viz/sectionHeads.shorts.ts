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

export const REPLY: ShortExplainerSpec = {
  id: "bc85-sreply",
  tag: "고객 응답",
  question: "한 번 더 요청하면 또 보낼까?",
  scenes: [
    {
      label: "준비",
      title: "복제본 하나가 실행 조건을 갖췄다",
      subtitle: "PBFT의 복제본 판정",
      diagram: trace([["이번 순번", "42번"], ["준비 완료", "prepared"], ["같은 확정 표", "세 대의 COMMIT"], ["실행 조건", "해당 복제본 충족"]]),
      takeaway: "**준비 완료**와 같은 확정 표 세 개를 확인해도 고객이 답을 받은 것은 아니다",
      narration: "이번 순번은 42번이다. 복제본 한 대가 준비 완료 여부와 같은 확정 표 세 개를 확인하면 실행할 조건을 갖춘다. 고객에게 보낼 결과는 언제 생길까?",
      mentions: ["이번 순번", "준비 완료", "같은 확정 표"],
    },
    {
      label: "실행",
      title: "41번까지 계산한 뒤 42번을 실행한다",
      subtitle: "송금 결과 확인",
      diagram: trace([["실행 순서", "41번 뒤 42번"], ["송금 10", "Bob에게 반영"], ["복제본의 답", "타임스탬프 71"], ["고객이 받은 답", "일치하는 두 개"]]),
      takeaway: "**복제본의 답**과 고객이 받은 답을 시각과 결과로 대조한다",
      narration: "실행 순서를 지키며 42번을 처리하면 복제본의 답이 나온다. 고객이 받은 답 중 서로 다른 두 복제본의 시각과 결과가 같아야 성공으로 판단한다.",
      mentions: ["복제본의 답", "고객이 받은 답"],
    },
    {
      label: "재전송",
      title: "답을 받지 못한 고객이 같은 요청을 보낸다",
      subtitle: "이전 응답을 기억한 경우",
      diagram: trace([["재요청", "같은 고객"], ["시각 확인", "타임스탬프 71"], ["이전 결과", "이미 처리함"], ["기존 답 재전송", "다시 송금하지 않음"]]),
      takeaway: "**시각 확인** 뒤 이전 결과를 돌려주면 같은 요청을 중복 실행하지 않는다",
      narration: "시각 확인으로 같은 요청임을 알아낸 복제본은 이전 결과를 돌려준다. PBFT 밖의 결제나 다른 데이터베이스까지 한 번만 바뀐다는 보장은 따로 필요하다.",
      mentions: ["시각 확인", "이전 결과"],
    },
  ],
};
