// 장면 1 overview, 2 ecmp-split, 3 two-layers, 4 maglev-table, 5 forwarding,
// 장면 6 fast-path, 7 limits
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: cloud/software-l4-balancer-internals. 장 흐름의 "분산기 늘리기" 칸(C1·R2)을 확대한 그림이다.
 * 주인공은 장 흐름과 같은 "요청 하나"(C0·R0)이고, 앞 칸에서 받는 것은 VIP로 온 연결을 라우터가 나눠 준 패킷이다.
 * 숫자(3대→4대의 9개·75퍼센트, 7칸 표 BABACCA, 100바이트 110나노초)는 모두 글에 있는 설명용 값이다.
 * 계약: .ops-logs/flow_cloud_packet-finds-path_contract.md
 */
const ZOOM = { path: ["Cloud", "패킷의 길", "분산기 늘리기"], origin: { x: 222, y: 173 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const REQ = (role: string, tone: Tone = "accent") => N("req", "요청 하나", role, 0, 0, tone);
const ROUTER = (role: string, tone: Tone = "base") => N("router", "앞단 라우터", role, 1, 0, tone);
const LB1 = (role: string, tone: Tone = "base") => N("lb1", "분산기 1", role, 0, 1, tone);
const LB2 = (role: string, tone: Tone = "base") => N("lb2", "분산기 2", role, 1, 1, tone);
const CONN = (role: string, tone: Tone = "store") => N("conn", "연결표", role, 0, 2, tone);
const HASH = (role: string, tone: Tone = "store") => N("hash", "해시 표", role, 1, 2, tone);
const SRV = (role: string, tone: Tone = "base") => N("srv", "서버 A", role, 1, 3, tone);
const PATH = (role: string, tone: Tone = "base") => N("xdp", "XDP 경로", role, 0, 3, tone);

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-soft-lb",
  tag: "분산기 늘리기",
  question: "연결은 왜 끊기지 않나?",
  scenes: [
    {
      label: "점검",
      title: "분산기를 여러 대로 늘리면 새 질문이 생긴다",
      subtitle: "1절 · 분산기 늘리기",
      diagram: {
        nodes: [REQ("VIP로 간다"), ROUTER("패킷을 나눔"), LB1("점검하러 뺌", "warn"), LB2("대신 받음")],
        edges: [{ from: "req", to: "router" }, { from: "router", to: "lb2" }],
        pulses: [{ from: "req", to: "router", kind: "request" }],
        zoom: ZOOM,
        highlight: ["lb1"],
      },
      takeaway: "**분산기 2**로 옮겨 간 연결도 같은 서버에 닿아야 한다",
      narration: "요청 하나가 VIP로 가면 앞단 라우터가 분산기 하나를 고른다. 분산기 1을 점검하러 빼면 같은 연결의 패킷이 분산기 2로 간다.",
      mentions: ["요청 하나", "앞단 라우터", "분산기 1", "분산기 2"],
    },
    {
      label: "라우터",
      title: "라우터는 연결을 기억하지 않는다",
      subtitle: "2절 · 3대에서 4대로(가정)",
      diagram: {
        nodes: [REQ("같은 5-튜플"), ROUTER("9개가 이동", "warn"), LB1("목록이 바뀜", "muted"), LB2("기록이 없다", "warn")],
        edges: [{ from: "req", to: "router" }, { from: "router", to: "lb2" }],
        pulses: [{ from: "router", to: "lb2", kind: "request" }],
        zoom: ZOOM,
        highlight: ["router"],
      },
      takeaway: "**앞단 라우터**의 나눗셈이 바뀌면 12개 중 **9개**가 옮겨 간다",
      narration: "앞단 라우터가 나머지로 고른다고 가정하면 3대가 4대가 될 때 해시 12개 중 9개가 다른 분산기로 간다. 새로 맡은 분산기 2에는 기록이 없다.",
      mentions: ["앞단 라우터", "분산기 2", "9개"],
    },
    {
      label: "두 겹",
      title: "연결표를 먼저 보고, 없으면 해시 표를 본다",
      subtitle: "3절 · 두 겹",
      diagram: {
        nodes: [REQ("패킷 도착"), ROUTER("나눠 줌", "muted"), LB1("기존 연결", "muted"), LB2("처음 보는 패킷", "accent"), CONN("시작한 연결"), HASH("모두 같게 계산")],
        edges: [{ from: "router", to: "lb2" }, { from: "lb1", to: "conn" }, { from: "lb2", to: "hash" }],
        pulses: [{ from: "lb2", to: "hash", kind: "request" }],
        zoom: ZOOM,
        highlight: ["conn", "hash"],
      },
      takeaway: "**연결표**에 없는 패킷은 **해시 표**가 맡는다",
      narration: "분산기마다 따로 둔 연결표는 이미 시작한 연결을 지킨다. 거기 없는 패킷은 모든 분산기가 똑같이 만든 해시 표로 서버를 고른다.",
      mentions: ["연결표", "해시 표"],
    },
    {
      label: "표 채움",
      title: "서버들이 돌아가며 7칸을 차지한다",
      subtitle: "4절 · Maglev 해시 표",
      diagram: {
        nodes: [REQ("해시로 칸 선택"), ROUTER("나눠 줌", "muted"), LB1("같은 표", "muted"), LB2("같은 표"), CONN("시작한 연결", "muted"), HASH("B A B A C C A", "accent"), SRV("3칸")],
        edges: [{ from: "lb2", to: "hash" }, { from: "hash", to: "srv" }],
        pulses: [{ from: "hash", to: "srv", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["hash", "srv"],
      },
      takeaway: "**해시 표**의 칸 수는 서버마다 **하나 차이** 안이다",
      narration: "서버 A, B, C가 선호 순서대로 빈 칸을 하나씩 가져가면 해시 표는 B A B A C C A가 된다. 서버 A는 3칸이고 칸 수 차이는 하나 차이 안이다.",
      mentions: ["해시 표", "서버 A", "3칸"],
    },
    {
      label: "전달",
      title: "감싸 보내고 응답은 서버가 직접 보낸다",
      subtitle: "5절 · GRE와 DSR",
      diagram: {
        nodes: [REQ("응답을 받음"), ROUTER("바깥 머리를 봄"), LB1("요청만 지남", "muted"), LB2("GRE로 감쌈", "accent"), CONN("시작한 연결", "muted"), HASH("서버 A", "muted"), SRV("직접 응답", "accent")],
        edges: [{ from: "lb2", to: "hash" }, { from: "hash", to: "srv", label: "GRE" }],
        pulses: [{ from: "hash", to: "srv", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["lb2", "srv"],
      },
      takeaway: "**서버 A**는 감싼 머리를 벗기고 **직접 응답**한다",
      narration: "분산기 2는 패킷을 GRE로 감싸 서버 A에 보낸다. 서버 A는 벗겨 처리한 뒤 출발지를 VIP로 적어 직접 응답한다.",
      mentions: ["서버 A", "GRE", "직접 응답", "분산기 2"],
    },
    {
      label: "속도",
      title: "작은 패킷은 약 110나노초 안에 처리해야 한다",
      subtitle: "6절 · 10Gbps",
      diagram: {
        nodes: [REQ("100바이트"), ROUTER("10Gbps"), LB1("요청만 지남", "muted"), LB2("해시·표·감싸기"), CONN("시작한 연결", "muted"), HASH("서버 A", "muted"), SRV("직접 응답", "muted"), PATH("약 110나노초", "accent")],
        edges: [{ from: "lb2", to: "hash" }, { from: "hash", to: "srv" }, { from: "conn", to: "xdp", dir: "none", dashed: true }],
        zoom: ZOOM,
        highlight: ["xdp"],
      },
      takeaway: "**XDP 경로**는 커널의 일반 경로를 거치지 않는다",
      narration: "10Gbps에 100바이트 패킷이 몰리면 하나에 약 110나노초뿐이다. 그래서 커널의 일반 경로를 건너뛰고 XDP 경로 같은 곳에서 처리한다.",
      mentions: ["XDP 경로", "약 110나노초"],
    },
    {
      label: "한계",
      title: "표는 가득 차고, 긴 연결은 비워야 한다",
      subtitle: "7절 · 정할 값",
      diagram: {
        nodes: [REQ("긴 연결"), ROUTER("10Gbps", "muted"), LB1("요청만 지남", "muted"), LB2("연결 단위", "warn"), CONN("가득 찰 수 있음", "warn"), HASH("크기를 정함"), SRV("비운 뒤 뺌", "warn"), PATH("커널 밖", "muted")],
        edges: [{ from: "lb2", to: "hash" }, { from: "hash", to: "srv" }],
        zoom: ZOOM,
        highlight: ["conn", "srv"],
      },
      takeaway: "**연결표**가 차면 보호가 줄고, 서버는 **비운 뒤 뺌**이 순서다",
      narration: "연결표와 해시 표 크기는 운영자가 정한다. 연결표가 가득 차면 보호받는 연결이 줄고, 긴 연결이 있는 서버 A는 새 연결을 막고 비운 뒤 뺌이 맞다.",
      mentions: ["연결표", "해시 표", "서버 A", "비운 뒤 뺌"],
    },
  ],
};
