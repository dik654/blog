import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 2개(본문 대응: #roles, #next-map). #overview와 #request-envelope는 절 전체를 보이는
 * 장면형 Viz(AdapterCountViz, SelfDescribingRequestViz)를 h2 바로 아래에 둔다.
 * 구체물은 장 그림과 같은 "요청 하나"(결제 오류를 장애 티켓으로 등록해 줘)이고 값은 모두 본문에 있는 것이다.
 */

const REQ: ShortNode = { id: "req", label: "요청 하나", role: "티켓 등록해 줘", x: C[0], y: R[0] };
const H: ShortNode = { id: "host", label: "Host", role: "대화와 승인", x: C[1], y: R[0] };
const CL: ShortNode = { id: "client", label: "Client", role: "메시지 교환", x: C[1], y: R[1] };
const SV: ShortNode = { id: "server", label: "Server", role: "티켓 기능", x: C[0], y: R[1] };
const RES: ShortNode = { id: "result", label: "실행 결과", role: "서버 응답", x: C[0], y: R[2] };

const on = (nodes: readonly ShortNode[], fresh: readonly string[]) =>
  nodes.map((n): ShortNode => ({ ...n, tone: fresh.includes(n.id) ? "accent" : "base" }));

const E = [
  { from: "req", to: "host" },
  { from: "host", to: "client" },
  { from: "client", to: "server" },
  { from: "server", to: "result" },
] as const;

export const ROLES_HEAD_SHORT: ShortExplainerSpec = {
  id: "mcp-roles",
  tag: "세 역할",
  question: "티켓 요청은 누가 맡나?",
  scenes: [
    {
      label: "Host",
      title: "사용자의 요청은 Host가 받는다",
      subtitle: "대화와 승인 정책의 주인",
      diagram: { nodes: on([REQ, H], ["host"]), edges: E.slice(0, 1), pulses: [{ ...E[0], kind: "request" }], marks: [{ x: 144, y: 100, text: "대화·연결 목록·승인 화면", tone: "muted", anchor: "middle" }], highlight: ["host"] },
      takeaway: "**Host**가 대화 상태와 승인 정책을 소유한다",
      narration: "결제 오류를 장애 티켓으로 등록해 달라는 요청 하나를 Host가 받는다. Host는 대화 상태와 연결 목록, 승인 화면을 가진다.",
      mentions: ["Host", "요청 하나", "티켓"],
    },
    {
      label: "Client",
      title: "Host 안의 Client가 서버 하나와 말을 나눈다",
      subtitle: "보통 서버마다 하나",
      diagram: { nodes: on([REQ, H, CL], ["client"]), edges: E.slice(0, 2), pulses: [{ ...E[1], kind: "request" }], highlight: ["client"] },
      takeaway: "**Client**는 별도 보안 주체가 아니라 Host의 부품이다",
      narration: "Host 안의 Client는 보통 서버 하나와 MCP 메시지를 주고받는다. 파일 서버용과 티켓 서버용을 따로 둔다.",
      mentions: ["Client", "Host"],
    },
    {
      label: "Server",
      title: "티켓 기능은 Server가 실제로 제공한다",
      subtitle: "tools/call에 버전·능력·인자",
      diagram: { nodes: on([REQ, H, CL, SV], ["server"]), edges: E.slice(0, 3), pulses: [{ ...E[2], kind: "request" }], highlight: ["server"] },
      takeaway: "**Server**가 좁은 영역의 기능을 실행한다",
      narration: "Client가 보낸 tools/call에는 프로토콜 버전과 클라이언트 지원 기능, 도구 이름, 인자가 함께 실린다. Server는 티켓 기능을 제공하며, 별도 프로세스라고 해서 sandbox가 생기지는 않는다.",
      mentions: ["Server", "Client", "티켓 기능"],
    },
    {
      label: "결과",
      title: "결과는 돌아오지만 권한까지 주지는 않는다",
      subtitle: "보여 줬다고 실행되는 것은 아니다",
      diagram: { nodes: on([REQ, H, CL, SV, RES], ["result"]), edges: E, pulses: [{ ...E[3], kind: "payload" }], highlight: ["result"] },
      takeaway: "**실행 결과**를 받았다고 새 권한이 생기지는 않는다",
      narration: "Server는 실행 결과를 돌려준다. Host가 도구를 보여 줬다는 사실만으로 Server 실행 권한이 생기지는 않는다.",
      mentions: ["실행 결과", "Server", "Host"],
    },
  ],
};

const MSG: ShortNode = { id: "msg", label: "MCP 메시지", role: "요청 하나", x: C[0], y: R[0] };
const PRIM: ShortNode = { id: "prim", label: "기능 종류", role: "Tool 등 셋", x: C[1], y: R[0] };
const TRAN: ShortNode = { id: "tran", label: "운반", role: "pipe·HTTP", x: C[1], y: R[1] };
const OPS: ShortNode = { id: "ops", label: "서버 운영", role: "권한·재시도", x: C[0], y: R[1] };

const F = [
  { from: "msg", to: "prim" },
  { from: "prim", to: "tran" },
  { from: "tran", to: "ops" },
] as const;

export const NEXT_MAP_HEAD_SHORT: ShortExplainerSpec = {
  id: "mcp-next",
  tag: "이어 읽기",
  question: "같은 요청, 다음엔 무엇을?",
  scenes: [
    {
      label: "기능",
      title: "도구·자료·틀을 하나씩 정의한다",
      subtitle: "MCP primitives",
      diagram: { nodes: on([MSG, PRIM], ["prim"]), edges: F.slice(0, 1), pulses: [{ ...F[0], kind: "request" }], marks: [{ x: 144, y: 100, text: "Tool · Resource · Prompt", tone: "muted", anchor: "middle" }], highlight: ["prim"] },
      takeaway: "먼저 **기능 종류** Tool·Resource·Prompt를 가른다",
      narration: "이 MCP 메시지가 부르는 기능 종류를 Tool, Resource, Prompt로 나눠 하나씩 정의하는 글이 primitives다.",
      mentions: ["MCP 메시지", "기능 종류"],
    },
    {
      label: "운반",
      title: "같은 메시지가 pipe와 HTTP를 지난다",
      subtitle: "MCP transports",
      diagram: { nodes: on([MSG, PRIM, TRAN], ["tran"]), edges: F.slice(0, 2), pulses: [{ ...F[1], kind: "payload" }], highlight: ["tran"] },
      takeaway: "**운반** 경로가 달라져도 메시지 뜻은 같다",
      narration: "그다음 transports에서는 같은 MCP 메시지의 운반 경로인 local pipe와 remote HTTP를 따라간다.",
      mentions: ["운반", "MCP 메시지"],
    },
    {
      label: "운영",
      title: "권한·재시도·영수증을 조합한다",
      subtitle: "MCP server 운영",
      diagram: { nodes: on([MSG, PRIM, TRAN, OPS], ["ops"]), edges: F, pulses: [{ ...F[2], kind: "request" }], highlight: ["ops"] },
      takeaway: "마지막은 **서버 운영**의 권한과 재시도다",
      narration: "서버 운영 글에서는 authorization과 retry, receipt를 조합한다.",
      mentions: ["서버 운영", "권한", "재시도"],
    },
  ],
};
