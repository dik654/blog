import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: route-sources(정적·동적·기본 경로) → ospf-bgp → route-choice(가장 긴 접두 → 관리 거리 → 메트릭) → ecmp.
 * 공유 숫자(가정): 경로표 192.168.1.0/24 · 192.168.1.128/25 · 0.0.0.0/0, 목적지 192.168.1.130 → /25(25비트 일치),
 *           관리 거리 정적 1 · OSPF 110(Cisco IOS 계열 기본값 예시), 비용 10 대 20,
 *           OSPF 링크 비용 1–2: 10 · 2–3: 10 · 1–3: 30 → 20 < 30, AS 65001·65002·65003, 203.0.113.0/24,
 *           ECMP 흐름 넷의 해시 mod 2 → 0·1·1·0.
 */

const WIDE = 284;

// ── 정적과 동적 ──────────────────────────────────────────────────
const T_ADMIN: ShortNode = { id: "admin", label: "관리자", role: "정적 경로를 적음", x: C[0], y: R[0] };
const T_PEER: ShortNode = { id: "peer", label: "이웃 라우터", role: "경로를 알려 줌", x: C[1], y: R[0], tone: "accent" };
const T_TABLE: ShortNode = { id: "table", label: "경로표", role: "목적지 → 다음 장비", x: 2, y: R[1], w: WIDE, tone: "store" };
const T_NHA: ShortNode = { id: "nha", label: "다음 장비 A", role: "10.0.2.0/24 쪽", x: C[0], y: R[2] };
const T_NHA_DEAD: ShortNode = { ...T_NHA, role: "죽음", tone: "warn" };
const T_NHB: ShortNode = { id: "nhb", label: "다음 장비 B", role: "돌아가는 길", x: C[1], y: R[2] };
const T_STATIC_MARKS = [{ x: 222, y: 16, text: "10.0.2.0/24", anchor: "middle" }, { x: 222, y: 36, text: "via 다음 장비 A", anchor: "middle" }] as const;

export const STATIC_DYNAMIC_SHORT: ShortExplainerSpec = {
  id: "static-dynamic",
  tag: "주소와 라우팅 · 정적과 동적",
  question: "경로는 누가 넣을까?",
  scenes: [
    {
      label: "정적",
      title: "정적 경로는 사람이 적어 넣는다",
      subtitle: "단순하고 언제나 같은 길을 가리킨다",
      diagram: {
        nodes: [T_ADMIN, T_TABLE],
        edges: [{ from: "admin", to: "table" }],
        pulses: [{ from: "admin", to: "table", kind: "request" }],
        marks: [...T_STATIC_MARKS],
        highlight: ["table"],
      },
      takeaway: "관리자가 **10.0.2.0/24는 다음 장비 A로**라고 적는다",
      narration: "관리자가 정적 경로를 적으면 경로표에 한 줄이 생긴다. 10.0.2.0/24로 가는 패킷은 다음 장비 A로 보내라는 내용이다.",
      mentions: ["관리자", "경로표", "정적 경로", "10.0.2.0/24", "다음 장비 A"],
    },
    {
      label: "보내기",
      title: "패킷은 경로표가 가리키는 곳으로 간다",
      subtitle: "라우터는 목적지마다 다음 장비 하나만 안다",
      diagram: {
        nodes: [T_ADMIN, T_TABLE, T_NHA],
        edges: [{ from: "admin", to: "table" }, { from: "table", to: "nha" }],
        pulses: [{ from: "table", to: "nha", kind: "payload" }],
        marks: [...T_STATIC_MARKS],
        highlight: ["nha"],
      },
      takeaway: "10.0.2.0/24로 가는 패킷이 **다음 장비 A**로 나간다",
      narration: "10.0.2.0/24 쪽 패킷이 오면 라우터는 경로표를 보고 다음 장비 A로 내보낸다. 그 뒤의 길은 다음 장비 A가 정한다.",
      mentions: ["10.0.2.0/24", "경로표", "다음 장비 A"],
    },
    {
      label: "죽어도",
      title: "다음 장비가 죽어도 정적 경로는 그대로다",
      subtitle: "적은 사람이 고치기 전까지 같은 곳을 가리킨다",
      diagram: {
        nodes: [T_ADMIN, T_TABLE, T_NHA_DEAD],
        edges: [{ from: "admin", to: "table" }, { from: "table", to: "nha", dashed: true }],
        pulses: [{ from: "table", to: "nha", kind: "payload" }],
        marks: [...T_STATIC_MARKS, { x: 222, y: 173, text: "패킷이 사라짐", tone: "warn", anchor: "middle" }],
        highlight: ["nha"],
      },
      takeaway: "정적 경로는 다음 장비가 죽어도 **스스로 바뀌지 않는다**",
      narration: "다음 장비 A가 죽어도 경로표의 줄은 그대로다. 패킷은 계속 그쪽으로 나가 사라지고, 누군가 알아챌 때까지 그 상태가 이어진다.",
      mentions: ["다음 장비 A", "죽", "경로표", "사라"],
    },
    {
      label: "동적",
      title: "장비끼리 경로를 주고받는 동적 라우팅",
      subtitle: "길이 끊기면 소식이 퍼져 경로표가 바뀐다",
      diagram: {
        nodes: [T_ADMIN, T_PEER, T_TABLE, T_NHA_DEAD, T_NHB],
        edges: [{ from: "admin", to: "table" }, { from: "peer", to: "table" }, { from: "table", to: "nha", dashed: true, dir: "none" }, { from: "table", to: "nhb" }],
        pulses: [{ from: "peer", to: "table", kind: "request" }, { from: "table", to: "nhb", kind: "payload", delay: 0.6 }],
        highlight: ["peer", "nhb"],
      },
      takeaway: "이웃 라우터의 소식으로 경로가 **다음 장비 B로 바뀐다**",
      narration: "동적 라우팅에서는 이웃 라우터가 경로를 알려 줘 경로표가 채워진다. 다음 장비 A 쪽 길이 끊겼다는 소식이 오면 돌아가는 길인 다음 장비 B로 바꾼다.",
      mentions: ["이웃 라우터", "경로를 알려", "경로표", "다음 장비 A", "돌아가는 길", "다음 장비 B"],
    },
    {
      label: "기본 경로",
      title: "맞는 경로가 없으면 기본 경로로 보낸다",
      subtitle: "모든 주소에 맞는 가장 덜 구체적인 경로",
      diagram: {
        nodes: [T_ADMIN, T_PEER, T_TABLE, T_NHA, T_NHB],
        edges: [{ from: "admin", to: "table" }, { from: "peer", to: "table" }, { from: "table", to: "nha" }, { from: "table", to: "nhb" }],
        marks: [{ x: 144, y: 228, text: "0.0.0.0/0 = 기본 경로", tone: "accent", anchor: "middle" }, { x: 144, y: 248, text: "더 구체적인 경로가 없을 때만", anchor: "middle" }],
        highlight: ["table"],
      },
      takeaway: "**기본 경로 0.0.0.0/0**은 다른 경로가 없을 때의 마지막 길",
      narration: "경로표의 0.0.0.0/0이 기본 경로다. 더 구체적인 경로가 없을 때만 쓰이며 보통 인터넷 쪽 장비를 가리킨다.",
      mentions: ["경로표", "0.0.0.0/0", "기본 경로", "더 구체적인 경로가 없을 때만"],
    },
    {
      label: "고르기",
      title: "망의 모양이 방식을 정한다",
      subtitle: "길이 하나뿐이면 주고받을 소식도 없다",
      diagram: {
        nodes: [T_ADMIN, T_PEER, T_TABLE, T_NHA, T_NHB],
        edges: [{ from: "admin", to: "table" }, { from: "peer", to: "table" }, { from: "table", to: "nha" }, { from: "table", to: "nhb" }],
        marks: [{ x: 144, y: 228, text: "서버 · 작은 망: 정적 + 기본", anchor: "middle" }, { x: 144, y: 248, text: "여러 갈래 이중화: 동적", tone: "accent", anchor: "middle" }],
        highlight: ["admin", "peer"],
      },
      takeaway: "작은 망은 **정적과 기본 경로**로, 이중화 망은 동적으로",
      narration: "서버나 작은 망은 관리자가 적은 정적 경로 몇 줄과 기본 경로로 충분하다. 여러 갈래 이중화된 망에는 이웃 라우터와 소식을 주고받는 동적 방식이 필요하다.",
      mentions: ["관리자", "정적", "기본", "여러 갈래 이중화", "이웃 라우터", "동적"],
    },
  ],
};

// ── OSPF와 BGP ───────────────────────────────────────────────────
const O_R1: ShortNode = { id: "r1", label: "라우터 1", role: "지도를 가짐", x: C[0], y: R[0] };
const O_R2: ShortNode = { id: "r2", label: "라우터 2", role: "지도를 가짐", x: C[1], y: R[0] };
const O_R3: ShortNode = { id: "r3", label: "라우터 3", role: "지도를 가짐", x: C[1], y: R[1] };
const O_MAP: ShortNode = { id: "map", label: "링크 지도", role: "모두 같은 내용", x: C[0], y: R[1], tone: "store" };
const O_RING = [{ from: "r1", to: "r2", dir: "both" }, { from: "r2", to: "r3", dir: "both" }, { from: "r1", to: "r3", dir: "both" }] as const;
const O_COSTS = { x: 144, y: 140, text: "1–2: 10 · 2–3: 10 · 1–3: 30", anchor: "middle" } as const;
const G_AS1: ShortNode = { id: "as1", label: "AS 65001", role: "우리 조직", x: C[0], y: R[0] };
const G_AS2: ShortNode = { id: "as2", label: "AS 65002", role: "이웃 조직", x: C[1], y: R[0] };
const G_AS3: ShortNode = { id: "as3", label: "AS 65003", role: "203.0.113.0/24", x: C[1], y: R[1] };

export const OSPF_BGP_SHORT: ShortExplainerSpec = {
  id: "ospf-bgp",
  tag: "주소와 라우팅 · OSPF와 BGP",
  question: "OSPF와 BGP의 차이는?",
  scenes: [
    {
      label: "알리기",
      title: "OSPF 라우터는 링크 상태를 알린다",
      subtitle: "한 조직의 망 안에서 쓰는 방식",
      diagram: {
        nodes: [O_R1, O_R2, O_R3],
        edges: [...O_RING],
        pulses: [{ from: "r1", to: "r2", kind: "request" }, { from: "r2", to: "r3", kind: "request", delay: 0.3 }, { from: "r3", to: "r1", kind: "request", delay: 0.6 }],
        marks: [{ x: 144, y: 140, text: "내 링크와 비용을 모두에게", anchor: "middle" }],
      },
      takeaway: "OSPF는 **링크와 비용**을 서로 알려 같은 지도를 만든다",
      narration: "OSPF에서 라우터 1, 라우터 2, 라우터 3은 자기에게 붙은 링크와 비용을 모두에게 알린다. 경로 대신 지도의 조각을 돌리는 셈이다.",
      mentions: ["라우터 1", "라우터 2", "라우터 3", "링크와 비용", "지도"],
    },
    {
      label: "지도",
      title: "모든 라우터가 같은 지도를 갖는다",
      subtitle: "지도에는 링크마다 비용이 적혀 있다",
      diagram: {
        nodes: [O_R1, O_R2, O_R3, O_MAP],
        edges: [...O_RING, { from: "r1", to: "map", dir: "none", dashed: true }],
        marks: [O_COSTS],
        highlight: ["map"],
      },
      takeaway: "링크 지도에는 **링크마다 비용**이 적혀 있다",
      narration: "조각이 다 모이면 세 라우터의 링크 지도는 모두 같은 내용이 된다. 1–2는 10, 2–3은 10, 1–3은 30이라는 비용이 적혀 있다.",
      mentions: ["링크 지도", "모두 같은 내용", "1–2", "2–3", "1–3"],
    },
    {
      label: "최단 경로",
      title: "각자 지도에서 가장 싼 길을 계산한다",
      subtitle: "직접 이어진 길이 늘 가장 싼 것은 아니다",
      diagram: {
        nodes: [O_R1, O_R2, O_R3, O_MAP],
        edges: [{ from: "r1", to: "r2" }, { from: "r2", to: "r3" }, { from: "r1", to: "r3", dir: "none", dashed: true }, { from: "r1", to: "map", dir: "none", dashed: true }],
        pulses: [{ from: "r1", to: "r2", kind: "payload" }, { from: "r2", to: "r3", kind: "payload", delay: 0.5 }],
        marks: [O_COSTS, { x: 144, y: 160, text: "1 → 2 → 3 = 20 < 30", tone: "accent", anchor: "middle" }],
        highlight: ["r2"],
      },
      takeaway: "라우터 1은 라우터 2를 거치는 **비용 20인 길**을 고른다",
      narration: "라우터 1이 링크 지도로 라우터 3까지의 길을 계산한다. 직접 가면 30, 라우터 2를 거치면 20이니 1 → 2 → 3을 고른다.",
      mentions: ["라우터 1", "링크 지도", "라우터 3", "라우터 2", "1 → 2 → 3", "20", "30"],
    },
    {
      label: "조직 사이",
      title: "BGP는 조직과 조직 사이에서 쓴다",
      subtitle: "조직마다 AS 번호를 갖고 이웃과 세션을 맺는다",
      diagram: {
        nodes: [G_AS1, G_AS2],
        edges: [{ from: "as1", to: "as2", dir: "both" }],
        pulses: [{ from: "as1", to: "as2", kind: "request" }, { from: "as2", to: "as1", kind: "request", delay: 0.5 }],
        marks: [{ x: 144, y: 66, text: "BGP: TCP 179 세션", tone: "accent", anchor: "middle" }, { x: 144, y: 88, text: "세션이 맺어져야 경로를 받음", anchor: "middle" }],
      },
      takeaway: "BGP는 조직(AS) 사이에서 **TCP 179 세션**으로 경로를 주고받는다",
      narration: "서로 다른 조직인 AS 65001과 AS 65002는 BGP로 TCP 179 세션을 맺는다. 세션이 맺어져야 경로를 받음이 시작된다.",
      mentions: ["AS 65001", "AS 65002", "BGP", "TCP 179 세션", "세션이 맺어져야 경로를 받음"],
    },
    {
      label: "AS 목록",
      title: "경로마다 지나온 AS 목록이 붙는다",
      subtitle: "지도 대신 누구를 거쳐 왔는지를 알린다",
      diagram: {
        nodes: [G_AS1, G_AS2, G_AS3],
        edges: [{ from: "as1", to: "as2", dir: "both" }, { from: "as2", to: "as3", dir: "both" }],
        pulses: [{ from: "as3", to: "as2", kind: "payload" }, { from: "as2", to: "as1", kind: "payload", delay: 0.6 }],
        marks: [{ x: 144, y: 140, text: "AS 65001이 받은 경로의 목록", anchor: "middle" }, { x: 144, y: 160, text: "65002 65003", tone: "accent", anchor: "middle" }],
        highlight: ["as3"],
      },
      takeaway: "203.0.113.0/24 경로에 **65002 65003**이라는 목록이 붙어 온다",
      narration: "AS 65003이 203.0.113.0/24를 알리면 AS 65002를 거쳐 AS 65001에 닿는다. AS 65001이 받은 경로의 목록은 65002 65003, 곧 지나온 AS다.",
      mentions: ["AS 65003", "203.0.113.0/24", "AS 65002", "AS 65001", "받은 경로의 목록", "65002 65003"],
    },
    {
      label: "정책",
      title: "BGP는 비용보다 정책으로 고른다",
      subtitle: "어느 이웃을 선호할지는 운영자가 정한다",
      diagram: {
        nodes: [G_AS1, G_AS2, G_AS3],
        edges: [{ from: "as1", to: "as2", dir: "both" }, { from: "as2", to: "as3", dir: "both" }],
        marks: [{ x: 144, y: 140, text: "OSPF: 조직 안 · 비용이 싼 길", anchor: "middle" }, { x: 144, y: 160, text: "BGP: 조직 사이 · 정책과 목록", tone: "accent", anchor: "middle" }],
      },
      takeaway: "OSPF는 **비용이 싼 길**, BGP는 **정책과 목록**으로 고른다",
      narration: "OSPF가 조직 안에서 비용이 싼 길을 찾는다면 BGP는 조직 사이에서 정책과 목록으로 고른다. AS 65001은 돈이 덜 드는 이웃을 일부러 선호할 수 있다.",
      mentions: ["OSPF", "조직 안", "비용이 싼 길", "BGP", "조직 사이", "정책과 목록", "AS 65001"],
    },
  ],
};

// ── 경로 고르기: 가장 긴 접두 → 관리 거리 → 메트릭 ───────────────
const C_PKT: ShortNode = { id: "pkt", label: "패킷", role: "→ 192.168.1.130", x: C[0], y: R[0] };
const C_DEF: ShortNode = { id: "def", label: "기본 경로", role: "0.0.0.0/0", x: C[1], y: R[0] };
const C_24: ShortNode = { id: "r24", label: "/24 경로", role: "192.168.1.0", x: C[0], y: R[1] };
const C_25: ShortNode = { id: "r25", label: "/25 경로", role: "192.168.1.128", x: C[1], y: R[1] };
const C_FAN = [{ from: "pkt", to: "def", dashed: true }, { from: "pkt", to: "r24", dashed: true }, { from: "pkt", to: "r25", dashed: true }] as const;
const C_TOP_AD: ShortNode = { id: "top", label: "같은 /25가 둘", role: "알려 준 출처가 다름", x: 2, y: R[0], w: WIDE };
const C_STATIC: ShortNode = { id: "static", label: "정적 경로", role: "관리 거리 1", x: C[0], y: R[1], tone: "accent" };
const C_OSPF: ShortNode = { id: "ospf", label: "OSPF 경로", role: "관리 거리 110", x: C[1], y: R[1] };
const C_TOP_M: ShortNode = { id: "top", label: "OSPF가 아는 길이 둘", role: "출처가 같음", x: 2, y: R[0], w: WIDE };
const C_PA: ShortNode = { id: "pa", label: "길 A", role: "비용 10", x: C[0], y: R[1], tone: "accent" };
const C_PB: ShortNode = { id: "pb", label: "길 B", role: "비용 20", x: C[1], y: R[1] };
const C_S1: ShortNode = { id: "s1", label: "① 접두 길이", role: "가장 긴 것", x: C[0], y: R[0] };
const C_S2: ShortNode = { id: "s2", label: "② 관리 거리", role: "출처 사이 비교", x: C[0], y: R[1] };
const C_S3: ShortNode = { id: "s3", label: "③ 메트릭", role: "출처 안 비교", x: C[0], y: R[2] };
const C_S4: ShortNode = { id: "s4", label: "④ 같으면 ECMP", role: "여럿을 함께 씀", x: C[0], y: R[3] };

export const ROUTE_CHOICE_SHORT: ShortExplainerSpec = {
  id: "route-choice",
  tag: "주소와 라우팅 · 경로 고르기",
  question: "겹치는 경로 중 어느 것?",
  scenes: [
    {
      label: "셋 다 맞음",
      title: "목적지 하나에 경로 셋이 모두 맞는다",
      subtitle: "192.168.1.130은 세 범위에 모두 든다",
      diagram: {
        nodes: [C_PKT, C_DEF, C_24, C_25],
        edges: [...C_FAN],
        marks: [{ x: 144, y: 140, text: "셋 다 .130을 포함", anchor: "middle" }],
      },
      takeaway: "192.168.1.130은 **세 경로에 모두** 들어간다",
      narration: "패킷의 목적지 192.168.1.130은 기본 경로, /24 경로, /25 경로가 모두 품는다. 셋 다 .130을 포함한다.",
      mentions: ["패킷", "192.168.1.130", "기본 경로", "/24 경로", "/25 경로", "셋 다 .130을 포함"],
    },
    {
      label: "길이 비교",
      title: "일치 비트가 가장 긴 경로가 이긴다",
      subtitle: "범위가 좁을수록 목적지를 더 정확히 안다",
      diagram: {
        nodes: [C_PKT, { ...C_DEF, role: "0비트 일치", tone: "muted" }, { ...C_24, role: "24비트 일치" }, { ...C_25, role: "25비트 일치", tone: "accent" }],
        edges: [...C_FAN],
        marks: [{ x: 144, y: 140, text: "/25 = .128 ~ .255, .130 포함", anchor: "middle" }, { x: 144, y: 160, text: "0 < 24 < 25", tone: "accent", anchor: "middle" }],
        highlight: ["r25"],
      },
      takeaway: "**25비트 일치**인 /25 경로가 /24와 기본 경로를 이긴다",
      narration: "기본 경로는 0비트 일치, /24 경로는 24비트 일치, /25 경로는 25비트 일치다. 가장 긴 /25 경로가 이긴다.",
      mentions: ["기본 경로", "0비트 일치", "/24 경로", "24비트 일치", "/25 경로", "25비트 일치"],
    },
    {
      label: "하나만",
      title: "이긴 경로 하나만 쓴다",
      subtitle: "나머지는 그 경로가 사라져야 쓰인다",
      diagram: {
        nodes: [C_PKT, { ...C_DEF, tone: "muted" }, { ...C_24, tone: "muted" }, { ...C_25, tone: "accent" }],
        edges: [{ from: "pkt", to: "def", dashed: true, dir: "none" }, { from: "pkt", to: "r24", dashed: true, dir: "none" }, { from: "pkt", to: "r25" }],
        pulses: [{ from: "pkt", to: "r25", kind: "payload" }],
        marks: [{ x: 144, y: 140, text: "ip route get 192.168.1.130", anchor: "middle" }],
        highlight: ["r25"],
      },
      takeaway: "패킷은 **/25 경로 하나**만 탄다",
      narration: "패킷은 /25 경로가 가리키는 다음 장비로만 간다. Linux에서는 ip route get 192.168.1.130이 고른 경로를 보여 준다.",
      mentions: ["패킷", "/25 경로", "ip route get 192.168.1.130"],
    },
    {
      label: "관리 거리",
      title: "길이가 같으면 출처를 비교한다",
      subtitle: "믿을 출처를 정해 둔 숫자가 관리 거리다",
      diagram: {
        nodes: [C_TOP_AD, C_STATIC, C_OSPF],
        edges: [{ from: "top", to: "static" }, { from: "top", to: "ospf", dashed: true }],
        marks: [{ x: 144, y: 140, text: "1 < 110 → 정적 경로를 씀", tone: "accent", anchor: "middle" }],
        highlight: ["static"],
        zoom: { path: ["/25 경로", "출처가 둘"], origin: { x: 222, y: 99 } },
      },
      takeaway: "접두 길이가 같으면 **관리 거리**가 작은 출처를 쓴다",
      footnote: "1과 110은 예시이고 장비마다 다르다",
      narration: "같은 /25가 둘인데 알려 준 출처가 다름이라면 관리 거리를 본다. 정적 경로는 관리 거리 1, OSPF 경로는 관리 거리 110이라 정적 경로를 쓴다.",
      mentions: ["같은 /25가 둘", "알려 준 출처가 다름", "정적 경로", "관리 거리 1", "OSPF 경로", "관리 거리 110"],
    },
    {
      label: "메트릭",
      title: "출처가 같으면 프로토콜의 비용을 본다",
      subtitle: "메트릭은 한 프로토콜 안에서만 견줄 수 있다",
      diagram: {
        nodes: [C_TOP_M, C_PA, C_PB],
        edges: [{ from: "top", to: "pa" }, { from: "top", to: "pb", dashed: true }],
        marks: [{ x: 144, y: 140, text: "10 < 20 → 길 A를 씀", tone: "accent", anchor: "middle" }],
        highlight: ["pa"],
        zoom: { path: ["/25 경로", "OSPF 안에서"], origin: { x: 222, y: 99 } },
      },
      takeaway: "같은 출처 안에서는 **메트릭(비용)**이 작은 길을 쓴다",
      narration: "OSPF가 아는 길이 둘이고 출처가 같음이면 관리 거리로는 가릴 수 없으니 OSPF의 비용을 본다. 길 A가 비용 10, 길 B가 비용 20이라 길 A를 쓴다.",
      mentions: ["OSPF가 아는 길이 둘", "출처가 같음", "길 A", "비용 10", "길 B", "비용 20"],
    },
    {
      label: "순서",
      title: "비교 순서는 늘 이 네 단계다",
      subtitle: "앞에서 갈리면 뒤는 보지 않는다",
      diagram: {
        nodes: [C_S1, C_S2, C_S3, C_S4],
        edges: [{ from: "s1", to: "s2" }, { from: "s2", to: "s3" }, { from: "s3", to: "s4" }],
        marks: [
          { x: 222, y: 25, text: "/25 > /24 > /0", anchor: "middle" },
          { x: 222, y: 99, text: "1 < 110", anchor: "middle" },
          { x: 222, y: 173, text: "10 < 20", anchor: "middle" },
          { x: 222, y: 247, text: "해시로 나눔", anchor: "middle" },
        ],
      },
      takeaway: "**접두 길이 → 관리 거리 → 메트릭** 순이고, 다 같으면 ECMP다",
      narration: "순서는 ① 접두 길이, ② 관리 거리, ③ 메트릭이다. 여기까지 모두 같으면 ④ 같으면 ECMP, 곧 여럿을 함께 씀으로 넘어간다.",
      mentions: ["① 접두 길이", "② 관리 거리", "③ 메트릭", "④ 같으면 ECMP", "여럿을 함께 씀"],
    },
  ],
};

// ── ECMP ─────────────────────────────────────────────────────────
const E_R: ShortNode = { id: "r", label: "라우터", role: "비용이 같은 다음 장비가 둘", x: 2, y: R[0], w: WIDE };
const E_N0: ShortNode = { id: "n0", label: "다음 장비 0", role: "비용 10", x: C[0], y: R[1] };
const E_N1: ShortNode = { id: "n1", label: "다음 장비 1", role: "비용 10", x: C[1], y: R[1] };
const E_DST: ShortNode = { id: "dst", label: "목적지 망", role: "10.0.9.0/24", x: 2, y: R[2], w: WIDE };
const E_TOP = [{ from: "r", to: "n0" }, { from: "r", to: "n1" }] as const;
const E_ALL = [...E_TOP, { from: "n0", to: "dst" }, { from: "n1", to: "dst" }] as const;

export const ECMP_FLOWS_SHORT: ShortExplainerSpec = {
  id: "ecmp-flows",
  tag: "주소와 라우팅 · ECMP",
  question: "같은 비용 두 길은?",
  scenes: [
    {
      label: "둘 다",
      title: "비용이 같으면 둘 다 경로표에 올린다",
      subtitle: "한쪽을 예비로 묵히지 않는다",
      diagram: {
        nodes: [E_R, E_N0, E_N1],
        edges: [...E_TOP],
        highlight: ["n0", "n1"],
      },
      takeaway: "**비용 10**으로 같은 다음 장비 둘을 모두 쓴다",
      narration: "라우터에서 보면 다음 장비 0과 다음 장비 1이 모두 비용 10이다. 비용이 같은 다음 장비가 둘이면 하나를 버리지 않고 둘 다 올린다.",
      mentions: ["라우터", "다음 장비 0", "다음 장비 1", "비용 10", "비용이 같은 다음 장비가 둘"],
    },
    {
      label: "해시",
      title: "흐름마다 해시로 하나를 고른다",
      subtitle: "번갈아 보내지 않는 이유는 순서다",
      diagram: {
        nodes: [E_R, E_N0, E_N1, E_DST],
        edges: [...E_ALL],
        marks: [{ x: 144, y: 214, text: "해시(주소, 포트) mod 2", tone: "accent", anchor: "middle" }, { x: 144, y: 234, text: "0 → 장비 0 · 1 → 장비 1", anchor: "middle" }],
        highlight: ["dst"],
      },
      takeaway: "**해시 mod 2**가 다음 장비의 번호다",
      narration: "목적지 망으로 가는 패킷마다 주소와 포트로 해시를 만들어 mod 2를 구한다. 0이면 다음 장비 0, 1이면 다음 장비 1로 보낸다.",
      mentions: ["목적지 망", "해시", "mod 2", "다음 장비 0", "다음 장비 1"],
    },
    {
      label: "흐름 넷",
      title: "흐름이 많을수록 고르게 퍼진다",
      subtitle: "한 흐름의 패킷은 늘 같은 길을 탄다",
      diagram: {
        nodes: [E_R, { ...E_N0, role: "흐름 1, 4" }, { ...E_N1, role: "흐름 2, 3" }, E_DST],
        edges: [...E_ALL],
        pulses: [{ from: "r", to: "n0", kind: "payload" }, { from: "r", to: "n1", kind: "payload", delay: 0.2 }, { from: "n0", to: "dst", kind: "payload", delay: 0.5 }, { from: "n1", to: "dst", kind: "payload", delay: 0.7 }],
        marks: [{ x: 144, y: 214, text: "흐름 1→0 · 2→1 · 3→1 · 4→0", anchor: "middle" }],
      },
      takeaway: "흐름 넷이 **둘씩** 나뉘고, 한 흐름은 한 길만 탄다",
      narration: "흐름 1과 흐름 4는 다음 장비 0으로, 흐름 2와 3은 다음 장비 1로 간다. 같은 흐름은 해시가 같아 순서가 뒤바뀌지 않는다.",
      mentions: ["흐름 1", "다음 장비 0", "흐름 2", "다음 장비 1"],
    },
    {
      label: "하나 죽음",
      title: "길 하나가 죽으면 남은 길로 다시 나뉜다",
      subtitle: "나누는 수가 2에서 1로 바뀐다",
      diagram: {
        nodes: [E_R, { ...E_N0, role: "흐름 1, 2, 3, 4" }, { ...E_N1, role: "죽음", tone: "warn" }, E_DST],
        edges: [{ from: "r", to: "n0" }, { from: "r", to: "n1", dashed: true, dir: "none" }, { from: "n0", to: "dst" }],
        pulses: [{ from: "r", to: "n0", kind: "payload" }, { from: "n0", to: "dst", kind: "payload", delay: 0.5 }],
        marks: [{ x: 144, y: 214, text: "mod 1 → 모든 흐름이 장비 0", tone: "warn", anchor: "middle" }],
        highlight: ["n0"],
      },
      takeaway: "다음 장비 1이 죽으면 **모든 흐름이 다음 장비 0**으로 간다",
      narration: "다음 장비 1이 죽으면 라우터는 그 길을 빼고 다시 나눈다. 남은 것이 하나라 흐름 1, 2, 3, 4가 모두 다음 장비 0으로 간다.",
      mentions: ["다음 장비 1", "죽", "라우터", "흐름 1, 2, 3, 4", "다음 장비 0"],
    },
    {
      label: "묶음과 비교",
      title: "링크 묶음과 같은 원리다",
      subtitle: "고르는 것이 선이냐 다음 장비냐만 다르다",
      diagram: {
        nodes: [E_R, E_N0, E_N1, E_DST],
        edges: [...E_ALL],
        marks: [{ x: 144, y: 214, text: "링크 묶음: 선을 고름", anchor: "middle" }, { x: 144, y: 234, text: "ECMP: 다음 장비를 고름", tone: "accent", anchor: "middle" }],
      },
      takeaway: "흐름 하나의 상한은 여기서도 **길 하나의 속도**다",
      narration: "링크 묶음이 해시로 선을 고른다면 ECMP는 해시로 다음 장비를 고른다. 그래서 라우터에 길이 둘이어도 흐름 하나는 한 길의 속도를 넘지 못한다.",
      mentions: ["링크 묶음", "선을 고", "ECMP", "다음 장비를 고", "라우터"],
    },
  ],
};
