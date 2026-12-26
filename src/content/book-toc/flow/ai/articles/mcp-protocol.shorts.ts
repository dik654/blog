// 장면 1 overview, 장면 2 roles, 장면 3 request-envelope, 장면 4 next-map
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/mcp-protocol(3권 9장). 장 층(flow-mcp)의 "MCP 연결" 칸(C1·R0)을 확대한 그림이다.
 * 주인공 "요청 하나"(속이 빈 분홍 원)는 C0·R0에 있고 구체물은 "결제 오류를 장애 티켓으로 등록해 줘"다.
 * 12종·7종은 Host 3개·service 4개의 단순화한 셈이고 2026-07-28, 20분은 글에 있는 값이다.
 * 질문 하나: MCP는 연결에서 무엇을 맞추고 무엇은 맞추지 않나?
 */
const ZOOM = { path: ["3권 에이전트", "능력 붙이기", "MCP 연결"], origin: { x: 222, y: 25 } } as const;

const REQ: ShortNode = { id: "req", label: "요청 하나", role: "티켓 등록해 줘", x: C[0], y: R[0] };
const RULE: ShortNode = { id: "rule", label: "연결 규칙", role: "12종 → 7종", x: C[1], y: R[0] };
const HOST: ShortNode = { id: "host", label: "Host", role: "승인·대화", x: C[0], y: R[1] };
const SRV: ShortNode = { id: "server", label: "Server", role: "티켓 기능", x: C[1], y: R[1] };
const ENV: ShortNode = { id: "env", label: "요청 정보", role: "버전·능력", x: C[0], y: R[2] };
const WB: ShortNode = { id: "worker", label: "다른 실행기", role: "그대로 해석", x: C[1], y: R[2] };
const FN: ShortNode = { id: "func", label: "기능 종류", role: "Tool 등 셋", x: C[0], y: R[3] };
const WIRE: ShortNode = { id: "wire", label: "운반", role: "pipe·HTTP", x: C[1], y: R[3] };

const on = (nodes: readonly ShortNode[], fresh: readonly string[]) =>
  nodes.map((n): ShortNode => ({ ...n, tone: fresh.includes(n.id) ? "accent" : "base" }));

const E1 = [{ from: "req", to: "rule" }] as const;
const E2 = [...E1, { from: "req", to: "host" }, { from: "host", to: "server" }] as const;
const E3 = [...E2, { from: "host", to: "env" }, { from: "env", to: "worker" }] as const;
const E4 = [...E3, { from: "env", to: "func", dashed: true }, { from: "worker", to: "wire", dashed: true }] as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-mcp-protocol",
  tag: "MCP 연결",
  question: "MCP는 무엇을 맞춰 주나?",
  scenes: [
    {
      label: "개요",
      title: "연결 형식은 줄고 권한은 따로 남는다",
      subtitle: "1절 · 12종에서 7종으로",
      diagram: { nodes: on([REQ, RULE], ["rule"]), edges: E1, pulses: [{ ...E1[0], kind: "request" }], marks: [{ x: 144, y: 100, text: "Host 3개 · 서비스 4개", tone: "muted", anchor: "middle" }], zoom: ZOOM, highlight: ["rule"] },
      takeaway: "**연결 규칙**은 반복되는 메시지 형태를 맞춘다",
      narration: "Host 3개와 서비스 4개를 전용으로 이으면 12종이지만 공통 연결 규칙에 맞추면 단순한 셈에서 7종이다. 요청 하나를 해석할 수 있다고 파일 변경 권한이 생기지는 않는다.",
      mentions: ["연결 규칙", "요청 하나", "12종", "7종"],
    },
    {
      label: "역할",
      title: "Host가 받고 Server가 티켓 기능을 준다",
      subtitle: "2절 · Host, client, server",
      diagram: { nodes: on([REQ, RULE, HOST, SRV], ["host", "server"]), edges: E2, pulses: [{ ...E2[2], kind: "request" }], zoom: ZOOM, highlight: ["host", "server"] },
      takeaway: "책임은 **Host**, client, **Server**로 갈린다",
      narration: "Host는 대화와 승인 정책을 가지고 그 안의 client가 서버와 메시지를 주고받는다. Server는 티켓 기능을 실제로 제공한다.",
      mentions: ["Host", "Server", "티켓 기능"],
    },
    {
      label: "요청",
      title: "요청이 해석 정보를 직접 싣고 간다",
      subtitle: "3절 · 2026-07-28 core",
      diagram: { nodes: on([REQ, RULE, HOST, SRV, ENV, WB], ["env", "worker"]), edges: E3, pulses: [{ ...E3[4], kind: "payload" }], zoom: ZOOM, highlight: ["env", "worker"] },
      takeaway: "**요청 정보**가 함께 가니 **다른 실행기**도 읽는다",
      narration: "요청마다 프로토콜 버전과 클라이언트 정보, 지원 기능이라는 요청 정보를 싣는다. 다른 실행기가 받아도 이전 연결 기억이 필요 없고, 20분짜리 작업처럼 이어야 할 상태는 식별자로 다시 넣는다.",
      mentions: ["요청 정보", "다른 실행기"],
    },
    {
      label: "다음",
      title: "기능 종류와 운반 방식은 따로 본다",
      subtitle: "4절 · 이어 읽을 글",
      diagram: { nodes: on([REQ, RULE, HOST, SRV, ENV, WB, FN, WIRE], ["func", "wire"]), edges: E4, pulses: [{ ...E4[6], kind: "request" }], zoom: ZOOM, highlight: ["func", "wire"] },
      takeaway: "**기능 종류**와 **운반**은 다음 글의 몫이다",
      narration: "Tool·Resource·Prompt라는 기능 종류는 primitives 글에서, pipe와 HTTP를 지나는 운반은 transports 글에서 본다. 권한과 재시도는 서버 운영 글에서 조합한다.",
      mentions: ["기능 종류", "운반"],
    },
  ],
};
