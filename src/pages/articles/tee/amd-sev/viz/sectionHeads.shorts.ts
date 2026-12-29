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

export const LAYERS: ShortExplainerSpec = {
  id: "te09-slayers",
  tag: "보호 범위",
  question: "세대마다 무엇이 더해질까?",
  scenes: [
    {
      label: "메모리",
      title: "급여 프로그램의 메모리에 주목한다",
      subtitle: "SEV부터 시작한다",
      diagram: trace([["급여 VM", "전용 데이터"], ["가상 머신 키", "VM마다 구분"], ["SEV", "메모리 암호화"]]),
      takeaway: "**SEV**는 가상 머신별 키로 메모리를 보호한다",
      narration: "급여 VM의 전용 데이터를 보호하려고 가상 머신 키를 구분한다. SEV가 이 키로 메모리를 암호화한다.",
      mentions: ["급여 VM", "가상 머신 키", "SEV"],
    },
    {
      label: "레지스터",
      title: "실행 중에 쓰던 CPU 상태도 살핀다",
      subtitle: "SEV-ES가 더한 보호 범위",
      diagram: trace([["급여 계산", "CPU 사용"], ["레지스터", "실행 상태"], ["SEV-ES", "상태 보호"]]),
      takeaway: "**SEV-ES**는 레지스터 상태 보호를 추가한다",
      narration: "급여 계산 중 CPU가 레지스터에 둔 상태도 보호해야 한다. SEV-ES는 이 영역까지 보호한다.",
      mentions: ["급여 계산", "레지스터", "SEV-ES"],
    },
    {
      label: "소유권",
      title: "메모리의 소유자와 주소까지 확인한다",
      subtitle: "SNP가 추가로 검사하는 항목",
      diagram: trace([["SNP", "페이지 검사"], ["소유자", "급여 VM"], ["주소", "g1"], ["검증 상태", "게스트 수락"]]),
      takeaway: "**SNP**에서는 게스트의 수락 여부도 검사한다",
      narration: "SNP는 페이지의 소유자와 주소, 검증 상태를 함께 확인한다. 급여 VM이 g1의 연결을 수락한 경우다.",
      mentions: ["SNP", "소유자", "주소", "검증 상태"],
    },
  ],
};

export const TABLES: ShortExplainerSpec = {
  id: "te09-stables",
  tag: "두 표의 관계",
  question: "g1과 A를 어떻게 잇나?",
  scenes: [
    {
      label: "순방향",
      title: "게스트가 g1을 가리킨다",
      subtitle: "하이퍼바이저가 관리하는 표",
      diagram: trace([["급여 VM", "g1 사용"], ["NPT", "주소 변환"], ["페이지 A", "연결 대상"]]),
      takeaway: "**NPT**는 게스트 주소를 실제 페이지에 연결한다",
      narration: "급여 VM에서 g1을 사용한다. NPT를 따라가니 페이지 A를 가리킨다.",
      mentions: ["급여 VM", "NPT", "페이지 A"],
    },
    {
      label: "역방향",
      title: "물리 페이지에서 소유자를 찾는다",
      subtitle: "CPU가 확인할 기록",
      diagram: trace([["페이지 A", "조회 대상"], ["RMP", "역방향 표"], ["소유자", "급여 VM"], ["기록 주소", "g1"]]),
      takeaway: "**RMP**는 물리 페이지를 기준으로 소유자와 주소를 기록한다",
      narration: "페이지 A의 RMP 항목을 확인한다. 소유자는 급여 VM이고 기록 주소는 g1이다.",
      mentions: ["페이지 A", "RMP", "소유자", "기록 주소"],
    },
    {
      label: "확인",
      title: "이번에는 다른 게스트가 접근한다",
      subtitle: "소유자가 달라 나머지 칸은 검사하지 않는다",
      diagram: trace([["접근자", "VM-B"], ["소유자", "급여 VM"], ["검사 결과", "불일치"], ["접근", "거부"]]),
      takeaway: "**소유자**가 맞지 않아 요청을 거부한다",
      narration: "접근자는 VM-B인데 소유자는 급여 VM이다. 검사 결과가 불일치라 접근을 거부한다.",
      mentions: ["접근자", "소유자", "검사 결과", "접근"],
    },
  ],
};

export const RESUME: ShortExplainerSpec = {
  id: "te09-sresume",
  tag: "재시작 시험",
  question: "중단된 작업을 다시 할까?",
  scenes: [
    {
      label: "확정 전",
      title: "작업 7번을 계산하다 멈췄다",
      subtitle: "아직 상태를 바꾸지 않았다",
      diagram: trace([["작업 7", "계산 중단"], ["처리 기록", "확정 전"], ["상태 확정", "0회"], ["재시작", "처음부터"]]),
      takeaway: "**처리 기록**으로 어디서 멈췄는지 확인한다",
      narration: "작업 7의 처리 기록을 보면 계산 도중에 멈췄다. 상태 확정이 0회이므로 이 예에서는 처음부터 재시작한다.",
      mentions: ["작업 7", "처리 기록", "상태 확정", "재시작"],
    },
    {
      label: "확정 후",
      title: "출력만 복사하면 되는 시점에 멈췄다",
      subtitle: "작업과 결과를 기록해 둔 경우",
      diagram: trace([["작업 7", "확정 완료"], ["결과 해시값", "일치"], ["재시작", "출력만 복사"], ["상태 확정", "1회 유지"]]),
      takeaway: "**결과 해시값**이 맞으면 이미 확정한 결과를 다시 반영하지 않는다",
      narration: "작업 7을 마친 기록과 결과 해시값이 맞는다. 재시작한 뒤에는 출력만 복사해 상태 확정이 1회로 유지된다.",
      mentions: ["작업 7", "결과 해시값", "재시작", "상태 확정"],
    },
    {
      label: "기록 없음",
      title: "완료 기록이 없는 상태에서 다시 실행한다",
      subtitle: "출력 복사 때 멈춘 같은 경우",
      diagram: trace([["작업 7", "이미 반영"], ["처리 기록", "없음"], ["처음부터", "다시 실행"], ["상태 확정", "2회 가능"]]),
      takeaway: "**처리 기록**을 남겨야 중복을 피할 수 있다",
      narration: "실제로는 작업 7을 이미 반영했는데 처리 기록이 없다. 처음부터 다시 실행하면 상태 확정이 2회가 될 수 있다.",
      mentions: ["작업 7", "처리 기록", "처음부터", "상태 확정"],
    },
  ],
};
