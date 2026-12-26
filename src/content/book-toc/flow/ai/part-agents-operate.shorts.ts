import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 3권 5부 ‘오래 돌리고, 재고, 고친다’ 흐름. 권 그림의 5부 칸(C1·R2)의 확대다: zoom.origin이 그 상자 가운데(222, 173)다.
 * 본문 대응: 5부의 세 장(long-running → agent-evals → failure-modes), 장마다 본문 글 하나.
 * 주인공 ‘요청 하나’는 분홍 원 점. 세 장의 글은 서로 다른 예(화면 넘침, 코드 검사, 청구)를 써서 그 예를 역할 문구로 둔다.
 */
const ZOOM = { path: ["3권 에이전트", "오래 돌리기"], origin: { x: 222, y: 173 } } as const;
const SLOTS = [
  { id: "req", label: "요청 하나", role: "여러 번 실행", x: C[0], y: R[0] },
  { id: "c14", label: "실행 계약", role: "끝과 재개", x: C[1], y: R[0] },
  { id: "c15", label: "결과 검증", role: "필수 조건", x: C[1], y: R[1] },
  { id: "c16", label: "실패 복구", role: "원인 가르기", x: C[0], y: R[1] },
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

export const AGENTS_OPERATE_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-agents-ops",
  tag: "5부 운영",
  question: "오래 맡기면 무엇이 남나?",
  scenes: [
    {
      label: "요청",
      title: "한 번에 끝나지 않는 요청을 맡긴다",
      subtitle: "부의 흐름: 잇고 재고 고친다",
      diagram: focus(0),
      takeaway: "**요청 하나**가 여러 번의 실행에 걸친다",
      narration: "요청 하나가 한 번의 실행으로 끝나지 않을 수 있다. 5부는 실행을 이어 붙이는 약속을 먼저 보고, 결과를 재고, 실패를 고치는 순서로 간다.",
      mentions: ["요청 하나"],
    },
    {
      label: "14장",
      title: "끝의 조건과 이어갈 위치를 먼저 적는다",
      subtitle: "다음 층에서 확대: 14장의 글",
      diagram: focus(1, { 0: "화면 고쳐 줘" }),
      takeaway: "**실행 계약**은 목표와 완료 조건, 재개 위치를 묶는다",
      narration: "14장에서 요청 하나는 화면 넘침을 고쳐 달라는 말이다. 실행 계약에 두 화면 폭의 완료 조건과 바꿀 파일, 실패 뒤 이어갈 기록을 함께 적는다.",
      mentions: ["요청 하나", "실행 계약"],
    },
    {
      label: "15장",
      title: "잘했다는 말 대신 조건을 하나씩 확인한다",
      subtitle: "다음 층에서 확대: 15장의 글",
      diagram: focus(2, { 0: "코드 고쳐 줘" }),
      takeaway: "**결과 검증**은 필수 실패를 다른 점수로 덮지 않는다",
      narration: "15장에서 요청 하나는 코드 수정이다. 결과 검증은 산출물, 실행 경로, 실제 변경, 예산을 따로 확인한다.",
      mentions: ["요청 하나", "결과 검증"],
    },
    {
      label: "16장",
      title: "실패 신호를 보고 고칠 곳을 가른다",
      subtitle: "다음 층에서 확대: 16장의 글",
      diagram: focus(3, { 0: "청구해 줘" }),
      takeaway: "**실패 복구**는 다시 하기 전에 실제 상태를 확인한다",
      narration: "16장에서 요청 하나는 청구 한 건이다. 응답이 끊기면 실패 복구는 곧바로 다시 청구하지 않고 실제 결과부터 확인한다.",
      mentions: ["요청 하나", "실패 복구"],
    },
  ],
};
