import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 장 흐름(4권 6부 26장). 6부 그림의 26장 칸 확대다: zoom.origin이 그 상자 가운데(222, 99)다.
 * 본문 대응: field-project-twelve-weeks. 장면은 도입 1(target null) + 글 1 + 다음 장 넘김 1(target null).
 * 주인공 ‘지연 주문’은 분홍 원 점. 회사·날짜·건수는 글이 지어낸 값이다.
 */
const ZOOM = { path: ["4권 만들기", "현장 적용", "12주"], origin: { x: 222, y: 99 } } as const;
const SLOTS = [
  { id: "req", label: "지연 주문", role: "요청서 한 장", x: C[0], y: R[0] },
  { id: "a1", label: "12주 일정", role: "방문에서 인계", x: C[1], y: R[0] },
  { id: "next", label: "낯선 데이터", role: "27장에서", x: C[1], y: R[1] },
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

export const FIELD_TWELVE_WEEKS_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-field-weeks",
  tag: "26장 12주",
  question: "12주에 뭘 남기나?",
  scenes: [
    {
      label: "요청",
      title: "처음 받은 요청은 대시보드였다",
      subtitle: "한 편이 다루는 것",
      diagram: focus(0),
      takeaway: "**지연 주문**을 처리하는 결정부터 찾는다",
      narration: "요청서에는 지표 12개짜리 납기 대시보드가 적혀 있다. 30분 통화 뒤 과제는 지연 주문을 찾아 대체 발주를 지시하는 문장 하나가 된다.",
      mentions: ["지연 주문"],
    },
    {
      label: "26.1",
      title: "접근, 시범, 권한, 인계가 주차 순서로 온다",
      subtitle: "26.1 · 주마다 남기는 것",
      diagram: focus(1, { 0: "결정 한 문장" }),
      takeaway: "**12주 일정**의 끝에는 고객이 혼자 고친다",
      narration: "12주 일정에서는 계정이 3주차에야 열리고, 6주차 시범의 승인은 29건 중 9건이다. 11~12주차에는 내부 담당자가 규칙 한 줄을 스스로 고친다.",
      mentions: ["12주 일정"],
    },
    {
      label: "다음",
      title: "계정을 기다리는 동안에도 표는 읽는다",
      subtitle: "다음 장으로",
      diagram: focus(2, { 0: "표에서 계산" }),
      takeaway: "**낯선 데이터**를 읽는 순서는 따로 배운다",
      narration: "계정이 나오기 전에 받은 표를 믿어도 되는지부터 따져야 한다. 그 방법은 낯선 데이터 장에서 따로 다룬다.",
      mentions: ["낯선 데이터"],
    },
  ],
};
