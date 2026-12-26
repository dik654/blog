import type { ShortExplainerSpec, ShortScene, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 장 흐름(3권 11장). 부 그림의 11장 칸(C0·R1) 확대이고, 장면은 도입 1 + 글 1 + 넘김 1이다(맨 앞·맨 뒤는 target null).
 * 본문 대응: agent-delegation-contracts. 주인공 ‘요청 하나’는 분홍 원 점이고 글의 구체물은 자료 두 개를 읽어 보고서 하나를 만드는 요청이다.
 * 3건·2건·4건은 그 글의 가정이다. 더 읽기·사례 글은 주 흐름에 넣지 않는다.
 */
const ZOOM = { path: ["3권 에이전트", "능력 붙이기", "하위 에이전트"], origin: { x: 66, y: 99 } } as const;
const SLOTS = [
  { id: "req", label: "요청 하나", role: "자료 두 개 조사", x: C[0], y: R[0] },
  { id: "main", label: "하위 에이전트", role: "A와 B에게 맡김", x: C[1], y: R[0] },
  { id: "out", label: "합친 보고", role: "한곳에서 확인", x: C[1], y: R[1] },
  { id: "next", label: "승인·격리", role: "12장 셸", x: C[0], y: R[1] },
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

export const DELEGATION_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-delegation",
  tag: "11장 위임",
  question: "나눈 일을 합치려면?",
  scenes: ([
    {
      label: "조사",
      title: "자료 두 개를 읽어 보고서 하나를 만든다",
      subtitle: "나눠 읽을 수 있는 일",
      diagram: focus(0),
      takeaway: "**요청 하나**의 조사를 둘로 나눌 수 있다",
      narration: "자료 두 개를 읽어 보고서 하나를 만들어 달라는 요청 하나가 왔다. 서로 다른 자료라면 나눠 읽는 편이 빠를 수 있다.",
      mentions: ["요청 하나", "자료 두 개"],
    },
    {
      label: "맡기기",
      title: "판본과 쓸 위치를 정해 A와 B에게 맡긴다",
      subtitle: "11.1 · 책임 나누기와 합치기",
      diagram: focus(1, { 1: "A 3건·B 2건" }),
      takeaway: "**하위 에이전트**마다 입력과 출력의 경계를 준다",
      narration: "하위 에이전트 A는 문서 1에서 문제 3건을, B는 문서 2에서 2건을 찾아 각자의 파일에 낸다(가정). 읽을 판본과 합치는 담당은 미리 정한다.",
      mentions: ["하위 에이전트", "3건", "2건"],
    },
    {
      label: "합치기",
      title: "겹친 1건을 빼면 고유 문제는 4건이다",
      subtitle: "다음 장은 셸의 승인과 격리",
      diagram: focus(3, { 1: "A 3건·B 2건", 2: "3+2−1=4건" }),
      takeaway: "**합친 보고**는 근거를 확인한 4건이다",
      narration: "원문 위치를 확인해 겹친 1건을 빼면 합친 보고에는 3+2−1=4건이 남는다(가정). 같은 제출이 다시 와도 더하지 않는다. 다음 부는 승인·격리를 본다.",
      mentions: ["합친 보고", "4건", "승인·격리"],
    },
  ] satisfies ShortScene[]).map(withBranches("delegation")),
};
