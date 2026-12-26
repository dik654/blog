import type { ShortExplainerSpec, ShortScene, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 장 흐름(3권 1장 ‘도구 하나 붙인 루프를 돌려 본다’). 부 그림의 해당 장 칸 확대이고, 장면은 도입 1 + 글 1 + 넘김 1이다(맨 앞·맨 뒤는 target null).
 * 본문 대응: agent-loop-foundations. 토큰 수와 상한은 그 글의 설명용 가정이다.
 */
const ZOOM = { path: ["3권 에이전트", "루프 돌리기", "도구 루프"], origin: { x: 222, y: 25 } } as const;
const SLOTS = [
  { id: "req", label: "요청 하나", role: "테스트 고쳐 줘", x: C[0], y: R[0] },
  { id: "loop", label: "도구 루프", role: "도구 run_tests", x: C[1], y: R[0] },
  { id: "end", label: "최종 답", role: "도구 요청 없음", x: C[1], y: R[1] },
  { id: "next", label: "도구 계약", role: "2장 도구 넷", x: C[0], y: R[1] },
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

export const AGENT_LOOP_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-agent-loop",
  tag: "1장 도구 루프",
  question: "모델은 어떻게 끝까지 하나?",
  scenes: ([
    {
      label: "요청",
      title: "테스트 12개 중 1개가 실패한다",
      subtitle: "한 번의 호출로는 모른다",
      diagram: focus(0),
      takeaway: "**요청 하나**에 도구 하나를 붙여 보낸다",
      narration: "실패한 테스트를 고쳐 달라는 요청 하나를 보낸다. 도구 없이 한 번 부르면 일반론만 돌아오므로 테스트를 돌리는 run_tests를 쥐여 준다.",
      mentions: ["요청 하나", "run_tests"],
    },
    {
      label: "루프",
      title: "도구 요청, 실행, 결과 붙이기를 되풀이한다",
      subtitle: "1.1 · 멈추는 이유와 상한까지",
      diagram: focus(1, { 0: "기록이 쌓임", 1: "호출 4번, 실행 3번" }),
      takeaway: "**도구 루프**는 내 코드가 돌리고 상한도 내 코드가 건다",
      narration: "모델은 도구를 불러 달라고 요청하고 내 코드가 실행해 결과를 붙인다. 이 도구 루프에서 호출 4번, 실행 3번이 일어나고 입력은 500에서 1,440토큰까지 커진다(가정).",
      mentions: ["도구 루프", "호출 4번", "실행 3번"],
    },
    {
      label: "끝",
      title: "도구 요청 없는 답이 와도 고쳐진 것은 아니다",
      subtitle: "다음 장에서 편집 도구를 더한다",
      diagram: focus(3, { 1: "호출 4번, 실행 3번", 2: "수정 제안 글", 3: "2장 도구 넷" }),
      takeaway: "**최종 답**은 제안일 뿐이라 검증은 내 코드 몫이다",
      narration: "네 번째 호출은 도구를 부르지 않고 고칠 방법을 글로 답한다. 편집 도구가 없어 최종 답 뒤에도 파일은 그대로다. 다음 도구 계약 장에서는 도구가 넷이 된다.",
      mentions: ["최종 답", "도구 계약"],
    },
  ] satisfies ShortScene[]).map(withBranches("agent-loop")),
};
