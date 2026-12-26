import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 장 흐름(4권 6부 25장). 6부 그림의 25장 칸 확대다: zoom.origin이 그 상자 가운데(222, 25)다.
 * 본문 대응: forward-deployed-engineering-role → forward-deployed-field-cases. 장면은 도입 1(target null) + 글 2.
 * 주인공 ‘지연 주문’은 분홍 원 점. 다온부품유통의 수치는 글이 지어낸 값이고, 사례집의 장면은 공개 자료를 요약한 것이다.
 */
const ZOOM = { path: ["4권 만들기", "현장 적용", "현장의 일"], origin: { x: 222, y: 25 } } as const;
const SLOTS = [
  { id: "req", label: "지연 주문", role: "고객의 문제", x: C[0], y: R[0] },
  { id: "a1", label: "직무의 일", role: "자갈길과 포장", x: C[1], y: R[0] },
  { id: "a2", label: "현장 사례", role: "해결과 실패", x: C[1], y: R[1] },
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

export const FIELD_ROLE_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-field-role",
  tag: "25장 현장의 일",
  question: "현장에선 뭘 하나?",
  scenes: [
    {
      label: "문제",
      title: "고객의 지연 주문은 누가 풀어 주나",
      subtitle: "두 편이 다루는 것",
      diagram: focus(0),
      takeaway: "**지연 주문**은 화면이 아니라 처리가 필요하다",
      narration: "다온부품유통의 지연 주문 SO-1042/2는 약속보다 15일 늦는다. 고객 곁에서 이 문제를 코드로 푸는 사람의 일을 두 편이 다룬다.",
      mentions: ["지연 주문"],
    },
    {
      label: "25.1",
      title: "현장에서 푼 것을 제품으로 돌려보낸다",
      subtitle: "25.1 · 직무가 하는 일",
      diagram: focus(1, { 0: "현장이 받음" }),
      takeaway: "**직무의 일**은 운영 코드와 제품 환류다",
      narration: "직무의 일은 고객 환경에 운영 코드를 쓰고 업무 결과로 평가받는 것이다. 임시로 낸 자갈길은 제품팀이 다음 고객도 쓰게 포장한다.",
      mentions: ["직무의 일"],
    },
    {
      label: "25.2",
      title: "첫 실데이터 앞에서 설계가 깨지기도 한다",
      subtitle: "25.2 · 공개 사례 모음",
      diagram: focus(2, { 0: "장면에서 만남", 1: "하는 일 확인" }),
      takeaway: "**현장 사례**는 성공과 실패를 같이 봐야 한다",
      narration: "현장 사례에는 한 시간 만에 문의가 쏟아진 첫 배포와 접근 협상에 시범 기간을 다 쓴 일이 있다. 끝이 좋지 않았던 프로젝트도 함께 싣는다.",
      mentions: ["현장 사례"],
    },
  ],
};
