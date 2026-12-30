import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 권 층(4권 만들기·실전) 흐름. 책 층 4권 장면(C0·R2)의 확대다: zoom.origin이 그 상자 가운데(66, 173)이고 경로 맨 위가 "4권 만들기"다.
 * 본문 대응: 책 목차 원장 4권의 일곱 부(data-to-model → by-task → llm-product → adapt → ontology → field → shrink-and-scratch).
 */
const ZOOM = { path: ["4권 만들기"], origin: { x: 66, y: 173 } } as const;
const SLOTS = [
  { id: "req", label: "요청 하나", role: "그 모델은 어디서?", x: C[0], y: R[0] },
  { id: "p1", label: "자료에서 모델", role: "읽고 학습", x: C[1], y: R[0] },
  { id: "p2", label: "과제별 모델", role: "표·사진·검색", x: C[1], y: R[1] },
  { id: "p3", label: "제품에 붙임", role: "문서와 호출", x: C[0], y: R[1] },
  { id: "p4", label: "내 일에 맞춤", role: "공개 모델 조정", x: C[0], y: R[2] },
  { id: "p5", label: "객체로 올림", role: "업무 데이터", x: C[1], y: R[2] },
  { id: "p6", label: "현장 적용", role: "12주의 일", x: C[1], y: R[3] },
  { id: "p7", label: "줄이고 짜기", role: "경량화·엔진", x: C[0], y: R[3] },
] as const;

/** active번째 칸을 켠다(0은 출발점). 지나온 칸은 base, 남은 칸은 muted이고 선은 켜진 칸까지만 잇는다. roles는 이 장면에서 바뀌는 칸의 말이다. */
function focus(active: number, roles: Partial<Record<number, string>> = {}) {
  const nodes = SLOTS.map((slot, i): ShortNode => ({
    ...slot,
    role: roles[i] ?? slot.role,
    tone: i === active ? "accent" : i < active ? "base" : "muted",
  }));
  // 앞의 모델과 별개로 지연 주문을 다룬다. 현장 적용은 같은 주문을 이어 보고 경량화는 별도 예다.
  const edges = active <= 4
    ? SLOTS.slice(1, active + 1).map((slot, i) => ({ from: SLOTS[i].id, to: slot.id }))
    : active === 6 ? [{ from: "p5", to: "p6" }] : [];
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: last ? [{ ...last, kind: "request" as const }] : [], zoom: ZOOM, highlight: [SLOTS[active].id] };
}

export const BUILD_VOLUME_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-build-vol",
  tag: "4권 만들기",
  question: "모델은 어디서 오나?",
  scenes: [
    {
      label: "처음",
      title: "요청에 답한 모델은 누가 어떻게 만들었나",
      subtitle: "권의 흐름: 만들고 검증하기",
      diagram: focus(0),
      takeaway: "**요청 하나**가 거쳐 온 모델의 출처를 거슬러 간다",
      narration: "앞에서는 이미 학습한 모델이 요청 하나에 답하는 과정을 봤다. 이번에는 그 모델을 어떻게 준비하는지 살펴본다. 과제에 따라 자료와 모델이 달라지므로 각 부에서 다른 예를 쓴다.",
      mentions: ["요청 하나"],
    },
    {
      label: "1부",
      title: "자료를 읽고 기준선과 검증을 정해 학습한다",
      subtitle: "다음 층에서 확대: 1부의 일곱 장",
      diagram: focus(1, { 0: "모델의 재료" }),
      takeaway: "**자료에서 모델**까지 가는 기본 길을 먼저 세운다",
      narration: "첫 부는 자료에서 모델까지의 길이다. 입력을 만들고 첫 결과물을 낸 다음, 검증과 지표를 고정해 학습을 끝까지 돌린다.",
      mentions: ["자료에서 모델"],
    },
    {
      label: "2부",
      title: "자료의 모양에 따라 모델이 갈라진다",
      subtitle: "표 한 행, 상품 사진, 검색할 문장",
      diagram: focus(2, { 0: "과제가 다름" }),
      takeaway: "**과제별 모델**은 입력과 원하는 출력에 맞춰 고른다",
      narration: "과제별 모델을 고르는 기준은 입력과 출력이다. 표 한 줄로 값을 예측하거나 사진 한 장으로 상품을 분류한다. 문장으로 가까운 문서를 찾는 과제에서는 검색한 문서의 순위를 평가한다.",
      mentions: ["과제별 모델"],
    },
    {
      label: "3부",
      title: "언어 모델을 제품에 붙여 답하게 한다",
      subtitle: "문서 검색·작은 가중치·호출 운영",
      diagram: focus(3, { 0: "제품이 부름" }),
      takeaway: "**제품에 붙임**은 문서와 호출을 함께 운영한다",
      narration: "제품이 언어 모델을 부르는 자리에서는 문서를 찾아 근거를 붙이고, 작은 가중치로 맞추고, 호출을 지켜본다.",
      mentions: ["제품에 붙임"],
    },
    {
      label: "4부",
      title: "공개 모델을 고르고 내 자료로 한 번 맞춘다",
      subtitle: "공개 모델을 고르고 학습한 뒤 판정하는 과정",
      diagram: focus(4, { 0: "내 도메인 질문" }),
      takeaway: "**내 일에 맞춤**은 고르기부터 합격 판정까지다",
      narration: "내 일에 맞춤에서는 공개 모델의 오답부터 나눈다. 모델을 고르고 자료를 준비해 학습한다. 평가 기준을 만족했는지 확인하고, 서버에 올린 뒤 같은 시험을 다시 본다. 뉴스 분류와 문단 검색은 별도 과제로 살핀다.",
      mentions: ["내 일에 맞춤"],
    },
    {
      label: "5부",
      title: "흩어진 업무 표를 개체와 관계로 올린다",
      subtitle: "납기 지연 주문 하나",
      diagram: focus(5, { 0: "지연 주문 질문", 5: "SO-1042/2" }),
      takeaway: "**객체로 올림**은 결정에서 거꾸로 설계한다",
      narration: "이번 과제는 약속한 납기를 못 맞출 주문 한 줄을 찾는 일이다. 객체로 올림에서는 어떤 결정을 내려야 할지 먼저 적고 여러 표에 나뉜 주문과 부품 기록을 잇는다.",
      mentions: ["객체로 올림"],
    },
    {
      label: "6부",
      title: "만든 것을 고객 현장에 올려 넘겨준다",
      subtitle: "첫 방문에서 인수인계까지",
      diagram: focus(6, { 0: "현장에서 씀" }),
      takeaway: "**현장 적용**은 12주 동안 남길 것을 정한다",
      narration: "현장 적용 부에서는 첫 방문부터 인수인계까지의 12주를 따라간다. 낯선 데이터를 읽고 접근 권한을 협상하는 일이 여기에 든다.",
      mentions: ["현장 적용"],
    },
    {
      label: "7부",
      title: "모델을 가볍게 줄이고 학습 엔진을 짜 본다",
      subtitle: "경량화와 직접 구현",
      diagram: focus(7, { 0: "모델 속 가중치" }),
      takeaway: "**줄이고 짜기**로 모델의 비용과 속을 들여다본다",
      narration: "줄이고 짜기에서는 모델 속 가중치 하나를 두 방향에서 살펴본다. 먼저 저장에 쓸 비트를 줄이고 연결을 덜어 내는 방법을 본다. 별도의 수치 예로 Rust에서 자동 미분과 학습 루프를 직접 만든다.",
      mentions: ["줄이고 짜기"],
    },
  ],
};
