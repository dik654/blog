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

export const WHO: ShortExplainerSpec = {
  id: "te12-swho",
  tag: "역할 구분",
  question: "누가 급여 키를 내줄까?",
  scenes: [
    {
      label: "등록",
      title: "급여 컴퓨터 한 대가 등록된다",
      subtitle: "현재 상태는 아직 모른다",
      diagram: trace([["에이전트", "식별 정보"], ["등록자", "EK와 AK"], ["등록 결과", "신원 기록"]]),
      takeaway: "**등록자**에게 등록한 뒤에도 실행 상태를 따로 확인한다",
      narration: "에이전트가 식별 정보를 보낸다. 등록자가 보증 키인 EK와 증명 키인 AK를 확인한다. 등록 결과에는 신원 정보가 남는다.",
      mentions: ["에이전트", "등록자", "등록 결과"],
    },
    {
      label: "요청",
      title: "이번 요청의 증거를 받는다",
      subtitle: "검증할 PCR도 지정한다",
      diagram: trace([["검증자", "일회용 값"], ["에이전트", "보고서와 로그"], ["TPM", "AK로 서명"], ["증거", "이번 요청 대조"]]),
      takeaway: "**검증자**는 요청과 보고서가 서로 맞는지 대조한다",
      narration: "검증자가 일회용 값을 보낸다. 에이전트가 TPM에서 AK로 서명한 보고서와 로그를 모아 이번 요청의 증거로 보낸다.",
      mentions: ["검증자", "에이전트", "TPM", "증거"],
    },
    {
      label: "승인",
      title: "검증 결과에 업무 정책을 적용한다",
      subtitle: "급여 키의 수신자를 확인한다",
      diagram: trace([["검증자", "증거 평가"], ["서비스 이용자", "업무 정책 대조"], ["수신자", "통신 채널 확인"], ["급여 키", "승인 뒤 지급"]]),
      takeaway: "**서비스 이용자**가 업무 권한을 확인한다",
      narration: "검증자가 증거를 평가하면 서비스 이용자가 업무 정책과 수신자 정보를 확인한다. 모두 맞아야 급여 키를 준다.",
      mentions: ["검증자", "서비스 이용자", "수신자", "급여 키"],
    },
  ],
};

export const WHEN: ShortExplainerSpec = {
  id: "te12-swhen",
  tag: "검사 시점",
  question: "부팅한 뒤 무엇이 달라질까?",
  scenes: [
    {
      label: "부팅",
      title: "시작할 때 쓴 이미지를 확인한다",
      subtitle: "측정 부팅에서 확인할 값",
      diagram: trace([["부팅 로그", "펌웨어와 이미지"], ["PCR", "기록 대조"], ["부팅 정책", "허용 상태"]]),
      takeaway: "**부팅 정책**으로 시작할 때의 이미지를 확인한다",
      narration: "부팅 로그에 있는 펌웨어와 이미지의 측정값으로 PCR을 다시 계산한다. 기록이 맞으면 부팅 정책에서 허용하는 상태인지 살핀다.",
      mentions: ["부팅 로그", "PCR", "부팅 정책"],
    },
    {
      label: "실행",
      title: "세 파일을 열어 측정했다",
      subtitle: "PCR 10에 차례로 누적한다",
      diagram: trace([["파일 1", "h₁"], ["파일 2", "h₂"], ["파일 3", "h₃′"], ["PCR 10", "v3와 일치"]]),
      takeaway: "**PCR 10**과 일치하는 기록에도 바뀐 파일이 있을 수 있다",
      narration: "파일 1과 파일 2에 이어 바뀐 파일 3을 측정한다. 그 순서로 계산한 v3가 PCR 10과 같다.",
      mentions: ["파일 1", "파일 2", "파일 3", "PCR 10"],
    },
    {
      label: "정책",
      title: "목록에 없는 해시값을 발견한다",
      subtitle: "나머지 조건이 모두 1이어도 같다",
      diagram: trace([["일관성 L", "1"], ["정책 P", "0"], ["수신자 C", "1로 가정"], ["지급 R", "0"]]),
      takeaway: "**정책 P**가 0인 경우 수신자를 확인해도 지급할 수 없다",
      narration: "일관성 L은 1이고 수신자 C도 1로 가정한다. 정책 P가 0이라 지급 R은 0이다.",
      mentions: ["일관성 L", "정책 P", "수신자 C", "지급 R"],
    },
  ],
};

export const RECEIPT: ShortExplainerSpec = {
  id: "te12-sreceipt",
  tag: "실패 시험",
  question: "언제 검증을 다시 할까?",
  scenes: [
    {
      label: "과거",
      title: "예전에 서명한 보고서가 왔다",
      subtitle: "이번 요청과 다르다",
      diagram: trace([["보고서 서명", "유효"], ["일회용 값", "불일치"], ["최신성 N", "0"], ["지급 R", "0"]]),
      takeaway: "**일회용 값**이 다르므로 키를 내주지 않는다",
      narration: "보고서 서명은 맞지만 일회용 값이 다르다. 최신성 N이 0이라 지급 R은 0이다.",
      mentions: ["보고서 서명", "일회용 값", "최신성 N", "지급 R"],
    },
    {
      label: "수신자",
      title: "검증을 마친 뒤 채널이 바뀌었다",
      subtitle: "실제 수신자를 다시 확인한다",
      diagram: trace([["에이전트", "검증 통과"], ["수신 채널", "변경"], ["연결 C", "0"], ["조치", "다시 검증"]]),
      takeaway: "**수신 채널**이 바뀌면 검증한 상대와 대조한다",
      narration: "에이전트가 검증을 통과한 뒤 수신 채널이 달라졌다. 연결 C를 0으로 두고 후속 조치로 다시 검증한다.",
      mentions: ["에이전트", "수신 채널", "연결 C", "조치"],
    },
    {
      label: "전달",
      title: "데이터를 보내다 처리가 멈췄다",
      subtitle: "전달 여부를 모르는 경우",
      diagram: trace([["시도 ID", "작업 확인"], ["전달 기록", "완료 불명"], ["재전송", "보류"], ["조치", "결과 대조"]]),
      takeaway: "**전달 기록**을 확인하지 않고 보내기를 반복하지 않는다",
      narration: "시도 ID로 전달 기록을 찾는다. 완료 여부가 불분명하면 재전송을 보류한다. 다음 조치는 실제 처리 결과와 기록을 대조하는 일이다.",
      mentions: ["시도 ID", "전달 기록", "재전송", "조치"],
    },
  ],
};
