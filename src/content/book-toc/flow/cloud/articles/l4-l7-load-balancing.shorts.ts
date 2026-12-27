// 장면 1 overview, 2 vip, 3 health-drain, 4 l4-vs-l7, 5 tls-client-address,
// 장면 6 algorithms, 7 sticky, 8 dsr, 9 healthy-but-failing, 10 limits
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_COL3 as C3, SHORT_COL3_W, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: cloud/l4-l7-load-balancing. 장 흐름의 "부하 분산" 칸(C0·R2)을 확대한 그림이다.
 * 주인공은 요청 하나(C0·R0)이고, VIP → 분산기 → 서버 A·B·C가 같은 자리에 남은 채 절마다 하나씩 바뀐다.
 * 숫자(203.0.113.20, 198.51.100.7, 5초 × 3 = 15초, 30초, 해시 0~5, 500)는 모두 글에 있는 값이다.
 * 계약: .ops-logs/flow_cloud_packet-finds-path_contract.md
 */
const ZOOM = { path: ["Cloud", "패킷의 길", "부하 분산"], origin: { x: 66, y: 173 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string, tone: Tone = "accent") => N("req", "요청 하나", role, C[0], R[0], tone);
const VIP = (role = "203.0.113.20", tone: Tone = "store") => N("vip", "VIP", role, C[1], R[0], tone);
const HC = (role: string, tone: Tone = "base") => N("hc", "상태 검사", role, C[0], R[1], tone);
const LB = (role: string, tone: Tone = "base", label = "분산기") => N("lb", label, role, C[1], R[1], tone);
const S = (id: "a" | "b" | "c", col: 0 | 1 | 2, role: string, tone: Tone = "base"): ShortNode => ({ id, label: `서버 ${id.toUpperCase()}`, role, x: C3[col], y: R[2], w: SHORT_COL3_W, tone });
const LOW = (role: string, tone: Tone = "base", label = "연결 비우기") => N("low", label, role, C[0], R[3], tone);
const SIDE = (label: string, role: string, tone: Tone = "store") => N("side", label, role, C[1], R[3], tone);

const PICK: readonly ShortEdge[] = [
  { from: "req", to: "vip" },
  { from: "vip", to: "lb" },
  { from: "lb", to: "a" },
  { from: "lb", to: "b" },
  { from: "lb", to: "c" },
];
const WATCH: readonly ShortEdge[] = [...PICK, { from: "hc", to: "lb" }, { from: "a", to: "low", dashed: true }];
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });
const send = (from: string, to: string, delay = 0) => ({ from, to, kind: "payload" as const, delay });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-lb-path",
  tag: "패킷의 길 · 부하 분산",
  question: "한 대를 빼도 안 끊길까?",
  scenes: [
    {
      label: "교체",
      title: "서버 한 대를 빼는데 요청은 계속 온다",
      subtitle: "1절 · 끊기면 안 되는 사용자",
      diagram: {
        nodes: [REQ("끊기면 안 됨"), LB("앞에 선 장비", "accent"), S("a", 0, "일하는 중"), S("b", 1, "일하는 중"), S("c", 2, "교체 대상", "warn")],
        edges: [{ from: "req", to: "lb" }],
        pulses: [send("req", "lb")],
        zoom: ZOOM,
        highlight: ["c"],
      },
      takeaway: "**요청 하나**와 서버 사이에 선 **분산기**가 이 일을 맡는다",
      narration: "서버 C의 부품을 갈아야 하는데 요청 하나는 끊기면 안 된다. 앞에 선 장비인 분산기가 주소를 갖고, 고르고, 확인하고, 비우는 일을 맡는다.",
      mentions: ["서버 C", "요청 하나", "앞에 선 장비", "분산기"],
    },
    {
      label: "VIP",
      title: "사용자가 아는 주소는 장비가 갖는다",
      subtitle: "2절 · 주소의 주인",
      diagram: {
        nodes: [REQ("주소 하나로"), VIP(), LB("주소의 주인", "accent"), S("a", 0, "실제 주소"), S("b", 1, "실제 주소"), S("c", 2, "실제 주소")],
        edges: [...PICK],
        pulses: [send("req", "vip"), send("vip", "lb", 0.5), send("lb", "b", 1)],
        zoom: ZOOM,
        highlight: ["vip"],
      },
      takeaway: "**VIP**는 서버가 아니라 분산기가 갖고 있다",
      narration: "요청은 VIP 203.0.113.20으로 온다. 이 주소의 주인은 분산기라서, 뒤의 서버를 바꿔도 바깥 주소는 그대로다.",
      mentions: ["VIP", "203.0.113.20", "분산기", "서버"],
    },
    {
      label: "검사",
      title: "고장은 15초 뒤에 빠지고 점검은 비운다",
      subtitle: "3절 · 검사와 비우기",
      diagram: {
        nodes: [REQ("주소 하나로"), VIP(), HC("5초 × 3회", "accent"), LB("후보를 정함"), S("a", 0, "새 요청"), S("b", 1, "새 요청"), S("c", 2, "검사 실패", "warn"), LOW("30초까지", "accent")],
        edges: [...PICK, { from: "hc", to: "lb" }, { from: "c", to: "low", dashed: true }],
        pulses: [ask("hc", "lb"), ask("c", "low")],
        zoom: ZOOM,
        highlight: ["hc", "low"],
      },
      takeaway: "**상태 검사**는 15초, **연결 비우기**는 30초라는 시간이다",
      narration: "상태 검사가 5초 × 3회 = 15초 만에 고장 난 서버를 뺀다. 계획한 점검은 연결 비우기로 30초까지 열린 연결을 기다린다.",
      mentions: ["상태 검사", "5초 × 3회", "연결 비우기", "30초까지"],
    },
    {
      label: "L4·L7",
      title: "어디까지 읽느냐가 종류를 가른다",
      subtitle: "4절 · 연결과 요청",
      diagram: {
        nodes: [REQ("GET /api"), VIP(), HC("5초 × 3회"), LB("연결 1개·2개", "accent", "L4 · L7"), S("a", 0, "일반"), S("b", 1, "/api 담당", "accent"), S("c", 2, "제외", "warn"), LOW("30초까지")],
        edges: [...WATCH],
        pulses: [send("req", "vip"), send("vip", "lb", 0.5), send("lb", "b", 1)],
        zoom: ZOOM,
        highlight: ["lb"],
      },
      takeaway: "**L4 · L7**은 **연결 1개·2개**의 차이다",
      narration: "L4 · L7의 차이는 연결 1개·2개다. L4는 연결을 통째로 넘기고, L7은 GET /api를 읽어 /api 담당에게 새 연결을 연다.",
      mentions: ["L4 · L7", "연결 1개·2개", "GET /api", "/api 담당"],
    },
    {
      label: "원래 주소",
      title: "TLS를 풀면 원래 주소가 사라진다",
      subtitle: "5절 · 주소를 따로 전달",
      diagram: {
        nodes: [REQ("198.51.100.7"), VIP(), HC("5초 × 3회"), LB("TLS를 풂", "accent", "L4 · L7"), S("a", 0, "일반"), S("b", 1, "프록시만 봄", "warn"), S("c", 2, "제외", "warn"), LOW("30초까지"), SIDE("원래 주소", "헤더·한 줄")],
        edges: [...WATCH],
        pulses: [send("lb", "b")],
        zoom: ZOOM,
        highlight: ["side"],
      },
      takeaway: "**원래 주소**는 **헤더·한 줄**로 따로 넘긴다",
      narration: "TLS를 풂으로써 서버는 프록시만 봄 상태가 된다. 원래 주소 198.51.100.7은 헤더·한 줄로 따로 넘긴다.",
      mentions: ["TLS를 풂", "프록시만 봄", "원래 주소", "198.51.100.7", "헤더·한 줄"],
    },
    {
      label: "규칙",
      title: "서버 수가 바뀌면 누가 옮겨 가나",
      subtitle: "6절 · 고르는 규칙",
      diagram: {
        nodes: [REQ("해시 0~5"), VIP(), HC("5초 × 3회"), LB("규칙으로 고름", "accent"), S("a", 0, "해시 0·3"), S("b", 1, "해시 1·4"), S("c", 2, "해시 2·5", "warn"), LOW("30초까지"), SIDE("일관 해시", "2개만 이동", "accent")],
        edges: [...WATCH],
        pulses: [send("lb", "a"), send("lb", "b", 0.3), send("lb", "c", 0.6)],
        zoom: ZOOM,
        highlight: ["side", "c"],
      },
      takeaway: "**일관 해시**는 빠진 서버의 몫만 옮긴다",
      narration: "해시 0~5를 규칙으로 고름에서 서버 C를 빼면, 나머지 방식은 4개가 옮겨 가지만 일관 해시는 2개만 이동한다.",
      mentions: ["해시 0~5", "규칙으로 고름", "서버 C", "일관 해시", "2개만 이동"],
    },
    {
      label: "고정",
      title: "같은 사용자를 같은 서버에 묶는다",
      subtitle: "7절 · 얻는 것과 잃는 것",
      diagram: {
        nodes: [REQ("로그인 사용자"), VIP(), HC("5초 × 3회"), LB("쿠키로 고정", "accent"), S("a", 0, "세션 보관", "store"), S("b", 1, "세션 모름"), S("c", 2, "제외", "warn"), LOW("길어짐", "warn"), SIDE("쿠키 srv=A", "서버 A 고정")],
        edges: [...WATCH],
        pulses: [send("lb", "a")],
        zoom: ZOOM,
        highlight: ["a", "low"],
      },
      takeaway: "**쿠키 srv=A** 고정은 **연결 비우기**를 길게 만든다",
      narration: "로그인 사용자를 쿠키 srv=A로 서버 A에 묶으면 로그인이 유지된다. 대신 그 서버가 죽으면 세션이 사라지고 연결 비우기가 길어짐을 감수해야 한다.",
      mentions: ["로그인 사용자", "쿠키 srv=A", "서버 A", "연결 비우기", "길어짐"],
    },
    {
      label: "DSR",
      title: "응답은 분산기를 건너뛸 수 있다",
      subtitle: "8절 · 직접 응답",
      diagram: {
        nodes: [REQ("작은 요청"), VIP(), HC("5초 × 3회"), LB("MAC만 바꿈", "accent"), S("a", 0, "lo에 VIP", "accent"), S("b", 1, "lo에 VIP"), S("c", 2, "제외", "warn"), LOW("30초까지"), SIDE("직접 응답", "분산기 생략")],
        edges: [...WATCH],
        pulses: [send("lb", "a"), send("a", "side", 0.6)],
        zoom: ZOOM,
        highlight: ["side", "lb"],
      },
      takeaway: "**직접 응답**은 큰 응답이 분산기를 지나지 않게 한다",
      narration: "분산기는 MAC만 바꿈으로써 요청을 넘기고, lo에 VIP를 붙인 서버가 직접 응답한다. 분산기 생략 구간이 생기는 대신 응답을 못 본다.",
      mentions: ["분산기", "MAC만 바꿈", "lo에 VIP", "직접 응답", "분산기 생략"],
    },
    {
      label: "좁히기",
      title: "초록 불인데 일부 요청이 실패한다",
      subtitle: "9절 · 서버에 직접",
      diagram: {
        nodes: [REQ("일부만 실패", "warn"), VIP(), HC("/healthz 200", "accent"), LB("그대로"), S("a", 0, "200"), S("b", 1, "200"), S("c", 2, "500", "warn"), LOW("C를 비움"), SIDE("서버에 직접", "C만 500", "accent")],
        edges: [...PICK, { from: "hc", to: "lb" }, { from: "c", to: "side", dashed: true }, { from: "c", to: "low", dashed: true }],
        pulses: [ask("side", "c")],
        zoom: ZOOM,
        highlight: ["side", "c"],
      },
      takeaway: "**서버에 직접** 보내 **C만 500**임을 찾는다",
      narration: "상태 검사의 /healthz 200은 통과지만 /orders는 일부만 실패한다. 서버에 직접 보내면 C만 500이라 C를 비움으로써 먼저 막는다.",
      mentions: ["상태 검사", "/healthz 200", "일부만 실패", "서버에 직접", "C만 500", "C를 비움"],
    },
    {
      label: "경계",
      title: "값과 동작은 제품마다 다르다",
      subtitle: "10절 · 남는 판단",
      diagram: {
        nodes: [REQ("내 서비스"), VIP(), HC("값 확인", "accent"), LB("제품별 동작"), S("a", 0, "내 설정"), S("b", 1, "내 설정"), S("c", 2, "내 설정"), LOW("상한 확인", "accent"), SIDE("범위 밖", "지역·과부하", "muted")],
        edges: [...WATCH],
        zoom: ZOOM,
        highlight: ["hc", "low"],
      },
      takeaway: "맡은 장비의 **값 확인**부터 하고 다시 계산한다",
      narration: "이 글의 값은 제품 기본값이 아니므로 값 확인과 상한 확인을 내 설정에서 한다. 여러 지역과 과부하 대응은 범위 밖, 곧 지역·과부하의 몫이다.",
      mentions: ["값 확인", "상한 확인", "내 설정", "범위 밖", "지역·과부하"],
    },
  ],
};
