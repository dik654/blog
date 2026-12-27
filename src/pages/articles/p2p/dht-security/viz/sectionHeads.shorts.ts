import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];
const positions = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

// 왼쪽 위에서 시작해 줄마다 방향을 바꾼다. 마지막 칸에는 이번에 확인한 결과를 둔다.
function trace(...cells: Cell[]): ShortDiagram {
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

export const TRUST_IDS: ShortExplainerSpec = {
  id: "pn-near",
  tag: "연락처의 신뢰",
  question: "거리는 무엇을 알려 줄까?",
  scenes: [
    {
      label: "목표",
      title: "앨리스가 T를 찾는다",
      subtitle: "탐색 한 건",
      diagram: trace(
        ["연락처 찾기", "요청 전"], ["앨리스", "조회 시작"],
        ["목표 T", "ID 기준"]),
      takeaway: "앨리스가 **목표 T**에 가까운 곳을 찾는다",
      narration: "앨리스는 목표 T를 기준으로 연락처를 찾는다.",
      mentions: ["앨리스", "목표 T"],
    },
    {
      label: "정렬",
      title: "XOR 거리를 비교한다",
      subtitle: "같은 목표를 기준으로",
      diagram: trace(
        ["연락처 찾기", "요청 전"], ["앨리스", "조회 시작"],
        ["목표 T", "ID 기준"], ["XOR 거리", "가까운 순"]),
      takeaway: "**XOR 거리**로 물어볼 순서를 정한다",
      narration: "목표 T에서 XOR 거리가 짧은 연락처부터 살핀다.",
      mentions: ["목표 T", "XOR 거리"],
    },
    {
      label: "출처",
      title: "답을 다른 곳과 비교한다",
      subtitle: "확인 범위",
      diagram: trace(
        ["연락처 찾기", "요청 전"], ["앨리스", "조회 시작"],
        ["목표 T", "ID 기준"], ["XOR 거리", "가까운 순"],
        ["운영 주체", "별도 확인"]),
      takeaway: "가까운 곳도 **운영 주체**가 다를지는 따로 본다",
      narration: "XOR 거리만으로는 운영 주체를 알 수 없다. 여러 곳의 답이 서로 독립적인지 점검한다.",
      mentions: ["XOR 거리", "운영 주체"],
    },
  ],
};

export const TRUST_SOURCE: ShortExplainerSpec = {
  id: "pn-keys",
  tag: "운영자 수",
  question: "서로 다른 키면 충분할까?",
  scenes: [
    {
      label: "개수",
      title: "공개 키를 센다",
      subtitle: "40개인 예시",
      diagram: trace(
        ["확인할 자료", "노드 기록"], ["공개 키", "서로 다름"],
        ["키의 수", "40개"]),
      takeaway: "확인한 **키의 수**는 40개다",
      narration: "공개 키가 서로 다르다. 키의 수를 세면 40개다.",
      mentions: ["공개 키", "키의 수"],
    },
    {
      label: "대역",
      title: "주소가 어디에 속하는지 본다",
      subtitle: "쏠림 확인",
      diagram: trace(
        ["확인할 자료", "노드 기록"], ["공개 키", "서로 다름"],
        ["키의 수", "40개"], ["IP 대역", "분포 확인"]),
      takeaway: "**IP 대역**이 한곳에 몰리는지 살핀다",
      narration: "키의 수와 IP 대역의 분포를 따로 기록한다.",
      mentions: ["키의 수", "IP 대역"],
    },
    {
      label: "판단",
      title: "주소와 사람을 구분한다",
      subtitle: "독립성 확인의 한계",
      diagram: trace(
        ["확인할 자료", "노드 기록"], ["공개 키", "서로 다름"],
        ["키의 수", "40개"], ["IP 대역", "분포 확인"],
        ["운영자 수", "미확인"]),
      takeaway: "주소가 달라도 **운영자 수**는 단정할 수 없다",
      narration: "공개 키와 IP 대역이 달라도 독립된 운영자 수는 아직 모른다.",
      mentions: ["공개 키", "운영자 수"],
    },
  ],
};

export const TRUST_REACH: ShortExplainerSpec = {
  id: "pn-reach",
  tag: "확인 범위",
  question: "어디까지 확인했을까?",
  scenes: [
    {
      label: "한 번",
      title: "목표 하나를 찾은 결과",
      subtitle: "한 번의 기록",
      diagram: trace(
        ["앨리스", "연락처 확인"], ["목표 T", "탐색 시작"],
        ["후보 목록", "이번 결과"]),
      takeaway: "**후보 목록**은 이번 탐색에서 본 결과다",
      narration: "목표 T를 찾는 동안 받은 후보 목록의 출처를 확인한다.",
      mentions: ["목표 T", "후보 목록"],
    },
    {
      label: "주변",
      title: "다른 구간의 기록도 살핀다",
      subtitle: "여러 연락처 비교",
      diagram: trace(
        ["앨리스", "연락처 확인"], ["목표 T", "탐색 시작"],
        ["후보 목록", "이번 결과"], ["경로표", "여러 구간"]),
      takeaway: "**경로표**를 판단하려면 다른 구간도 봐야 한다",
      narration: "후보 목록 하나로 경로표 전체의 상태를 단정할 수 없다.",
      mentions: ["후보 목록", "경로표"],
    },
    {
      label: "연결",
      title: "실제로 연결한 상대는 누구일까?",
      subtitle: "양방향 확인",
      diagram: trace(
        ["앨리스", "연락처 확인"], ["목표 T", "탐색 시작"],
        ["후보 목록", "이번 결과"], ["경로표", "여러 구간"],
        ["실제 연결", "수신과 발신"]),
      takeaway: "**실제 연결**은 양방향을 따로 확인한다",
      narration: "경로표에 적힌 주소와 실제 연결 상대를 구분한다. 수신과 발신 기록을 모두 확인한다.",
      mentions: ["경로표", "실제 연결"],
    },
  ],
};

export const TRUST_NAT: ShortExplainerSpec = {
  id: "pn-nat",
  tag: "정상 접속",
  question: "한도가 달라지면 누가 빠질까?",
  scenes: [
    {
      label: "환경",
      title: "정상 노드도 주소를 공유한다",
      subtitle: "설명용 시험 조건",
      diagram: trace(
        ["접속 환경", "시험용"], ["같은 NAT", "주소 공유"],
        ["정상 노드", "20개"]),
      takeaway: "**정상 노드** 20개가 같은 주소를 쓸 수 있다",
      narration: "같은 NAT 뒤에 정상 노드 20개가 있다고 가정한다.",
      mentions: ["같은 NAT", "정상 노드"],
    },
    {
      label: "비교",
      title: "같은 조건에서 한도를 바꾼다",
      subtitle: "기존 설정과 새 설정",
      diagram: trace(
        ["접속 환경", "시험용"], ["같은 NAT", "주소 공유"],
        ["정상 노드", "20개"], ["거절 이유", "전후 비교"]),
      takeaway: "한도를 바꾸기 전후의 **거절 이유**를 비교한다",
      narration: "정상 노드 수를 고정한 뒤 거절 이유를 설정별로 기록한다.",
      mentions: ["정상 노드", "거절 이유"],
    },
    {
      label: "결과",
      title: "연락처를 찾았는지도 확인한다",
      subtitle: "배포 전 점검",
      diagram: trace(
        ["접속 환경", "시험용"], ["같은 NAT", "주소 공유"],
        ["정상 노드", "20개"], ["거절 이유", "전후 비교"],
        ["탐색 결과", "정상 후보 수"], ["자원 사용", "메모리와 패킷"]),
      takeaway: "**탐색 결과**와 자원 사용을 함께 비교한다",
      narration: "거절 이유와 탐색 결과를 비교한다. 정상 후보 수를 세고 메모리와 패킷 사용량도 살핀다.",
      mentions: ["거절 이유", "탐색 결과", "정상 후보 수"],
    },
  ],
};
