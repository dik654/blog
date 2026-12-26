import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 3권 3부 ‘능력을 붙인다’ 흐름. 권 그림의 3부 칸(C0·R1)의 확대다: zoom.origin이 그 상자 가운데(66, 99)다.
 * 본문 대응: 3부의 세 장(mcp → skills → delegation), 장마다 본문 글 하나.
 * 주인공 ‘요청 하나’는 분홍 원 점. 세 장의 글은 서로 다른 예(장애 티켓, 실패한 CI, 자료 두 개)를 써서 그 예를 역할 문구로 둔다.
 */
const ZOOM = { path: ["3권 에이전트", "능력 붙이기"], origin: { x: 66, y: 99 } } as const;
const SLOTS = [
  { id: "req", label: "요청 하나", role: "할 일이 넓어짐", x: C[0], y: R[0] },
  { id: "c9", label: "MCP 연결", role: "남의 도구", x: C[1], y: R[0] },
  { id: "c10", label: "절차 꾸러미", role: "Skill과 플러그인", x: C[1], y: R[1] },
  { id: "c11", label: "하위 에이전트", role: "일을 나눠 맡김", x: C[0], y: R[1] },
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

export const AGENTS_CAPABILITIES_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-agents-cap",
  tag: "3부 능력",
  question: "능력은 어떻게 붙이나?",
  scenes: [
    {
      label: "요청",
      title: "손에 쥔 도구만으로 안 되는 일이 온다",
      subtitle: "부의 흐름: 연결·절차·위임",
      diagram: focus(0),
      takeaway: "**요청 하나**에 필요한 능력을 밖에서 붙인다",
      narration: "요청 하나가 손에 쥔 도구 밖의 일을 요구한다. 3부는 남의 도구를 연결하고, 절차를 꾸러미로 건네고, 일을 나눠 맡기는 순서로 간다.",
      mentions: ["요청 하나"],
    },
    {
      label: "9장",
      title: "남이 만든 도구를 같은 규약으로 붙인다",
      subtitle: "다음 층에서 확대: 9장의 글",
      diagram: focus(1, { 0: "티켓 등록해 줘" }),
      takeaway: "**MCP 연결**은 메시지 형식을 맞출 뿐 권한은 따로다",
      narration: "9장에서 요청 하나는 장애 티켓을 등록해 달라는 말이다. MCP 연결은 요청과 응답의 형식을 맞추지만 승인과 권한까지 대신 정하지는 않는다.",
      mentions: ["요청 하나", "MCP 연결"],
    },
    {
      label: "10장",
      title: "일하는 순서를 폴더 하나에 담아 건넨다",
      subtitle: "다음 층에서 확대: 10장의 글",
      diagram: focus(2, { 0: "CI 고쳐 줘" }),
      takeaway: "**절차 꾸러미**는 필요한 때 펼치는 작업 지식이다",
      narration: "10장에서는 실패한 CI를 고치는 순서를 절차 꾸러미로 만든다. 짧은 설명으로 고른 뒤에야 전체 지침을 읽으며, 새 권한이 생기지는 않는다.",
      mentions: ["절차 꾸러미", "CI"],
    },
    {
      label: "11장",
      title: "일을 나눠 맡기고 결과를 한곳에서 합친다",
      subtitle: "다음 층에서 확대: 11장의 글",
      diagram: focus(3, { 0: "자료 두 개 조사" }),
      takeaway: "**하위 에이전트**의 결과는 확인한 뒤에 합친다",
      narration: "11장에서는 자료 두 개를 작업자 둘이 나눠 읽는다. 하위 에이전트에게 입력 판본과 쓸 위치를 정해 주고, 돌아온 제출물은 확인해서 합친다.",
      mentions: ["하위 에이전트", "자료 두 개"],
    },
  ],
};
