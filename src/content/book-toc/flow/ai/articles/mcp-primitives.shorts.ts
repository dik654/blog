// 장면 1 overview, 장면 2 three-primitives, 장면 3 tool-contract, 장면 4 list-cache
/**
 * 글 머리 큰 그림: ai/mcp-primitives(3권 9장의 더 읽기 글). 장 흐름(chapter-mcp)의 "MCP 연결" 칸(C1·R0)에서 갈라지는 글이라 zoom.origin이 그 칸 가운데(222, 25)다.
 * 주인공 "요청 하나"(속이 빈 분홍 원)는 장 그림과 같은 C0·R0에 있다. 아래로 Tool 하나의 계약(시작 주체 → 입력·결과 → 목록과 권한)을 한 칸씩 더한다.
 */
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["3권 에이전트", "MCP 연결", "갈라짐"], origin: { x: 222, y: 25 } } as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-mcp-feature",
  tag: "9장 갈라짐 · 기능",
  question: "서버는 무엇을 내놓나?",
  scenes: [
    {
      label: "세 종류",
      title: "MCP 연결에서 갈라져 기능의 종류를 본다",
      subtitle: "1절 · 모두 함수는 아니다",
      diagram: {
        nodes: [
          { id: "req", label: "요청 하나", role: "티켓 등록해 줘", x: C[0], y: R[0] },
          { id: "main", label: "MCP 연결", role: "9장의 본 흐름", x: C[1], y: R[0], tone: "base" },
          { id: "br", label: "서버의 기능", role: "세 종류", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "req", to: "main" }, { from: "main", to: "br", label: "갈라짐", dashed: true }],
        pulses: [{ from: "main", to: "br", kind: "request" }],
        zoom: ZOOM,
        highlight: ["br"],
      },
      takeaway: "**서버의 기능**은 시작하는 주체가 서로 다르다",
      narration: "요청 하나가 MCP 연결까지 왔다. 여기서 갈라져 서버의 기능 세 종류를 본다. 모두를 model이 부르는 함수로 뭉치면 승인과 cache의 경계가 사라진다.",
      mentions: ["요청 하나", "MCP 연결", "서버의 기능", "세 종류"],
    },
    {
      label: "Tool",
      title: "티켓을 만드는 것은 Tool이다",
      subtitle: "2절 · 시작 주체로 나눈다",
      diagram: {
        nodes: [
          { id: "req", label: "요청 하나", role: "티켓 등록해 줘", x: C[0], y: R[0] },
          { id: "main", label: "MCP 연결", role: "9장의 본 흐름", x: C[1], y: R[0] },
          { id: "br", label: "서버의 기능", role: "세 종류", x: C[1], y: R[1], tone: "base" },
          { id: "tool", label: "Tool", role: "model이 제안", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "req", to: "main" }, { from: "main", to: "br", label: "갈라짐", dashed: true }, { from: "br", to: "tool" }],
        pulses: [{ from: "br", to: "tool", kind: "request" }],
        marks: [{ x: 78, y: 180, text: "Resource: URI로 읽기", tone: "muted", anchor: "middle" }, { x: 78, y: 204, text: "Prompt: 사용자가 고름", tone: "muted", anchor: "middle" }],
        zoom: ZOOM,
        highlight: ["tool"],
      },
      takeaway: "**Tool**만 model이 호출을 제안하는 동작이다",
      narration: "Tool은 model이 호출을 제안할 수 있는 동작이다. Resource는 application이 URI로 읽는 자료이고, Prompt는 사용자가 고르는 메시지 틀이다.",
      mentions: ["Tool", "Resource", "Prompt"],
    },
    {
      label: "계약",
      title: "형태를 통과해도 권한은 증명되지 않는다",
      subtitle: "3절 · 입력과 결과를 고정",
      diagram: {
        nodes: [
          { id: "req", label: "요청 하나", role: "티켓 등록해 줘", x: C[0], y: R[0] },
          { id: "main", label: "MCP 연결", role: "9장의 본 흐름", x: C[1], y: R[0] },
          { id: "br", label: "서버의 기능", role: "세 종류", x: C[1], y: R[1], tone: "base" },
          { id: "tool", label: "Tool", role: "model이 제안", x: C[0], y: R[1] },
          { id: "schema", label: "schema 검사", role: "형태만 본다", x: C[0], y: R[2], tone: "accent" },
          { id: "result", label: "결과 상태", role: "네 가지", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "req", to: "main" }, { from: "main", to: "br", label: "갈라짐", dashed: true }, { from: "br", to: "tool" }, { from: "tool", to: "schema" }, { from: "schema", to: "result" }],
        pulses: [{ from: "schema", to: "result", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["schema", "result"],
      },
      takeaway: "**schema 검사**는 JSON 형태만 확인한다",
      narration: "schema 검사는 호출 전 인자의 모양을 본다. 결과 상태는 protocol error, 성공, tool error, input required 네 가지로 나눈다. 생성 권한은 이 검사가 증명하지 않는다.",
      mentions: ["schema 검사", "결과 상태", "네 가지"],
    },
    {
      label: "목록·권한",
      title: "목록에 보여도 호출 때 다시 검사한다",
      subtitle: "4절 · 두 시계는 따로",
      diagram: {
        nodes: [
          { id: "req", label: "요청 하나", role: "티켓 등록해 줘", x: C[0], y: R[0] },
          { id: "main", label: "MCP 연결", role: "9장의 본 흐름", x: C[1], y: R[0] },
          { id: "br", label: "서버의 기능", role: "세 종류", x: C[1], y: R[1], tone: "base" },
          { id: "tool", label: "Tool", role: "model이 제안", x: C[0], y: R[1] },
          { id: "schema", label: "schema 검사", role: "형태만 본다", x: C[0], y: R[2] },
          { id: "result", label: "결과 상태", role: "네 가지", x: C[1], y: R[2] },
          { id: "cache", label: "목록 cache", role: "TTL 동안", x: C[0], y: R[3], tone: "accent" },
          { id: "auth", label: "권한 검사", role: "호출마다", x: C[1], y: R[3], tone: "warn" },
        ],
        edges: [{ from: "req", to: "main" }, { from: "main", to: "br", label: "갈라짐", dashed: true }, { from: "br", to: "tool" }, { from: "tool", to: "schema" }, { from: "schema", to: "result" }, { from: "cache", to: "auth" }],
        pulses: [{ from: "cache", to: "auth", kind: "request" }],
        zoom: ZOOM,
        highlight: ["cache", "auth"],
      },
      takeaway: "**목록 cache**는 실행 권한의 영수증이 아니다",
      narration: "목록 cache는 TTL 동안 다시 쓰고, 권한 검사는 tools/call마다 따로 한다. TTL이 끝나기 전에 권한이 빠지면 목록에는 남아 있어도 호출은 거부된다.",
      mentions: ["목록 cache", "권한 검사", "TTL"],
    },
  ],
};
