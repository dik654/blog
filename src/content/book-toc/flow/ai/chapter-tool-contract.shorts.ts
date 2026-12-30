import type { ShortExplainerSpec, ShortScene, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 장 흐름(3권 2장 ‘도구를 정의하고 부르는 계약’). 부 그림의 해당 장 칸 확대이고, 장면은 도입 1 + 글 1 + 넘김 1이다(맨 앞·맨 뒤는 target null).
 * 본문 대응: tool-calling-lifecycle-and-costs. 요청 6번, token 값은 그 글의 가정 사례다.
 */
const ZOOM = { path: ["3권 에이전트", "루프 돌리기", "도구 계약"], origin: { x: 222, y: 99 } } as const;
const SLOTS = [
  { id: "req", label: "요청 하나", role: "테스트 고쳐 줘", x: C[0], y: R[0] },
  { id: "contract", label: "도구 계약", role: "정의와 검사 자리", x: C[1], y: R[0] },
  { id: "pass", label: "통과한 답", role: "테스트 재실행", x: C[1], y: R[1] },
  { id: "next", label: "루프 경계", role: "3장 고정과 선택", x: C[0], y: R[1] },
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

export const TOOL_CONTRACT_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-tool-contract",
  tag: "2장 도구 계약",
  question: "틀린 호출은 어디서 잡나?",
  scenes: ([
    {
      label: "도구 넷",
      title: "같은 말의 요청, 도구는 넷으로",
      subtitle: "틀린 호출이 나온다",
      diagram: focus(0, { 0: "도구 넷" }),
      takeaway: "**요청 하나**에 이제 도구 넷이 함께 실린다",
      narration: "1장과 같은 말의 요청 하나를 별도 가정 사례에서 파일 읽기, 고치기, 테스트 실행, 코드 검색의 도구 넷으로 다시 푼다. 그러자 인자 누락, 엉뚱한 도구, 틀린 값이 나온다.",
      mentions: ["요청 하나", "도구 넷"],
    },
    {
      label: "계약",
      title: "모양, 선택, 값은 서로 다른 자리에서 잡는다",
      subtitle: "2.1 · 정의에서 입력 비용까지",
      diagram: focus(1, { 0: "응답 6번", 1: "스키마·설명·실행" }),
      takeaway: "**도구 계약**은 틀린 것의 종류마다 잡는 자리를 둔다",
      narration: "도구 계약에서 호출의 모양은 스키마와 strict가, 도구 선택은 설명이, 틀린 값은 실행 중의 오류 결과가 맡는다. 이 예에서 응답 6번을 받으려고 보낸 요청마다 도구 정의 600토큰과 안내 354토큰이 든다. 합계는 5,724토큰이다.",
      mentions: ["도구 계약", "응답 6번", "스키마", "설명"],
    },
    {
      label: "넘김",
      title: "경로를 고쳐 다시 부르고 테스트가 통과한다",
      subtitle: "다음 장은 루프의 경계",
      diagram: focus(3, { 0: "응답 6번", 1: "스키마·설명·실행", 2: "src/cart.py" }),
      takeaway: "**통과한 답**까지 왔다면 다음은 어디까지 맡길지다",
      narration: "cart.py를 찾을 수 없다는 오류가 돌아온다. 경로를 src/cart.py로 바로잡아 파일을 수정하고 테스트를 다시 돌린 뒤 통과한 답을 낸다. 다음 루프 경계 장은 순서를 어디까지 모델에 맡길지 묻는다.",
      mentions: ["통과한 답", "루프 경계"],
    },
  ] satisfies ShortScene[]).map(withBranches("tool-contract")),
};
