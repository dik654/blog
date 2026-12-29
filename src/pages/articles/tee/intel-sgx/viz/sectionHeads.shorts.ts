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

export const INLET: ShortExplainerSpec = {
  id: "te07-sinlet",
  tag: "급여 요청",
  question: "입력과 키는 어디로 갈까?",
  scenes: [
    {
      label: "도착",
      title: "호스트가 급여 요청을 받는다",
      subtitle: "아직 신뢰 범위 밖이다",
      diagram: trace([["급여 요청", "외부 입력"], ["호스트", "호출 준비"], ["ECALL", "포인터와 길이"]]),
      takeaway: "**ECALL**은 안쪽 코드를 부르는 통로다",
      narration: "급여 요청을 받은 호스트가 인클레이브 안으로 들어가는 호출인 ECALL을 준비한다. 이때 입력의 위치와 길이를 제시한다.",
      mentions: ["급여 요청", "호스트", "ECALL"],
    },
    {
      label: "처리",
      title: "인클레이브가 입력을 검사한다",
      subtitle: "허용한 크기와 형식을 확인한다",
      diagram: trace([["포인터", "범위 확인"], ["복사본", "형식 검사"], ["급여 계산", "키 사용"], ["내부 상태", "확정"]]),
      takeaway: "검사를 통과한 **복사본**으로 계산한다",
      narration: "포인터와 길이가 허용 범위에 있는지 확인한다. 안쪽 복사본의 형식도 검사하고 급여 계산에 키를 쓴 뒤 내부 상태를 확정한다.",
      mentions: ["포인터", "복사본", "급여 계산", "내부 상태"],
    },
    {
      label: "응답",
      title: "호스트에는 필요한 결과만 돌려준다",
      subtitle: "저장할 내부 키는 밖에 보내지 않는다",
      diagram: trace([["계산 결과", "필요한 값"], ["출력 복사", "최소한만"], ["호스트", "결과 수신"], ["급여 키", "안쪽에 유지"]]),
      takeaway: "**급여 키**는 밖으로 복사하지 않는다",
      narration: "계산 결과에서 필요한 값만 추려 출력 복사를 마친다. 호스트가 결과를 받아도 급여 키는 인클레이브 안에 남는다.",
      mentions: ["계산 결과", "출력 복사", "호스트", "급여 키"],
    },
  ],
};

export const PAGES: ShortExplainerSpec = {
  id: "te07-spages",
  tag: "페이지 관리",
  question: "페이지는 누가 읽을까?",
  scenes: [
    {
      label: "관리",
      title: "운영체제가 메모리를 관리한다",
      subtitle: "페이지 하나를 따라간다",
      diagram: trace([["운영체제", "자원 관리"], ["EPC 페이지", "4KB"], ["페이지 정보", "소유자와 종류"]]),
      takeaway: "**페이지 정보**로 어느 인클레이브의 것인지 구분한다",
      narration: "운영체제는 4KB 크기의 EPC 페이지를 관리한다. 페이지 정보에는 어느 인클레이브의 어떤 페이지인지 표시된다.",
      mentions: ["운영체제", "EPC 페이지", "페이지 정보"],
    },
    {
      label: "확인",
      title: "CPU가 읽기 요청을 검사한다",
      subtitle: "관리 정보에 기록한 조건과 대조한다",
      diagram: trace([["읽기 요청", "현재 주체"], ["EPCM", "주체와 종류"], ["CPU", "권한 대조"], ["허용", "조건 일치"]]),
      takeaway: "**CPU**가 권한을 확인한다",
      narration: "읽기 요청이 오면 EPCM의 소유자와 종류, 권한에 맞는지 CPU가 검사한다. 조건에 맞는 접근만 허용한다.",
      mentions: ["읽기 요청", "EPCM", "CPU", "허용"],
    },
    {
      label: "재시도",
      title: "중단된 요청이 다시 왔다",
      subtitle: "페이지 상태는 달라질 수 있다",
      diagram: trace([["예전 요청", "기록 대조"], ["현재 페이지", "주소와 소유자"], ["상태와 버전", "다시 확인"], ["불일치", "재시도 중단"]]),
      takeaway: "**현재 페이지**의 상태를 다시 확인한 뒤 처리한다",
      narration: "예전 요청을 그대로 실행하지 않는다. 현재 페이지의 주소와 소유자, 상태와 버전을 다시 확인한다. 불일치가 있으면 멈춘다.",
      mentions: ["예전 요청", "현재 페이지", "상태와 버전", "불일치"],
    },
  ],
};

export const TRIAL: ShortExplainerSpec = {
  id: "te07-strial",
  tag: "실패 시험",
  question: "어느 단계에서 멈출까?",
  scenes: [
    {
      label: "길이",
      title: "ECALL 길이가 허용 범위를 넘는다",
      subtitle: "복사 전 확인이다",
      diagram: trace([["ECALL", "길이 초과"], ["입력 복사", "거부"], ["상태 확정", "0회"]]),
      takeaway: "**입력 복사** 전에 길이를 확인한다",
      narration: "ECALL 길이가 너무 커 입력 복사를 거부한다. 이 요청으로 인한 상태 확정은 0회다.",
      mentions: ["ECALL", "입력 복사", "상태 확정"],
    },
    {
      label: "응답",
      title: "OCALL 결과가 요청과 맞지 않는다",
      subtitle: "응답 형식과 작업 번호를 대조한다",
      diagram: trace([["OCALL", "외부 입출력"], ["작업 번호", "불일치"], ["이전 상태", "복귀"], ["상태 확정", "0회"]]),
      takeaway: "**작업 번호**가 맞지 않으면 이전 상태로 되돌린다",
      narration: "OCALL로 외부 입출력을 요청했다. 응답의 작업 번호가 달라 이전 상태로 돌린다. 상태 확정은 0회다.",
      mentions: ["OCALL", "작업 번호", "이전 상태", "상태 확정"],
    },
    {
      label: "기한",
      title: "예전 보고서의 일회용 값이 왔다",
      subtitle: "현재 TCB 상태도 따로 확인한다",
      diagram: trace([["보고서", "서명 일치"], ["일회용 값", "예전 요청"], ["키 지급", "0회"], ["실패 이유", "최신성"]]),
      takeaway: "**키 지급**을 거부한 이유를 남긴다",
      narration: "보고서 서명이 맞아도 일회용 값이 예전 요청의 것이면 키 지급은 0회다. 실패 이유에는 최신성을 확인할 수 없었다고 쓴다.",
      mentions: ["보고서", "일회용 값", "키 지급", "실패 이유"],
    },
  ],
};
