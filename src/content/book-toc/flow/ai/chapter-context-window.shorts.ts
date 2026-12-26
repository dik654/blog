import type { ShortExplainerSpec, ShortScene, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 장 흐름(3권 5장). 부 그림의 5장 칸 확대이고, 장면은 도입 1 + 글 1 + 넘김 1이다(맨 앞·맨 뒤는 target null).
 * 본문 대응: context-engineering. 숫자는 그 글의 설명용 가정이다.
 * 주인공 ‘요청 하나’는 분홍 원 점. 곁가지 claw-compaction은 주 흐름에 넣지 않는다.
 */
const ZOOM = { path: ["3권 에이전트", "창 관리", "차오른 창"], origin: { x: 222, y: 25 } } as const;
const SLOTS = [
  { id: "req", label: "요청 하나", role: "테스트 고쳐 줘", x: C[0], y: R[0] },
  { id: "main", label: "차오른 창", role: "지우기와 요약", x: C[1], y: R[0] },
  { id: "out", label: "덜어 낸 창", role: "다음 입력", x: C[1], y: R[1] },
  { id: "next", label: "앞부분 캐시", role: "6장 값 줄이기", x: C[0], y: R[1] },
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

export const CONTEXT_WINDOW_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-context-win",
  tag: "5장 창",
  question: "창에서 무엇부터 덜까?",
  scenes: ([
    {
      label: "40턴",
      title: "40턴 뒤 요청 하나가 6만 토큰이 된다",
      subtitle: "창은 매번 통째로 간다",
      diagram: focus(0, { 0: "40턴 작업" }),
      takeaway: "**요청 하나**에 40턴의 기록이 실린다",
      narration: "실패한 테스트 고치기가 40턴을 넘겼다. 다음 요청 하나에는 지시와 도구 정의, 지난 출력과 도구 결과가 모두 실린다.",
      mentions: ["요청 하나", "40턴"],
    },
    {
      label: "덜기",
      title: "창 60,954토큰 중 48,000이 도구 결과다",
      subtitle: "5.1 · 지우기·요약·식별자·큰 창",
      diagram: focus(1, { 0: "도구 결과 쌓임", 1: "60,954 토큰" }),
      takeaway: "**차오른 창**은 도구 결과의 내용부터 덜어 낸다",
      narration: "차오른 창은 60,954토큰이고 그중 48,000이 도구 결과다. 오래된 결과 지우기에서 시작해 요약, 식별자, 다른 창에 맡기기를 비교한다.",
      mentions: ["차오른 창", "60,954", "도구 결과"],
    },
    {
      label: "남긴 창",
      title: "오래된 결과를 지우면 17,294토큰이 남는다",
      subtitle: "다음 장은 다시 보내는 값이다",
      diagram: focus(3, { 1: "오래된 결과 지움", 2: "17,294 토큰" }),
      takeaway: "**덜어 낸 창**도 다음 턴에 다시 보낸다",
      narration: "최근 결과 3개를 남기고 지우면 덜어 낸 창은 17,294토큰이다. 이 창도 매 턴 다시 가므로 6장은 앞부분 캐시로 값을 줄인다.",
      mentions: ["덜어 낸 창", "17,294", "앞부분 캐시"],
    },
  ] satisfies ShortScene[]).map(withBranches("context-window")),
};
