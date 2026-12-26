// 장면 1 overview, 장면 2 stdio, 장면 3 streamable-http, 장면 4 lifetimes
/**
 * 글 머리 큰 그림: ai/mcp-transports(3권 9장의 더 읽기 글). 장 흐름(chapter-mcp)의 "MCP 연결" 칸(C1·R0)에서 갈라지는 글이라 zoom.origin이 그 칸 가운데(222, 25)다.
 * 주인공 "요청 하나"(속이 빈 분홍 원)는 장 그림과 같은 C0·R0에 있다. 같은 tools/call 메시지가 stdio와 HTTP 두 길을 지나고 수명이 갈리는 모습을 더한다.
 */
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["3권 에이전트", "MCP 연결", "갈라짐"], origin: { x: 222, y: 25 } } as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-mcp-carry",
  tag: "9장 갈라짐 · 운반",
  question: "요청은 어떻게 옮기나?",
  scenes: [
    {
      label: "두 길",
      title: "같은 메시지가 두 운반 길을 만난다",
      subtitle: "1절 · 뜻과 운반은 다르다",
      diagram: {
        nodes: [
          { id: "req", label: "요청 하나", role: "티켓 등록해 줘", x: C[0], y: R[0] },
          { id: "main", label: "MCP 연결", role: "9장의 본 흐름", x: C[1], y: R[0] },
          { id: "br", label: "운반 길", role: "stdio·HTTP", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "req", to: "main" }, { from: "main", to: "br", label: "갈라짐", dashed: true }],
        pulses: [{ from: "main", to: "br", kind: "request" }],
        zoom: ZOOM,
        highlight: ["br"],
      },
      takeaway: "**운반 길**이 달라도 메시지의 뜻은 같다",
      narration: "요청 하나가 MCP 연결에서 갈라져 운반 길을 본다. stdio와 HTTP는 같은 메시지를 옮기지만 process 수명과 신원, 실패 경계가 다르다.",
      mentions: ["요청 하나", "MCP 연결", "운반 길", "stdio", "HTTP"],
    },
    {
      label: "stdio",
      title: "로컬에서는 child process의 pipe를 쓴다",
      subtitle: "2절 · log는 stderr로",
      diagram: {
        nodes: [
          { id: "req", label: "요청 하나", role: "티켓 등록해 줘", x: C[0], y: R[0] },
          { id: "main", label: "MCP 연결", role: "9장의 본 흐름", x: C[1], y: R[0] },
          { id: "br", label: "운반 길", role: "stdio·HTTP", x: C[1], y: R[1], tone: "base" },
          { id: "stdio", label: "stdio", role: "child process", x: C[0], y: R[1], tone: "accent" },
          { id: "err", label: "stderr", role: "진단 log", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "req", to: "main" }, { from: "main", to: "br", label: "갈라짐", dashed: true }, { from: "br", to: "stdio" }, { from: "stdio", to: "err" }],
        pulses: [{ from: "br", to: "stdio", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["stdio", "err"],
      },
      takeaway: "**stdio**의 stdout에는 protocol message만 흐른다",
      narration: "Host가 child process를 시작해 stdin으로 요청을 쓰고 stdout에서 응답을 읽는다. 이 stdio 길에서 진단 log는 stderr로 보내야 framing이 깨지지 않는다.",
      mentions: ["stdio", "child process", "stderr", "log"],
    },
    {
      label: "HTTP",
      title: "원격에서는 요청마다 POST한다",
      subtitle: "3절 · header와 body 대조",
      diagram: {
        nodes: [
          { id: "req", label: "요청 하나", role: "티켓 등록해 줘", x: C[0], y: R[0] },
          { id: "main", label: "MCP 연결", role: "9장의 본 흐름", x: C[1], y: R[0] },
          { id: "br", label: "운반 길", role: "stdio·HTTP", x: C[1], y: R[1], tone: "base" },
          { id: "stdio", label: "stdio", role: "child process", x: C[0], y: R[1] },
          { id: "err", label: "stderr", role: "진단 log", x: C[0], y: R[2] },
          { id: "http", label: "HTTP POST", role: "header·body", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "req", to: "main" }, { from: "main", to: "br", label: "갈라짐", dashed: true }, { from: "br", to: "stdio" }, { from: "stdio", to: "err" }, { from: "br", to: "http" }],
        pulses: [{ from: "br", to: "http", kind: "payload" }],
        marks: [{ x: 204, y: 212, text: "다르면 HeaderMismatch", tone: "muted", anchor: "middle" }],
        zoom: ZOOM,
        highlight: ["http"],
      },
      takeaway: "**HTTP POST**의 header와 body는 같은 말을 해야 한다",
      narration: "HTTP POST는 header로 route를 고르게 하고, server는 header와 body의 method·name을 다시 대조한다. 둘이 다르면 HeaderMismatch로 거부한다.",
      mentions: ["HTTP POST", "header", "body", "HeaderMismatch"],
    },
    {
      label: "수명",
      title: "stream을 닫아도 생긴 effect는 남는다",
      subtitle: "4절 · 수명을 나눈다",
      diagram: {
        nodes: [
          { id: "req", label: "요청 하나", role: "티켓 등록해 줘", x: C[0], y: R[0] },
          { id: "main", label: "MCP 연결", role: "9장의 본 흐름", x: C[1], y: R[0] },
          { id: "br", label: "운반 길", role: "stdio·HTTP", x: C[1], y: R[1], tone: "base" },
          { id: "stdio", label: "stdio", role: "child process", x: C[0], y: R[1] },
          { id: "err", label: "stderr", role: "진단 log", x: C[0], y: R[2] },
          { id: "http", label: "HTTP POST", role: "header·body", x: C[1], y: R[2] },
          { id: "close", label: "stream 닫기", role: "cancel 의사", x: C[1], y: R[3], tone: "accent" },
          { id: "effect", label: "외부 effect", role: "남아 있다", x: C[0], y: R[3], tone: "warn" },
        ],
        edges: [{ from: "req", to: "main" }, { from: "main", to: "br", label: "갈라짐", dashed: true }, { from: "br", to: "stdio" }, { from: "stdio", to: "err" }, { from: "br", to: "http" }, { from: "http", to: "close" }],
        pulses: [{ from: "http", to: "close", kind: "request" }],
        zoom: ZOOM,
        highlight: ["close", "effect"],
      },
      takeaway: "**stream 닫기**는 외부 effect를 되돌리지 않는다",
      narration: "HTTP의 stream 닫기는 그 요청의 취소 신호다. 그러나 이미 생긴 외부 effect는 남아 있고, subscription은 따로 관리하는 긴 channel이다.",
      mentions: ["stream 닫기", "외부 effect", "HTTP"],
    },
  ],
};
