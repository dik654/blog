import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];
const positions = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

function trace(cells: readonly Cell[]): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([label, role], i) => ({
    id: "step" + i, x: C[positions[i][0]], y: R[positions[i][1]], label, role,
    tone: i === 0 ? "accent" : i === cells.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

const cells1 = [["변경 제안", "규칙의 이름"], ["글램스터담", "시험 준비"], ["일정표", "세폴리아"], ["예정일", "10월 6일"], ["확인할 곳", "메인넷"], ["활성화 칸", "날짜 없음"], ["판단", "추가 확인"]] as const;

export const SECTION_1: ShortExplainerSpec = {
  id: "bc32-s1",
  tag: "기준일",
  question: "시험일이 곧 출시일일까?",
  scenes: [
    {
      label: "예정일",
      title: "규칙과 시험 일정을 찾는다",
      subtitle: "10월 4일 당시의 기록으로 출발한다",
      diagram: trace(cells1.slice(0, 4)),
      takeaway: "**글램스터담**의 시험망 일정을 먼저 읽는다.",
      narration: "일정표에 세폴리아와 10월 6일이 적혀 있다.",
      mentions: ["일정표", "세폴리아", "10월 6일"],
    },
    {
      label: "활성화 칸",
      title: "쓸 네트워크를 찾는다",
      subtitle: "10월 4일 당시의 기록으로 출발한다",
      diagram: trace(cells1.slice(0, 6)),
      takeaway: "**메인넷** 행은 비어 있다.",
      narration: "거래를 보낼 곳은 메인넷이다. 활성화 칸에 날짜가 없다.",
      mentions: ["메인넷", "활성화 칸"],
    },
    {
      label: "판단",
      title: "지금 가능한 일만 고른다",
      subtitle: "10월 4일 당시의 기록으로 출발한다",
      diagram: trace(cells1),
      takeaway: "**시험 준비**는 가능하다.",
      narration: "글램스터담의 시험 준비는 시작해도 메인넷에 적용되는지는 추가 확인이 필요하다.",
      mentions: ["글램스터담", "시험 준비", "메인넷", "추가 확인"],
    },
  ],
};

const cells3 = [["변경 제안", "기준일"], ["10월 4일", "문서 열람"], ["에포크", "353024"], ["초 단위 값", "1791294816"], ["UTC 변환", "10월 6일"], ["시각", "13:53:36"], ["대상", "세폴리아"]] as const;

export const SECTION_3: ShortExplainerSpec = {
  id: "bc32-s3",
  tag: "시각",
  question: "표의 숫자는 어느 날일까?",
  scenes: [
    {
      label: "초 단위 값",
      title: "확인한 날과 두 값을 기록한다",
      subtitle: "당시 세폴리아 표에 적힌 두 값이다",
      diagram: trace(cells3.slice(0, 4)),
      takeaway: "**10월 4일**은 문서를 읽은 날이다.",
      narration: "에포크 353024 옆에 초 단위 값 1791294816이 있다.",
      mentions: ["에포크", "353024", "초 단위 값", "1791294816"],
    },
    {
      label: "시각",
      title: "시각으로 바꿔 읽는다",
      subtitle: "당시 세폴리아 표에 적힌 두 값이다",
      diagram: trace(cells3.slice(0, 6)),
      takeaway: "**UTC 변환**으로 일정의 시각을 읽는다.",
      narration: "10월 6일의 13:53:36이므로 문서 열람은 이틀 앞선다.",
      mentions: ["문서 열람", "10월 6일", "13:53:36"],
    },
    {
      label: "대상",
      title: "망 이름을 덧붙인다",
      subtitle: "당시 세폴리아 표에 적힌 두 값이다",
      diagram: trace(cells3),
      takeaway: "**대상**은 세폴리아다.",
      narration: "세폴리아에서 준비할 일정이다. 다른 곳의 적용을 뜻하지 않는다.",
      mentions: ["세폴리아"],
    },
  ],
};

const cells4 = [["변경 제안", "10월 4일"], ["문서 번호", "7773"], ["문서 상태", "Review"], ["예정 목록", "7732와 7928"], ["시험망 일정", "10월 6일"], ["메인넷 일정", "미정"], ["서비스 판단", "지원 보류"]] as const;

export const SECTION_4: ShortExplainerSpec = {
  id: "bc32-s4",
  tag: "상태표",
  question: "한 행에서 무엇을 읽을까?",
  scenes: [
    {
      label: "예정 목록",
      title: "문서의 상태를 먼저 읽는다",
      subtitle: "제안 목록과 실행 일정을 나란히 본다",
      diagram: trace(cells4.slice(0, 4)),
      takeaway: "**문서 상태**는 Review다.",
      narration: "문서 번호 7773의 예정 목록에는 두 제안이 있다.",
      mentions: ["문서 번호", "7773", "예정 목록"],
    },
    {
      label: "메인넷 일정",
      title: "활성화 표로 옮긴다",
      subtitle: "제안 목록과 실행 일정을 나란히 본다",
      diagram: trace(cells4.slice(0, 6)),
      takeaway: "**시험망 일정**은 10월 6일이다.",
      narration: "시험망 일정과 달리 메인넷 일정은 미정이다.",
      mentions: ["시험망 일정", "메인넷 일정", "미정"],
    },
    {
      label: "서비스 판단",
      title: "서비스 지원을 판단한다",
      subtitle: "제안 목록과 실행 일정을 나란히 본다",
      diagram: trace(cells4),
      takeaway: "**메인넷 일정**을 더 확인해야 한다.",
      narration: "문서 상태와 예정 목록만으로는 출시를 정하지 못한다. 그래서 서비스 판단은 지원 보류다.",
      mentions: ["문서 상태", "예정 목록", "서비스 판단", "지원 보류"],
    },
  ],
};

const cells8 = [["변경 제안", "활성화 표"], ["후디", "날짜 추가"], ["에포크", "143616"], ["후디 일정", "12월 15일"], ["메인넷", "여전히 빈칸"], ["일정 판정", "메인넷 미정"], ["실행 여부", "관측 필요"]] as const;

export const SECTION_8: ShortExplainerSpec = {
  id: "bc32-s8",
  tag: "적용 확인",
  question: "지금도 빈칸일까?",
  scenes: [
    {
      label: "후디 일정",
      title: "후디 일정을 다시 읽는다",
      subtitle: "12월 29일의 EIP-7773을 확인한다",
      diagram: trace(cells8.slice(0, 4)),
      takeaway: "**에포크** 143616이 적혔다.",
      narration: "후디 일정은 12월 15일이다. 앞의 기록에는 없던 날짜다.",
      mentions: ["후디", "후디 일정", "12월 15일"],
    },
    {
      label: "일정 판정",
      title: "메인넷 행을 따로 본다",
      subtitle: "12월 29일의 EIP-7773을 확인한다",
      diagram: trace(cells8.slice(0, 6)),
      takeaway: "**메인넷**은 여전히 빈칸이다.",
      narration: "후디의 날짜를 메인넷에 옮겨 적지 않는다. 메인넷 미정으로 둔다.",
      mentions: ["후디", "메인넷", "메인넷 미정"],
    },
    {
      label: "실행 여부",
      title: "관측한 자료를 더한다",
      subtitle: "12월 29일의 EIP-7773을 확인한다",
      diagram: trace(cells8),
      takeaway: "**실행 여부**는 블록에서 확인한다.",
      narration: "실행 여부를 알려면 해당 네트워크의 실제 기록이 필요하다.",
      mentions: ["실행 여부"],
    },
  ],
};

const cells9 = [["변경 제안", "헤고타"], ["제안 7805", "FOCIL"], ["10월 4일", "포함 예정"], ["12월 29일", "이번에 제외"], ["다른 제안", "8141"], ["프레임 거래", "예정 유지"], ["활성화 날짜", "비어 있음"]] as const;

export const SECTION_9: ShortExplainerSpec = {
  id: "bc32-s9",
  tag: "예정 변경",
  question: "예정은 어떻게 바뀔까?",
  scenes: [
    {
      label: "12월 29일",
      title: "같은 제안의 두 기록을 비교한다",
      subtitle: "헤고타의 7805를 따라간다",
      diagram: trace(cells9.slice(0, 4)),
      takeaway: "**제안 7805**가 예정에서 제외로 바뀌었다.",
      narration: "10월 4일에 포함 예정이던 제안 7805는 12월 29일 열람본에서 빠졌다.",
      mentions: ["제안 7805", "10월 4일", "포함 예정", "12월 29일"],
    },
    {
      label: "프레임 거래",
      title: "같은 목록의 다른 제안을 본다",
      subtitle: "헤고타의 7805를 따라간다",
      diagram: trace(cells9.slice(0, 6)),
      takeaway: "**8141**은 그대로다.",
      narration: "다른 제안 8141은 12월 29일에도 포함 예정으로 남았다.",
      mentions: ["포함 예정", "12월 29일", "다른 제안", "8141"],
    },
    {
      label: "활성화 날짜",
      title: "실제 적용 조건도 확인한다",
      subtitle: "헤고타의 7805를 따라간다",
      diagram: trace(cells9),
      takeaway: "**활성화 날짜**는 비어 있다.",
      narration: "프레임 거래가 포함 예정이어도 활성화 날짜를 알 수는 없다.",
      mentions: ["포함 예정", "프레임 거래", "활성화 날짜"],
    },
  ],
};
