import type { ShortExplainerSpec, ShortScene, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 장 흐름(3권 16장). 부 그림의 16장 칸(C0·R1) 확대이고, 장면은 도입 1 + 글 1 + 넘김 1이다(맨 앞·맨 뒤는 target null).
 * 본문 대응: agent-failure-modes-and-recovery. 주인공 ‘요청 하나’는 분홍 원 점이고 글의 구체물은 주문 42의 10,000원 청구(키 pay-42)다.
 * 청구 사례는 그 글의 가정이다. 16장은 3권의 마지막 장이라 넘김 칸은 다음 장이 아니라 두 가지 끝(재시도·인계)이다.
 */
const ZOOM = { path: ["3권 에이전트", "오래 돌리기", "실패 복구"], origin: { x: 66, y: 99 } } as const;
const SLOTS = [
  { id: "req", label: "요청 하나", role: "10,000원 청구", x: C[0], y: R[0] },
  { id: "main", label: "실패 복구", role: "실제 결과 확인", x: C[1], y: R[0] },
  { id: "out", label: "같은 키 재시도", role: "보장 있을 때", x: C[1], y: R[1] },
  { id: "next", label: "담당자 인계", role: "확인 못 하면", x: C[0], y: R[1] },
] as const;

/** active번째 칸을 켠다(0은 출발점). 지나온 칸은 base, 남은 칸은 muted이고 선은 켜진 칸까지만 잇는다. roles는 이 장면에서 바뀌는 칸의 말이다. */
function focus(active: number, roles: Partial<Record<number, string>> = {}) {
  const nodes = SLOTS.map((slot, i): ShortNode => ({
    ...slot,
    role: roles[i] ?? slot.role,
    tone: i === active ? "accent" : i < active ? "base" : "muted",
  }));
  // 재시도와 인계는 차례가 아니라 둘 중 하나라서, 그 사이는 화살표 없는 점선으로 잇고 점은 재시도 쪽에서 멈춘다.
  const edges = SLOTS.slice(1, active + 1).map((slot, i) => ({ from: SLOTS[i].id, to: slot.id, ...(slot.id === "next" ? { dashed: true, dir: "none" as const } : {}) }));
  const last = edges.filter((edge) => edge.to !== "next").at(-1);
  return { nodes, edges, pulses: last ? [{ from: last.from, to: last.to, kind: "request" as const }] : [], zoom: ZOOM, highlight: [SLOTS[active].id] };
}

export const FAILURE_MODES_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-failure",
  tag: "16장 복구",
  question: "다시 실행해도 되나?",
  scenes: ([
    {
      label: "끊김",
      title: "청구 뒤 응답이 돌아오지 않았다",
      subtitle: "주문 42 · 결과 미확인",
      diagram: focus(0, { 0: "주문 42 10,000원" }),
      takeaway: "**요청 하나**의 실행 여부를 아직 모른다",
      narration: "주문 42에 10,000원을 청구하는 요청 하나를 보냈는데 응답이 끊겼다(가정). 응답이 없다고 실행이 없었던 것은 아니다.",
      mentions: ["요청 하나", "10,000원", "주문 42"],
    },
    {
      label: "확인",
      title: "원인을 가르고 실제 상태부터 조회한다",
      subtitle: "16.1 · 실패와 복구",
      diagram: focus(1, { 1: "pay-42 조회" }),
      takeaway: "**실패 복구**는 미확인을 실패로 바꾸지 않는다",
      narration: "실패 복구는 목표를 벗어난 경우와 통신만 끊긴 경우를 먼저 가른다. 청구는 같은 식별자 pay-42로 실제 결과를 조회한다(가정).",
      mentions: ["실패 복구", "pay-42"],
    },
    {
      label: "끝",
      title: "재시도 조건을 확인할 수 없으면 담당자에게 넘긴다",
      subtitle: "3권의 마지막 갈림",
      diagram: focus(3, { 2: "pay-42 그대로" }),
      takeaway: "**담당자 인계**에는 아는 것과 모르는 것을 함께 담는다",
      narration: "서버가 같은 키와 같은 인자의 중복 실행을 막고, 키의 유효 기간과 재시도 횟수가 남아 있는지 확인한다. 이 조건을 모두 확인한 경우에만 같은 키 재시도를 할 수 있다. 확인하지 못하면 새 청구를 멈추고 담당자에게 넘긴다.",
      mentions: ["같은 키 재시도", "담당자 인계"],
    },
  ] satisfies ShortScene[]).map(withBranches("failure-modes")),
};
