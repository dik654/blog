import type { ShortExplainerSpec, ShortScene, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 장 흐름(3권 6장). 부 그림의 6장 칸 확대이고, 장면은 도입 1 + 글 1 + 넘김 1이다(맨 앞·맨 뒤는 target null).
 * 본문 대응: agent-prompt-cache-and-cost. 숫자는 그 글의 설명용 가정이다.
 * 주인공 ‘모델 입력’은 분홍 원 점. 곁가지 context-window-optimization·claw-api-client는 주 흐름에 넣지 않는다.
 */
const ZOOM = { path: ["3권 에이전트", "창 관리", "앞부분 캐시"], origin: { x: 222, y: 99 } } as const;
const SLOTS = [
  { id: "req", label: "모델 입력", role: "테스트 고쳐 줘", x: C[0], y: R[0] },
  { id: "main", label: "앞부분 캐시", role: "쓰기와 읽기", x: C[1], y: R[0] },
  { id: "out", label: "창 배치", role: "바뀌는 것은 뒤", x: C[1], y: R[1] },
  { id: "next", label: "많은 도구", role: "7장 정의가 늚", x: C[0], y: R[1] },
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

export const CACHE_AND_COST_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-cache-cost",
  tag: "6장 캐시",
  question: "다시 읽는 값을 줄이려면?",
  scenes: ([
    {
      label: "청구서",
      title: "요청 40번의 입력 합계는 출력의 약 106배다",
      subtitle: "5장의 2~41번째 요청을 여기서는 1~40번째로 센다",
      diagram: focus(0, { 0: "첫 입력 2,454" }),
      takeaway: "이 예에서는 **모델 입력**에 지난 기록을 매번 싣는다",
      narration: "첫 턴의 기록 1,500토큰이 이미 쌓였다고 하자. 지시와 도구 정의 954토큰까지 합치면 첫 요청의 입력은 2,454토큰이다. 여기서 40번을 세면 마지막 입력은 60,954토큰이다. 입력 합계 1,268,160토큰은 출력 합계 12,000토큰의 약 106배다.",
      mentions: ["모델 입력"],
    },
    {
      label: "캐시",
      title: "캐시를 쓰면 기본 단가로 약 196,913토큰을 보낸 만큼 든다",
      subtitle: "6.1 · 손익, 수명, 깨짐, 배치",
      diagram: focus(1, { 0: "1,268,160토큰", 1: "환산 약 196,913" }),
      takeaway: "**앞부분 캐시**는 글자가 같은 데까지만 맞는다",
      narration: "40턴 동안 보낸 입력은 모두 1,268,160토큰이다. 앞부분 캐시의 쓰기 단가를 기본의 1.25배, 읽기를 0.1배로 가정한다. 같은 앞부분을 매번 다시 읽으면 비용은 기본 단가로 약 196,913토큰을 보낸 만큼이다. 수명이 지나거나 앞이 바뀌면 다시 써야 한다.",
      mentions: ["앞부분 캐시", "196,913"],
    },
    {
      label: "배치",
      title: "그래서 바뀌지 않는 것을 앞에 놓는다",
      subtitle: "다음 장은 늘어난 도구 정의다",
      diagram: focus(3, { 1: "읽기 0.1배", 2: "바뀌는 것은 뒤" }),
      takeaway: "**창 배치**는 도구 정의, 지시, 기록 순서다",
      narration: "창 배치에서는 거의 안 바뀌는 도구 정의와 지시를 앞에 두고 시각 같은 값은 뒤에 둔다. 그런데 도구가 늘면 앞부분 자체가 커지므로 7장의 많은 도구로 넘어간다.",
      mentions: ["창 배치", "많은 도구", "도구"],
    },
  ] satisfies ShortScene[]).map(withBranches("cache-and-cost")),
};
