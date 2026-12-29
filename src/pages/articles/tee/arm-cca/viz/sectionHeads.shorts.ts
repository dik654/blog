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

export const OWN: ShortExplainerSpec = {
  id: "te11-sown",
  tag: "메모리 소유권",
  question: "호스트도 G1을 읽을까?",
  scenes: [
    {
      label: "처음",
      title: "G1은 일반 영역에 있다",
      subtitle: "같은 장치의 메모리 한 단위",
      diagram: trace([["G1", "일반 영역"], ["호스트", "직접 관리"], ["읽기", "허용"]]),
      takeaway: "**G1**의 처음 소유자는 일반 영역이다",
      narration: "G1이 일반 영역에 있다. 호스트가 이 메모리를 관리하며 읽기 권한도 가진다.",
      mentions: ["G1", "호스트", "읽기"],
    },
    {
      label: "인계",
      title: "이전 접근을 정리한 뒤 넘긴다",
      subtitle: "보호 표의 배정을 바꾼다",
      diagram: trace([["G1", "기존 경로 정리"], ["호스트", "위임 요청"], ["GPT", "영역 변경"], ["렐름", "새 소유자"]]),
      takeaway: "**GPT**에서 현재 소유 영역을 확인한다",
      narration: "G1의 이전 경로를 정리한다. 호스트가 위임을 요청하고 검사가 끝나면 GPT의 기록이 바뀌어 렐름이 새 소유자가 된다.",
      mentions: ["G1", "호스트", "GPT", "렐름"],
    },
    {
      label: "이후",
      title: "호스트가 같은 메모리를 읽으려 한다",
      subtitle: "현재 소유자가 달라졌다",
      diagram: trace([["호스트", "읽기 요청"], ["GPC", "보호 검사"], ["GPT", "렐름 소유"], ["읽기", "거부"]]),
      takeaway: "**GPC**에서 확인하는 기준은 현재 상태다",
      narration: "호스트가 같은 메모리에 읽기를 요청한다. GPC는 GPT의 현재 소유 영역을 확인하고 요청을 거부한다.",
      mentions: ["호스트", "GPC", "GPT", "읽기"],
    },
  ],
};

export const ROLES: ShortExplainerSpec = {
  id: "te11-sroles",
  tag: "요청 방향",
  question: "호스트와 렐름의 요청은?",
  scenes: [
    {
      label: "관리",
      title: "급여 가상 머신을 준비한다",
      subtitle: "호스트의 요청이다",
      diagram: trace([["호스트", "일반 영역"], ["RMI", "렐름 생성"], ["RMM", "자원 확인"]]),
      takeaway: "**RMI**로 관리 작업을 요청한다",
      narration: "호스트가 RMI로 렐름 생성을 요청한다. RMM이 쓸 수 있는 자원과 상태를 확인한다.",
      mentions: ["호스트", "RMI", "RMM"],
    },
    {
      label: "실행",
      title: "렐름에서 가상 CPU를 시작한다",
      subtitle: "준비한 실행 상태를 쓴다",
      diagram: trace([["RMM", "실행 중재"], ["REC", "가상 CPU 상태"], ["렐름", "급여 계산"]]),
      takeaway: "**REC**는 렐름 가상 CPU의 실행 상태를 담는다",
      narration: "RMM이 실행을 중재한다. REC에 준비한 가상 CPU 상태로 렐름에서 급여 계산을 시작한다.",
      mentions: ["RMM", "REC", "렐름"],
    },
    {
      label: "서비스",
      title: "이번에는 증명 토큰을 요청한다",
      subtitle: "요청을 시작하는 쪽이 달라진다",
      diagram: trace([["렐름", "증명 요청"], ["RSI", "서비스 호출"], ["RMM", "요청 중재"], ["토큰", "검증할 증거"]]),
      takeaway: "**RSI**는 렐름에서 서비스를 요청할 때 쓴다",
      narration: "렐름이 RSI를 통해 증명을 요청한다. RMM이 요청을 중재하고 토큰은 검증에 쓸 증거가 된다.",
      mentions: ["렐름", "RSI", "RMM", "토큰"],
    },
  ],
};

export const BLOCK: ShortExplainerSpec = {
  id: "te11-sblock",
  tag: "배포 시험",
  question: "무엇이 남으면 멈출까?",
  scenes: [
    {
      label: "자원",
      title: "위임하기 전에 장치 접근을 확인한다",
      subtitle: "예전 접근 권한이 남은 경우",
      diagram: trace([["기존 DMA", "연결 남음"], ["장치 정책", "조건 미달"], ["위임", "거부"]]),
      takeaway: "**장치 정책**을 통과하지 못한 메모리는 넘기지 않는다",
      narration: "기존 DMA 연결이 남아 장치 정책을 통과하지 못했다. 위임을 거부한다.",
      mentions: ["기존 DMA", "장치 정책", "위임"],
    },
    {
      label: "증명",
      title: "확인값이 다른 토큰을 평가한다",
      subtitle: "서명은 유효하다",
      diagram: trace([["서명 검사", "통과"], ["요청 대조", "확인값 불일치"], ["키 지급", "0회"]]),
      takeaway: "**요청 대조**가 실패하면 키를 주지 않는다",
      narration: "서명 검사는 통과했다. 요청 대조에서 확인값이 맞지 않아 키 지급은 0회다.",
      mentions: ["서명 검사", "요청 대조", "키 지급"],
    },
    {
      label: "업데이트",
      title: "기준 명세가 새 버전과 맞지 않는다",
      subtitle: "일부 환경에서 먼저 확인한 결과",
      diagram: trace([["RMM 버전", "명세와 다름"], ["시험 배포", "중단"], ["복구", "이전 버전"]]),
      takeaway: "**시험 배포** 중 버전 불일치를 기록한다",
      narration: "RMM 버전이 명세와 다르면 시험 배포를 멈춘다. 불일치 사유를 남기고 이전 버전으로 복구한다.",
      mentions: ["RMM 버전", "시험 배포", "복구"],
    },
  ],
};
