import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_COL3 as C3, SHORT_COL3_W, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(요청 한 건의 길) → vip(주소 하나의 주인) → health-drain(검사와 비우기).
 * 공유 숫자: VIP 203.0.113.20:443, 서버 A·B·C = 10.0.1.11~13, 클라이언트 198.51.100.7(문서용 주소, 가정),
 *           검사 5초마다, 연속 3회 실패 15초 뒤 제외, 연속 2회 성공 10초 뒤 복귀, 비우기 30초(가정).
 * 분홍 원은 검사·선택 같은 제어, 하늘색 네모는 실제 요청과 응답이다.
 */
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone?: ShortTone): ShortNode => ({
  id,
  label,
  role,
  x: C[col],
  y: R[row],
  ...(tone ? { tone } : {}),
});
const S3 = (id: string, label: string, role: string, col: 0 | 1 | 2, tone?: ShortTone): ShortNode => ({
  id,
  label,
  role,
  x: C3[col],
  y: R[2],
  w: SHORT_COL3_W,
  ...(tone ? { tone } : {}),
});

// ── 1. 요청 한 건의 길 ───────────────────────────────────────────
const CL = N("cl", "클라이언트", "198.51.100.7", 0, 0);
const VIP = N("vip", "VIP", "203.0.113.20:443", 1, 0, "store");
const LB = N("lb", "부하 분산기", "한 대를 고름", 1, 1, "accent");
const HC = N("hc", "상태 검사", "5초마다 확인", 0, 1);
const SA = S3("a", "서버 A", "10.0.1.11", 0);
const SB = S3("b", "서버 B", "10.0.1.12", 1);
const SC = S3("c", "서버 C", "10.0.1.13", 2);
const DRAIN: ShortNode = { id: "drain", label: "연결 비우기", role: "새 연결만 끊고 열린 연결은 기다림", x: 2, y: R[3], w: 284, tone: "store" };
const PICK_EDGES = [
  { from: "cl", to: "vip" },
  { from: "vip", to: "lb" },
  { from: "lb", to: "a" },
  { from: "lb", to: "b" },
  { from: "lb", to: "c" },
] as const;

export const LB_PATH_SHORT: ShortExplainerSpec = {
  id: "lb-request-path",
  tag: "부하 분산 · 요청 한 건의 길",
  question: "주소 하나로 온 요청은 어떻게 서버 한 대에 닿을까?",
  scenes: [
    {
      label: "주소 하나",
      title: "사용자는 주소 하나만 압니다",
      subtitle: "뒤에는 같은 일을 하는 서버 세 대",
      diagram: {
        nodes: [CL, VIP, SA, SB, SC],
        edges: [{ from: "cl", to: "vip" }],
        pulses: [{ from: "cl", to: "vip", kind: "payload" }],
        highlight: ["vip"],
      },
      takeaway: "클라이언트가 아는 것은 **VIP** 203.0.113.20:443 하나입니다",
      narration: "클라이언트는 VIP, 곧 203.0.113.20:443 하나로 요청을 보냅니다. 그 뒤에 서버 A, 서버 B, 서버 C가 있다는 사실은 모릅니다.",
      mentions: ["클라이언트", "VIP", "203.0.113.20:443", "서버 A", "서버 B", "서버 C"],
    },
    {
      label: "고르기",
      title: "부하 분산기가 한 대를 고릅니다",
      subtitle: "VIP로 온 것을 받아 넘기는 장비",
      diagram: {
        nodes: [CL, VIP, SA, SB, SC, LB],
        edges: [...PICK_EDGES],
        pulses: [
          { from: "vip", to: "lb", kind: "payload" },
          { from: "lb", to: "b", kind: "payload", delay: 0.6 },
        ],
        highlight: ["lb"],
      },
      takeaway: "**부하 분산기**가 요청마다 서버 한 대를 고릅니다",
      narration: "VIP로 온 요청은 부하 분산기가 받습니다. 분산기는 서버 A, 서버 B, 서버 C 가운데 한 대를 고름으로써 요청을 넘깁니다. 이번에는 서버 B입니다.",
      mentions: ["VIP", "부하 분산기", "한 대를 고름", "서버 A", "서버 B", "서버 C"],
    },
    {
      label: "검사",
      title: "고르기 전에 살아 있는지 봅니다",
      subtitle: "요청과 별개로 도는 확인",
      diagram: {
        nodes: [CL, VIP, SA, SB, SC, LB, HC],
        edges: [...PICK_EDGES, { from: "hc", to: "lb" }],
        pulses: [
          { from: "lb", to: "a", kind: "request" },
          { from: "lb", to: "b", kind: "request", delay: 0.3 },
          { from: "lb", to: "c", kind: "request", delay: 0.6 },
        ],
        highlight: ["hc"],
      },
      takeaway: "**상태 검사**가 5초마다 서버 세 대를 따로 확인합니다",
      narration: "부하 분산기는 상태 검사를 돌려 서버 A, 서버 B, 서버 C를 5초마다 확인합니다. 사용자의 요청과는 별개로 도는 작은 요청입니다.",
      mentions: ["부하 분산기", "상태 검사", "5초마다 확인", "서버 A", "서버 B", "서버 C"],
    },
    {
      label: "제외",
      title: "검사에 떨어진 서버는 후보에서 뺍니다",
      subtitle: "사용자는 고장을 모르고 지나갑니다",
      diagram: {
        nodes: [CL, VIP, SA, SB, S3("c", "서버 C", "검사 실패", 2, "warn"), LB, HC],
        edges: [
          { from: "cl", to: "vip" },
          { from: "vip", to: "lb" },
          { from: "lb", to: "a" },
          { from: "lb", to: "b" },
          { from: "lb", to: "c", dashed: true, dir: "none" },
          { from: "hc", to: "lb" },
        ],
        pulses: [
          { from: "lb", to: "a", kind: "payload" },
          { from: "lb", to: "b", kind: "payload", delay: 0.5 },
        ],
        highlight: ["c"],
      },
      takeaway: "**검사 실패**가 이어진 서버 C에는 새 요청을 보내지 않습니다",
      narration: "서버 C가 검사 실패를 이어 가면 부하 분산기는 서버 C를 후보에서 빼고 서버 A와 서버 B에만 요청을 보냅니다.",
      mentions: ["서버 C", "검사 실패", "부하 분산기", "서버 A", "서버 B"],
    },
    {
      label: "비우기",
      title: "점검하려고 뺄 때는 비우고 뺍니다",
      subtitle: "고장이 아니라 계획한 작업",
      diagram: {
        nodes: [CL, VIP, SA, S3("b", "서버 B", "비우는 중", 1, "store"), S3("c", "서버 C", "검사 실패", 2, "warn"), LB, HC, DRAIN],
        edges: [
          { from: "cl", to: "vip" },
          { from: "vip", to: "lb" },
          { from: "lb", to: "a" },
          { from: "lb", to: "b", dashed: true },
          { from: "lb", to: "c", dashed: true, dir: "none" },
          { from: "hc", to: "lb" },
        ],
        pulses: [{ from: "lb", to: "a", kind: "payload" }],
        highlight: ["drain", "b"],
      },
      takeaway: "**연결 비우기**: 새 연결만 끊고 열린 연결은 기다립니다",
      narration: "서버 B를 점검하려면 연결 비우기부터 겁니다. 비우는 중인 서버 B는 새 연결만 끊고 열린 연결은 기다림 상태로 두었다가, 다 끝난 뒤에 내립니다.",
      mentions: ["서버 B", "연결 비우기", "비우는 중", "새 연결만 끊고 열린 연결은 기다림"],
    },
    {
      label: "응답",
      title: "응답은 온 길을 되돌아갑니다",
      subtitle: "분산기가 주소를 바꿔 썼기 때문에",
      diagram: {
        nodes: [CL, VIP, SA, S3("b", "서버 B", "비우는 중", 1, "store"), S3("c", "서버 C", "검사 실패", 2, "warn"), LB, HC, DRAIN],
        edges: [
          { from: "cl", to: "vip", dir: "both" },
          { from: "vip", to: "lb", dir: "both" },
          { from: "lb", to: "a", dir: "both" },
          { from: "lb", to: "b", dashed: true },
          { from: "lb", to: "c", dashed: true, dir: "none" },
          { from: "hc", to: "lb" },
        ],
        pulses: [
          { from: "a", to: "lb", kind: "payload" },
          { from: "lb", to: "vip", kind: "payload", delay: 0.6 },
          { from: "vip", to: "cl", kind: "payload", delay: 1.1 },
        ],
        highlight: ["a"],
      },
      takeaway: "서버 A의 응답은 **부하 분산기**를 거쳐 VIP의 이름으로 나갑니다",
      narration: "서버 A의 응답은 부하 분산기로 돌아가고, 분산기는 출발지를 VIP로 되돌려 클라이언트에게 보냅니다. 클라이언트는 끝까지 VIP와만 이야기한 셈입니다.",
      mentions: ["서버 A", "부하 분산기", "VIP", "클라이언트"],
    },
  ],
};

// ── 2. 주소 하나의 주인 ──────────────────────────────────────────
const DNS = N("dns", "DNS 이름", "shop.example", 0, 0);
const VIP2 = N("vip", "VIP", "203.0.113.20:443", 0, 1, "store");
const OWNER = N("lb", "부하 분산기", "VIP를 가진 장비", 1, 1, "accent");
const POOL = N("pool", "서버 묶음", "A·B·C 실제 주소", 1, 2);
const SWAP = N("swap", "서버 교체", "VIP는 그대로", 0, 2, "accent");
const DNS_EDGE = { from: "dns", to: "vip", label: "A 레코드" } as const;

export const LB_VIP_SHORT: ShortExplainerSpec = {
  id: "lb-vip-owner",
  tag: "부하 분산 · VIP",
  question: "VIP는 누가 갖고 있고, 서버 주소는 왜 감춰 둘까?",
  scenes: [
    {
      label: "이름과 주소",
      title: "이름은 주소 하나를 가리킵니다",
      subtitle: "서버가 몇 대든 바깥에 알리는 것은 하나",
      diagram: {
        nodes: [DNS, VIP2],
        edges: [DNS_EDGE],
        pulses: [{ from: "dns", to: "vip", kind: "request" }],
        highlight: ["vip"],
      },
      takeaway: "DNS 이름이 가리키는 주소가 **VIP**입니다",
      narration: "DNS 이름 shop.example의 A 레코드는 주소 하나, 곧 VIP를 가리킵니다. 사용자가 접속하는 곳은 이 주소입니다.",
      mentions: ["DNS 이름", "shop.example", "A 레코드", "VIP"],
    },
    {
      label: "주인",
      title: "그 주소는 서버의 것이 아닙니다",
      subtitle: "앞에 선 장비가 갖고 답합니다",
      diagram: {
        nodes: [DNS, VIP2, OWNER],
        edges: [DNS_EDGE, { from: "vip", to: "lb" }],
        pulses: [{ from: "vip", to: "lb", kind: "payload" }],
        highlight: ["lb"],
      },
      takeaway: "**부하 분산기**가 VIP를 가진 장비입니다",
      narration: "VIP는 어느 서버에도 붙어 있지 않습니다. 부하 분산기가 VIP를 가진 장비라서, 그 주소로 온 패킷은 모두 분산기가 받습니다.",
      mentions: ["VIP", "부하 분산기", "VIP를 가진 장비"],
    },
    {
      label: "서버 묶음",
      title: "분산기 뒤에 실제 주소가 있습니다",
      subtitle: "바깥에는 알리지 않는 주소",
      diagram: {
        nodes: [DNS, VIP2, OWNER, POOL],
        edges: [DNS_EDGE, { from: "vip", to: "lb" }, { from: "lb", to: "pool" }],
        pulses: [{ from: "lb", to: "pool", kind: "payload" }],
        highlight: ["pool"],
      },
      takeaway: "**서버 묶음**의 실제 주소는 분산기만 압니다",
      narration: "부하 분산기는 서버 묶음을 알고 있습니다. A·B·C 실제 주소는 분산기의 설정에만 있고 바깥 사용자에게는 보이지 않습니다.",
      mentions: ["부하 분산기", "서버 묶음", "A·B·C 실제 주소"],
    },
    {
      label: "교체",
      title: "그래서 서버를 바꿔도 티가 나지 않습니다",
      subtitle: "늘리고 빼고 바꾸는 일이 묶음 안에서 끝납니다",
      diagram: {
        nodes: [DNS, VIP2, OWNER, POOL, SWAP],
        edges: [DNS_EDGE, { from: "vip", to: "lb" }, { from: "lb", to: "pool" }, { from: "pool", to: "swap" }],
        highlight: ["swap"],
      },
      takeaway: "**서버 교체**를 해도 VIP는 그대로입니다",
      narration: "서버 묶음에서 한 대를 빼거나 새 서버를 넣는 서버 교체를 해도 VIP는 그대로입니다. DNS 이름도 사용자의 설정도 바꿀 필요가 없습니다.",
      mentions: ["서버 묶음", "서버 교체", "VIP는 그대로", "DNS 이름"],
    },
  ],
};

// ── 3. 상태 검사와 연결 비우기 ───────────────────────────────────
const H_LB = N("lb", "부하 분산기", "5초마다 검사", 0, 0);
const H_A = (role: string, tone?: ShortTone) => N("a", "서버 A", role, 0, 1, tone);
const FAIL = N("fail", "연속 3회 실패", "5초 × 3 = 15초", 1, 1, "warn");
const OUT = N("out", "목록에서 제외", "새 요청 안 보냄", 1, 0, "warn");
const BACK = N("back", "연속 2회 성공", "5초 × 2 = 10초", 1, 2, "store");
const H_DRAIN = N("drain", "연결 비우기", "새 연결만 끊음", 0, 2, "accent");
const WAIT = N("wait", "30초 기다림", "열린 연결 끝냄", 0, 3);
const DOWN = N("down", "서버 내림", "그 뒤에 작업", 1, 3);
const CHECK_EDGE = { from: "lb", to: "a", dir: "both" } as const;

export const LB_HEALTH_SHORT: ShortExplainerSpec = {
  id: "lb-health-drain",
  tag: "부하 분산 · 검사와 비우기",
  question: "고장 난 서버는 몇 초 뒤에 빠지고, 멀쩡한 서버는 어떻게 뺄까?",
  scenes: [
    {
      label: "검사",
      title: "정해진 주소에 묻고 답을 봅니다",
      subtitle: "5초마다 한 번",
      diagram: {
        nodes: [H_LB, H_A("/healthz → 200")],
        edges: [CHECK_EDGE],
        pulses: [
          { from: "lb", to: "a", kind: "request", label: "GET" },
          { from: "a", to: "lb", kind: "payload", delay: 0.8, label: "200", labelSide: "flip" },
        ],
        highlight: ["a"],
      },
      takeaway: "5초마다 **/healthz**에 묻고 200이면 정상으로 봅니다",
      narration: "부하 분산기는 5초마다 검사합니다. 서버 A의 /healthz에 GET을 보내고 200이 돌아오면 정상으로 봅니다.",
      mentions: ["부하 분산기", "5초마다 검사", "서버 A", "/healthz", "GET", "200"],
    },
    {
      label: "실패",
      title: "한 번 실패로는 빼지 않습니다",
      subtitle: "잠깐 느린 것과 죽은 것을 가르려고",
      diagram: {
        nodes: [H_LB, H_A("응답 없음", "warn"), FAIL],
        edges: [CHECK_EDGE, { from: "a", to: "fail" }],
        pulses: [{ from: "lb", to: "a", kind: "request", label: "GET" }],
        highlight: ["fail"],
      },
      takeaway: "**연속 3회 실패**면 제외: 5초 × 3 = **15초**",
      narration: "서버 A가 응답 없음이어도 한 번으로는 빼지 않습니다. 연속 3회 실패를 기다리므로 알아채는 데 5초 × 3 = 15초가 걸립니다.",
      mentions: ["서버 A", "응답 없음", "연속 3회 실패", "5초 × 3 = 15초"],
    },
    {
      label: "제외",
      title: "그 15초 동안은 요청이 계속 갑니다",
      subtitle: "제외된 뒤에야 새 요청이 멈춥니다",
      diagram: {
        nodes: [H_LB, H_A("응답 없음", "warn"), FAIL, OUT],
        edges: [CHECK_EDGE, { from: "a", to: "fail" }, { from: "fail", to: "out" }],
        pulses: [{ from: "fail", to: "out", kind: "request" }],
        highlight: ["out"],
      },
      takeaway: "**목록에서 제외**되기 전 15초는 사용자가 실패를 봅니다",
      narration: "연속 3회 실패가 채워지면 서버 A는 목록에서 제외되어 새 요청 안 보냄 상태가 됩니다. 그 전 15초 동안 서버 A로 간 요청은 실패합니다.",
      mentions: ["연속 3회 실패", "서버 A", "목록에서 제외", "새 요청 안 보냄"],
    },
    {
      label: "복귀",
      title: "돌아올 때도 연속 성공을 봅니다",
      subtitle: "살았다 죽었다 하는 서버를 걸러 냅니다",
      diagram: {
        nodes: [H_LB, H_A("/healthz → 200"), FAIL, OUT, BACK],
        edges: [CHECK_EDGE, { from: "a", to: "fail" }, { from: "fail", to: "out" }, { from: "fail", to: "back" }],
        pulses: [{ from: "a", to: "lb", kind: "payload", label: "200", labelSide: "flip" }],
        highlight: ["back"],
      },
      takeaway: "**연속 2회 성공**이면 복귀: 5초 × 2 = **10초**",
      narration: "서버 A가 다시 200을 돌려줘도 바로 넣지 않습니다. 연속 2회 성공, 곧 5초 × 2 = 10초를 본 뒤에 목록에 되돌립니다.",
      mentions: ["서버 A", "200", "연속 2회 성공", "5초 × 2 = 10초"],
    },
    {
      label: "비우기",
      title: "멀쩡한 서버를 뺄 때는 다르게 합니다",
      subtitle: "검사 실패를 기다리지 않습니다",
      diagram: {
        nodes: [H_LB, H_A("/healthz → 200"), FAIL, OUT, BACK, H_DRAIN],
        edges: [CHECK_EDGE, { from: "a", to: "fail" }, { from: "fail", to: "out" }, { from: "fail", to: "back" }, { from: "a", to: "drain" }],
        pulses: [{ from: "a", to: "drain", kind: "request" }],
        highlight: ["drain"],
      },
      takeaway: "점검할 서버에는 **연결 비우기**를 겁니다",
      narration: "점검하려고 서버 A를 뺄 때는 연결 비우기를 겁니다. 부하 분산기는 서버 A에 새 연결만 끊음으로 처리하고 열린 연결은 그대로 둡니다.",
      mentions: ["서버 A", "연결 비우기", "부하 분산기", "새 연결만 끊음"],
    },
    {
      label: "내리기",
      title: "열린 연결이 끝난 뒤에 내립니다",
      subtitle: "기다리는 시간에는 상한을 둡니다",
      diagram: {
        nodes: [H_LB, H_A("/healthz → 200"), FAIL, OUT, BACK, H_DRAIN, WAIT, DOWN],
        edges: [
          CHECK_EDGE,
          { from: "a", to: "fail" },
          { from: "fail", to: "out" },
          { from: "fail", to: "back" },
          { from: "a", to: "drain" },
          { from: "drain", to: "wait" },
          { from: "wait", to: "down" },
        ],
        pulses: [{ from: "drain", to: "wait", kind: "request" }],
        highlight: ["wait", "down"],
      },
      takeaway: "**30초 기다림** 뒤에 서버를 내립니다",
      narration: "연결 비우기 뒤에는 30초 기다림을 둡니다. 열린 연결 끝냄을 확인하거나 시간이 다 되면 그 뒤에 작업합니다. 서버 내림은 맨 마지막입니다.",
      mentions: ["연결 비우기", "30초 기다림", "열린 연결 끝냄", "서버 내림", "그 뒤에 작업"],
    },
  ],
};
