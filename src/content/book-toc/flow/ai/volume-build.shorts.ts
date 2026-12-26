import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 권 층(4권 만들기·실전) 흐름. 책 층 4권 장면(C0·R2)의 확대다: zoom.origin이 그 상자 가운데(66, 173)이고 경로 맨 위가 "4권 만들기"다.
 * 본문 대응: 책 목차 원장 4권의 일곱 부(data-to-model → by-task → llm-product → adapt → ontology → field → shrink-and-scratch).
 * 2~7부 칸은 부 제목과 요약 범위 안에서만 쓴다.
 */
const ZOOM = { path: ["4권 만들기"], origin: { x: 66, y: 173 } } as const;
const SLOTS = [
  { id: "req", label: "요청 하나", role: "그 모델은 어디서?", x: C[0], y: R[0] },
  { id: "p1", label: "자료에서 모델", role: "읽고 학습", x: C[1], y: R[0] },
  { id: "p2", label: "과제별 모델", role: "표·영상·검색", x: C[1], y: R[1] },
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
  const edges = SLOTS.slice(1, active + 1).map((slot, i) => ({ from: SLOTS[i].id, to: slot.id }));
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
      narration: "지금까지 요청 하나는 이미 있는 모델을 썼다. 4권은 그 모델을 직접 만들고 데이터로 검증할 때 무엇을 지켜야 하는지 묻는다.",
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
      subtitle: "표·영상·임베딩과 검색",
      diagram: focus(2, { 0: "과제가 다름" }),
      takeaway: "**과제별 모델**은 표, 이미지·영상, 임베딩을 다룬다",
      narration: "같은 길을 걸어도 입력이 표인지 영상인지에 따라 고를 모델이 달라진다. 과제별 모델 부는 임베딩과 검색까지 이어진다.",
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
      subtitle: "한 사례로 따라가는 절차",
      diagram: focus(4, { 0: "내 도메인 질문" }),
      takeaway: "**내 일에 맞춤**은 고르기부터 합격 판정까지다",
      narration: "공개 모델이 내 도메인에서 틀리면 내 일에 맞춘다. 모델을 고르고 자료를 모아 거른 뒤, 한 번 돌리고 합격을 판정한다.",
      mentions: ["내 일에 맞춤"],
    },
    {
      label: "5부",
      title: "흩어진 업무 표를 개체와 관계로 올린다",
      subtitle: "납기 지연 주문 하나",
      diagram: focus(5, { 0: "지연 주문 질문" }),
      takeaway: "**객체로 올림**은 결정에서 거꾸로 설계한다",
      narration: "답해야 할 것이 납기 지연 주문 같은 업무 질문이면 표를 객체로 올려야 한다. 결정에서 설계를 시작해 행위와 되쓰기까지 간다.",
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
      diagram: focus(7, { 0: "더 가볍게" }),
      takeaway: "**줄이고 짜기**로 모델의 비용과 속을 들여다본다",
      narration: "마지막 부는 숫자 폭을 줄이고 덜 쓰는 가중치를 잘라 내는 경량화에서 시작한다. 이어서 Rust로 자동 미분과 학습 루프를 직접 만든다.",
      mentions: ["줄이고 짜기"],
    },
  ],
};
