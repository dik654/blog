import type { ShortExplainerSpec, ShortScene, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 장 흐름(3권 4장 ‘생각에 계산을 더 쓴다’). 부 그림의 해당 장 칸 확대이고, 장면은 도입 1 + 글 1 + 넘김 1이다(맨 앞·맨 뒤는 target null).
 * 본문 대응: search-based-reasoning-and-test-time-compute. 24 만들기와 8번 예산은 그 글의 예다.
 */
const ZOOM = { path: ["3권 에이전트", "루프 돌리기", "더 생각하기"], origin: { x: 66, y: 173 } } as const;
const SLOTS = [
  { id: "req", label: "수식 문제", role: "24 만들기", x: C[0], y: R[0] },
  { id: "search", label: "더 생각하기", role: "만들고 평가하기", x: C[1], y: R[0] },
  { id: "pick", label: "고른 답", role: "검증 신호가 기준", x: C[1], y: R[1] },
  { id: "next", label: "창 관리", role: "2부 긴 작업", x: C[0], y: R[1] },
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
  const marks = active ? [{ x: 144, y: 218, text: "best-of-N · tree search · 첫 답 수정" }] : undefined;
  return { nodes, edges, marks, pulses: last ? [{ ...last, kind: "request" as const }] : [], zoom: ZOOM, highlight: [SLOTS[active].id] };
}

export const REASONING_WITH_TOOLS_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-reasoning",
  tag: "4장 더 생각하기",
  question: "계산을 어디에 더 쓰나?",
  scenes: ([
    {
      label: "문제",
      title: "4·7·8·8로 24를 만들 생성 기회가 8번이다",
      subtitle: "예산을 어디에 쓸까",
      diagram: focus(0),
      takeaway: "**수식 문제** 하나에 쓸 생성 예산이 정해져 있다",
      narration: "4·7·8·8로 24 만들기라는 수식 문제를 푼다. 모델 출력을 8번 생성할 수 있을 때, 그 예산을 어디에 쓰면 좋을지 따진다.",
      mentions: ["수식 문제", "24 만들기"],
    },
    {
      label: "후보",
      title: "한꺼번에 만들기, 가지치기, 다시 고치기가 있다",
      subtitle: "4.1 · 세 방법과 검증 신호",
      diagram: focus(1, { 0: "생성 8번", 1: "선택·탐색·수정" }),
      takeaway: "**더 생각하기**의 상한은 평가의 믿을 만함이 정한다",
      narration: "더 생각하기는 생성 8번을 답 8개에 모두 써서 뒤에 고르는 best-of-N, 중간식을 평가해 가지를 치는 tree search, 첫 답을 다시 고치는 방법으로 갈린다.",
      mentions: ["더 생각하기", "best-of-N", "tree", "생성 8번"],
    },
    {
      label: "넘김",
      title: "검증 신호가 없으면 다시 고쳐도 나빠질 수 있다",
      subtitle: "1부 끝, 다음은 창 관리",
      diagram: focus(3, { 0: "생성 8번", 1: "선택·탐색·수정", 2: "검증한 답", 3: "2부 긴 작업" }),
      takeaway: "**고른 답**은 무엇으로 검증했는지와 함께 읽는다",
      narration: "컴파일러나 테스트 같은 외부 신호가 있으면 고른 답을 믿을 근거가 생긴다. 호출과 기록이 늘어난 만큼 다음 부의 창 관리가 문제가 된다.",
      mentions: ["고른 답", "창 관리"],
    },
  ] satisfies ShortScene[]).map(withBranches("reasoning-with-tools")),
};
