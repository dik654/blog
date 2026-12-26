import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 4권 6부 ‘고객 현장에 올린다’ 흐름. 권 그림의 6부 칸(C1·R3)의 확대다: zoom.origin이 그 상자 가운데(222, 247)다.
 * 본문 대응: 6부의 세 장(field-role → field-twelve-weeks → field-data).
 * 주인공 ‘지연 주문’은 5부에서 이어받는 분홍 원 점이다. 회사 다온부품유통과 주문 라인 SO-1042/2는 글이 지어낸 예제다.
 */
const ZOOM = { path: ["4권 만들기", "현장 적용"], origin: { x: 222, y: 247 } } as const;
const SLOTS = [
  { id: "req", label: "지연 주문", role: "지어낸 한 건", x: C[0], y: R[0] },
  { id: "c25", label: "현장의 일", role: "직무와 사례", x: C[1], y: R[0] },
  { id: "c26", label: "12주 따라감", role: "방문에서 인계", x: C[1], y: R[1] },
  { id: "c27", label: "낯선 데이터", role: "표 읽고 접근", x: C[0], y: R[1] },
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

export const BUILD_FIELD_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-build-p6",
  tag: "6부 현장",
  question: "현장에선 무엇을 하나?",
  scenes: [
    {
      label: "한 건",
      title: "지연 주문 하나를 들고 고객에게 간다",
      subtitle: "부의 흐름: 세 장",
      diagram: focus(0),
      takeaway: "**지연 주문**이 실제 회사 안에서 처리돼야 한다",
      narration: "5부에서 객체로 올린 지연 주문은 아직 책상 위의 예제다. 6부는 지어낸 유통사 다온부품유통의 SO-1042/2를 들고 현장의 일을 살핀다.",
      mentions: ["지연 주문"],
    },
    {
      label: "25장",
      title: "고객 안에 들어가 코드를 쓰는 일을 먼저 본다",
      subtitle: "다음 층에서 확대: 글 2편",
      diagram: focus(1, { 0: "현장으로 감" }),
      takeaway: "**현장의 일**은 결과로 평가받는 개발이다",
      narration: "먼저 현장의 일이 영업이나 컨설팅과 어디서 갈리는지 본다. 공개 자료에 남은 해결 장면과 실패 장면도 함께 읽는다.",
      mentions: ["현장의 일"],
    },
    {
      label: "26장",
      title: "첫 통화에서 인수인계까지 12주를 걷는다",
      subtitle: "다음 층에서 확대: 글 1편",
      diagram: focus(2, { 0: "결정이 정해짐" }),
      takeaway: "**12주 따라감**은 주마다 남기는 것을 정한다",
      narration: "12주 따라감 장에서는 대시보드 요청이 결정 문장 하나로 줄어드는 데서 출발한다. 접근, 시범, 권한, 인계가 주차 순서로 이어진다.",
      mentions: ["12주 따라감"],
    },
    {
      label: "27장",
      title: "월요일에 받은 표 두 장을 믿어도 되는지 잰다",
      subtitle: "다음 층에서 확대: 글 1편",
      diagram: focus(3, { 0: "표로 확인" }),
      takeaway: "**낯선 데이터**는 한 행의 뜻부터 확인한다",
      narration: "마지막 장은 낯선 데이터다. 주문 라인 약 2,000행과 발주 약 1,500행을 받아 키를 맞추고, 지연 주문을 믿고 계산할 수 있는지 따진다.",
      mentions: ["낯선 데이터", "지연 주문"],
    },
  ],
};
