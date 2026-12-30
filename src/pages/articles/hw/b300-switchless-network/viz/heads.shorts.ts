// 절 머리 그림: incident, path, number, why, names, mechanism, operations, field-lab. 숫자는 (가정) 사례와 공식 구성 값이다.
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, x: number, y: number, tone?: ShortNode["tone"]): ShortNode => ({ id, label, role, x, y, tone });

export const B300_INCIDENT_HEAD: ShortExplainerSpec = {
  id: "b300-case",
  tag: "사건",
  question: "켜졌는데 왜 멈출까?",
  scenes: [
    {
      label: "켜짐",
      title: "포트 표시등은 모두 켜졌다",
      subtitle: "8노드",
      diagram: {
        nodes: [N("n0", "8노드", "완전연결", C[0], R[0]), N("n1", "링크 UP", "전부", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**링크 UP**은 상대가 맞다는 뜻이 아니다",
      narration: "8노드의 모든 포트가 링크 UP이었다.",
      mentions: ["8노드", "링크 UP"],
    },
    {
      label: "틀림",
      title: "한 케이블이 다른 노드에 꽂혔다",
      subtitle: "노드 7",
      diagram: {
        nodes: [N("n0", "링크 UP", "전부", C[1], R[0]), N("n1", "노드 6 연결", "3이어야", C[1], R[1], "warn")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**노드 6 연결**이 잘못이었다",
      narration: "링크 UP이어도 노드 7의 한 케이블은 노드 6 연결이었다.",
      mentions: ["노드 6 연결", "링크 UP"],
    },
    {
      label: "멈춤",
      title: "집단 통신을 시작하지 못한다",
      subtitle: "(가정)",
      diagram: {
        nodes: [N("n0", "노드 6 연결", "3이어야", C[1], R[1]), N("n1", "collective", "시작 못 함", C[0], R[0], "warn")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "상대 하나가 틀리면 **collective**가 선다",
      narration: "노드 6 연결 하나 때문에 collective가 시작되지 않았다.",
      mentions: ["collective", "노드 6 연결"],
    },
  ],
};

export const B300_PATH_HEAD: ShortExplainerSpec = {
  id: "b300-path",
  tag: "경로",
  question: "라벨에서 어디까지 잇나?",
  scenes: [
    {
      label: "장치",
      title: "섀시 라벨을 장치에 연결한다",
      subtitle: "inventory",
      diagram: {
        nodes: [N("n0", "OSFP 라벨", "섀시", C[0], R[0]), N("n1", "PCI·RDMA", "netdev", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**OSFP 라벨**이 **PCI·RDMA**로 이어진다",
      narration: "OSFP 라벨을 PCI function, netdev, RDMA device와 연결한다.",
      mentions: ["OSFP 라벨", "PCI·RDMA"],
    },
    {
      label: "주소",
      title: "논리 링크 둘에 /30을 준다",
      subtitle: "케이블 양 끝",
      diagram: {
        nodes: [N("n0", "PCI·RDMA", "netdev", C[1], R[0]), N("n1", "/30 둘", "논리 링크", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "케이블 하나에 **/30 둘**이 붙는다",
      narration: "PCI·RDMA 장치의 논리 링크 둘에 /30 둘을 준다.",
      mentions: ["/30 둘", "PCI·RDMA"],
    },
    {
      label: "실행",
      title: "GID와 HCA를 고르고 넓혀 간다",
      subtitle: "2→4→8",
      diagram: {
        nodes: [N("n0", "/30 둘", "논리 링크", C[1], R[1]), N("n1", "collective", "2→4→8", C[0], R[0], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "어긋나면 **collective** 규모를 키우지 않는다",
      narration: "/30 둘을 맞춘 뒤 GID와 HCA를 고르고 collective를 2→4→8노드로 실행한다.",
      mentions: ["collective", "/30 둘"],
    },
  ],
};

export const B300_NUMBER_HEAD: ShortExplainerSpec = {
  id: "b300-number",
  tag: "수",
  question: "케이블은 몇 개일까?",
  scenes: [
    {
      label: "쌍",
      title: "노드 쌍은 28개다",
      subtitle: "8×7÷2",
      diagram: {
        nodes: [N("n0", "8노드", "완전연결", C[0], R[0]), N("n1", "쌍 28개", "8×7÷2", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**쌍 28개**에 케이블을 하나씩 놓는다",
      narration: "8노드의 노드 쌍은 8×7÷2=28, 곧 쌍 28개다.",
      mentions: ["8노드", "쌍 28개"],
    },
    {
      label: "포트",
      title: "노드마다 포트 7개를 쓴다",
      subtitle: "나머지 일곱 노드",
      diagram: {
        nodes: [N("n0", "쌍 28개", "8×7÷2", C[1], R[0]), N("n1", "포트 7개", "노드당", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**포트 7개**가 다른 일곱 노드로 간다",
      narration: "쌍 28개를 잇느라 노드마다 포트 7개를 쓴다.",
      mentions: ["포트 7개", "쌍 28개"],
    },
    {
      label: "논리",
      title: "논리 링크는 56개다",
      subtitle: "split 뒤",
      diagram: {
        nodes: [N("n0", "포트 7개", "노드당", C[1], R[1]), N("n1", "논리 56개", "400G", C[0], R[0], "store")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**논리 56개**와 물리 28개를 섞지 않는다",
      narration: "split 뒤 논리 링크는 56개이고 포트 7개 기준의 물리 케이블 28개와 다른 수다.",
      mentions: ["논리 56개", "포트 7개"],
    },
  ],
};

export const B300_WHY_HEAD: ShortExplainerSpec = {
  id: "b300-why",
  tag: "이유",
  question: "왜 원장을 끝까지 맞출까?",
  scenes: [
    {
      label: "없음",
      title: "경로를 학습할 중앙 장치가 없다",
      subtitle: "스위치 제거",
      diagram: {
        nodes: [N("n0", "중앙 장치", "없음", C[0], R[0], "muted"), N("n1", "오배선", "곧 변경", C[1], R[1], "warn")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**오배선**은 곧 topology 변경이다",
      narration: "중앙 장치가 없어 오배선 하나가 곧 topology 변경이 된다.",
      mentions: ["오배선", "중앙 장치"],
    },
    {
      label: "통과",
      title: "ping이 통과해도 실패할 수 있다",
      subtitle: "다른 HCA",
      diagram: {
        nodes: [N("n0", "오배선", "곧 변경", C[1], R[0]), N("n1", "ping 통과", "충분 아님", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**ping 통과**는 collective 성공이 아니다",
      narration: "오배선이 없어도 다른 HCA를 고르면 ping 통과 뒤에 실패할 수 있다.",
      mentions: ["ping 통과", "오배선"],
    },
    {
      label: "fixture",
      title: "2노드 결과는 8노드에 옮기지 않는다",
      subtitle: "다른 구성",
      diagram: {
        nodes: [N("n0", "ping 통과", "충분 아님", C[1], R[1]), N("n1", "2노드 결과", "외삽 금지", C[0], R[0], "warn")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**2노드 결과**는 다른 fixture다",
      narration: "ping 통과처럼 2노드 결과도 8노드 완전연결망의 성능을 보장하지 않는다.",
      mentions: ["2노드 결과", "ping 통과"],
    },
  ],
};

export const B300_NAMES_HEAD: ShortExplainerSpec = {
  id: "b300-names",
  tag: "이름",
  question: "무엇이라 부를까?",
  scenes: [
    {
      label: "구조",
      title: "노드 쌍을 직접 잇는 구조",
      subtitle: "switchless",
      diagram: {
        nodes: [N("n0", "Direct attach", "스위치 없음", C[0], R[0]), N("n1", "Spectrum-X", "공식 참조", C[1], R[1], "muted")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**Direct attach**는 공식 생산 구성이 아니다",
      narration: "노드 쌍을 직접 잇는 Direct attach는 Spectrum-X 참조 구성과 다른 소규모 실험망이다.",
      mentions: ["Direct attach", "Spectrum-X"],
    },
    {
      label: "split",
      title: "800G 포트를 둘로 나눈다",
      subtitle: "2×400GbE",
      diagram: {
        nodes: [N("n0", "Direct attach", "스위치 없음", C[0], R[0]), N("n1", "Port split", "2×400G", C[0], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**Port split**은 케이블 1개를 링크 2개로",
      narration: "Direct attach에서 Port split은 물리 케이블 하나를 논리 링크 둘로 만든다.",
      mentions: ["Port split", "Direct attach"],
    },
    {
      label: "GID",
      title: "같은 서브넷의 GID를 고른다",
      subtitle: "peer-aware",
      diagram: {
        nodes: [N("n0", "Port split", "2×400G", C[0], R[1]), N("n1", "GID 선택", "peer 기준", C[1], R[0], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**GID 선택**은 표준 NCCL에 없는 방식이다",
      narration: "Port split 뒤에는 상대와 같은 subnet을 고르는 GID 선택이 필요하다.",
      mentions: ["GID 선택", "Port split"],
    },
  ],
};

export const B300_MECH_HEAD: ShortExplainerSpec = {
  id: "b300-mech",
  tag: "내부",
  question: "무엇을 순서대로 열까?",
  scenes: [
    {
      label: "원장",
      title: "포트와 케이블을 먼저 고정한다",
      subtitle: "첫째",
      diagram: {
        nodes: [N("n0", "포트·배선", "원장", C[0], R[0]), N("n1", "주소·GID", "/30", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**포트·배선** 다음이 **주소·GID**다",
      narration: "포트·배선 원장을 만든 뒤 주소·GID를 정한다.",
      mentions: ["포트·배선", "주소·GID"],
    },
    {
      label: "측정",
      title: "작은 규모부터 집단 통신을 측정한다",
      subtitle: "둘째",
      diagram: {
        nodes: [N("n0", "주소·GID", "/30", C[1], R[0]), N("n1", "측정", "2→4→8", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**측정**은 2노드부터 넓힌다",
      narration: "주소·GID가 맞으면 측정을 2→4→8노드로 한다.",
      mentions: ["측정", "주소·GID"],
    },
    {
      label: "운영",
      title: "장애와 지원 범위를 정한다",
      subtitle: "셋째",
      diagram: {
        nodes: [N("n0", "측정", "2→4→8", C[1], R[1]), N("n1", "운영 경계", "장애·지원", C[0], R[0], "warn")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**운영 경계**가 채택을 정한다",
      narration: "측정 뒤에 운영 경계, 곧 장애 범위와 지원 범위를 정한다.",
      mentions: ["운영 경계", "측정"],
    },
  ],
};

export const B300_OPS_HEAD: ShortExplainerSpec = {
  id: "b300-ops",
  tag: "운영",
  question: "실험망과 생산망의 차이는?",
  scenes: [
    {
      label: "증거",
      title: "링크가 켜져도 지원 여부는 따로 확인한다",
      subtitle: "sample cable",
      diagram: {
        nodes: [N("n0", "link-up", "FEC 협상", C[0], R[0]), N("n1", "지원 보장", "아님", C[1], R[1], "warn")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**link-up**은 동작 증거일 뿐이다",
      narration: "link-up과 FEC 협상은 지원 보장이 아니다.",
      mentions: ["link-up", "지원 보장"],
    },
    {
      label: "끊김",
      title: "케이블 하나가 끊기면 경로 두 개가 사라진다",
      subtitle: "우회 없음",
      diagram: {
        nodes: [N("n0", "지원 보장", "아님", C[1], R[0]), N("n1", "path 2개", "함께 손실", C[1], R[1], "warn")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**path 2개**가 함께 사라진다",
      narration: "케이블 하나가 끊기면 path 2개가 함께 사라지고 남은 포트가 자동 우회하지 않는다.",
      mentions: ["path 2개"],
    },
    {
      label: "전환",
      title: "규모가 커지면 스위치 도입을 검토한다",
      subtitle: "8노드 초과",
      diagram: {
        nodes: [N("n0", "path 2개", "함께 손실", C[1], R[1]), N("n1", "switched", "자동 우회", C[0], R[0], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "8노드를 넘으면 **switched**가 단순하다",
      narration: "path 2개 손실을 자동 우회해야 하거나 8노드를 넘으면 switched fabric으로 간다.",
      mentions: ["switched", "path 2개"],
    },
  ],
};

export const B300_FIELD_HEAD: ShortExplainerSpec = {
  id: "b300-field",
  tag: "현장 드릴",
  question: "무엇을 대조할까?",
  scenes: [
    {
      label: "목록",
      title: "포트 배치도와 호스트 정보를 대조한다",
      subtitle: "manifest",
      diagram: {
        nodes: [N("n0", "port map", "node·BDF", C[0], R[0]), N("n1", "host 상태", "ip·rdma", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**port map**과 **host 상태**가 같아야 한다",
      narration: "port map의 peer를 host 상태와 대조한다.",
      mentions: ["port map", "host 상태"],
    },
    {
      label: "NCCL",
      title: "NCCL 로그에서 같은 경로를 쓰는지 확인한다",
      subtitle: "INFO log",
      diagram: {
        nodes: [N("n0", "host 상태", "ip·rdma", C[1], R[0]), N("n1", "NCCL log", "interface", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**NCCL log**의 interface가 원장과 같아야 한다",
      narration: "host 상태 다음에 NCCL log가 의도한 interface를 고르는지 본다.",
      mentions: ["NCCL log", "host 상태"],
    },
    {
      label: "판정",
      title: "링크가 UP이어도 추가 검사가 필요하다",
      subtitle: "예시 출력",
      diagram: {
        nodes: [N("n0", "NCCL log", "interface", C[1], R[1]), N("n1", "합격 판정", "사슬 전체", C[0], R[0], "store")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**합격 판정**은 사슬 전체로 한다",
      narration: "NCCL log까지 같은 peer ID로 이어져야 합격 판정이다.",
      mentions: ["합격 판정", "NCCL log"],
    },
  ],
};
