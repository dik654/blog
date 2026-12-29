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

export const BATCH: ShortExplainerSpec = {
  id: "te14-sbatch",
  tag: "급여 거래",
  question: "거래 한 건에 기록이 몇 개일까?",
  scenes: [
    {
      label: "순서",
      title: "급여 거래의 자리를 정한다",
      subtitle: "실행 전 상태에서 출발한다",
      diagram: trace([["요청", "급여 계산"], ["합의", "순서 결정"], ["거래 묶음", "라운드 41"], ["상태 요약", "a3…"]]),
      takeaway: "**거래 묶음**에 순서와 실행 전 상태를 연결한다",
      narration: "급여 계산 요청이 들어왔다. 합의 계층에서 순서를 정한 거래 묶음은 라운드 41에 처리한다. 상태 요약 a3…는 가정한 예다.",
      mentions: ["요청", "합의", "거래 묶음", "상태 요약"],
    },
    {
      label: "계산",
      title: "실행자들이 같은 입력을 처리한다",
      subtitle: "키는 실행에 필요할 때 받는다",
      diagram: trace([["키 관리자", "대상 확인"], ["실행자", "같은 입력"], ["결과", "상태와 메시지"], ["제출값", "함께 요약"]]),
      takeaway: "**제출값**으로 두 실행자가 같은 결과를 얻었는지 비교한다",
      narration: "키 관리자가 지급 조건을 확인한다. 실행자는 같은 입력에서 결과를 계산하고 상태와 메시지를 하나의 제출값에 묶는다.",
      mentions: ["키 관리자", "실행자", "결과", "제출값"],
    },
    {
      label: "보관",
      title: "결과에 해당하는 데이터를 저장한다",
      subtitle: "서명한 확인서를 남긴다",
      diagram: trace([["저장 노드", "MKVS 자료"], ["저장 확인서", "서명 포함"], ["루트 해시", "제출값과 대조"]]),
      takeaway: "**저장 확인서**로 해당 자료의 보관 여부를 확인한다",
      narration: "저장 노드가 MKVS 자료를 보관하고 저장 확인서를 보낸다. 루트 해시 서비스가 제출값과 함께 확인한다.",
      mentions: ["저장 노드", "저장 확인서", "루트 해시"],
    },
  ],
};

export const FAILURE: ShortExplainerSpec = {
  id: "te14-sfailure",
  tag: "확정 보류",
  question: "어떤 확인이 빠졌을까?",
  scenes: [
    {
      label: "계산",
      title: "두 실행자의 제출값이 다르다",
      subtitle: "같은 라운드에서 비교한 값이다",
      diagram: trace([["A의 결과", "7c…"], ["B의 결과", "e4…"], ["확정", "보류"], ["후속 처리", "예비 실행자"]]),
      takeaway: "**확정**을 멈추고 불일치 처리 절차로 넘긴다",
      narration: "A의 결과는 7c…이고 B의 결과는 e4…다. 일치하지 않아 확정을 보류하고 예비 실행자에게 후속 처리를 맡긴다.",
      mentions: ["A의 결과", "B의 결과", "확정", "후속 처리"],
    },
    {
      label: "저장",
      title: "계산 결과는 같지만 확인서가 없다",
      subtitle: "자료를 다시 읽을 수 있는지 확인한다",
      diagram: trace([["두 결과", "일치"], ["저장 확인서", "누락"], ["가용성", "확인 전"], ["확정", "보류"]]),
      takeaway: "**저장 확인서**가 빠지면 계산이 같아도 기다린다",
      narration: "두 결과가 같아도 저장 확인서가 없으면 자료의 가용성을 확인할 때까지 확정을 보류한다.",
      mentions: ["두 결과", "저장 확인서", "가용성", "확정"],
    },
    {
      label: "키",
      title: "급여 키 요청의 대상이 바뀌었다",
      subtitle: "실행 환경 식별값이 다르다",
      diagram: trace([["대상 확인", "불일치"], ["지급 정책", "거부"], ["키 지급", "0건"]]),
      takeaway: "**키 지급**은 실행 환경과 에포크, 정책을 확인한 뒤에만 허용한다",
      narration: "대상 확인 결과 승인한 실행 환경과 식별값이 다르다. 지급 정책에서 거부하므로 키 지급은 0건이다.",
      mentions: ["대상 확인", "지급 정책", "키 지급"],
    },
  ],
};
