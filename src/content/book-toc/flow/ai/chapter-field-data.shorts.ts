import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 장 흐름(4권 6부 27장). 6부 그림의 27장 칸 확대다: zoom.origin이 그 상자 가운데(66, 99)다.
 * 본문 대응: field-data-discovery-and-access. 장면은 도입 1(target null) + 글 1 + 다음 부 넘김 1(target null).
 * 주인공 ‘지연 주문’은 분홍 원 점. 표의 행과 건수는 글이 지어낸 값이다.
 */
const ZOOM = { path: ["4권 만들기", "현장 적용", "낯선 데이터"], origin: { x: 66, y: 99 } } as const;
const SLOTS = [
  { id: "req", label: "지연 주문", role: "표에서 찾기", x: C[0], y: R[0] },
  { id: "a1", label: "표 읽기", role: "일주일 순서", x: C[1], y: R[0] },
  { id: "next", label: "줄이고 짜기", role: "7부에서", x: C[1], y: R[1] },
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

export const FIELD_DATA_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-field-data",
  tag: "27장 낯선 데이터",
  question: "받은 표를 믿어도 되나?",
  scenes: [
    {
      label: "표 두 장",
      title: "계정보다 표 두 장이 먼저 왔다",
      subtitle: "한 편이 다루는 것",
      diagram: focus(0),
      takeaway: "**지연 주문**을 이 표로 계산해도 되는가",
      narration: "접근 계정은 12영업일 뒤에야 나온다. 그동안 받은 파일 두 개로 지연 주문을 믿고 계산할 수 있는지 알아내야 한다.",
      mentions: ["지연 주문"],
    },
    {
      label: "27.1",
      title: "한 행, 키, 열, 아는 사례 순서로 확인한다",
      subtitle: "27.1 · 2,000행과 1,500행",
      diagram: focus(1, { 0: "표에서 찾음" }),
      takeaway: "**표 읽기**는 담당자가 아는 사례와 맞춰 본다",
      narration: "표 읽기는 한 행이 무엇인지에서 시작해 두 표를 잇는 키와 열의 분포를 잰다. 담당자가 답을 아는 다섯 건을 대조한 뒤 접근을 협상하고 개인정보를 가린다.",
      mentions: ["표 읽기"],
    },
    {
      label: "다음",
      title: "현장을 지나 모델 자체로 눈을 돌린다",
      subtitle: "다음 부로",
      diagram: focus(2, { 0: "현장은 여기까지" }),
      takeaway: "**줄이고 짜기**에서 모델의 속을 연다",
      narration: "6부의 현장 이야기는 여기서 끝난다. 다음 부인 줄이고 짜기는 모델을 가볍게 만들고 학습 엔진을 직접 구현한다.",
      mentions: ["줄이고 짜기"],
    },
  ],
};
