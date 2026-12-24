import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(1분 요약) → arp-resolve(ARP 요청·응답, 다른 망이면 게이트웨이 MAC).
 * 공유 숫자(가정): 서버 A 10.0.1.10/24 …0A, 서버 B 10.0.1.20 …0B, 게이트웨이 10.0.1.1 …01, 다른 망의 목적지 192.0.2.10.
 */

const WIDE = 284;

// ── 1분 요약: 격자 둘레를 돈다 ───────────────────────────────────
const S_A: ShortNode = { id: "a", label: "서버 A", role: "10.0.1.10/24", x: C[0], y: R[0] };
const S_DEC: ShortNode = { id: "dec", label: "같은 망인가", role: "마스크로 비교", x: C[1], y: R[0] };
const S_ARP: ShortNode = { id: "arp", label: "ARP", role: "IP → MAC 묻기", x: C[1], y: R[1] };
const S_B: ShortNode = { id: "b", label: "서버 B", role: "10.0.1.20", x: C[0], y: R[1] };
const S_GW: ShortNode = { id: "gw", label: "게이트웨이", role: "10.0.1.1", x: C[1], y: R[2] };
const S_TABLE: ShortNode = { id: "table", label: "경로표", role: "가장 긴 접두 일치", x: C[0], y: R[2], tone: "store" };
const S_NEXT: ShortNode = { id: "next", label: "다음 라우터", role: "같은 일을 반복", x: C[1], y: R[3] };
const S_DST: ShortNode = { id: "dst", label: "목적지 서버", role: "192.0.2.10", x: C[0], y: R[3] };
const S_E1 = [{ from: "a", to: "dec" }, { from: "dec", to: "arp" }] as const;
const S_E2 = [...S_E1, { from: "arp", to: "b", dir: "both" }] as const;
const S_E3 = [...S_E2, { from: "arp", to: "gw" }] as const;
const S_E4 = [...S_E3, { from: "gw", to: "table", dir: "both" }] as const;
const S_E5 = [...S_E4, { from: "gw", to: "next" }] as const;

export const ADDR_SUMMARY_SHORT: ShortExplainerSpec = {
  id: "addr-summary",
  tag: "주소와 라우팅 · 1분 요약",
  question: "서버가 패킷 하나를 보낼 때 누구의 MAC을 묻고 어느 길로 갈까?",
  scenes: [
    {
      label: "판정",
      title: "보내기 전에 같은 망인지부터 가립니다",
      subtitle: "내 주소와 목적지를 마스크 길이만큼 비교합니다",
      diagram: {
        nodes: [S_A, S_DEC],
        edges: [{ from: "a", to: "dec" }],
        pulses: [{ from: "a", to: "dec", kind: "request" }],
        marks: [{ x: 144, y: 64, text: "목적지 10.0.1.20", anchor: "middle" }, { x: 144, y: 86, text: "앞 24비트가 같다 → 같은 망", tone: "accent", anchor: "middle" }],
        highlight: ["dec"],
      },
      takeaway: "먼저 목적지가 **같은 망인가**를 마스크로 가립니다",
      narration: "서버 A는 10.0.1.10/24입니다. 목적지 10.0.1.20과 앞 24비트가 같으므로 같은 망인가라는 물음의 답은 예입니다.",
      mentions: ["서버 A", "10.0.1.10/24", "10.0.1.20", "24비트", "같은 망인가"],
    },
    {
      label: "MAC 묻기",
      title: "같은 망이면 상대의 MAC을 묻습니다",
      subtitle: "프레임을 만들려면 목적지 MAC이 있어야 합니다",
      diagram: {
        nodes: [S_A, S_DEC, S_ARP],
        edges: [...S_E1],
        pulses: [{ from: "dec", to: "arp", kind: "request" }],
        highlight: ["arp"],
      },
      takeaway: "IP만으로는 프레임을 못 만들어 **ARP**로 MAC을 묻습니다",
      narration: "서버 A는 상대의 IP만 압니다. 프레임 겉에 쓸 MAC 주소가 없으므로 ARP로 묻습니다.",
      mentions: ["서버 A", "ARP", "MAC"],
    },
    {
      label: "직접",
      title: "주인이 답하면 직접 보냅니다",
      subtitle: "같은 망 안에서는 라우터가 끼지 않습니다",
      diagram: {
        nodes: [S_A, S_DEC, S_ARP, S_B],
        edges: [...S_E2],
        pulses: [{ from: "arp", to: "b", kind: "request" }, { from: "b", to: "arp", kind: "payload", delay: 0.6 }],
        highlight: ["b"],
      },
      takeaway: "서버 B가 MAC을 답하면 **프레임을 직접** 보냅니다",
      narration: "ARP 요청을 받은 서버 B가 자기 MAC을 답합니다. 서버 A는 그 MAC을 목적지로 적어 프레임을 직접 보냅니다.",
      mentions: ["ARP", "서버 B", "서버 A"],
    },
    {
      label: "다른 망",
      title: "다른 망이면 게이트웨이의 MAC을 묻습니다",
      subtitle: "상대는 같은 선 위에 없어서 ARP에 답할 수 없습니다",
      diagram: {
        nodes: [S_A, { ...S_DEC, role: "앞 24비트가 다름" }, S_ARP, S_B, S_GW],
        edges: [...S_E3],
        pulses: [{ from: "arp", to: "gw", kind: "request" }],
        marks: [{ x: 66, y: 173, text: "→ 192.0.2.10", anchor: "middle" }],
        highlight: ["gw"],
      },
      takeaway: "다른 망이면 상대가 아니라 **게이트웨이의 MAC**을 묻습니다",
      narration: "이번 목적지는 192.0.2.10입니다. 앞 24비트가 다름이 확인되면 서버 A는 상대가 아니라 게이트웨이의 MAC을 ARP로 묻습니다.",
      mentions: ["192.0.2.10", "앞 24비트가 다름", "서버 A", "게이트웨이", "ARP"],
    },
    {
      label: "경로표",
      title: "게이트웨이는 경로표에서 길을 찾습니다",
      subtitle: "목적지와 가장 길게 맞는 경로 하나를 고릅니다",
      diagram: {
        nodes: [S_A, S_DEC, S_ARP, S_B, S_GW, S_TABLE],
        edges: [...S_E4],
        pulses: [{ from: "gw", to: "table", kind: "request" }],
        highlight: ["table"],
      },
      takeaway: "게이트웨이는 경로표에서 **가장 긴 접두 일치**를 고릅니다",
      narration: "게이트웨이는 받은 패킷의 목적지를 경로표에서 찾습니다. 맞는 경로가 여럿이면 가장 긴 접두 일치 하나를 고릅니다.",
      mentions: ["게이트웨이", "경로표", "가장 긴 접두 일치"],
    },
    {
      label: "다음 홉",
      title: "고른 경로의 다음 라우터로 넘깁니다",
      subtitle: "라우터마다 자기 경로표로 같은 판단을 합니다",
      diagram: {
        nodes: [S_A, S_DEC, S_ARP, S_B, S_GW, S_TABLE, S_NEXT],
        edges: [...S_E5],
        pulses: [{ from: "gw", to: "next", kind: "payload" }],
        highlight: ["next"],
      },
      takeaway: "패킷은 **다음 라우터**로 가고, 거기서 같은 일을 반복합니다",
      narration: "게이트웨이는 고른 경로가 가리키는 다음 라우터로 패킷을 넘깁니다. 다음 라우터도 자기 경로표로 같은 일을 반복합니다.",
      mentions: ["게이트웨이", "다음 라우터", "경로표", "같은 일을 반복"],
    },
    {
      label: "도착",
      title: "IP는 그대로이고 MAC만 구간마다 바뀝니다",
      subtitle: "마지막 라우터가 목적지의 MAC을 ARP로 묻습니다",
      diagram: {
        nodes: [S_A, S_DEC, S_ARP, S_B, S_GW, S_TABLE, S_NEXT, S_DST],
        edges: [...S_E5, { from: "next", to: "dst" }],
        pulses: [{ from: "next", to: "dst", kind: "payload" }],
        highlight: ["dst"],
      },
      takeaway: "IP 주소는 끝까지 그대로, **MAC은 구간마다** 새로 씁니다",
      narration: "마지막 다음 라우터가 목적지 서버 192.0.2.10의 MAC을 알아내 프레임을 보냅니다. IP 주소는 처음과 같고 MAC만 구간마다 새로 쓰였습니다.",
      mentions: ["다음 라우터", "목적지 서버", "192.0.2.10"],
    },
  ],
};

// ── ARP: 가운데 넓은 망, 위에 서버 A와 표, 아래에 서버 B와 게이트웨이 ──
const P_A: ShortNode = { id: "a", label: "서버 A", role: "10.0.1.10 · …0A", x: C[0], y: R[0] };
const P_CACHE: ShortNode = { id: "cache", label: "ARP 테이블", role: "비어 있음", x: C[1], y: R[0], tone: "store" };
const P_CACHE_ON: ShortNode = { ...P_CACHE, role: ".20 → …0B" };
const P_NET: ShortNode = { id: "net", label: "같은 망", role: "브로드캐스트는 모두에게 닿음", x: 2, y: R[1], w: WIDE };
const P_B: ShortNode = { id: "b", label: "서버 B", role: "10.0.1.20 · …0B", x: C[0], y: R[2] };
const P_GW: ShortNode = { id: "gw", label: "게이트웨이", role: "10.0.1.1 · …01", x: C[1], y: R[2] };
const P_EDGES = [{ from: "a", to: "cache", dir: "both" }, { from: "a", to: "net", dir: "both" }, { from: "net", to: "b", dir: "both" }, { from: "net", to: "gw", dir: "both" }] as const;

export const ARP_RESOLVE_SHORT: ShortExplainerSpec = {
  id: "arp-resolve",
  tag: "주소와 라우팅 · ARP",
  question: "IP 주소만 아는 상대의 MAC을 ARP는 어떻게 알아낼까?",
  scenes: [
    {
      label: "모름",
      title: "IP는 아는데 MAC을 모릅니다",
      subtitle: "ARP 테이블에 없으면 프레임을 만들 수 없습니다",
      diagram: {
        nodes: [P_A, P_CACHE, P_NET],
        edges: [{ from: "a", to: "cache", dir: "both" }, { from: "a", to: "net", dir: "both" }],
        pulses: [{ from: "a", to: "cache", kind: "request" }],
        highlight: ["cache"],
      },
      takeaway: "ARP 테이블이 **비어 있음** 상태라 물어봐야 합니다",
      narration: "서버 A가 같은 망의 상대에게 보내려고 ARP 테이블을 찾습니다. 비어 있음 상태라 목적지 MAC을 알 수 없습니다.",
      mentions: ["서버 A", "같은 망", "ARP 테이블", "비어 있음"],
    },
    {
      label: "요청",
      title: "요청은 브로드캐스트로 모두에게 갑니다",
      subtitle: "목적지 MAC을 모르므로 전체 주소로 보냅니다",
      diagram: {
        nodes: [P_A, P_CACHE, P_NET, P_B, P_GW],
        edges: [...P_EDGES],
        pulses: [{ from: "a", to: "net", kind: "request" }, { from: "net", to: "b", kind: "request", delay: 0.5 }, { from: "net", to: "gw", kind: "request", delay: 0.5 }],
        marks: [{ x: 144, y: 228, text: "누가 10.0.1.20인가?", tone: "accent", anchor: "middle" }, { x: 144, y: 248, text: "목적지 FF:FF:FF:FF:FF:FF", anchor: "middle" }],
        highlight: ["b", "gw"],
      },
      takeaway: "ARP 요청은 **브로드캐스트**라 같은 망의 모두가 받습니다",
      narration: "서버 A가 누가 10.0.1.20인가 하고 묻습니다. 목적지를 FF:FF:FF:FF:FF:FF로 쓴 브로드캐스트라 서버 B와 게이트웨이가 모두 받습니다.",
      mentions: ["서버 A", "10.0.1.20", "FF:FF:FF:FF:FF:FF", "브로드캐스트", "서버 B", "게이트웨이"],
    },
    {
      label: "응답",
      title: "주인만 유니캐스트로 답합니다",
      subtitle: "나머지는 자기 주소가 아니라서 답하지 않습니다",
      diagram: {
        nodes: [P_A, P_CACHE, P_NET, P_B, P_GW],
        edges: [...P_EDGES],
        pulses: [{ from: "b", to: "net", kind: "payload" }, { from: "net", to: "a", kind: "payload", delay: 0.5 }],
        marks: [{ x: 144, y: 228, text: "10.0.1.20은 …0B", tone: "accent", anchor: "middle" }, { x: 144, y: 248, text: "응답은 유니캐스트: A에게만", anchor: "middle" }],
        highlight: ["b"],
      },
      takeaway: "주인인 서버 B만 **유니캐스트**로 자기 MAC을 답합니다",
      narration: "10.0.1.20의 주인인 서버 B만 답합니다. 응답은 유니캐스트라서 물어본 서버 A에게만 갑니다. 내용은 10.0.1.20은 …0B입니다.",
      mentions: ["10.0.1.20", "서버 B", "유니캐스트", "서버 A", "…0B"],
    },
    {
      label: "저장",
      title: "답은 ARP 테이블에 잠시 저장됩니다",
      subtitle: "다음 프레임부터는 묻지 않고 바로 씁니다",
      diagram: {
        nodes: [P_A, P_CACHE_ON, P_NET, P_B, P_GW],
        edges: [...P_EDGES],
        pulses: [{ from: "a", to: "cache", kind: "payload" }, { from: "a", to: "net", kind: "payload", delay: 0.5 }, { from: "net", to: "b", kind: "payload", delay: 0.9 }],
        highlight: ["cache"],
      },
      takeaway: "ARP 테이블에 **.20 → …0B**가 적히고 프레임이 나갑니다",
      narration: "서버 A는 .20 → …0B를 ARP 테이블에 적습니다. 이제 서버 B에게 보내는 프레임을 만들 수 있고, 항목이 남아 있는 동안은 다시 묻지 않습니다.",
      mentions: ["서버 A", ".20 → …0B", "ARP 테이블", "서버 B"],
    },
    {
      label: "다른 망",
      title: "다른 망의 주소는 게이트웨이에게 묻습니다",
      subtitle: "묻는 주소가 목적지가 아니라 게이트웨이입니다",
      diagram: {
        nodes: [P_A, P_CACHE_ON, P_NET, P_B, P_GW],
        edges: [...P_EDGES],
        pulses: [{ from: "a", to: "net", kind: "request" }, { from: "net", to: "gw", kind: "request", delay: 0.5 }, { from: "gw", to: "net", kind: "payload", delay: 1 }],
        marks: [{ x: 144, y: 228, text: "목적지 192.0.2.10 = 다른 망", anchor: "middle" }, { x: 144, y: 248, text: "묻는 주소: 10.0.1.1", tone: "accent", anchor: "middle" }],
        highlight: ["gw"],
      },
      takeaway: "다른 망이면 **게이트웨이 10.0.1.1의 MAC**을 묻습니다",
      narration: "목적지가 192.0.2.10이면 같은 망이 아닙니다. 서버 A는 192.0.2.10이 아니라 게이트웨이 10.0.1.1의 MAC을 묻고, 게이트웨이가 …01이라고 답합니다.",
      mentions: ["192.0.2.10", "같은 망", "서버 A", "게이트웨이", "10.0.1.1", "…01"],
    },
    {
      label: "두 주소",
      title: "프레임과 패킷의 목적지가 서로 다릅니다",
      subtitle: "MAC은 다음 구간, IP는 최종 목적지를 가리킵니다",
      diagram: {
        nodes: [P_A, P_CACHE_ON, P_NET, P_B, P_GW],
        edges: [...P_EDGES],
        pulses: [{ from: "a", to: "net", kind: "payload" }, { from: "net", to: "gw", kind: "payload", delay: 0.5 }],
        marks: [{ x: 144, y: 228, text: "프레임 목적지 MAC: …01", tone: "accent", anchor: "middle" }, { x: 144, y: 248, text: "IP 목적지: 192.0.2.10", anchor: "middle" }],
        highlight: ["gw"],
      },
      takeaway: "프레임 목적지는 **게이트웨이 MAC**, IP 목적지는 원래 상대입니다",
      narration: "서버 A가 보내는 프레임 목적지 MAC은 게이트웨이의 …01이고, 안에 든 패킷의 IP 목적지는 192.0.2.10 그대로입니다.",
      mentions: ["서버 A", "프레임 목적지 MAC", "게이트웨이", "…01", "IP 목적지", "192.0.2.10"],
    },
  ],
};
