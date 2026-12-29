// 장면 1 overview, 장면 2 architecture, 장면 3 memory-lifecycle, 장면 4 measurement-attestation, 장면 5 release-gate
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
    zoom: { path: ["2권 장치", "3장 격리"], origin: { x: 222, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "te08",
  tag: "신뢰 도메인",
  question: "가상 머신은 누가 관리할까?",
  scenes: [
    {
      label: "급여 작업",
      title: "이번에는 운영체제도 안으로 옮긴다",
      subtitle: "인텔 TDX의 신뢰 도메인 예",
      diagram: trace([["격리한 부분", "급여 계산"], ["게스트", "운영체제와 앱"], ["TD", "가상 머신"], ["호스트", "시간과 입출력"]]),
      takeaway: "급여 계산과 운영체제를 **TD** 안에서 실행한다",
      narration: "앞에서 격리한 부분은 급여 계산과 키 관리였다. 이번에는 운영체제와 앱을 게스트로 묶어 TD 안에 둔다. 호스트는 실행 시간과 입출력을 관리한다.",
      mentions: ["격리한 부분", "게스트", "TD", "호스트"],
    },
    {
      label: "주소",
      title: "같은 게스트에서 주소를 두 종류로 나눈다",
      subtitle: "급여 데이터를 주고받는 경우",
      diagram: trace([["전용 주소", "내부 계산"], ["공유 주소", "호스트와 입출력"], ["수신 값", "다시 검사"], ["처리", "검사 뒤 허용"]]),
      takeaway: "**공유 주소**에서 받은 값은 다시 확인한다",
      narration: "전용 주소에서 내부 계산을 한다. 호스트와 입출력할 때는 공유 주소를 쓴다. 수신 값을 검사하고 통과한 요청만 처리한다.",
      mentions: ["전용 주소", "공유 주소", "수신 값", "처리"],
    },
    {
      label: "재시도",
      title: "중단된 작업 7번이 예전 페이지를 가리킨다",
      subtitle: "페이지를 다시 할당한 예",
      diagram: trace([["작업 기록", "세대 3"], ["현재 페이지", "세대 4"], ["세대 비교", "3과 4"], ["반영", "0회"]]),
      takeaway: "**세대 비교**에서 다르면 예전 요청을 적용하지 않는다",
      narration: "작업 기록에는 세대 3이지만 현재 페이지는 세대 4다. 세대 비교에서 불일치를 발견해 이 요청의 반영 횟수는 0회다.",
      mentions: ["작업 기록", "현재 페이지", "세대 비교", "반영"],
    },
    {
      label: "측정",
      title: "페이지 두 장을 차례로 넣는다",
      subtitle: "P1을 먼저 측정한 경우",
      diagram: trace([["시작값", "D0"], ["P1 추가", "D1"], ["P2 추가", "D2"], ["MRTD", "D2로 확정"], ["RTMR", "실행 중 갱신"]]),
      takeaway: "**MRTD**를 확정한 뒤 실행 중 측정값은 RTMR에 쌓는다",
      narration: "시작값 D0에 P1 추가로 D1이 되고 P2 추가로 D2가 된다. MRTD를 D2로 확정하고 실행 중에는 RTMR에 측정값을 쌓는다.",
      mentions: ["시작값", "P1 추가", "P2 추가", "MRTD", "RTMR"],
    },
    {
      label: "배포",
      title: "초기 측정값이 맞아도 버전을 확인한다",
      subtitle: "모듈이 최소 기준에 못 미친 경우",
      diagram: trace([["초기 측정값", "일치"], ["모듈 TCB", "기준 미달"], ["키 지급", "0회"], ["가상 머신", "처리 보류"]]),
      takeaway: "**모듈 TCB**가 오래됐으면 급여 키를 주지 않는다",
      narration: "초기 측정값은 맞지만 모듈 TCB 버전이 기준보다 낮다. 키 지급은 0회이고 이 가상 머신에서 급여 처리를 보류한다.",
      mentions: ["초기 측정값", "모듈 TCB", "키 지급", "가상 머신"],
    },
  ],
};
