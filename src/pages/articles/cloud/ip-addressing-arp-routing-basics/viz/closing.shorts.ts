import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: field-check(좁히는 순서) → limits(이 글의 경계).
 * 값은 본문의 것이다: 새 서버 10.0.1.70/26, 맞는 게이트웨이 10.0.1.65, 잘못 적은 10.0.1.56.
 */

// ── 다른 망만 안 될 때 좁히는 순서 ──
const H: ShortNode = { id: "h", label: "새 서버", role: "10.0.1.70", x: C[0], y: R[0] };
const IPADDR: ShortNode = { id: "addr", label: "주소·접두", role: "ip -br addr", x: C[1], y: R[0] };
const DEF: ShortNode = { id: "def", label: "기본 경로", role: "ip route", x: C[1], y: R[1] };
const GW: ShortNode = { id: "gw", label: "게이트웨이", role: "ip neigh", x: C[0], y: R[1] };
const FAR: ShortNode = { id: "far", label: "그 너머", role: "traceroute", x: C[0], y: R[2] };
const BACK: ShortNode = { id: "back", label: "돌아오는 길", role: "상대 경로표", x: C[1], y: R[2] };

export const FIELD_ORDER_SHORT: ShortExplainerSpec = {
  id: "field-order",
  tag: "주소와 라우팅 · 좁히는 순서",
  question: "어디부터 확인할까?",
  scenes: [
    {
      label: "주소",
      title: "서버 안의 주소와 접두 길이부터",
      subtitle: "받은 값과 같은지 견준다",
      diagram: {
        nodes: [H, IPADDR],
        edges: [{ from: "h", to: "addr" }],
        pulses: [{ from: "h", to: "addr", kind: "request" }],
        marks: [{ x: 144, y: 110, text: "받은 값: 10.0.1.70/26", tone: "accent", anchor: "middle" }],
        highlight: ["addr"],
      },
      takeaway: "먼저 **ip -br addr**로 주소와 접두 길이를 본다",
      narration: "새 서버에서 ip -br addr를 쳐서 주소와 접두 길이가 받은 값과 같은지부터 확인한다.",
      mentions: ["새 서버", "ip -br addr"],
    },
    {
      label: "경로",
      title: "기본 경로와 실제로 고른 길",
      subtitle: "값이 받은 게이트웨이와 같은지 본다",
      diagram: {
        nodes: [H, IPADDR, DEF],
        edges: [{ from: "h", to: "addr" }, { from: "addr", to: "def" }],
        pulses: [{ from: "addr", to: "def", kind: "request" }],
        marks: [{ x: 66, y: 99, text: "ip route get", anchor: "middle" }],
        highlight: ["def"],
      },
      takeaway: "**ip route**의 default via가 받은 값과 같은지 본다",
      narration: "ip route에 default via가 있는지만 보지 말고 값까지 견준다. 안 되는 목적지는 ip route get에 넣어 고른 길을 확인한다.",
      mentions: ["ip route", "ip route get"],
    },
    {
      label: "MAC",
      title: "게이트웨이가 답하는지 확인한다",
      subtitle: "이 사례는 여기서 끝났다",
      diagram: {
        nodes: [H, IPADDR, DEF, { ...GW, role: "ip neigh FAILED", tone: "warn" }],
        edges: [{ from: "h", to: "addr" }, { from: "addr", to: "def" }, { from: "def", to: "gw" }],
        pulses: [{ from: "def", to: "gw", kind: "request" }],
        marks: [{ x: 144, y: 164, text: "10.0.1.65를 10.0.1.56으로 적음", tone: "warn", anchor: "middle" }],
        highlight: ["gw"],
      },
      takeaway: "**게이트웨이**가 FAILED였고 원인은 뒤바뀐 주소였다",
      narration: "게이트웨이로 적은 10.0.1.56이 ip neigh에서 FAILED였다. 맞는 값 10.0.1.65의 숫자 두 개가 뒤바뀌어 있었다.",
      mentions: ["게이트웨이", "ip neigh", "FAILED", "10.0.1.56", "10.0.1.65"],
    },
    {
      label: "너머",
      title: "게이트웨이까지 되면 그 너머를 본다",
      subtitle: "가는 길과 돌아오는 길을 따로 본다",
      diagram: {
        nodes: [H, IPADDR, DEF, GW, FAR, BACK],
        edges: [{ from: "h", to: "addr" }, { from: "addr", to: "def" }, { from: "def", to: "gw" }, { from: "gw", to: "far" }, { from: "far", to: "back" }],
        pulses: [{ from: "gw", to: "far", kind: "request" }],
        highlight: ["far", "back"],
      },
      takeaway: "그래도 안 되면 **그 너머**와 **돌아오는 길**을 본다",
      narration: "게이트웨이에 ping이 되면 서버 설정은 끝난 것이다. 그 너머는 traceroute로 멈춘 장비를 찾고, 돌아오는 길은 상대 경로표를 본다.",
      mentions: ["게이트웨이", "그 너머", "traceroute", "돌아오는 길", "상대 경로표"],
    },
  ],
};

// ── 이 글의 경계 ──
const L_OUT: ShortNode = { id: "out", label: "출력 예시", role: "Linux iproute2", x: C[0], y: R[0] };
const L_VAL: ShortNode = { id: "val", label: "관리 거리", role: "Cisco IOS 예시", x: C[1], y: R[0] };
const L_HASH: ShortNode = { id: "hash", label: "해시 모형", role: "mod 2", x: C[0], y: R[1] };
const L_REAL: ShortNode = { id: "real", label: "실제 장비", role: "구현마다 다름", x: C[1], y: R[1] };
const L_OFF: ShortNode = { id: "off", label: "글 밖", role: "DHCP·NAT", x: C[0], y: R[2], tone: "muted" };
const L_OFF2: ShortNode = { id: "off2", label: "설계 주제", role: "영역·VRF", x: C[1], y: R[2], tone: "muted" };

export const ADDR_LIMITS_SHORT: ShortExplainerSpec = {
  id: "addr-limits",
  tag: "주소와 라우팅 · 경계",
  question: "어디까지 믿을까?",
  scenes: [
    {
      label: "예시",
      title: "출력과 숫자는 예시다",
      subtitle: "버전과 장비 계열에 따라 다르다",
      diagram: { nodes: [L_OUT, L_VAL], marks: [{ x: 144, y: 110, text: "주소와 MAC은 가정", tone: "accent", anchor: "middle" }], highlight: ["out", "val"] },
      takeaway: "**출력 예시**와 관리 거리 숫자는 장비 설명서로 확인한다",
      narration: "출력 예시는 Linux iproute2 형식을 본뜬 것이고 주소와 MAC은 가정이다. 관리 거리 숫자는 Cisco IOS 예시라 다른 계열은 다를 수 있다.",
      mentions: ["출력 예시", "관리 거리", "Cisco IOS 예시"],
    },
    {
      label: "모형",
      title: "ECMP의 mod 2는 가장 단순한 모형",
      subtitle: "실제 장비는 다른 방식을 쓰기도 한다",
      diagram: {
        nodes: [L_OUT, L_VAL, L_HASH, L_REAL],
        edges: [{ from: "hash", to: "real", dashed: true }],
        highlight: ["hash", "real"],
      },
      takeaway: "**해시 모형**은 원리용이고 **실제 장비**는 구현마다 다르다",
      narration: "해시 모형 mod 2는 원리를 보이려는 것이다. 실제 장비는 흐름이 덜 움직이게 다른 방식을 쓰기도 해서 구현마다 다르다는 점을 염두에 둔다.",
      mentions: ["해시 모형", "mod 2", "실제 장비", "구현마다 다"],
    },
    {
      label: "밖",
      title: "다루지 않은 주제가 더 있다",
      subtitle: "서버 한 대의 고장 순서는 11절에 있다",
      diagram: { nodes: [L_OUT, L_VAL, L_HASH, L_REAL, L_OFF, L_OFF2], highlight: ["off", "off2"] },
      takeaway: "**글 밖**에는 DHCP, 주소 변환, OSPF 영역, VRF 등이 남는다",
      narration: "글 밖에는 DHCP의 동작, 주소 변환(NAT), OSPF 영역 설계와 BGP 속성의 세부, VRF, IPv6 주소 계획 같은 설계 주제가 남는다.",
      mentions: ["글 밖", "DHCP", "NAT", "설계 주제", "VRF"],
    },
  ],
};
