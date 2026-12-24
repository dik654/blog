import type { ShortEdge, ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수와 도우미는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";
import { grow } from "./grow.ts";

/**
 * 본문 대응: snmp(polling·trap·inform) → snmp-versions(v2c와 v3) → syslog(심각도와 수집).
 * 근거: RFC 3416(GetRequest·Response·SNMPv2-Trap·InformRequest), RFC 3417(UDP 161·162),
 *       RFC 3414(noAuthNoPriv·authNoPriv·authPriv), RFC 5424(PRI = facility × 8 + severity), RFC 5426(UDP 514).
 * <187> = 23(local7) × 8 + 3(Error).
 * 분홍 원은 요청·확인 응답 같은 작은 제어, 하늘색 네모는 실제로 옮겨지는 값·알림·로그다.
 */

// ── d. polling과 trap ───────────────────────────────────────────
const SNMP_NODES: readonly ShortNode[] = [
  { id: "mon", label: "감시 서버", role: "묻는 쪽", x: C[0], y: R[0] },
  { id: "dev", label: "장비", role: "UDP 161에서 들음", x: C[0], y: R[1] },
  { id: "mib", label: "값 목록", role: "OID로 찾음", x: C[1], y: R[1], tone: "store" },
  { id: "lost", label: "잃은 trap", role: "다시 안 보냄", x: C[1], y: R[0], tone: "warn" },
];
const SNMP_EDGES: readonly ShortEdge[] = [
  { from: "mon", to: "dev", dir: "both" },
  { from: "dev", to: "mib", dir: "both" },
  { from: "dev", to: "lost", dashed: true },
];
const TRAP_PORT = { mon: { role: "UDP 162에서 들음" }, dev: { role: "알리는 쪽" } } as const;

export const SNMP_SHORT: ShortExplainerSpec = {
  id: "netwatch-snmp-flow",
  tag: "d · SNMP polling과 trap",
  question: "polling과 trap은 누가 누구에게 먼저 보낼까?",
  scenes: [
    {
      label: "묻기",
      title: "polling은 감시 서버가 먼저 보냅니다",
      subtitle: "장비는 정해진 포트에서 기다립니다",
      diagram: grow(SNMP_NODES, SNMP_EDGES, 2, {
        pulses: [{ from: "mon", to: "dev", kind: "request", label: "값 요청" }],
      }),
      takeaway: "polling: 감시 서버가 장비의 **UDP 161**로 값 요청을 보냅니다",
      narration: "polling에서는 감시 서버가 먼저 움직입니다. 장비의 UDP 161로 값 요청을 보냅니다.",
      mentions: ["감시 서버", "장비", "UDP 161", "값 요청"],
    },
    {
      label: "답",
      title: "장비가 그때의 값을 돌려줍니다",
      subtitle: "요청 하나에 응답 하나",
      diagram: grow(SNMP_NODES, SNMP_EDGES, 2, {
        pulses: [
          { from: "mon", to: "dev", kind: "request", label: "값 요청" },
          { from: "dev", to: "mon", kind: "payload", label: "값", labelSide: "flip", delay: 0.9 },
        ],
        highlight: ["mon"],
      }),
      takeaway: "장비는 물은 값만 답합니다: **요청과 값이 한 쌍**",
      narration: "장비는 값 요청을 받은 그 순간의 값을 감시 서버에 돌려줍니다. 묻지 않은 값은 오지 않습니다.",
      mentions: ["장비", "값 요청", "감시 서버", "값"],
    },
    {
      label: "주소",
      title: "값마다 숫자로 된 주소가 있습니다",
      subtitle: "받은 바이트 수, 온도, 팬 상태가 각각 한 줄",
      diagram: grow(SNMP_NODES, SNMP_EDGES, 3, {
        pulses: [
          { from: "dev", to: "mib", kind: "request" },
          { from: "mib", to: "dev", kind: "payload", delay: 0.8 },
        ],
      }),
      takeaway: "장비는 값 목록에서 **OID**라는 주소로 값을 찾습니다",
      footnote: "OID: 값 하나를 가리키는 숫자 주소",
      narration: "장비 안에는 값 목록이 있고, 값마다 OID라는 주소가 붙어 있습니다. 감시 서버는 이 주소를 적어서 묻습니다.",
      mentions: ["장비", "값 목록", "OID", "감시 서버"],
    },
    {
      label: "trap",
      title: "trap은 장비가 먼저 보냅니다",
      subtitle: "방향과 포트가 반대입니다",
      diagram: grow(SNMP_NODES, SNMP_EDGES, 3, {
        swap: TRAP_PORT,
        pulses: [{ from: "dev", to: "mon", kind: "payload", label: "trap" }],
        highlight: ["dev"],
      }),
      takeaway: "trap: 장비가 감시 서버의 **UDP 162**로 먼저 알립니다",
      narration: "trap은 일이 생긴 순간 장비가 먼저 보냅니다. 받는 곳은 감시 서버의 UDP 162입니다.",
      mentions: ["trap", "장비", "감시 서버", "UDP 162"],
    },
    {
      label: "놓침",
      title: "trap은 받았다는 답이 없습니다",
      subtitle: "길에서 사라져도 장비는 모릅니다",
      diagram: grow(SNMP_NODES, SNMP_EDGES, 4, {
        swap: TRAP_PORT,
        pulses: [{ from: "dev", to: "lost", kind: "payload" }],
      }),
      takeaway: "잃은 trap은 **다시 안** 보냅니다: 그래서 polling을 함께 씁니다",
      narration: "장비는 trap을 한 번 보내고 끝냅니다. 잃은 trap은 다시 안 보내므로, 감시 서버의 polling이 놓친 일을 다음 차례에 잡아야 합니다.",
      mentions: ["장비", "trap", "잃은 trap", "다시 안", "감시 서버"],
    },
    {
      label: "inform",
      title: "inform은 받았다는 답을 기다립니다",
      subtitle: "답이 없으면 다시 보냅니다",
      diagram: grow(SNMP_NODES, SNMP_EDGES, 3, {
        swap: TRAP_PORT,
        pulses: [
          { from: "dev", to: "mon", kind: "payload", label: "inform" },
          { from: "mon", to: "dev", kind: "request", label: "받았음", labelSide: "flip", delay: 0.9 },
        ],
        highlight: ["mon"],
      }),
      takeaway: "inform은 **받았음** 답이 올 때까지 장비가 다시 보냅니다",
      narration: "inform은 같은 알림에 확인을 더한 것입니다. 감시 서버가 받았음을 돌려주지 않으면 장비가 다시 보냅니다.",
      mentions: ["inform", "받았음", "감시 서버", "장비"],
    },
  ],
};

// ── e. v2c와 v3 ─────────────────────────────────────────────────
const VER_NODES: readonly ShortNode[] = [
  { id: "v2", label: "v2c", role: "community 문자열", x: C[0], y: R[0] },
  { id: "plain", label: "평문 전송", role: "캡처하면 보임", x: C[0], y: R[1], tone: "warn" },
  { id: "guard", label: "관리망·ACL", role: "v2c를 쓸 때", x: C[0], y: R[2], tone: "muted" },
  { id: "v3", label: "v3", role: "사용자별 계정", x: C[1], y: R[0] },
  { id: "auth", label: "인증만", role: "authNoPriv", x: C[1], y: R[1] },
  { id: "priv", label: "인증+암호화", role: "authPriv", x: C[1], y: R[2], tone: "store" },
];
const VER_EDGES: readonly ShortEdge[] = [
  { from: "v2", to: "plain" },
  { from: "plain", to: "guard" },
  { from: "v3", to: "auth" },
  { from: "auth", to: "priv" },
];

export const VERSION_SHORT: ShortExplainerSpec = {
  id: "netwatch-snmp-versions",
  tag: "e · SNMP v2c와 v3",
  question: "v2c와 v3는 묻는 쪽을 무엇으로 믿을까?",
  scenes: [
    {
      label: "v2c",
      title: "v2c는 문자열 하나로 믿습니다",
      subtitle: "그 문자열이 요청마다 그대로 실려 갑니다",
      diagram: grow(VER_NODES, VER_EDGES, 2),
      takeaway: "v2c의 community 문자열은 **평문 전송**입니다",
      narration: "v2c는 community 문자열이 맞으면 답합니다. 이 문자열은 평문 전송이라 같은 망에서 캡처하면 그대로 보입니다.",
      mentions: ["v2c", "community 문자열", "평문 전송", "캡처하면"],
    },
    {
      label: "울타리",
      title: "v2c를 쓴다면 길을 좁힙니다",
      subtitle: "읽기 권한만으로도 장비 구성이 많이 드러납니다",
      diagram: grow(VER_NODES, VER_EDGES, 3),
      takeaway: "v2c는 **관리망·ACL**로 감시 서버 주소만 허용합니다",
      narration: "v2c를 쓸 때는 관리망·ACL로 울타리를 칩니다. 관리용 망에서만, 정해진 주소에서 온 요청만 받게 합니다.",
      mentions: ["v2c", "관리망·ACL"],
    },
    {
      label: "v3",
      title: "v3는 사용자별로 확인합니다",
      subtitle: "보낸 사람과 내용이 바뀌지 않았는지 검사합니다",
      diagram: grow(VER_NODES, VER_EDGES, 5),
      takeaway: "v3의 **authNoPriv**는 인증만 하고 내용은 보입니다",
      narration: "v3는 사용자별 계정으로 요청을 확인합니다. authNoPriv는 인증만 하는 단계라 누가 보냈는지는 믿을 수 있지만 내용은 여전히 보입니다.",
      mentions: ["v3", "사용자별 계정", "authNoPriv", "인증만"],
    },
    {
      label: "암호화",
      title: "내용까지 가리려면 한 단계 더",
      subtitle: "실무에서 고르는 단계입니다",
      diagram: grow(VER_NODES, VER_EDGES, 6),
      takeaway: "**authPriv**는 인증+암호화라 값과 계정이 망에서 안 보입니다",
      narration: "authPriv는 인증+암호화 단계입니다. v3를 쓴다면 이 단계를 골라야 값도 망에서 보이지 않습니다.",
      mentions: ["authPriv", "인증+암호화", "v3"],
    },
  ],
};

// ── f. syslog ───────────────────────────────────────────────────
const LOG_NODES: readonly ShortNode[] = [
  { id: "dev", label: "장비", role: "링크가 끊김", x: C[0], y: R[0] },
  { id: "msg", label: "메시지", role: "<187> 심각도 3", x: C[0], y: R[1], tone: "accent" },
  { id: "col", label: "수집 서버", role: "한곳에 저장", x: C[0], y: R[2], tone: "store" },
  { id: "ntp", label: "시간 서버", role: "시계를 맞춤", x: C[1], y: R[0] },
  { id: "other", label: "옆 스위치", role: "같은 시계", x: C[1], y: R[1] },
  { id: "rule", label: "경보 규칙", role: "0~3만 호출", x: C[1], y: R[2], tone: "warn" },
];
const LOG_EDGES: readonly ShortEdge[] = [
  { from: "dev", to: "msg" },
  { from: "msg", to: "col", label: "UDP 514" },
  { from: "ntp", to: "dev" },
  { from: "ntp", to: "other" },
  { from: "other", to: "col" },
  { from: "col", to: "rule" },
];

export const SYSLOG_SHORT: ShortExplainerSpec = {
  id: "netwatch-syslog-path",
  tag: "f · syslog 심각도와 수집",
  question: "장비의 로그는 어떻게 모여야 순서를 믿을 수 있을까?",
  scenes: [
    {
      label: "심각도",
      title: "메시지 맨 앞 숫자에 심각도가 있습니다",
      subtitle: "숫자가 작을수록 심각합니다",
      diagram: grow(LOG_NODES, LOG_EDGES, 2, {
        pulses: [{ from: "dev", to: "msg", kind: "payload" }],
      }),
      takeaway: "**<187>**을 8로 나눈 나머지가 심각도 3, Error입니다",
      footnote: "187 = 종류 23 × 8 + 심각도 3",
      narration: "장비는 사건마다 메시지를 만듭니다. 맨 앞 <187>을 8로 나눈 나머지 3이 심각도이고, 3은 Error입니다.",
      mentions: ["장비", "메시지", "<187>", "심각도 3"],
    },
    {
      label: "보내기",
      title: "장비 밖으로 내보냅니다",
      subtitle: "장비가 죽으면 장비 안 로그도 사라집니다",
      diagram: grow(LOG_NODES, LOG_EDGES, 3, {
        pulses: [{ from: "msg", to: "col", kind: "payload" }],
      }),
      takeaway: "메시지는 **UDP 514**로 수집 서버에 보냅니다",
      narration: "메시지는 UDP 514로 수집 서버에 보냅니다. 확인이 없는 전송이라 망이 바쁘면 잃을 수 있어, 중요한 로그는 TCP나 TLS로 보냅니다.",
      mentions: ["메시지", "UDP 514", "수집 서버"],
    },
    {
      label: "시계",
      title: "시계가 맞아야 순서가 맞습니다",
      subtitle: "장비마다 몇 분씩 다르면 앞뒤가 뒤집힙니다",
      diagram: grow(LOG_NODES, LOG_EDGES, 4, {
        pulses: [{ from: "ntp", to: "dev", kind: "payload" }],
      }),
      takeaway: "장비가 **시간 서버**에 시계를 맞춰야 로그 시각을 믿습니다",
      narration: "메시지에는 장비의 시각이 찍힙니다. 장비가 시간 서버를 따라 시계를 맞춰 두어야 그 시각을 믿을 수 있습니다.",
      mentions: ["메시지", "장비", "시간 서버", "시계를"],
    },
    {
      label: "함께 보기",
      title: "옆 장비 로그와 나란히 놓습니다",
      subtitle: "한쪽의 끊김이 다른 쪽에서는 어떻게 보였나",
      diagram: grow(LOG_NODES, LOG_EDGES, 5, {
        pulses: [{ from: "other", to: "col", kind: "payload" }],
      }),
      takeaway: "**옆 스위치**도 같은 시계로 수집 서버에 보냅니다",
      narration: "옆 스위치도 같은 시계로 수집 서버에 로그를 보냅니다. 두 장비의 줄을 시각순으로 섞어 보면 어느 쪽이 먼저였는지 드러납니다.",
      mentions: ["옆 스위치", "같은 시계", "수집 서버"],
    },
    {
      label: "고르기",
      title: "심각도로 부를 것을 고릅니다",
      subtitle: "모든 줄에 사람을 부를 수는 없습니다",
      diagram: grow(LOG_NODES, LOG_EDGES, 6, {
        pulses: [{ from: "col", to: "rule", kind: "request" }],
      }),
      takeaway: "경보 규칙은 심각도 **0~3만 호출**하고 나머지는 저장만 합니다",
      narration: "수집 서버에 쌓인 줄 가운데 경보 규칙이 심각도 0~3만 호출로 넘깁니다. 4부터 7까지의 덜 급한 줄은 한곳에 저장만 해 두고 찾을 때 봅니다.",
      mentions: ["수집 서버", "경보 규칙", "0~3만 호출", "한곳에 저장"],
    },
  ],
};
