// 장면 1 overview, 장면 2 execution-boundary, 장면 3 identity-key, 장면 4 release-gate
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
    zoom: { path: ["3권 서비스", "6장 실행"], origin: { x: 222, y: 25 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "te14",
  tag: "기밀 계약",
  question: "루트가 맞으면 끝일까?",
  scenes: [
    {
      label: "순서",
      title: "급여 거래 한 건이 라운드 41에 들어간다",
      subtitle: "사파이어에서 처리하는 예",
      diagram: trace([["실행 요청", "급여 거래"], ["합의 계층", "순서 확정"], ["라운드", "41"], ["입력 루트", "a3…"]]),
      takeaway: "**합의 계층**은 실행에 쓸 입력 순서를 정한다",
      narration: "급여 거래의 실행 요청을 받았다. 합의 계층이 라운드 41에서 처리할 순서와 입력 루트 a3…를 정한다. 짧은 값은 설명을 위한 예다.",
      mentions: ["실행 요청", "합의 계층", "라운드", "입력 루트"],
    },
    {
      label: "실행",
      title: "비공개 상태를 읽고 결과를 계산한다",
      subtitle: "키 조건은 순서 확인과 별개다",
      diagram: trace([["키 관리자", "대상과 정책"], ["상태 키", "에포크 확인"], ["ParaTime", "급여 계산"], ["출력 루트", "9f…"], ["메시지", "M"]]),
      takeaway: "**ParaTime**은 바뀐 상태와 보낼 메시지를 함께 계산한다",
      narration: "키 관리자는 실행할 대상과 에포크, 정책을 확인해 상태 키를 준다. ParaTime이 급여를 계산해 출력 루트 9f…와 보낼 메시지 M을 얻는다.",
      mentions: ["키 관리자", "상태 키", "ParaTime", "출력 루트", "메시지"],
    },
    {
      label: "불일치",
      title: "실행자 두 명의 메시지가 다르다",
      subtitle: "출력 루트는 둘 다 9f…다",
      diagram: trace([["실행자 A", "H(M) 5d…"], ["요약값 A", "7c…"], ["실행자 B", "H(M) b2…"], ["요약값 B", "e4…"], ["판정", "불일치"]]),
      takeaway: "**요약값 B**가 A와 달라 같은 결과로 받아들일 수 없다",
      narration: "실행자 A는 H(M)이 5d…여서 요약값 A는 7c…다. 실행자 B는 H(M)이 b2…여서 요약값 B는 e4…다. 두 실행 결과의 판정은 불일치다.",
      mentions: ["실행자 A", "요약값 A", "실행자 B", "요약값 B", "판정"],
    },
    {
      label: "확정",
      title: "계산 결과를 다시 검증한다",
      subtitle: "저장 확인서도 따로 필요하다",
      diagram: trace([["예비 실행자", "결과 재검사"], ["저장 노드", "데이터 보관"], ["저장 확인서", "서명 검사"], ["계약 실행", "조건부 확정"]]),
      takeaway: "**저장 확인서**가 없으면 데이터의 가용성을 확인할 때까지 기다린다",
      narration: "예비 실행자가 결과를 재검사한다. 저장 노드가 받은 자료를 보관하고 저장 확인서를 보낸다. 계약 실행 결과는 계산과 저장을 모두 검증한 뒤 확정한다.",
      mentions: ["예비 실행자", "저장 노드", "저장 확인서", "계약 실행"],
    },
  ],
};
