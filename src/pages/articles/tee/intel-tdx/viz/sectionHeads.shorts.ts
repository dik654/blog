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

export const DOMAIN: ShortExplainerSpec = {
  id: "te08-sdomain",
  tag: "호출 방향",
  question: "누가 모듈을 부를까?",
  scenes: [
    {
      label: "생성",
      title: "호스트가 신뢰 도메인 생성을 요청한다",
      subtitle: "실행할 가상 머신을 준비한다",
      diagram: trace([["호스트 VMM", "자원 관리"], ["SEAMCALL", "관리 요청"], ["TDX 모듈", "정책 확인"], ["TD", "생성"]]),
      takeaway: "**SEAMCALL**은 호스트에서 모듈로 가는 요청이다",
      narration: "호스트 VMM이 SEAMCALL로 TDX 모듈에 TD 생성을 요청한다. 모듈이 정책을 확인한다.",
      mentions: ["호스트 VMM", "SEAMCALL", "TDX 모듈", "TD"],
    },
    {
      label: "서비스",
      title: "게스트가 서비스를 요청한다",
      subtitle: "실행 중인 가상 머신에서 출발한다",
      diagram: trace([["TD 게스트", "서비스 요청"], ["TDCALL", "모듈 호출"], ["TDX 모듈", "요청 중재"]]),
      takeaway: "**TDCALL**로 게스트가 모듈을 부른다",
      narration: "TD 게스트가 TDCALL로 TDX 모듈을 호출한다. 모듈은 요청한 서비스에 따라 필요한 처리를 중재한다.",
      mentions: ["TD 게스트", "TDCALL", "TDX 모듈"],
    },
    {
      label: "복귀",
      title: "가상 머신에서 잠시 빠져나온다",
      subtitle: "호스트에 보일 정보를 제한한다",
      diagram: trace([["TD 실행", "일시 중단"], ["TDX 모듈", "내부 상태 저장"], ["호스트 VMM", "필요한 값만"], ["재진입", "상태 복원"]]),
      takeaway: "**TDX 모듈**이 상태를 저장하고 복원한다",
      narration: "TD 실행이 잠시 멈추면 TDX 모듈은 상태를 저장한다. 호스트 VMM에 필요한 정보만 넘기고 재진입 때 상태를 복원한다.",
      mentions: ["TD 실행", "TDX 모듈", "호스트 VMM", "재진입"],
    },
  ],
};

export const ADDRESS: ShortExplainerSpec = {
  id: "te08-saddress",
  tag: "주소 확인",
  question: "메모리는 어디에 연결될까?",
  scenes: [
    {
      label: "전용",
      title: "급여 계산용 페이지에 접근한다",
      subtitle: "전용 주소를 쓰는 경우",
      diagram: trace([["전용 GPA", "게스트 주소"], ["SEPT", "주소 변환"], ["PAMT", "소유자 확인"], ["TD 키", "해당 영역"]]),
      takeaway: "**PAMT**에서 누구에게 할당한 페이지인지 확인한다",
      narration: "전용 GPA에 접근할 때 SEPT의 주소 변환과 PAMT의 소유자 정보, TD 키 선택이 함께 맞아야 한다.",
      mentions: ["전용 GPA", "SEPT", "PAMT", "TD 키"],
    },
    {
      label: "공유",
      title: "입출력에 쓰는 페이지다",
      subtitle: "공유 주소에서 읽은 값은 외부 입력이다",
      diagram: trace([["공유 GPA", "호스트도 봄"], ["입출력", "값 수신"], ["검사", "길이와 형식"], ["계산", "검사 뒤 시작"]]),
      takeaway: "**공유 GPA**는 호스트에 보일 수 있다",
      narration: "공유 GPA에서 호스트와 입출력을 한다. 받은 값의 길이와 형식을 검사하고 통과한 뒤 계산한다.",
      mentions: ["공유 GPA", "입출력", "검사", "계산"],
    },
    {
      label: "소유자",
      title: "관리 표의 소유자가 예상과 다르다",
      subtitle: "결과를 반영하기 전에 멈춘다",
      diagram: trace([["PAMT", "소유자 불일치"], ["관리 작업", "실패"], ["사유", "소유자 기록"], ["재시도", "세대 재확인"]]),
      takeaway: "**관리 작업**을 다시 요청하기 전에는 기록과 현재 세대를 대조한다",
      narration: "PAMT의 소유자가 예상과 달라 관리 작업에 실패했다. 사유를 기록하고 재시도 전에는 현재 세대를 다시 확인한다.",
      mentions: ["PAMT", "관리 작업", "사유", "재시도"],
    },
  ],
};

export const CLOSING: ShortExplainerSpec = {
  id: "te08-sclosing",
  tag: "배포 시험",
  question: "측정값이 맞으면 충분할까?",
  scenes: [
    {
      label: "정상",
      title: "검증에 필요한 자료를 모은다",
      subtitle: "같은 표본으로 두 구성을 비교한다",
      diagram: trace([["서명 보고서", "측정값 대조"], ["TCB", "버전 확인"], ["요청 정보", "일회용 값과 키"], ["결과", "정책 대조"]]),
      takeaway: "**요청 정보**가 이번 수신자와 연결됐는지 확인한다",
      narration: "서명 보고서의 측정값과 TCB 버전을 확인한다. 요청 정보의 일회용 값과 키까지 대조하고 검사 결과에 정책을 적용한다.",
      mentions: ["서명 보고서", "TCB", "요청 정보", "결과"],
    },
    {
      label: "거부",
      title: "모듈 버전과 요청 정보가 모두 맞지 않는다",
      subtitle: "두 사유를 구분해 기록한다",
      diagram: trace([["MRTD", "일치"], ["TCB", "최소 버전 미달"], ["REPORTDATA", "불일치"], ["지급", "0회"]]),
      takeaway: "초기값이 맞아도 **REPORTDATA**를 확인해야 한다",
      narration: "MRTD는 맞았다. 그러나 TCB가 최소 버전보다 낮고 REPORTDATA도 요청과 다르다. 두 사유를 남기고 키 지급은 0회로 유지한다.",
      mentions: ["MRTD", "TCB", "REPORTDATA", "지급"],
    },
    {
      label: "지연",
      title: "실행 중 빠져나오는 일이 잦다",
      subtitle: "가용성 저하와 비밀 노출을 구분한다",
      diagram: trace([["TD 이탈", "빈도 증가"], ["처리 시간", "p99 지연"], ["가용성", "따로 기록"], ["비밀 노출", "별도 확인"]]),
      takeaway: "**처리 시간**이 늘어난 사실만으로 비밀 노출을 판단하지 않는다",
      narration: "TD 이탈이 잦아 처리 시간의 99백분위수가 늘어났다. 가용성 저하를 기록하고 비밀 노출 여부는 따로 확인한다.",
      mentions: ["TD 이탈", "처리 시간", "가용성", "비밀 노출"],
    },
  ],
};
