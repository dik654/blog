import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: triage(좁히는 순서) → limits(다루지 않은 것과 버전 차이).
 * 공유 숫자(가정): 서버 A·B, VLAN 20, 고장 상태의 VLAN 1, 흔한 기본값 300초·32768, VXLAN 24비트.
 */

const WIDE = 284;

const T_A: ShortNode = { id: "a", label: "서버 A", role: "VLAN 20", x: C[0], y: R[0] };
const T_B: ShortNode = { id: "b", label: "서버 B", role: "안 닿음", x: C[1], y: R[0], tone: "warn" };
const T_PORT: ShortNode = { id: "port", label: "서버 포트", role: "up · VLAN 확인", x: C[1], y: R[1] };
const T_MAC: ShortNode = { id: "mac", label: "MAC 테이블", role: "VLAN 1에 보임", x: C[1], y: R[2], tone: "warn" };
const T_REST: ShortNode = { id: "rest", label: "남은 확인", role: "trunk → STP → 서버 안", x: 2, y: R[3], w: WIDE, tone: "muted" };
const T_SW: ShortNode = { id: "sw", label: "스위치", role: "표를 직접 확인", x: 2, y: R[1], w: WIDE };
const T_FIXED: ShortNode = { ...T_PORT, role: "access · VLAN 20", tone: "accent" };
const T_SAVE: ShortNode = { id: "save", label: "저장", role: "확인한 뒤에", x: C[0], y: R[1], tone: "store" };

export const L2_TRIAGE_SHORT: ShortExplainerSpec = {
  id: "l2-triage",
  tag: "L2 스위칭 · 좁히기",
  question: "어디부터 확인할까?",
  scenes: [
    {
      label: "증상",
      title: "같은 VLAN인데 서버 B가 안 닿는다",
      subtitle: "싸게 볼 수 있는 것부터",
      diagram: { nodes: [T_A, T_B, T_SW], edges: [{ from: "a", to: "sw" }, { from: "sw", to: "b", dashed: true, dir: "none" }], highlight: ["b"] },
      takeaway: "새 **서버 B**가 VLAN 20의 서버 A에 닿지 않는다",
      narration: "새 서버 B가 같은 VLAN 20의 서버 A에 닿지 않는다. 확인 한 번이 남은 가능성을 크게 지우는 순서로 좁힌다.",
      mentions: ["서버 B", "서버 A", "VLAN 20"],
    },
    {
      label: "포트",
      title: "링크와 포트의 VLAN을 먼저 본다",
      subtitle: "꺼진 포트인지, VLAN이 맞는지",
      diagram: { nodes: [T_A, T_B, T_PORT], edges: [{ from: "b", to: "port" }], highlight: ["port"] },
      takeaway: "**서버 포트**가 up인지, VLAN 20인지부터 확인한다",
      narration: "서버 포트가 up인지, err-disabled로 꺼져 있지 않은지 본다. 이어서 access 모드, VLAN 20인지 확인한다.",
      mentions: ["서버 포트", "up", "VLAN"],
    },
    {
      label: "MAC",
      title: "MAC 테이블 한 줄이 문제를 가른다",
      subtitle: "이 사례는 세 번째 확인에서 끝났다",
      diagram: { nodes: [T_A, T_B, T_PORT, T_MAC], edges: [{ from: "b", to: "port" }, { from: "port", to: "mac" }], pulses: [{ from: "port", to: "mac", kind: "request" }], highlight: ["mac"] },
      takeaway: "서버 B의 MAC이 **VLAN 1에 보임**, 설정이 문제다",
      narration: "MAC 테이블을 보니 서버 B의 MAC이 VLAN 1에 보임 상태다. 선과 서버는 살아 있고 포트가 기본 VLAN에 남아 있다는 뜻이다.",
      mentions: ["MAC 테이블", "서버 B", "VLAN 1에 보임"],
    },
    {
      label: "다음",
      title: "여기서 안 끝나면 뒤를 마저 본다",
      subtitle: "trunk, STP, 서버 안, 그다음 주소",
      diagram: { nodes: [T_A, T_B, T_PORT, T_MAC, T_REST], edges: [{ from: "b", to: "port" }, { from: "port", to: "mac" }, { from: "mac", to: "rest", dashed: true }], highlight: ["rest"] },
      takeaway: "**남은 확인**은 trunk, STP, 서버 안의 순서다",
      narration: "MAC이 정상이었다면 남은 확인을 이어 간다. 사이의 trunk 허용 목록, STP의 막힌 포트, 서버 안의 묶음과 태그를 본 뒤 주소와 ARP로 넘어간다.",
      mentions: ["남은 확인", "trunk", "STP", "서버"],
    },
    {
      label: "복구",
      title: "고치고, 세 곳을 보고, 저장한다",
      subtitle: "같은 누락이 없는지도 확인",
      diagram: { nodes: [T_A, { ...T_B, role: "닿음", tone: "base" }, T_FIXED, T_SAVE], edges: [{ from: "b", to: "port" }, { from: "port", to: "save" }], highlight: ["port", "save"] },
      takeaway: "**access · VLAN 20**을 넣고 확인한 뒤 저장한다",
      narration: "서버 포트를 access · VLAN 20으로 고치고 세 곳을 확인한 다음 저장한다. 같은 작업에서 추가한 다른 포트도 함께 살핀다.",
      mentions: ["서버 포트", "access · VLAN 20", "저장"],
    },
  ],
};

const L_EX: ShortNode = { id: "ex", label: "명령과 출력", role: "Cisco IOS · Linux 예시", x: 2, y: R[0], w: WIDE };
const L_DEF: ShortNode = { id: "def", label: "기본값", role: "300초 · 32768", x: C[0], y: R[1], tone: "muted" };
const L_DOC: ShortNode = { id: "doc", label: "장비 설명서", role: "여기서 확인", x: C[1], y: R[1] };
const L_STD: ShortNode = { id: "std", label: "IEEE 표준", role: "802.1Q · AX · X", x: C[0], y: R[2] };
const L_GAP: ShortNode = { id: "gap", label: "원문", role: "직접 대조 못 함", x: C[1], y: R[2], tone: "warn" };
const L_OUT: ShortNode = { id: "out", label: "이 글 밖", role: "VXLAN·멀티캐스트·QoS", x: 2, y: R[3], w: WIDE, tone: "muted" };

export const L2_LIMITS_SHORT: ShortExplainerSpec = {
  id: "l2-limits",
  tag: "L2 스위칭 · 범위",
  question: "어디까지 믿을까?",
  scenes: [
    {
      label: "예시",
      title: "명령과 숫자는 장비마다 다르다",
      subtitle: "300초와 32768은 흔한 기본값일 뿐",
      diagram: { nodes: [L_EX, L_DEF, L_DOC], edges: [{ from: "def", to: "doc" }], highlight: ["doc"] },
      takeaway: "**기본값**은 보장이 아니라 **장비 설명서**로 확인한다",
      narration: "명령과 출력은 Cisco IOS · Linux 예시다. 300초와 32768 같은 기본값은 보장된 값이 아니므로 쓰는 장비 설명서를 본다.",
      mentions: ["Cisco IOS · Linux 예시", "기본값", "장비 설명서", "300초", "32768"],
    },
    {
      label: "표준",
      title: "표준 원문은 직접 대조하지 못했다",
      subtitle: "확인되는 범위만 적었다",
      diagram: { nodes: [L_EX, L_DEF, L_DOC, L_STD, L_GAP], edges: [{ from: "def", to: "doc" }, { from: "std", to: "gap", dir: "none", dashed: true }], highlight: ["gap"] },
      takeaway: "**IEEE 표준** 원문은 열어 대조하지 못했다",
      narration: "IEEE 표준 가운데 VLAN과 스패닝 트리는 802.1Q, 묶음은 802.1AX, 인증은 802.1X다. 원문은 직접 대조 못 함 상태라 안내 페이지, RFC, 커널 문서로 확인되는 범위만 적었다.",
      mentions: ["IEEE 표준", "802.1Q", "원문", "직접 대조 못 함"],
    },
    {
      label: "밖",
      title: "다루지 않은 것이 더 있다",
      subtitle: "큰 망의 번호 확장, 멀티캐스트, 필터",
      diagram: { nodes: [L_EX, L_DEF, L_DOC, L_STD, L_GAP, L_OUT], edges: [{ from: "def", to: "doc" }, { from: "std", to: "gap", dir: "none", dashed: true }], highlight: ["out"] },
      takeaway: "**이 글 밖**에는 VXLAN과 멀티캐스트 등이 남는다",
      narration: "이 글 밖에는 VXLAN, 멀티캐스트 처리, 서비스 품질(QoS), 스위치 포트 필터, VLAN을 묶어 계산하는 스패닝 트리 변형이 있다.",
      mentions: ["이 글 밖", "VXLAN", "멀티캐스트", "QoS"],
    },
  ],
};
