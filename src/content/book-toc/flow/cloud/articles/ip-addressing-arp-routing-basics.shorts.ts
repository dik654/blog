// 장면 1 overview, 2 arp-resolve, 3 subnet-calc, 4 mask-gateway, 5 arp-spoofing, 6 ndp,
// 장면 7 route-sources, 8 ospf-bgp, 9 route-choice, 10 ecmp, 11 field-check, 12 limits
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: cloud/ip-addressing-arp-routing-basics(패킷의 길 장). 장 흐름의 "주소·라우팅" 칸(C1·R1)을 확대한 그림이다.
 * 주인공은 요청 하나(분홍 원)이고 앞 칸에서 "다른 망을 향한 패킷"을 받아 "다음 홉의 MAC과 고른 경로"를 넘긴다.
 * 숫자(10.0.1.x, 192.0.2.10, 192.168.1.130, /24·/25·/26, ff02::1:ff00:b, 비용)는 모두 글에 있는 값이다.
 * 계약: .ops-logs/flow_cloud_packet-finds-path_contract.md
 */
const ZOOM = { path: ["Cloud", "패킷의 길", "주소·라우팅"], origin: { x: 222, y: 99 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string, tone: Tone = "accent") => N("req", "요청 하나", role, C[0], R[0], tone);
const MASK = (role: string, tone: Tone = "base") => N("mask", "마스크", role, C[1], R[0], tone);
const ARP = (role: string, tone: Tone = "base", label = "ARP") => N("arp", label, role, C[1], R[1], tone);
const GW = (role: string, tone: Tone = "base") => N("gw", "게이트웨이", role, C[0], R[1], tone);
const TABLE = (role: string, tone: Tone = "store") => N("table", "경로표", role, C[0], R[2], tone);
const SRC = (role: string, tone: Tone = "base") => N("src", "경로 출처", role, C[1], R[2], tone);
const HOP = (role: string, tone: Tone = "base") => N("hop", "다음 홉", role, C[0], R[3], tone);
const EXTRA = (label: string, role: string, tone: Tone = "base") => N("extra", label, role, C[1], R[3], tone);

const E_RM: ShortEdge = { from: "req", to: "mask" };
const E_MA: ShortEdge = { from: "mask", to: "arp" };
const E_AG: ShortEdge = { from: "arp", to: "gw" };
const E_GT: ShortEdge = { from: "gw", to: "table" };
const E_ST: ShortEdge = { from: "src", to: "table" };
const E_TH: ShortEdge = { from: "table", to: "hop" };
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-ip-route",
  tag: "주소·라우팅",
  question: "패킷을 누구에게 넘길까?",
  scenes: [
    {
      label: "증상",
      title: "옆 서버는 되는데 다른 망만 안 된다",
      subtitle: "1절 · 증상",
      diagram: {
        nodes: [REQ("새 서버에서"), GW("망 밖의 문", "warn")],
        edges: [{ from: "req", to: "gw", dashed: true }],
        pulses: [ask("req", "gw")],
        zoom: ZOOM,
        highlight: ["req"],
      },
      takeaway: "**요청 하나**가 망 밖으로 못 나가면 넘길 규칙을 의심한다",
      narration: "요청 하나가 같은 랙의 이웃에게는 닿는데 다른 망에는 닿지 않는다. 선과 스위치가 멀쩡하면 게이트웨이에 넘기는 규칙을 봐야 한다.",
      mentions: ["요청 하나", "게이트웨이"],
    },
    {
      label: "ARP",
      title: "다른 망이면 게이트웨이의 MAC을 묻는다",
      subtitle: "2절 · ARP",
      diagram: {
        nodes: [REQ("→ 192.0.2.10"), GW("10.0.1.1", "accent"), ARP("MAC 묻기", "accent")],
        edges: [E_AG],
        pulses: [ask("arp", "gw")],
        zoom: ZOOM,
        highlight: ["arp"],
      },
      takeaway: "**ARP**가 묻는 주소는 목적지가 아니라 **게이트웨이**다",
      narration: "요청 하나의 목적지가 192.0.2.10이면 서버는 ARP로 게이트웨이 10.0.1.1의 MAC을 묻는다. IP 목적지는 바꾸지 않는다.",
      mentions: ["요청 하나", "192.0.2.10", "ARP", "게이트웨이", "10.0.1.1"],
    },
    {
      label: "마스크",
      title: "같은 망인지는 접두 길이가 가른다",
      subtitle: "3절 · 서브넷 계산",
      diagram: {
        nodes: [REQ("10.0.1.70"), GW("10.0.1.65"), ARP("MAC 묻기"), MASK("/26 = 64개", "accent")],
        edges: [E_RM, E_MA, E_AG],
        pulses: [ask("req", "mask")],
        zoom: ZOOM,
        highlight: ["mask"],
      },
      takeaway: "**마스크** /26은 64개씩 자르고 10.0.1.70은 그 둘째 조각이다",
      narration: "마스크가 /26이면 10.0.1.0/24는 64개씩 네 조각이 된다. 10.0.1.70은 10.0.1.64/26에 들어 게이트웨이 10.0.1.65를 쓴다.",
      mentions: ["마스크", "/26", "64개", "10.0.1.70", "게이트웨이", "10.0.1.65"],
    },
    {
      label: "오설정",
      title: "마스크나 문을 틀리면 일부만 안 된다",
      subtitle: "4절 · 오설정",
      diagram: {
        nodes: [REQ("10.0.1.70"), GW("틀리면 밖이 끊김", "warn"), ARP("남의 망에 물음"), MASK("/24로 넓음", "warn")],
        edges: [E_RM, E_MA, E_AG],
        pulses: [ask("mask", "arp")],
        zoom: ZOOM,
        highlight: ["mask", "gw"],
      },
      takeaway: "**마스크**가 넓거나 **게이트웨이**가 틀리면 일부만 실패한다",
      narration: "마스크를 /24로 넓게 넣으면 남의 망에 물음이 나가 답이 없고, 게이트웨이가 틀리면 망 밖만 끊긴다.",
      mentions: ["마스크", "/24", "남의 망에 물음", "게이트웨이"],
    },
    {
      label: "가짜 답",
      title: "ARP 응답은 의심 없이 표에 적힌다",
      subtitle: "5절 · 스푸핑",
      diagram: {
        nodes: [REQ("게이트웨이로"), GW("…01"), ARP("응답을 믿음", "warn"), MASK("/26"), EXTRA("공격자", "…EE", "warn")],
        edges: [E_RM, E_MA, E_AG, { from: "extra", to: "arp", dashed: true }],
        pulses: [ask("extra", "arp")],
        zoom: ZOOM,
        highlight: ["extra"],
      },
      takeaway: "**공격자**의 가짜 응답이 게이트웨이 MAC을 바꿔 놓을 수 있다",
      narration: "공격자가 …EE를 게이트웨이라고 답하면 ARP 테이블이 바뀌어 프레임이 엉뚱한 곳으로 간다.",
      mentions: ["공격자", "…EE", "게이트웨이", "ARP"],
    },
    {
      label: "IPv6",
      title: "IPv6는 NDP가 그룹에만 묻는다",
      subtitle: "6절 · NDP",
      diagram: {
        nodes: [REQ("2001:db8:1::a"), GW("RA가 알림"), ARP("ff02::1:ff00:b", "accent", "NDP"), MASK("접두 /64")],
        edges: [E_RM, E_MA, E_AG],
        pulses: [ask("mask", "arp")],
        zoom: ZOOM,
        highlight: ["arp"],
      },
      takeaway: "**NDP**는 브로드캐스트 대신 **ff02::1:ff00:b**에 묻는다",
      narration: "IPv6에서는 NDP가 대상 끝 24비트로 만든 ff02::1:ff00:b에 묻고, RA가 알림으로 접두 /64와 기본 경로를 준다.",
      mentions: ["NDP", "ff02::1:ff00:b", "RA", "/64"],
    },
    {
      label: "경로",
      title: "경로표의 줄은 세 곳에서 온다",
      subtitle: "7절 · 경로의 출처",
      diagram: {
        nodes: [REQ("게이트웨이에 도착"), GW("경로를 찾음"), TABLE("목적지→다음", "accent"), SRC("연결·정적·동적", "accent")],
        edges: [E_GT, E_ST],
        pulses: [ask("gw", "table")],
        zoom: ZOOM,
        highlight: ["table", "src"],
      },
      takeaway: "**경로표**는 연결·정적·동적 세 **경로 출처**에서 채워진다",
      narration: "게이트웨이가 받은 패킷은 경로표를 본다. 경로 출처는 연결 경로, 사람이 적은 정적 경로, 프로토콜이 받은 동적 경로 셋이다.",
      mentions: ["게이트웨이", "경로표", "경로 출처"],
    },
    {
      label: "프로토콜",
      title: "조직 안은 OSPF, 조직 사이는 BGP",
      subtitle: "8절 · OSPF와 BGP",
      diagram: {
        nodes: [REQ("게이트웨이에 도착"), GW("경로를 찾음"), TABLE("목적지→다음"), SRC("OSPF·BGP", "accent")],
        edges: [E_GT, E_ST],
        pulses: [ask("src", "table")],
        zoom: ZOOM,
        highlight: ["src"],
      },
      takeaway: "**OSPF·BGP**는 지도와 지나온 목록으로 경로를 나눈다",
      narration: "OSPF·BGP 가운데 OSPF는 조직 안에서 같은 지도를 나누고, BGP는 조직 사이에서 지나온 AS 목록을 알린다.",
      mentions: ["OSPF·BGP"],
    },
    {
      label: "고르기",
      title: "맞는 경로 셋 가운데 가장 긴 접두",
      subtitle: "9절 · 고르기",
      diagram: {
        nodes: [REQ("→ 192.168.1.130"), GW("경로를 찾음"), TABLE("/25가 이김", "accent"), SRC("거리·메트릭"), HOP("/25의 장비", "accent")],
        edges: [E_GT, E_ST, E_TH],
        pulses: [ask("table", "hop")],
        zoom: ZOOM,
        highlight: ["table", "hop"],
      },
      takeaway: "**/25**가 /24와 기본 경로를 이기고 **다음 홉**이 정해진다",
      narration: "요청 하나의 목적지 192.168.1.130은 세 경로에 모두 맞지만 /25가 가장 길어 다음 홉이 된다. 길이가 같으면 거리·메트릭을 본다.",
      mentions: ["요청 하나", "192.168.1.130", "/25", "다음 홉", "거리·메트릭"],
    },
    {
      label: "ECMP",
      title: "비용이 같은 길은 흐름별로 나눈다",
      subtitle: "10절 · ECMP",
      diagram: {
        nodes: [REQ("흐름 하나"), GW("해시 mod 2", "accent"), TABLE("길 두 줄"), HOP("장비 0"), EXTRA("다음 장비 1", "비용 10", "accent")],
        edges: [E_GT, E_TH, { from: "table", to: "extra" }],
        pulses: [ask("table", "extra")],
        zoom: ZOOM,
        highlight: ["extra"],
      },
      takeaway: "**해시 mod 2**가 흐름을 두 길에 나누고 한 흐름은 한 길이다",
      narration: "비용이 같은 길이 둘이면 해시 mod 2로 흐름마다 장비 0이나 다음 장비 1을 고른다.",
      mentions: ["해시 mod 2", "장비 0", "다음 장비 1"],
    },
    {
      label: "좁히기",
      title: "서버 안에서 시작해 먼 곳으로 좁힌다",
      subtitle: "11절 · 순서",
      diagram: {
        nodes: [REQ("10.0.1.70"), GW("ip neigh FAILED", "warn"), MASK("ip -br addr"), TABLE("ip route"), HOP("traceroute")],
        edges: [E_RM, E_GT, E_TH],
        pulses: [ask("req", "mask")],
        zoom: ZOOM,
        highlight: ["gw"],
      },
      takeaway: "확인 끝에 **ip neigh FAILED**가 잘못 적은 문을 가리켰다",
      narration: "ip -br addr, ip route, ip neigh 순으로 본다. 이 사례는 게이트웨이가 ip neigh FAILED였고, 그 너머는 traceroute로 본다.",
      mentions: ["ip -br addr", "ip route", "ip neigh FAILED", "게이트웨이", "traceroute"],
    },
    {
      label: "경계",
      title: "예시 출력과 단순 모형이라는 경계",
      subtitle: "12절 · 한계",
      diagram: {
        nodes: [REQ("다음 홉까지"), GW("Linux 출력 예시", "muted"), TABLE("Cisco 값 예시", "muted"), HOP("MAC과 경로", "accent"), EXTRA("구현 차이", "확인 필요", "muted")],
        edges: [E_GT, E_TH],
        pulses: [ask("table", "hop")],
        zoom: ZOOM,
        highlight: ["hop"],
      },
      takeaway: "넘기는 것은 **MAC과 경로**, 장비별 값은 따로 확인한다",
      narration: "이 칸이 넘기는 것은 다음 홉의 MAC과 경로다. Linux 출력 예시와 Cisco 값 예시는 구현 차이가 있어 설명서로 확인한다.",
      mentions: ["MAC과 경로", "다음 홉", "Linux 출력 예시", "Cisco 값 예시", "구현 차이"],
    },
  ],
};
