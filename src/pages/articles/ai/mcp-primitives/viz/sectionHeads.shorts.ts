/**
 * 절 머리 그림(본문 대응: #three-primitives, #tool-contract). #overview와 #list-cache는 절 전체를 보이는 Viz를 h2 바로 아래에 둔다.
 */
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

export const KINDS_HEAD_SHORT: ShortExplainerSpec = {
  id: "mcp-kinds",
  tag: "기능 셋",
  question: "누가 먼저 시작하나?",
  scenes: [
    {
      label: "Tool",
      title: "Tool은 model이 호출을 제안한다",
      subtitle: "실행하는 동작",
      diagram: {
        nodes: [
          { id: "model", label: "model", role: "호출을 제안", x: C[0], y: R[0], tone: "accent" },
          { id: "tool", label: "Tool", role: "tickets.create", x: C[1], y: R[0], tone: "accent" },
          { id: "app", label: "application", role: "읽을 때 선택", x: C[0], y: R[1], tone: "muted" },
          { id: "res", label: "Resource", role: "URI로 식별", x: C[1], y: R[1], tone: "muted" },
          { id: "user", label: "사용자", role: "골라서 시작", x: C[0], y: R[2], tone: "muted" },
          { id: "prompt", label: "Prompt", role: "메시지 틀", x: C[1], y: R[2], tone: "muted" },
        ],
        edges: [{ from: "model", to: "tool" }],
        pulses: [{ from: "model", to: "tool", kind: "request" }],
        highlight: ["tool"],
      },
      takeaway: "**Tool**은 계산·조회·변경을 하는 동작이다",
      narration: "model이 tickets.create라는 Tool의 호출을 제안한다. 쓰기 Tool에는 사용자 승인과 server 권한 검사가 필요하다.",
      mentions: ["model", "Tool", "tickets.create"],
    },
    {
      label: "Resource",
      title: "Resource는 주소로 읽는 자료다",
      subtitle: "읽는 쪽이 고른다",
      diagram: {
        nodes: [
          { id: "model", label: "model", role: "호출을 제안", x: C[0], y: R[0], tone: "base" },
          { id: "tool", label: "Tool", role: "tickets.create", x: C[1], y: R[0], tone: "base" },
          { id: "app", label: "application", role: "읽을 때 선택", x: C[0], y: R[1], tone: "accent" },
          { id: "res", label: "Resource", role: "URI로 식별", x: C[1], y: R[1], tone: "accent" },
          { id: "user", label: "사용자", role: "골라서 시작", x: C[0], y: R[2], tone: "muted" },
          { id: "prompt", label: "Prompt", role: "메시지 틀", x: C[1], y: R[2], tone: "muted" },
        ],
        edges: [{ from: "model", to: "tool" }, { from: "app", to: "res" }],
        pulses: [{ from: "app", to: "res", kind: "request" }],
        highlight: ["res"],
      },
      takeaway: "**Resource**는 URI로 읽거나 구독하는 context다",
      narration: "application이 URI로 Resource를 골라 읽는다. 주소가 있다고 내용의 신뢰성이나 접근 권한이 보장되지는 않는다.",
      mentions: ["application", "Resource", "URI"],
    },
    {
      label: "Prompt",
      title: "Prompt는 사용자가 고르는 틀이다",
      subtitle: "강제 명령이 아니다",
      diagram: {
        nodes: [
          { id: "model", label: "model", role: "호출을 제안", x: C[0], y: R[0], tone: "base" },
          { id: "tool", label: "Tool", role: "tickets.create", x: C[1], y: R[0], tone: "base" },
          { id: "app", label: "application", role: "읽을 때 선택", x: C[0], y: R[1], tone: "base" },
          { id: "res", label: "Resource", role: "URI로 식별", x: C[1], y: R[1], tone: "base" },
          { id: "user", label: "사용자", role: "골라서 시작", x: C[0], y: R[2], tone: "accent" },
          { id: "prompt", label: "Prompt", role: "메시지 틀", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "model", to: "tool" }, { from: "app", to: "res" }, { from: "user", to: "prompt" }],
        pulses: [{ from: "user", to: "prompt", kind: "request" }],
        highlight: ["prompt"],
      },
      takeaway: "**Prompt**는 재사용하는 메시지 틀이다",
      narration: "사용자가 Prompt를 골라 시작한다. Prompt는 system policy도 강제 실행 command도 아니다.",
      mentions: ["사용자", "Prompt", "메시지 틀"],
    },
  ],
};

export const RESULT_HEAD_SHORT: ShortExplainerSpec = {
  id: "mcp-result",
  tag: "입력과 결과",
  question: "호출은 어떻게 끝나나?",
  scenes: [
    {
      label: "검사",
      title: "호출 전에 인자의 형태를 본다",
      subtitle: "권한 검사가 아니다",
      diagram: {
        nodes: [
          { id: "call", label: "tickets.create", role: "인자 셋", x: C[0], y: R[0], tone: "accent" },
          { id: "schema", label: "inputSchema", role: "형태 검사", x: C[1], y: R[0], tone: "accent" },
          { id: "ok", label: "성공", role: "ticketId 반환", x: C[1], y: R[1], tone: "muted" },
          { id: "terr", label: "tool error", role: "고칠 업무 오류", x: C[0], y: R[1], tone: "muted" },
        ],
        edges: [{ from: "call", to: "schema" }],
        pulses: [{ from: "call", to: "schema", kind: "payload" }],
        highlight: ["schema"],
      },
      takeaway: "**inputSchema**는 JSON 형태만 판정한다",
      narration: "tickets.create의 인자 셋을 inputSchema가 검사한다. 통과해도 생성 권한이나 내용의 사실성은 증명되지 않는다.",
      mentions: ["tickets.create", "inputSchema", "인자 셋"],
    },
    {
      label: "성공",
      title: "성공한 결과는 정해 둔 구조를 따른다",
      subtitle: "complete · success",
      diagram: {
        nodes: [
          { id: "call", label: "tickets.create", role: "인자 셋", x: C[0], y: R[0], tone: "base" },
          { id: "schema", label: "inputSchema", role: "형태 검사", x: C[1], y: R[0], tone: "base" },
          { id: "ok", label: "성공", role: "ticketId 반환", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "call", to: "schema" }, { from: "schema", to: "ok" }],
        pulses: [{ from: "schema", to: "ok", kind: "payload" }],
        highlight: ["ok"],
      },
      takeaway: "**성공** 결과도 사실이라는 보장은 없다",
      narration: "호출이 끝나고 결과가 outputSchema를 만족하면 성공이다. 이때 ticketId 반환과 함께 status와 createdAt도 담긴다.",
      mentions: ["성공", "ticketId 반환"],
    },
    {
      label: "업무 오류",
      title: "실행했지만 고쳐야 할 오류가 있다",
      subtitle: "complete · tool error",
      diagram: {
        nodes: [
          { id: "call", label: "tickets.create", role: "인자 셋", x: C[0], y: R[0], tone: "base" },
          { id: "schema", label: "inputSchema", role: "형태 검사", x: C[1], y: R[0], tone: "base" },
          { id: "ok", label: "성공", role: "ticketId 반환", x: C[1], y: R[1], tone: "base" },
          { id: "terr", label: "tool error", role: "고칠 업무 오류", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "call", to: "schema" }, { from: "schema", to: "ok" }, { from: "call", to: "terr" }],
        pulses: [{ from: "call", to: "terr", kind: "payload" }],
        highlight: ["terr"],
      },
      takeaway: "**tool error**는 model이 고칠 수 있는 업무 오류다",
      narration: "허용되지 않은 project나 잘못된 severity는 tool error로 설명한다. 권한 실패를 단순한 검증 문구로 숨기지는 않는다.",
      mentions: ["tool error", "업무 오류"],
    },
    {
      label: "남은 둘",
      title: "더 물어야 하거나 해석조차 못 한다",
      subtitle: "네 상태의 나머지",
      diagram: {
        nodes: [
          { id: "call", label: "tickets.create", role: "인자 셋", x: C[0], y: R[0], tone: "base" },
          { id: "schema", label: "inputSchema", role: "형태 검사", x: C[1], y: R[0], tone: "base" },
          { id: "ok", label: "성공", role: "ticketId 반환", x: C[1], y: R[1], tone: "base" },
          { id: "terr", label: "tool error", role: "고칠 업무 오류", x: C[0], y: R[1], tone: "base" },
          { id: "need", label: "input required", role: "추가 입력 필요", x: C[0], y: R[2], tone: "accent" },
          { id: "perr", label: "protocol error", role: "해석 불가", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "call", to: "schema" }, { from: "schema", to: "ok" }, { from: "call", to: "terr" }],
        highlight: ["need", "perr"],
      },
      takeaway: "**protocol error**는 검색 결과 0건과 다르다",
      narration: "input required는 추가 입력이 필요해 멈춘 상태다. protocol error는 없는 method나 깨진 JSON처럼 메시지를 해석할 수 없는 경우다.",
      mentions: ["input required", "protocol error", "추가 입력"],
    },
  ],
};
