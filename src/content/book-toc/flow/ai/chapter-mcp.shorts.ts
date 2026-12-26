import type { ShortExplainerSpec, ShortScene, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 장 흐름(3권 9장). 부 그림의 9장 칸(C1·R0) 확대이고, 장면은 도입 1 + 글 1 + 넘김 1이다(맨 앞·맨 뒤는 target null).
 * 본문 대응: mcp-protocol. 주인공 ‘요청 하나’는 분홍 원 점이고 글의 구체물은 장애 티켓 등록 요청이다.
 * Host 3개·service 4개의 12종과 7종은 글의 단순화한 셈이다. 더 읽기·사례 글은 주 흐름에 넣지 않는다.
 */
const ZOOM = { path: ["3권 에이전트", "능력 붙이기", "MCP 연결"], origin: { x: 222, y: 25 } } as const;
const SLOTS = [
  { id: "req", label: "요청 하나", role: "티켓 등록해 줘", x: C[0], y: R[0] },
  { id: "main", label: "MCP 연결", role: "공통 메시지", x: C[1], y: R[0] },
  { id: "out", label: "서버 결과", role: "티켓 도구 응답", x: C[1], y: R[1] },
  { id: "next", label: "절차 꾸러미", role: "10장 Skill", x: C[0], y: R[1] },
] as const;

/** active번째 칸을 켠다(0은 출발점). 지나온 칸은 base, 남은 칸은 muted이고 선은 켜진 칸까지만 잇는다. roles는 이 장면에서 바뀌는 칸의 말이다. */
function focus(active: number, roles: Partial<Record<number, string>> = {}) {
  const nodes = SLOTS.map((slot, i): ShortNode => ({
    ...slot,
    role: roles[i] ?? slot.role,
    tone: i === active ? "accent" : i < active ? "base" : "muted",
  }));
  const edges = SLOTS.slice(1, active + 1).map((slot, i) => ({ from: SLOTS[i].id, to: slot.id }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: last ? [{ ...last, kind: "request" as const }] : [], zoom: ZOOM, highlight: [SLOTS[active].id] };
}

export const MCP_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-mcp",
  tag: "9장 MCP",
  question: "남의 도구를 붙이려면?",
  scenes: ([
    {
      label: "티켓",
      title: "장애 티켓 도구는 남이 만든 서버에 있다",
      subtitle: "붙일 때 오가는 것",
      diagram: focus(0),
      takeaway: "**요청 하나**가 모델 밖의 티켓 기능을 찾는다",
      narration: "결제 오류를 장애 티켓으로 등록해 달라는 요청 하나가 왔다. 티켓을 만드는 기능은 남이 만든 서버에 있다.",
      mentions: ["요청 하나", "티켓"],
    },
    {
      label: "연결",
      title: "요청마다 해석 정보를 싣고 서버로 간다",
      subtitle: "9.1 · 역할 셋과 요청의 모양",
      diagram: focus(1, { 1: "12종 → 7종" }),
      takeaway: "**MCP 연결**은 반복되는 연결 형식을 줄인다",
      narration: "Host 3개와 서비스 4개를 따로 이으면 12종이지만 MCP 연결로 맞추면 단순한 셈에서 7종이다. 요청마다 버전과 클라이언트 정보, 지원 기능을 함께 싣는다.",
      mentions: ["MCP 연결", "12종", "7종"],
    },
    {
      label: "결과",
      title: "형식이 통해도 실행 권한은 따로 판정한다",
      subtitle: "다음 장은 절차 꾸러미",
      diagram: focus(3, { 1: "12종 → 7종", 2: "권한은 따로" }),
      takeaway: "**서버 결과**를 받아도 승인과 격리는 내 몫이 남는다",
      narration: "티켓 서버가 서버 결과를 돌려준다. 메시지를 해석할 수 있다고 권한이 생기지는 않아 승인과 격리는 host와 server가 따로 판정한다. 다음 장은 절차 꾸러미다.",
      mentions: ["서버 결과", "권한", "절차 꾸러미"],
    },
  ] satisfies ShortScene[]).map(withBranches("mcp")),
};
