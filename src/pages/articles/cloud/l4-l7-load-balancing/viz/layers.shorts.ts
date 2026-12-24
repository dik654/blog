import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: l4-vs-l7(무엇을 보고 나누나) → tls-client-address(TLS 종료와 원래 주소) → algorithms(고르는 방법과 해시 숫자).
 * 숫자: 클라이언트 198.51.100.7, 요청 6개의 해시 0~5, mod 3 → A(0,3)·B(1,4)·C(2,5),
 *       서버 C를 빼고 mod 2 → 6개 중 4개 이동(꼭 옮길 것은 C의 2개), 일관 해시는 2개만 이동.
 */
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone?: ShortTone): ShortNode => ({
  id,
  label,
  role,
  x: C[col],
  y: R[row],
  ...(tone ? { tone } : {}),
});
const WIDE = (id: string, label: string, role: string, row: 0 | 1 | 2 | 3, tone?: ShortTone): ShortNode => ({
  id,
  label,
  role,
  x: 2,
  y: R[row],
  w: 284,
  ...(tone ? { tone } : {}),
});

// ── 4. L4와 L7 ───────────────────────────────────────────────────
const CL: ShortNode = { id: "cl", label: "클라이언트", role: "GET /api", x: 80, y: R[0] };
const L4 = N("l4", "L4 분산기", "주소·포트만 봄", 0, 1);
const L7 = N("l7", "L7 프록시", "경로·헤더 읽음", 1, 1, "accent");
const S4 = N("s4", "서버 묶음", "연결 1개 그대로", 0, 2);
const API = N("api", "/api 서버", "새로 연 2번째 연결", 1, 2);
const NO = N("no", "못 하는 것", "경로 분기·재시도", 0, 3, "warn");
const COST = N("cost", "치르는 값", "TLS 해제·자원", 1, 3, "warn");

export const LB_L4_L7_SHORT: ShortExplainerSpec = {
  id: "lb-l4-vs-l7",
  tag: "부하 분산 · L4와 L7",
  question: "L4 분산기와 L7 프록시는 무엇을 보고 서버를 고를까?",
  scenes: [
    {
      label: "L4가 보는 것",
      title: "L4는 봉투 겉면만 봅니다",
      subtitle: "출발지·목적지 주소와 포트",
      diagram: {
        nodes: [CL, L4],
        edges: [{ from: "cl", to: "l4" }],
        pulses: [{ from: "cl", to: "l4", kind: "payload" }],
        highlight: ["l4"],
      },
      takeaway: "**L4 분산기**는 주소와 포트만 보고 고릅니다",
      narration: "클라이언트가 GET /api를 보내도 L4 분산기는 그 내용을 읽지 않습니다. 주소·포트만 봄으로써 연결 하나를 통째로 한 서버에 맡깁니다.",
      mentions: ["클라이언트", "GET /api", "L4 분산기", "주소·포트만 봄"],
    },
    {
      label: "연결 하나",
      title: "L4에서는 연결이 하나입니다",
      subtitle: "중간에서 주소만 바꿔 넘깁니다",
      diagram: {
        nodes: [CL, L4, S4],
        edges: [{ from: "cl", to: "l4" }, { from: "l4", to: "s4" }],
        pulses: [
          { from: "cl", to: "l4", kind: "payload" },
          { from: "l4", to: "s4", kind: "payload", delay: 0.5 },
        ],
        highlight: ["s4"],
      },
      takeaway: "L4는 **연결 1개**를 그대로 서버까지 잇습니다",
      narration: "L4 분산기는 패킷의 주소를 바꿔 서버 묶음의 한 대로 넘깁니다. 클라이언트와 서버 사이의 연결 1개 그대로입니다.",
      mentions: ["L4 분산기", "서버 묶음", "클라이언트", "연결 1개 그대로"],
    },
    {
      label: "L7이 보는 것",
      title: "L7은 봉투를 열어 내용을 읽습니다",
      subtitle: "HTTP 요청의 경로와 헤더",
      diagram: {
        nodes: [CL, L4, S4, L7],
        edges: [{ from: "cl", to: "l4" }, { from: "l4", to: "s4" }, { from: "cl", to: "l7" }],
        pulses: [{ from: "cl", to: "l7", kind: "payload" }],
        highlight: ["l7"],
      },
      takeaway: "**L7 프록시**는 연결을 직접 받아 경로와 헤더를 읽습니다",
      narration: "L7 프록시는 클라이언트의 연결을 자기가 직접 받습니다. 그래서 GET /api라는 요청을 읽을 수 있습니다. 경로·헤더 읽음이 L4와의 차이입니다.",
      mentions: ["L7 프록시", "클라이언트", "GET /api", "경로·헤더 읽음"],
    },
    {
      label: "연결 둘",
      title: "L7에서는 연결이 둘입니다",
      subtitle: "요청마다 다른 서버로 보낼 수 있습니다",
      diagram: {
        nodes: [CL, L4, S4, L7, API],
        edges: [{ from: "cl", to: "l4" }, { from: "l4", to: "s4" }, { from: "cl", to: "l7" }, { from: "l7", to: "api" }],
        pulses: [
          { from: "cl", to: "l7", kind: "payload" },
          { from: "l7", to: "api", kind: "payload", delay: 0.6 },
        ],
        highlight: ["api"],
      },
      takeaway: "L7은 **/api 서버**로 가는 2번째 연결을 새로 엽니다",
      narration: "L7 프록시는 경로를 보고 /api 서버를 고른 뒤 그 서버로 새로 연 2번째 연결에 요청을 실어 보냅니다. 연결이 둘이라 요청마다 서버를 바꿀 수 있습니다.",
      mentions: ["L7 프록시", "/api 서버", "새로 연 2번째 연결"],
    },
    {
      label: "맞바꿈",
      title: "각자 못 하는 것과 치르는 값",
      subtitle: "하나가 더 좋은 것이 아니라 보는 층이 다릅니다",
      diagram: {
        nodes: [CL, L4, S4, L7, API, NO, COST],
        edges: [
          { from: "cl", to: "l4" },
          { from: "l4", to: "s4" },
          { from: "cl", to: "l7" },
          { from: "l7", to: "api" },
          { from: "s4", to: "no", dashed: true, dir: "none" },
          { from: "api", to: "cost", dashed: true, dir: "none" },
        ],
        highlight: ["no", "cost"],
      },
      takeaway: "L4는 **경로 분기**를 못 하고, L7은 **TLS 해제**와 자원을 치릅니다",
      narration: "L4 분산기가 못 하는 것은 경로 분기·재시도입니다. L7 프록시가 치르는 값은 TLS 해제·자원입니다. 내용을 보려면 암호를 풀고 연결을 끝까지 들고 있어야 합니다.",
      mentions: ["L4 분산기", "못 하는 것", "경로 분기·재시도", "L7 프록시", "치르는 값", "TLS 해제·자원"],
    },
  ],
};

// ── 5. TLS 종료와 원래 주소 ──────────────────────────────────────
const T_CL = N("cl", "클라이언트", "198.51.100.7", 0, 0);
const PX = N("px", "L7 프록시", "TLS를 여기서 풂", 0, 1, "accent");
const CERT = N("cert", "인증서", "한곳에서 관리", 1, 1, "store");
const SV = N("sv", "뒤쪽 서버", "출발지 = 프록시", 0, 2, "warn");
const XFF = WIDE("hdr", "X-Forwarded-For", "HTTP 헤더에 198.51.100.7을 덧붙임", 3, "store");
const TRUST = N("trust", "믿는 값만", "프록시가 붙인 것", 1, 2, "warn");
const TLS_EDGE = { from: "cl", to: "px", label: "TLS" } as const;
const NEW_CONN = { from: "px", to: "sv", label: "새 연결" } as const;

export const LB_TLS_SHORT: ShortExplainerSpec = {
  id: "lb-tls-client-address",
  tag: "부하 분산 · TLS와 원래 주소",
  question: "앞에서 TLS를 풀면 서버는 왜 클라이언트 주소를 잃을까?",
  scenes: [
    {
      label: "TLS 종료",
      title: "암호화는 프록시에서 끝납니다",
      subtitle: "내용을 읽으려면 풀어야 합니다",
      diagram: {
        nodes: [T_CL, PX],
        edges: [TLS_EDGE],
        pulses: [{ from: "cl", to: "px", kind: "payload" }],
        highlight: ["px"],
      },
      takeaway: "클라이언트의 **TLS**는 L7 프록시에서 끝납니다",
      narration: "클라이언트 198.51.100.7이 맺는 TLS의 상대는 L7 프록시입니다. 프록시는 TLS를 여기서 풂으로써 요청의 경로와 헤더를 읽습니다.",
      mentions: ["클라이언트", "198.51.100.7", "TLS", "L7 프록시", "TLS를 여기서 풂"],
    },
    {
      label: "인증서",
      title: "인증서를 한곳에 둡니다",
      subtitle: "서버마다 갱신하지 않아도 됩니다",
      diagram: {
        nodes: [T_CL, PX, CERT],
        edges: [TLS_EDGE, { from: "px", to: "cert" }],
        highlight: ["cert"],
      },
      takeaway: "**인증서**를 프록시 한곳에서 관리합니다",
      narration: "TLS를 L7 프록시에서 풀면 인증서도 그곳에만 있으면 됩니다. 한곳에서 관리하므로 만료 전에 갱신할 자리가 하나로 줄어듭니다.",
      mentions: ["TLS", "L7 프록시", "인증서", "한곳에서 관리"],
    },
    {
      label: "주소를 잃음",
      title: "서버가 보는 상대는 프록시입니다",
      subtitle: "새로 연 연결의 출발지",
      diagram: {
        nodes: [T_CL, PX, CERT, SV],
        edges: [TLS_EDGE, { from: "px", to: "cert" }, NEW_CONN],
        pulses: [{ from: "px", to: "sv", kind: "payload" }],
        highlight: ["sv"],
      },
      takeaway: "뒤쪽 서버의 기록에는 **프록시 주소**만 남습니다",
      narration: "L7 프록시는 뒤쪽 서버로 새 연결을 엽니다. 서버가 보는 출발지 = 프록시라서, 접속 기록과 주소 기반 차단이 모두 프록시 주소를 가리킵니다.",
      mentions: ["L7 프록시", "뒤쪽 서버", "새 연결", "출발지 = 프록시"],
    },
    {
      label: "헤더",
      title: "원래 주소를 헤더에 적어 넘깁니다",
      subtitle: "HTTP를 읽는 프록시가 쓰는 방법",
      diagram: {
        nodes: [T_CL, PX, CERT, SV, XFF],
        edges: [TLS_EDGE, { from: "px", to: "cert" }, NEW_CONN, { from: "sv", to: "hdr", dir: "none" }],
        pulses: [{ from: "px", to: "sv", kind: "payload" }],
        highlight: ["hdr"],
      },
      takeaway: "**X-Forwarded-For**에 198.51.100.7을 덧붙여 보냅니다",
      narration: "L7 프록시는 요청을 넘길 때 X-Forwarded-For라는 HTTP 헤더에 198.51.100.7을 덧붙임으로써 원래 주소를 전합니다. 뒤쪽 서버는 이 헤더를 읽습니다.",
      mentions: ["L7 프록시", "X-Forwarded-For", "HTTP 헤더에 198.51.100.7을 덧붙임", "뒤쪽 서버"],
    },
    {
      label: "PROXY",
      title: "TLS를 풀지 않는다면 헤더를 못 씁니다",
      subtitle: "연결 맨 앞에 한 줄을 끼웁니다",
      diagram: {
        nodes: [
          T_CL,
          N("px", "L4 분산기", "TLS를 풀지 않음", 0, 1),
          N("sv", "뒤쪽 서버", "인증서를 직접 가짐", 0, 2),
          WIDE("hdr", "PROXY protocol", "연결 맨 앞 한 줄에 원래 주소를 적음", 3, "store"),
        ],
        edges: [{ from: "cl", to: "px", label: "TLS" }, { from: "px", to: "sv", label: "TLS 그대로" }, { from: "sv", to: "hdr", dir: "none" }],
        pulses: [{ from: "px", to: "sv", kind: "payload" }],
        highlight: ["hdr"],
      },
      takeaway: "L4에서는 **PROXY protocol**로 연결 맨 앞에 주소를 적습니다",
      narration: "L4 분산기가 TLS를 풀지 않음이면 뒤쪽 서버가 인증서를 직접 가짐 상태이고 HTTP 헤더를 고칠 수 없습니다. 대신 PROXY protocol로 연결 맨 앞 한 줄에 원래 주소를 적음으로써 전합니다.",
      mentions: ["L4 분산기", "TLS를 풀지 않음", "뒤쪽 서버", "인증서를 직접 가짐", "PROXY protocol", "연결 맨 앞 한 줄에 원래 주소를 적음"],
    },
    {
      label: "믿는 값",
      title: "아무나 쓴 헤더를 믿으면 안 됩니다",
      subtitle: "클라이언트도 같은 헤더를 써 보낼 수 있습니다",
      diagram: {
        nodes: [T_CL, PX, CERT, SV, XFF, TRUST],
        edges: [TLS_EDGE, { from: "px", to: "cert" }, NEW_CONN, { from: "sv", to: "hdr", dir: "none" }, { from: "sv", to: "trust" }],
        highlight: ["trust"],
      },
      takeaway: "서버는 **믿는 프록시가 붙인 값**만 원래 주소로 씁니다",
      narration: "X-Forwarded-For는 클라이언트도 직접 써 보낼 수 있습니다. 그래서 뒤쪽 서버는 믿는 값만 씁니다. 곧 자기가 아는 L7 프록시가 붙인 것만 원래 주소로 받습니다.",
      mentions: ["X-Forwarded-For", "클라이언트", "뒤쪽 서버", "믿는 값만", "L7 프록시"],
    },
  ],
};

// ── 6. 고르는 방법 ───────────────────────────────────────────────
const REQ = N("req", "요청 6개", "해시 0~5", 0, 0);
const RR = N("rr", "차례로", "A B C A B C", 1, 0);
const LC = N("lc", "덜 바쁜 쪽", "연결 수 비교", 1, 1);
const HS = N("hs", "해시 mod 3", "같은 키는 같은 곳", 0, 1, "accent");
const M2 = N("m2", "서버 C 제거", "mod 2로 바뀜", 0, 2, "warn");
const MV = N("mv", "6개 중 4개 이동", "꼭 옮길 것은 2개", 1, 2, "warn");
const CH = N("ch", "일관 해시", "C의 2개만 이동", 0, 3, "store");
const KEEP = N("keep", "나머지 4개 유지", "가던 서버 그대로", 1, 3, "store");
const ALGO_EDGES = [{ from: "req", to: "rr" }, { from: "req", to: "lc" }] as const;

export const LB_ALGO_SHORT: ShortExplainerSpec = {
  id: "lb-pick-algorithms",
  tag: "부하 분산 · 고르는 방법",
  question: "서버를 고르는 규칙은 무엇이 있고, 서버 수가 바뀌면 어떻게 될까?",
  scenes: [
    {
      label: "두 가지 기본",
      title: "차례로 돌리거나 덜 바쁜 쪽으로",
      subtitle: "요청의 내용은 보지 않는 방법",
      diagram: {
        nodes: [REQ, RR, LC],
        edges: [...ALGO_EDGES],
        pulses: [
          { from: "req", to: "rr", kind: "payload" },
          { from: "req", to: "lc", kind: "payload", delay: 0.5 },
        ],
        highlight: ["rr", "lc"],
      },
      takeaway: "**차례로** 돌리면 A B C A B C, **덜 바쁜 쪽**은 연결 수로 고릅니다",
      narration: "요청 6개를 차례로 돌리면 A B C A B C 순서로 갑니다. 요청마다 걸리는 시간이 크게 다르면 덜 바쁜 쪽, 곧 연결 수 비교로 고르는 편이 고릅니다.",
      mentions: ["요청 6개", "차례로", "A B C A B C", "덜 바쁜 쪽", "연결 수 비교"],
    },
    {
      label: "해시",
      title: "같은 키를 같은 서버로 보내려면",
      subtitle: "키를 숫자로 바꿔 서버 수로 나눈 나머지",
      diagram: {
        nodes: [REQ, RR, LC, HS],
        edges: [...ALGO_EDGES, { from: "req", to: "hs" }],
        pulses: [{ from: "req", to: "hs", kind: "payload" }],
        highlight: ["hs"],
      },
      takeaway: "**해시 mod 3**: 0·3은 A, 1·4는 B, 2·5는 C",
      narration: "요청 6개의 해시 0~5를 3으로 나눈 나머지로 고르는 방법이 해시 mod 3입니다. 0과 3은 A, 1과 4는 B, 2와 5는 C로 가고, 같은 키는 같은 곳으로 갑니다.",
      mentions: ["요청 6개", "해시 0~5", "해시 mod 3", "같은 키는 같은 곳"],
    },
    {
      label: "서버 하나 빠짐",
      title: "서버 C를 빼면 나누는 수가 바뀝니다",
      subtitle: "3으로 나누던 것을 2로",
      diagram: {
        nodes: [REQ, RR, LC, HS, M2],
        edges: [...ALGO_EDGES, { from: "req", to: "hs" }, { from: "hs", to: "m2" }],
        highlight: ["m2"],
      },
      takeaway: "**서버 C 제거**: 나머지 계산이 mod 2로 바뀝니다",
      narration: "서버 C 제거 뒤에는 서버가 두 대라 해시 mod 3을 그대로 쓸 수 없습니다. 나누는 수가 mod 2로 바뀜에 따라 모든 키의 자리를 다시 계산합니다.",
      mentions: ["서버 C 제거", "해시 mod 3", "mod 2로 바뀜"],
    },
    {
      label: "4개 이동",
      title: "C와 무관한 요청까지 자리를 옮깁니다",
      subtitle: "0·1만 제자리, 2·3·4·5는 이동",
      diagram: {
        nodes: [REQ, RR, LC, HS, M2, MV],
        edges: [...ALGO_EDGES, { from: "req", to: "hs" }, { from: "hs", to: "m2" }, { from: "m2", to: "mv" }],
        pulses: [{ from: "m2", to: "mv", kind: "payload" }],
        highlight: ["mv"],
      },
      takeaway: "**6개 중 4개 이동**: 꼭 옮길 것은 C에 있던 2개뿐인데",
      narration: "mod 2로 다시 계산하면 6개 중 4개 이동입니다. 꼭 옮길 것은 2개, 곧 서버 C에 있던 2와 5뿐인데 A에 있던 3과 B에 있던 4까지 옮겨 갑니다.",
      mentions: ["6개 중 4개 이동", "꼭 옮길 것은 2개"],
    },
    {
      label: "일관 해시",
      title: "빠진 서버의 몫만 옮기는 방법",
      subtitle: "서버 수가 바뀌어도 나머지는 제자리",
      diagram: {
        nodes: [REQ, RR, LC, HS, M2, MV, CH, KEEP],
        edges: [
          ...ALGO_EDGES,
          { from: "req", to: "hs" },
          { from: "hs", to: "m2" },
          { from: "m2", to: "mv" },
          { from: "m2", to: "ch" },
          { from: "ch", to: "keep" },
        ],
        pulses: [{ from: "ch", to: "keep", kind: "payload" }],
        highlight: ["ch", "keep"],
      },
      takeaway: "**일관 해시**는 C의 2개만 옮기고 **나머지 4개**를 그대로 둡니다",
      narration: "일관 해시는 서버가 빠져도 그 서버의 몫만 옮깁니다. 여기서는 C의 2개만 이동하고 나머지 4개 유지, 곧 가던 서버 그대로입니다.",
      mentions: ["일관 해시", "C의 2개만 이동", "나머지 4개 유지", "가던 서버 그대로"],
    },
  ],
};
