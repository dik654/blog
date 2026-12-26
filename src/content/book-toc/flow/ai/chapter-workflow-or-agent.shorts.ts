import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 장 흐름(3권 3장 ‘루프를 쓰지 않아도 되는 때’). 부 그림의 해당 장 칸 확대이고, 장면은 도입 1 + 글 1 + 넘김 1이다(맨 앞·맨 뒤는 target null).
 * 본문 대응: agent-control-boundaries. 파일 20개, 읽기 6회, 검사 2개, 대상 test-1은 그 글의 가정이다.
 */
const ZOOM = { path: ["3권 에이전트", "루프 돌리기", "루프 경계"], origin: { x: 66, y: 99 } } as const;
const SLOTS = [
  { id: "req", label: "요청 하나", role: "화면 고장 고치기", x: C[0], y: R[0] },
  { id: "bound", label: "루프 경계", role: "탐색·검사·반영", x: C[1], y: R[0] },
  { id: "apply", label: "반영", role: "허용 대상 확인", x: C[1], y: R[1] },
  { id: "next", label: "더 생각하기", role: "4장 후보 고르기", x: C[0], y: R[1] },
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

export const WORKFLOW_OR_AGENT_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-wf-agent",
  tag: "3장 루프 경계",
  question: "루프는 언제 필요 없나?",
  scenes: [
    {
      label: "고장",
      title: "원인은 모르지만 검사와 배포 순서는 안다",
      subtitle: "전부 맡길 필요는 없다",
      diagram: focus(0),
      takeaway: "**요청 하나** 안에 모르는 길과 정해진 길이 섞인다",
      narration: "이 장의 요청 하나는 고장 난 화면 고치기다. 원인 파일은 미리 알 수 없지만 고친 결과를 검사하고 반영하는 순서는 정해 둘 수 있다.",
      mentions: ["요청 하나", "고장"],
    },
    {
      label: "경계",
      title: "탐색은 루프에 맡기고 검사 순서는 고정한다",
      subtitle: "3.1 · workflow와 checkpoint",
      diagram: focus(1, { 0: "파일 20개", 1: "읽기 6회, 검사 2개" }),
      takeaway: "**루프 경계**는 위험한 행동 직전에 다시 확인하게 한다",
      narration: "루프 경계를 그으면 파일 20개에서 다음에 읽을 것은 모델이 읽기 6회 안에서 고른다. 수정 뒤의 검사 2개는 정해진 순서로 지난다(가정).",
      mentions: ["루프 경계", "파일 20개", "읽기 6회", "검사 2개"],
    },
    {
      label: "넘김",
      title: "검사를 통과해도 허용된 대상에만 반영한다",
      subtitle: "다음 장은 후보 고르기",
      diagram: focus(3, { 0: "파일 20개", 1: "읽기 6회, 검사 2개", 2: "대상 test-1" }),
      takeaway: "**반영**은 품질이 아니라 권한을 따로 확인한다",
      narration: "검사를 통과한 수정안도 반영 대상은 test-1뿐이고 prod-1이면 거부한다(가정). 다음 더 생각하기 장은 한 답을 믿지 않고 후보를 여럿 만드는 쪽을 본다.",
      mentions: ["반영", "test-1", "더 생각하기"],
    },
  ],
};
