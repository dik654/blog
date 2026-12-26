import type { ShortExplainerSpec, ShortScene, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 장 흐름(3권 10장). 부 그림의 10장 칸(C1·R1) 확대이고, 장면은 도입 1 + 글 1 + 넘김 1이다(맨 앞·맨 뒤는 target null).
 * 본문 대응: skills-anatomy. 주인공 ‘요청 하나’는 분홍 원 점이고 글의 구체물은 실패한 CI를 고치는 요청(gh-fix-ci)이다.
 * 더 읽기·사례 글은 주 흐름에 넣지 않는다.
 */
const ZOOM = { path: ["3권 에이전트", "능력 붙이기", "절차 꾸러미"], origin: { x: 222, y: 99 } } as const;
const SLOTS = [
  { id: "req", label: "요청 하나", role: "CI 고쳐 줘", x: C[0], y: R[0] },
  { id: "main", label: "절차 꾸러미", role: "고를 설명만", x: C[1], y: R[0] },
  { id: "out", label: "검증 결과", role: "검사와 변경", x: C[1], y: R[1] },
  { id: "next", label: "하위 에이전트", role: "11장 위임", x: C[0], y: R[1] },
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

export const SKILLS_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-skills",
  tag: "10장 Skill",
  question: "절차는 어떻게 건네나?",
  scenes: ([
    {
      label: "CI",
      title: "실패한 CI를 고치고 검증해 달라고 한다",
      subtitle: "절차가 필요한 요청",
      diagram: focus(0),
      takeaway: "**요청 하나**에 도구 말고 일하는 순서도 필요하다",
      narration: "PR에서 실패한 CI를 고치고 검증 결과를 보고해 달라는 요청 하나가 왔다. 도구가 있어도 어떤 순서로 쓸지는 따로 알려 줘야 한다.",
      mentions: ["요청 하나", "CI"],
    },
    {
      label: "펼치기",
      title: "설명으로 고른 뒤에 전체 지침을 읽는다",
      subtitle: "10.1 · 선택에서 실행까지",
      diagram: focus(1, { 1: "SKILL.md 읽기" }),
      takeaway: "**절차 꾸러미**는 필요한 만큼만 창에 펼친다",
      narration: "처음에는 이름과 설명, 경로만 후보로 보인다. gh-fix-ci라는 절차 꾸러미를 고른 다음에야 SKILL.md 전체와 필요한 자료를 읽는다.",
      mentions: ["절차 꾸러미", "SKILL.md"],
    },
    {
      label: "검증",
      title: "지침을 읽어도 권한은 늘지 않는다",
      subtitle: "다음 장은 위임",
      diagram: focus(3, { 1: "권한은 그대로", 2: "재검사 통과" }),
      takeaway: "**검증 결과**가 기준을 넘어야 작업이 끝난다",
      narration: "꾸러미는 순서를 줄 뿐이고 권한은 실행 환경이 판정한다. 실패한 검사의 재검사 통과와 바뀐 파일, 남은 위험이 검증 결과다. 다음 장은 하위 에이전트다.",
      mentions: ["검증 결과", "권한", "하위 에이전트"],
    },
  ] satisfies ShortScene[]).map(withBranches("skills")),
};
