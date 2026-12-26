// 장면 1 overview, 장면 2 authorization, 장면 3 retry-receipt, 장면 4 release
/**
 * 글 머리 큰 그림: ai/mcp-server-operations(3권 9장의 더 읽기 글). 장 흐름(chapter-mcp)의 "MCP 연결" 칸(C1·R0)에서 갈라지는 글이라 zoom.origin이 그 칸 가운데(222, 25)다.
 * 주인공 "요청 하나"(속이 빈 분홍 원)는 장 그림과 같은 C0·R0에 있다. 티켓 생성 제안이 확인 → 영수증 → 배포 검사를 지나는 모습을 더한다.
 */
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["3권 에이전트", "MCP 연결", "갈라짐"], origin: { x: 222, y: 25 } } as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-mcp-ops",
  tag: "9장 갈라짐 · 운영",
  question: "언제 실행해도 되나?",
  scenes: [
    {
      label: "제안",
      title: "model의 호출은 아직 실행 후보다",
      subtitle: "1절 · 제안과 실행 사이",
      diagram: {
        nodes: [
          { id: "req", label: "요청 하나", role: "티켓 등록해 줘", x: C[0], y: R[0] },
          { id: "main", label: "MCP 연결", role: "9장의 본 흐름", x: C[1], y: R[0] },
          { id: "br", label: "서버 운영", role: "제안→실행", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "req", to: "main" }, { from: "main", to: "br", label: "갈라짐", dashed: true }],
        pulses: [{ from: "main", to: "br", kind: "request" }],
        marks: [{ x: 222, y: 186, text: "timeout ≠ 미실행", tone: "muted", anchor: "middle" }],
        zoom: ZOOM,
        highlight: ["br"],
      },
      takeaway: "**서버 운영**은 제안을 실행으로 넘기는 일이다",
      narration: "요청 하나가 MCP 연결에서 갈라져 서버 운영으로 간다. model의 tool call은 실행 후보이고 timeout은 실행되지 않았다는 증거가 아니다.",
      mentions: ["요청 하나", "MCP 연결", "서버 운영", "timeout"],
    },
    {
      label: "확인",
      title: "effect 전에 네 번 따로 판단한다",
      subtitle: "2절 · 목록에 보여도 다시",
      diagram: {
        nodes: [
          { id: "req", label: "요청 하나", role: "티켓 등록해 줘", x: C[0], y: R[0] },
          { id: "main", label: "MCP 연결", role: "9장의 본 흐름", x: C[1], y: R[0] },
          { id: "br", label: "서버 운영", role: "제안→실행", x: C[1], y: R[1], tone: "base" },
          { id: "gate", label: "실행 전 확인", role: "네 번 판단", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "req", to: "main" }, { from: "main", to: "br", label: "갈라짐", dashed: true }, { from: "br", to: "gate" }],
        pulses: [{ from: "br", to: "gate", kind: "request" }],
        marks: [{ x: 222, y: 186, text: "발견·제안", tone: "muted", anchor: "middle" }, { x: 222, y: 208, text: "승인·서버 권한", tone: "muted", anchor: "middle" }],
        zoom: ZOOM,
        highlight: ["gate"],
      },
      takeaway: "**실행 전 확인**의 끝은 server의 권한 검사다",
      narration: "실행 전 확인은 네 번 판단이다. 도구 발견, model의 제안, 사용자 승인, 그리고 server가 token과 resource 권한을 다시 보는 서버 권한 검사다.",
      mentions: ["실행 전 확인", "네 번 판단", "승인", "서버 권한"],
    },
    {
      label: "영수증",
      title: "응답이 사라지면 영수증부터 찾는다",
      subtitle: "3절 · 다시 만들지 않기",
      diagram: {
        nodes: [
          { id: "req", label: "요청 하나", role: "티켓 등록해 줘", x: C[0], y: R[0] },
          { id: "main", label: "MCP 연결", role: "9장의 본 흐름", x: C[1], y: R[0] },
          { id: "br", label: "서버 운영", role: "제안→실행", x: C[1], y: R[1], tone: "base" },
          { id: "gate", label: "실행 전 확인", role: "네 번 판단", x: C[0], y: R[1] },
          { id: "receipt", label: "영수증", role: "ticketId=91", x: C[0], y: R[2], tone: "store" },
          { id: "retry", label: "재시도", role: "같은 작업 ID", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "req", to: "main" }, { from: "main", to: "br", label: "갈라짐", dashed: true }, { from: "br", to: "gate" }, { from: "gate", to: "receipt" }, { from: "retry", to: "receipt" }],
        pulses: [{ from: "retry", to: "receipt", kind: "request" }],
        zoom: ZOOM,
        highlight: ["receipt", "retry"],
      },
      takeaway: "**재시도**는 같은 작업 ID로 **영수증**을 먼저 조회한다",
      narration: "응답을 못 받아도 ticket은 이미 생겼을 수 있다. 재시도는 같은 작업 ID를 보내고 server는 영수증의 ticketId=91을 돌려줘 effect를 늘리지 않는다.",
      mentions: ["재시도", "영수증", "같은 작업 ID", "ticketId=91"],
    },
    {
      label: "배포",
      title: "버전을 고정하고 실패를 일부러 넣는다",
      subtitle: "4절 · 배포 전 시험",
      diagram: {
        nodes: [
          { id: "req", label: "요청 하나", role: "티켓 등록해 줘", x: C[0], y: R[0] },
          { id: "main", label: "MCP 연결", role: "9장의 본 흐름", x: C[1], y: R[0] },
          { id: "br", label: "서버 운영", role: "제안→실행", x: C[1], y: R[1], tone: "base" },
          { id: "gate", label: "실행 전 확인", role: "네 번 판단", x: C[0], y: R[1] },
          { id: "receipt", label: "영수증", role: "ticketId=91", x: C[0], y: R[2] },
          { id: "retry", label: "재시도", role: "같은 작업 ID", x: C[1], y: R[2] },
          { id: "pin", label: "버전 고정", role: "revision 기록", x: C[0], y: R[3], tone: "accent" },
          { id: "fail", label: "실패 주입", role: "timeout·중복", x: C[1], y: R[3], tone: "warn" },
        ],
        edges: [{ from: "req", to: "main" }, { from: "main", to: "br", label: "갈라짐", dashed: true }, { from: "br", to: "gate" }, { from: "gate", to: "receipt" }, { from: "retry", to: "receipt" }, { from: "pin", to: "fail" }],
        pulses: [{ from: "pin", to: "fail", kind: "request" }],
        zoom: ZOOM,
        highlight: ["pin", "fail"],
      },
      takeaway: "**실패 주입**으로 중복 effect가 0인지 확인한다",
      narration: "배포 전에 버전 고정으로 protocol·SDK·server·schema의 revision을 적는다. 그리고 실패 주입으로 timeout과 중복 재시도를 넣어 중복 effect가 0인지 본다.",
      mentions: ["버전 고정", "revision", "실패 주입", "timeout"],
    },
  ],
};
