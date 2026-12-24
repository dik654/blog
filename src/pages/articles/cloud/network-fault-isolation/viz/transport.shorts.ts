import type { ShortEdge, ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수와 도우미는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";
import { grow } from "./grow.ts";

/**
 * 본문 대응: syn-rst(SYN 반복과 RST, refused와 timed out) → mtu(MTU·MSS·PMTUD).
 * 숫자: SYN 재전송 1·2·4·8·16·32초 뒤 6번, 마지막 대기 64초까지 합 127초(Linux tcp_syn_retries 기본 6, tcp(7)).
 *       MTU 1500 − IP 20 − TCP 20 = MSS 1460. 중간 구간 MTU 1400(가정) → MSS 1360.
 *       ping -M do -s 1372: 1372 + ICMP 8 + IP 20 = 1400 통과, -s 1373은 1401이라 실패.
 * 분홍 원은 SYN·SYN-ACK·RST와 '쪼개야 함' ICMP 같은 제어 패킷, 하늘색 네모는 실제 데이터를 실은 패킷이다.
 */

// ── e. SYN 반복과 RST ───────────────────────────────────────────
const SY_NODES: readonly ShortNode[] = [
  { id: "cl", label: "클라이언트", role: "SYN을 보냄", x: C[0], y: R[0] },
  { id: "fw", label: "방화벽", role: "통과 또는 버림", x: C[0], y: R[1] },
  { id: "sv", label: "서버", role: "포트 443", x: C[0], y: R[2] },
  { id: "rf", label: "refused", role: "RST가 바로 옴", x: C[1], y: R[2], tone: "accent" },
  { id: "to", label: "timed out", role: "1·2·4…초 재전송", x: C[1], y: R[1], tone: "warn" },
  { id: "q", label: "대기열 참", role: "SYN을 버림", x: C[1], y: R[3], tone: "warn" },
];
const SY_EDGES: readonly ShortEdge[] = [
  { from: "cl", to: "fw", dir: "both" },
  { from: "fw", to: "sv", dir: "both" },
  { from: "sv", to: "rf" },
  { from: "fw", to: "to" },
  { from: "sv", to: "q" },
];

export const SYN_SHORT: ShortExplainerSpec = {
  id: "netfault-syn-rst",
  tag: "e · SYN 반복과 RST",
  question: "SYN만 반복될 때와 RST가 바로 올 때는 무엇이 다를까?",
  scenes: [
    {
      label: "SYN",
      title: "연결은 SYN 하나로 시작합니다",
      subtitle: "이 패킷이 어디까지 가느냐가 전부입니다",
      diagram: grow(SY_NODES, SY_EDGES, 3, {
        pulses: [
          { from: "cl", to: "fw", kind: "request", label: "SYN" },
          { from: "fw", to: "sv", kind: "request", delay: 0.7 },
        ],
        highlight: ["cl"],
      }),
      takeaway: "클라이언트의 **SYN**이 방화벽을 지나 서버 포트 443에 닿아야 합니다",
      narration: "클라이언트가 SYN을 보냅니다. 이 SYN이 방화벽을 지나 서버의 포트 443까지 가야 연결이 시작됩니다.",
      mentions: ["클라이언트", "SYN", "방화벽", "서버", "포트 443"],
    },
    {
      label: "정상",
      title: "듣는 프로그램이 있으면 답이 옵니다",
      subtitle: "세 번 주고받으면 연결이 열립니다",
      diagram: grow(SY_NODES, SY_EDGES, 3, {
        pulses: [
          { from: "sv", to: "fw", kind: "request", label: "SYN-ACK" },
          { from: "fw", to: "cl", kind: "request", delay: 0.7 },
        ],
        highlight: ["sv"],
      }),
      takeaway: "정상이면 서버가 **SYN-ACK**으로 답합니다",
      narration: "서버에서 포트 443을 듣는 프로그램이 있으면 SYN-ACK이 방화벽을 거쳐 클라이언트로 돌아옵니다.",
      mentions: ["서버", "포트 443", "SYN-ACK", "방화벽", "클라이언트"],
    },
    {
      label: "RST",
      title: "듣는 프로그램이 없으면 RST가 옵니다",
      subtitle: "거절도 답입니다",
      diagram: grow(SY_NODES, SY_EDGES, 4, {
        pulses: [
          { from: "sv", to: "fw", kind: "request", label: "RST" },
          { from: "fw", to: "cl", kind: "request", delay: 0.7 },
        ],
      }),
      takeaway: "**refused**: RST가 바로 옴 = 서버까지는 닿았다는 증거",
      narration: "포트 443을 듣는 프로그램이 없으면 서버가 RST를 돌려보냅니다. 화면에는 refused가 뜹니다. RST가 바로 왔다는 것은 서버까지 길이 살아 있다는 증거입니다.",
      mentions: ["포트 443", "서버", "RST", "refused", "RST가 바로"],
    },
    {
      label: "침묵",
      title: "중간에서 버리면 아무 답도 없습니다",
      subtitle: "클라이언트는 기다렸다가 다시 보냅니다",
      diagram: grow(SY_NODES, SY_EDGES, 5, {
        swap: { fw: { role: "말없이 버림", tone: "warn" } },
        pulses: [
          { from: "cl", to: "fw", kind: "request", label: "SYN" },
          { from: "cl", to: "fw", kind: "request", delay: 1.0 },
        ],
      }),
      takeaway: "**timed out**: 답이 없어 1·2·4…초 간격으로 다시 보내다 포기",
      narration: "방화벽이 SYN을 말없이 버리면 클라이언트는 답을 못 받습니다. 1·2·4…초 재전송을 이어 가다 포기하면 timed out이 됩니다.",
      mentions: ["방화벽", "SYN", "말없이", "클라이언트", "1·2·4…초 재전송", "timed out"],
    },
    {
      label: "대기열",
      title: "서버가 받고도 답하지 못할 때",
      subtitle: "겉모습은 중간에서 버린 것과 같습니다",
      diagram: grow(SY_NODES, SY_EDGES, 6),
      takeaway: "서버의 **대기열 참**도 SYN을 버려 timed out이 됩니다",
      narration: "SYN이 서버에 도착했는데 대기열 참 상태면 서버가 그 SYN을 버립니다. 클라이언트가 보기에는 똑같이 timed out입니다.",
      mentions: ["SYN", "서버", "대기열 참", "SYN을", "클라이언트", "timed out"],
    },
    {
      label: "판정",
      title: "걸린 시간이 첫 단서입니다",
      subtitle: "즉시 실패와 오래 걸린 실패",
      diagram: grow(SY_NODES, SY_EDGES, 6, { highlight: ["rf", "to"] }),
      takeaway: "즉시 **refused**면 서버 안, 한참 뒤 **timed out**이면 길 또는 대기열",
      narration: "즉시 refused면 서버 안에서 듣는 프로그램을 찾습니다. 한참 뒤 timed out이면 방화벽을 포함한 길, 또는 서버의 대기열 참을 봅니다.",
      mentions: ["refused", "서버", "timed out", "방화벽", "대기열 참"],
    },
  ],
};

// ── f. MTU·MSS·PMTUD ────────────────────────────────────────────
const MT_NODES: readonly ShortNode[] = [
  { id: "sv", label: "서버", role: "MTU 1500", x: C[0], y: R[0] },
  { id: "r", label: "라우터", role: "다음 구간 1400", x: C[0], y: R[1] },
  { id: "cl", label: "클라이언트", role: "응답을 기다림", x: C[0], y: R[2] },
  { id: "icmp", label: "ICMP 알림", role: "쪼개야 함·1400", x: C[1], y: R[1], tone: "accent" },
  { id: "fw", label: "방화벽", role: "ICMP를 막음", x: C[1], y: R[0], tone: "warn" },
  { id: "mss", label: "MSS 줄이기", role: "1360으로 맞춤", x: C[1], y: R[2], tone: "store" },
];
const MT_EDGES: readonly ShortEdge[] = [
  { from: "sv", to: "r" },
  { from: "r", to: "cl" },
  { from: "r", to: "icmp" },
  { from: "icmp", to: "fw" },
  { from: "fw", to: "sv", dashed: true },
  { from: "r", to: "mss", dir: "none", dashed: true },
];
const TOO_BIG = { r: { role: "1500은 못 보냄", tone: "warn" } } as const;

export const MTU_SHORT: ShortExplainerSpec = {
  id: "netfault-mtu-blackhole",
  tag: "f · MTU·MSS·PMTUD",
  question: "작은 ping은 되는데 큰 전송은 왜 조용히 멈출까?",
  scenes: [
    {
      label: "작은 패킷",
      title: "작은 패킷은 어느 구간이든 지납니다",
      subtitle: "그래서 ping과 연결 열기는 성공합니다",
      diagram: grow(MT_NODES, MT_EDGES, 3, {
        pulses: [
          { from: "sv", to: "r", kind: "payload", label: "작은 패킷" },
          { from: "r", to: "cl", kind: "payload", delay: 0.7 },
        ],
        highlight: ["r"],
      }),
      takeaway: "작은 패킷은 **다음 구간 1400**도 그냥 지납니다",
      footnote: "MTU: 한 번에 실을 수 있는 패킷 크기의 상한. 1400은 가정",
      narration: "서버가 보낸 작은 패킷은 라우터의 다음 구간 1400보다 작아서 클라이언트까지 그냥 갑니다. 연결이 열리는 것은 이 때문입니다.",
      mentions: ["서버", "작은 패킷", "라우터", "다음 구간 1400", "클라이언트"],
    },
    {
      label: "큰 패킷",
      title: "꽉 채운 패킷은 구간에 안 들어갑니다",
      subtitle: "'쪼개지 마라' 표시가 붙어 있어 쪼갤 수도 없습니다",
      diagram: grow(MT_NODES, MT_EDGES, 3, {
        swap: TOO_BIG,
        pulses: [{ from: "sv", to: "r", kind: "payload", label: "1500·DF" }],
        highlight: ["r"],
      }),
      takeaway: "서버의 **1500·DF** 패킷을 라우터가 버립니다",
      footnote: "DF: Don't Fragment, 중간에서 쪼개지 말라는 IP 헤더 표시",
      narration: "서버는 MTU 1500에 맞춰 꽉 채운 패킷을 1500·DF로 보냅니다. 라우터는 그다음 구간으로 1500은 못 보내므로 이 패킷을 버립니다.",
      mentions: ["서버", "MTU 1500", "1500·DF", "라우터", "1500은 못"],
    },
    {
      label: "알림",
      title: "라우터는 버린 이유를 알려 줍니다",
      subtitle: "이 알림으로 보내는 쪽이 크기를 줄입니다",
      diagram: grow(MT_NODES, MT_EDGES, 4, {
        swap: TOO_BIG,
        pulses: [{ from: "r", to: "icmp", kind: "request" }],
      }),
      takeaway: "라우터가 **쪼개야 함·1400**이라는 ICMP 알림을 만듭니다",
      narration: "라우터는 버리면서 ICMP 알림을 만들어 서버에게 돌려보냅니다. 내용은 쪼개야 함·1400, 곧 이 구간에는 1400까지만 들어간다는 것입니다.",
      mentions: ["라우터", "ICMP 알림", "서버", "쪼개야 함·1400"],
    },
    {
      label: "막힘",
      title: "그 알림이 막히면 구멍이 됩니다",
      subtitle: "서버는 이유를 모른 채 같은 크기로 다시 보냅니다",
      diagram: grow(MT_NODES, MT_EDGES, 5, {
        swap: TOO_BIG,
        pulses: [{ from: "icmp", to: "fw", kind: "request" }],
      }),
      takeaway: "**방화벽**이 ICMP를 막으면 서버는 1500으로 계속 재전송합니다",
      narration: "돌아가던 ICMP 알림을 방화벽이 버립니다. 서버는 이유를 듣지 못하고, 같은 1500 패킷을 다시 보내다 멈춥니다.",
      mentions: ["ICMP 알림", "방화벽", "ICMP를", "서버"],
    },
    {
      label: "MSS",
      title: "연결을 열 때 크기를 미리 줄입니다",
      subtitle: "알림에 기대지 않는 방법입니다",
      diagram: grow(MT_NODES, MT_EDGES, 6, { swap: TOO_BIG }),
      takeaway: "**MSS 줄이기**: 1400 − 40 = 1360으로 맞춤",
      footnote: "MSS: TCP 한 조각에 싣는 데이터 크기. IP 20 + TCP 20바이트 헤더를 뺀 값",
      narration: "라우터 같은 경계 장비가 연결을 여는 패킷의 MSS 줄이기를 해 줍니다. 1400에서 헤더 40을 뺀 1360으로 맞추면 꽉 찬 패킷도 구간에 들어갑니다.",
      mentions: ["라우터", "MSS 줄이기", "1360으로"],
    },
    {
      label: "확인",
      title: "크기를 정한 ping으로 경계를 찾습니다",
      subtitle: "1372 + 헤더 28 = 1400",
      diagram: grow(MT_NODES, MT_EDGES, 6, {
        swap: TOO_BIG,
        marks: [
          { x: 144, y: 236, text: "ping -M do -s 1372 → 통과", tone: "store", anchor: "middle" },
          { x: 144, y: 258, text: "ping -M do -s 1373 → 실패", tone: "warn", anchor: "middle" },
        ],
        highlight: ["r"],
      }),
      takeaway: "**-s 1372**는 통과, **-s 1373**은 실패: 경계가 1400입니다",
      narration: "쪼개지 말라는 표시를 켠 ping -M do로 크기를 바꿔 가며 보냅니다. -s 1372는 통과하고 -s 1373은 실패하면 라우터 너머의 구간이 1400이라는 뜻입니다.",
      mentions: ["ping -M do", "-s 1372", "-s 1373", "라우터"],
    },
  ],
};
