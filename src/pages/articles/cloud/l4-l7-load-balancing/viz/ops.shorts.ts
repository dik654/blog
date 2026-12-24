import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: sticky(연결 유지) → dsr(응답이 분산기를 건너뜀) → healthy-but-failing(검사는 통과인데 실패).
 * 숫자: 쿠키 srv=A, 응답이 요청의 100배(가정), 검사 포트 8080, 실제 요청 /orders → 502(가정).
 */
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone?: ShortTone): ShortNode => ({
  id,
  label,
  role,
  x: C[col],
  y: R[row],
  ...(tone ? { tone } : {}),
});

// ── 7. 연결 유지 ─────────────────────────────────────────────────
const USER = (role: string) => N("u", "로그인 사용자", role, 0, 0);
const LB = (role: string, tone?: ShortTone) => N("lb", "부하 분산기", role, 0, 1, tone);
const SA = N("a", "서버 A", "세션을 메모리에", 0, 2, "store");
const SB = N("b", "서버 B", "세션 모름", 1, 2, "warn");
const OFFICE = N("nat", "NAT 뒤 사무실", "한 IP에 수백 명", 1, 0, "warn");
const STORE = N("store", "공용 저장소", "어느 서버든 읽음", 0, 3, "store");

export const LB_STICKY_SHORT: ShortExplainerSpec = {
  id: "lb-sticky-session",
  tag: "부하 분산 · 연결 유지",
  question: "로그인한 사용자를 같은 서버로 보내면 무엇을 얻고 무엇을 잃을까?",
  scenes: [
    {
      label: "로그인",
      title: "로그인 정보가 서버 한 대에 남습니다",
      subtitle: "서버 메모리에 세션을 두는 앱",
      diagram: {
        nodes: [USER("로그인 직후"), LB("매번 새로 고름"), SA],
        edges: [{ from: "u", to: "lb" }, { from: "lb", to: "a" }],
        pulses: [
          { from: "u", to: "lb", kind: "payload" },
          { from: "lb", to: "a", kind: "payload", delay: 0.5 },
        ],
        highlight: ["a"],
      },
      takeaway: "로그인 세션은 **서버 A**의 메모리에만 있습니다",
      narration: "로그인 사용자의 첫 요청이 부하 분산기를 거쳐 서버 A로 갑니다. 서버 A는 세션을 메모리에 둡니다. 다른 서버는 이 사용자를 모릅니다.",
      mentions: ["로그인 사용자", "부하 분산기", "서버 A", "세션을 메모리에"],
    },
    {
      label: "풀림",
      title: "다음 요청이 다른 서버로 가면",
      subtitle: "분산기는 요청마다 새로 고릅니다",
      diagram: {
        nodes: [USER("로그인 직후"), LB("매번 새로 고름"), SA, SB],
        edges: [{ from: "u", to: "lb" }, { from: "lb", to: "a" }, { from: "lb", to: "b" }],
        pulses: [
          { from: "u", to: "lb", kind: "payload" },
          { from: "lb", to: "b", kind: "payload", delay: 0.5 },
        ],
        highlight: ["b"],
      },
      takeaway: "**서버 B**는 세션을 몰라 로그인이 풀립니다",
      narration: "부하 분산기가 매번 새로 고름이면 다음 요청은 서버 B로 갈 수 있습니다. 서버 B는 세션 모름 상태라 다시 로그인하라고 답합니다.",
      mentions: ["부하 분산기", "매번 새로 고름", "서버 B", "세션 모름"],
    },
    {
      label: "고정",
      title: "표식을 보고 같은 서버로 보냅니다",
      subtitle: "쿠키나 출발지 주소",
      diagram: {
        nodes: [USER("쿠키 srv=A"), LB("쿠키로 고정", "accent"), SA, SB],
        edges: [{ from: "u", to: "lb" }, { from: "lb", to: "a" }, { from: "lb", to: "b", dashed: true, dir: "none" }],
        pulses: [
          { from: "u", to: "lb", kind: "payload" },
          { from: "lb", to: "a", kind: "payload", delay: 0.5 },
        ],
        highlight: ["lb"],
      },
      takeaway: "**쿠키 srv=A**를 보고 계속 서버 A로 보냅니다",
      narration: "연결 유지를 켜면 부하 분산기가 쿠키로 고정합니다. 로그인 사용자의 요청에 붙은 쿠키 srv=A를 보고 매번 서버 A를 고릅니다.",
      mentions: ["부하 분산기", "쿠키로 고정", "로그인 사용자", "쿠키 srv=A", "서버 A"],
    },
    {
      label: "몰림",
      title: "주소로 고정하면 한쪽에 몰립니다",
      subtitle: "쿠키를 못 읽는 L4가 쓰는 방법",
      diagram: {
        nodes: [USER("쿠키 srv=A"), LB("쿠키로 고정", "accent"), SA, SB, OFFICE],
        edges: [{ from: "u", to: "lb" }, { from: "lb", to: "a" }, { from: "lb", to: "b", dashed: true, dir: "none" }, { from: "nat", to: "lb" }],
        pulses: [{ from: "nat", to: "lb", kind: "payload" }],
        highlight: ["nat"],
      },
      takeaway: "**NAT 뒤 사무실**은 한 IP라 수백 명이 한 서버에 몰립니다",
      narration: "출발지 주소로 고정하면 NAT 뒤 사무실이 문제입니다. 한 IP에 수백 명이 있어 그 모두가 같은 서버로 가고, 서버를 늘려도 부하가 퍼지지 않습니다.",
      mentions: ["NAT 뒤 사무실", "한 IP에 수백 명"],
    },
    {
      label: "저장소",
      title: "세션을 서버 밖에 두면 고정이 필요 없습니다",
      subtitle: "서버가 죽어도 로그인이 남습니다",
      diagram: {
        nodes: [USER("쿠키 srv=A"), LB("매번 새로 고름"), N("a", "서버 A", "세션을 밖에 둠", 0, 2), N("b", "서버 B", "같은 세션 읽음", 1, 2), OFFICE, STORE],
        edges: [
          { from: "u", to: "lb" },
          { from: "lb", to: "a" },
          { from: "lb", to: "b" },
          { from: "nat", to: "lb" },
          { from: "a", to: "store", dir: "both" },
          { from: "b", to: "store", dir: "both" },
        ],
        pulses: [
          { from: "b", to: "store", kind: "request" },
          { from: "store", to: "b", kind: "payload", delay: 0.8 },
        ],
        highlight: ["store"],
      },
      takeaway: "세션을 **공용 저장소**에 두면 어느 서버로 가도 됩니다",
      narration: "세션을 공용 저장소에 두면 서버 A도 서버 B도 같은 세션을 읽습니다. 어느 서버든 읽음이라 부하 분산기는 다시 매번 새로 고름으로 돌아가도 됩니다.",
      mentions: ["공용 저장소", "서버 A", "서버 B", "어느 서버든 읽음", "부하 분산기", "매번 새로 고름"],
    },
  ],
};

// ── 8. DSR ───────────────────────────────────────────────────────
const D_CL = N("cl", "클라이언트", "VIP로 요청", 0, 0);
const D_LB = N("lb", "L4 분산기", "MAC만 바꿔 전달", 1, 0);
const D_SV = N("sv", "서버 A", "lo에 VIP를 붙임", 1, 1);
const RESP = N("resp", "큰 응답", "요청의 100배", 0, 1, "accent");
const ARP = N("arp", "ARP 침묵", "VIP에 답하지 않음", 1, 2, "warn");
const LOST = N("lost", "포기하는 것", "L7 기능·응답 관찰", 0, 2, "warn");
const DSR_IN = [{ from: "cl", to: "lb" }, { from: "lb", to: "sv" }] as const;
const DSR_OUT = [{ from: "sv", to: "resp" }, { from: "resp", to: "cl" }] as const;

export const LB_DSR_SHORT: ShortExplainerSpec = {
  id: "lb-dsr-return",
  tag: "부하 분산 · DSR",
  question: "응답이 분산기를 거치지 않고 바로 나가면 무엇이 달라질까?",
  scenes: [
    {
      label: "요청",
      title: "요청은 분산기를 지납니다",
      subtitle: "IP 주소는 손대지 않고 MAC만 바꿉니다",
      diagram: {
        nodes: [D_CL, D_LB, D_SV],
        edges: [...DSR_IN],
        pulses: [
          { from: "cl", to: "lb", kind: "request" },
          { from: "lb", to: "sv", kind: "request", delay: 0.5 },
        ],
        highlight: ["lb"],
      },
      takeaway: "**L4 분산기**는 목적지 IP를 VIP 그대로 두고 MAC만 바꿉니다",
      narration: "클라이언트가 VIP로 요청을 보내면 L4 분산기는 IP 주소를 고치지 않고 MAC만 바꿔 전달합니다. 서버 A가 받은 패킷의 목적지는 여전히 VIP입니다.",
      mentions: ["클라이언트", "VIP로 요청", "L4 분산기", "MAC만 바꿔 전달", "서버 A"],
    },
    {
      label: "직접 응답",
      title: "응답은 서버가 직접 보냅니다",
      subtitle: "출발지를 VIP로 적어서",
      diagram: {
        nodes: [D_CL, D_LB, D_SV, RESP],
        edges: [...DSR_IN, ...DSR_OUT],
        pulses: [
          { from: "sv", to: "resp", kind: "payload" },
          { from: "resp", to: "cl", kind: "payload", delay: 0.5, label: "응답" },
        ],
        highlight: ["resp"],
      },
      takeaway: "**큰 응답**은 분산기를 건너뛰어 클라이언트로 바로 갑니다",
      footnote: "100배는 요청보다 응답이 훨씬 큰 서비스를 가정한 값입니다.",
      narration: "서버 A는 lo에 VIP를 붙임으로써 그 주소로 답할 수 있습니다. 큰 응답은 L4 분산기를 거치지 않고 클라이언트로 바로 갑니다. 응답이 요청의 100배라면 분산기는 그만큼의 대역을 아낍니다.",
      mentions: ["서버 A", "lo에 VIP를 붙임", "큰 응답", "L4 분산기", "클라이언트", "응답", "요청의 100배"],
    },
    {
      label: "ARP",
      title: "서버는 VIP를 갖되 알리지 않습니다",
      subtitle: "알리면 요청이 분산기를 건너뜁니다",
      diagram: {
        nodes: [D_CL, D_LB, D_SV, RESP, ARP],
        edges: [...DSR_IN, ...DSR_OUT, { from: "sv", to: "arp" }],
        highlight: ["arp"],
      },
      takeaway: "**ARP 침묵**: 서버는 VIP를 묻는 ARP에 답하지 않습니다",
      narration: "서버 A가 VIP를 묻는 ARP에 답하면 이웃이 서버를 VIP의 주인으로 배워 요청이 L4 분산기를 건너뜁니다. 그래서 ARP 침묵, 곧 VIP에 답하지 않음을 설정합니다.",
      mentions: ["서버 A", "ARP 침묵", "VIP에 답하지 않음", "L4 분산기"],
    },
    {
      label: "포기",
      title: "분산기는 응답을 보지 못합니다",
      subtitle: "얻은 대역만큼 잃는 기능",
      diagram: {
        nodes: [D_CL, D_LB, D_SV, RESP, ARP, LOST],
        edges: [...DSR_IN, ...DSR_OUT, { from: "sv", to: "arp" }, { from: "resp", to: "lost", dashed: true, dir: "none" }],
        highlight: ["lost"],
      },
      takeaway: "**포기하는 것**: L7 기능과 응답을 보고 하는 판단",
      narration: "큰 응답이 L4 분산기를 지나지 않으므로 포기하는 것이 생깁니다. L7 기능·응답 관찰, 곧 내용 읽기와 응답 코드를 보고 하는 판단을 쓸 수 없습니다.",
      mentions: ["큰 응답", "L4 분산기", "포기하는 것", "L7 기능·응답 관찰"],
    },
  ],
};

// ── 9. 검사는 통과인데 실패 ──────────────────────────────────────
const HC = N("hc", "상태 검사", "포트만 확인", 0, 0);
const GREEN = N("ok", "초록 불", "8080 열림", 1, 0, "store");
const REAL = N("real", "실제 요청", "/orders → 502", 0, 1, "warn");
const SHALLOW = N("c1", "검사가 얕음", "DB까지 안 봄", 1, 1);
const DIRECT = N("c2", "서버에 직접", "분산기를 건너뜀", 0, 2, "accent");
const LBSIDE = N("c3", "서버는 정상", "분산기 구간 의심", 1, 2);
const IDLE = N("c5", "유휴 시간 차이", "누가 먼저 끊나", 1, 3);
const APPSIDE = N("c4", "서버도 실패", "앱·뒤쪽 장치 의심", 0, 3);
const HF_BASE = [{ from: "hc", to: "ok" }, { from: "hc", to: "real", dashed: true, dir: "none" }] as const;

export const LB_HEALTHY_FAIL_SHORT: ShortExplainerSpec = {
  id: "lb-healthy-but-failing",
  tag: "좁히기 · 초록인데 실패",
  question: "상태 검사는 통과하는데 사용자는 실패한다. 어디부터 볼까?",
  scenes: [
    {
      label: "어긋남",
      title: "검사와 실제 요청은 다른 것을 봅니다",
      subtitle: "초록 불은 검사한 것만 보증합니다",
      diagram: {
        nodes: [HC, GREEN, REAL],
        edges: [...HF_BASE],
        highlight: ["real"],
      },
      takeaway: "**초록 불**인데 실제 요청은 **502**입니다",
      narration: "상태 검사는 포트만 확인하고 8080 열림을 보고 초록 불을 켭니다. 하지만 실제 요청은 /orders → 502로 실패합니다.",
      mentions: ["상태 검사", "포트만 확인", "8080 열림", "초록 불", "실제 요청", "/orders → 502"],
    },
    {
      label: "검사 깊이",
      title: "검사가 무엇을 확인하는지부터 봅니다",
      subtitle: "프로그램이 떠 있기만 해도 통과하는가",
      diagram: {
        nodes: [HC, GREEN, REAL, SHALLOW],
        edges: [...HF_BASE, { from: "real", to: "c1" }],
        highlight: ["c1"],
      },
      takeaway: "**검사가 얕음**: 포트는 열렸지만 DB까지는 안 봅니다",
      narration: "첫 확인은 검사가 얕음인지입니다. 상태 검사가 포트만 확인하면 프로그램이 DB에 붙지 못해도 통과합니다. DB까지 안 봄이 원인일 수 있습니다.",
      mentions: ["검사가 얕음", "상태 검사", "포트만 확인", "DB까지 안 봄"],
    },
    {
      label: "직접 요청",
      title: "분산기를 건너뛰어 서버에 직접 보냅니다",
      subtitle: "문제를 앞과 뒤로 가르는 한 번의 시도",
      diagram: {
        nodes: [HC, GREEN, REAL, SHALLOW, DIRECT],
        edges: [...HF_BASE, { from: "real", to: "c1" }, { from: "real", to: "c2" }],
        pulses: [{ from: "real", to: "c2", kind: "request" }],
        highlight: ["c2"],
      },
      takeaway: "**서버에 직접** 같은 요청을 보내 앞뒤를 가릅니다",
      narration: "다음은 서버에 직접 보내 보는 것입니다. 분산기를 건너뜀으로써 같은 실제 요청이 서버 한 대에서 어떻게 답하는지 봅니다.",
      mentions: ["서버에 직접", "분산기를 건너뜀", "실제 요청"],
    },
    {
      label: "분산기 쪽",
      title: "직접 보내면 된다면 분산기 구간입니다",
      subtitle: "서버 묶음 설정, 시간 제한, 헤더",
      diagram: {
        nodes: [HC, GREEN, REAL, SHALLOW, DIRECT, LBSIDE],
        edges: [...HF_BASE, { from: "real", to: "c1" }, { from: "real", to: "c2" }, { from: "c2", to: "c3" }],
        highlight: ["c3"],
      },
      takeaway: "**서버는 정상**이면 분산기와 서버 사이를 의심합니다",
      narration: "서버에 직접 보낸 요청이 성공하면 서버는 정상입니다. 분산기 구간 의심으로 넘어가 서버 묶음의 포트, 시간 제한, 붙이는 헤더를 봅니다.",
      mentions: ["서버에 직접", "서버는 정상", "분산기 구간 의심"],
    },
    {
      label: "유휴 시간",
      title: "가끔만 실패한다면 유휴 시간을 봅니다",
      subtitle: "재사용하던 연결이 한쪽에서만 닫힘",
      diagram: {
        nodes: [HC, GREEN, REAL, SHALLOW, DIRECT, LBSIDE, IDLE],
        edges: [...HF_BASE, { from: "real", to: "c1" }, { from: "real", to: "c2" }, { from: "c2", to: "c3" }, { from: "c3", to: "c5" }],
        highlight: ["c5"],
      },
      takeaway: "**유휴 시간 차이**: 서버가 먼저 끊은 연결에 요청을 실으면 502",
      narration: "서버는 정상인데 가끔만 실패하면 유휴 시간 차이를 봅니다. 누가 먼저 끊나가 핵심입니다. 서버가 먼저 닫은 연결에 분산기가 요청을 실으면 502가 납니다.",
      mentions: ["서버는 정상", "유휴 시간 차이", "누가 먼저 끊나"],
    },
    {
      label: "서버 쪽",
      title: "직접 보내도 실패하면 서버 안쪽입니다",
      subtitle: "분산기 설정을 고쳐도 낫지 않습니다",
      diagram: {
        nodes: [HC, GREEN, REAL, SHALLOW, DIRECT, LBSIDE, IDLE, APPSIDE],
        edges: [
          ...HF_BASE,
          { from: "real", to: "c1" },
          { from: "real", to: "c2" },
          { from: "c2", to: "c3" },
          { from: "c3", to: "c5" },
          { from: "c2", to: "c4" },
        ],
        highlight: ["c4"],
      },
      takeaway: "**서버도 실패**하면 앱과 그 뒤쪽 장치를 봅니다",
      narration: "서버에 직접 보내도 같으면 서버도 실패입니다. 앱·뒤쪽 장치 의심으로 넘어가 앱 기록과 DB, 캐시 같은 뒤쪽 장치를 봅니다.",
      mentions: ["서버에 직접", "서버도 실패", "앱·뒤쪽 장치 의심"],
    },
  ],
};
