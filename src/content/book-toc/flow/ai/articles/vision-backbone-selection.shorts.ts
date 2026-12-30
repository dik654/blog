// 장면 1 overview, 장면 2 objective-axes, 장면 3 task-mapping, 장면 4 measure-first, 장면 5 cost-and-switch, 장면 6 decision-gate
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/vision-backbone-selection(4권 9장 9.6). 장 층의 "백본 선택" 칸(C1·R3)을 확대한 그림이다.
 * 주인공 ‘상품 검색’(분홍 원 점, C0·R0)은 운동화 사진을 올리면 같은 상품 식별자를 순위로 돌려주는 기능(글의 예)이다.
 */
const ZOOM = { path: ["4권 만들기", "이미지 분류", "백본 선택"], origin: { x: 222, y: 250 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const req = (role: string, tone: ShortNode["tone"] = "accent") => N("req", "상품 검색", role, C[0], R[0], tone);

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-backbone",
  tag: "9.6 백본 선택",
  question: "어떤 백본을 고를까?",
  scenes: [
    {
      label: "요청",
      title: "상품 사진 한 장이 선택의 출발이다",
      subtitle: "이미지→상품 순위",
      diagram: { nodes: [req("운동화 사진"), N("contract", "선택 계약", "입력·출력", C[1], R[1], "accent")], edges: [{ from: "req", to: "contract" }], pulses: [{ from: "req", to: "contract", kind: "payload" }], zoom: ZOOM, highlight: ["contract"] },
      takeaway: "**상품 검색**에 맞는 **선택 계약**을 점수표보다 먼저 정한다",
      narration: "운동화 사진을 올려 같은 상품을 찾는 상품 검색 기능을 만든다. 선택 계약에 입력은 이미지, 출력은 순위라고 적는다.",
      mentions: ["상품 검색", "선택 계약"],
    },
    {
      label: "목표",
      title: "무엇을 맞히며 배웠는지가 능력을 남긴다",
      subtitle: "세 계열",
      diagram: { nodes: [req("운동화 사진"), N("contract", "선택 계약", "입력·출력", C[1], R[1]), N("goal", "학습 목표", "남는 능력", C[0], R[2], "accent")], edges: [{ from: "req", to: "contract" }, { from: "contract", to: "goal" }], pulses: [{ from: "contract", to: "goal", kind: "request" }], zoom: ZOOM, highlight: ["goal"] },
      takeaway: "**학습 목표**가 표현에 남는 것을 정한다",
      narration: "자기지도, 이미지·텍스트 정렬, 프롬프트 분할은 학습 목표가 달라 내놓는 것이 다르다. 분할 시스템은 검색 인코더가 아니다.",
      mentions: ["학습 목표"],
    },
    {
      label: "후보",
      title: "과제를 좁히면 후보 둘이 남는다",
      subtitle: "이미지·순위",
      diagram: { nodes: [req("운동화 사진"), N("contract", "선택 계약", "입력·출력", C[1], R[1], "muted"), N("goal", "학습 목표", "남는 능력", C[0], R[2]), N("cand", "후보 둘", "자기지도·정렬", C[1], R[2], "accent")], edges: [{ from: "goal", to: "cand" }], pulses: [{ from: "goal", to: "cand", kind: "payload" }], zoom: ZOOM, highlight: ["cand"] },
      takeaway: "**후보 둘**은 자기지도와 정렬 인코더다",
      narration: "이번 요청은 문장 질의도 마스크도 필요 없다. 후보 둘, 곧 자기지도 백본과 이미지·텍스트 정렬 인코더가 남는다.",
      mentions: ["후보 둘"],
    },
    {
      label: "실측",
      title: "같은 조건에서 직접 잰다",
      subtitle: "recall·지연·메모리",
      diagram: { nodes: [req("운동화 사진", "muted"), N("contract", "선택 계약", "입력·출력", C[1], R[1], "muted"), N("goal", "학습 목표", "남는 능력", C[0], R[2], "muted"), N("cand", "후보 둘", "자기지도·정렬", C[1], R[2]), N("meas", "작은 실측", "같은 전처리", C[0], R[3], "accent")], edges: [{ from: "cand", to: "meas" }], pulses: [{ from: "cand", to: "meas", kind: "request" }], zoom: ZOOM, highlight: ["meas"] },
      takeaway: "**작은 실측**이 후보를 가른다",
      narration: "작은 실측은 같은 상품이 상위에 드는 비율, 촬영 변형 민감도, 지연과 메모리를 같은 전처리에서 잰다.",
      mentions: ["작은 실측"],
    },
    {
      label: "비용",
      title: "바꾸는 비용까지 더해 본다",
      subtitle: "재색인 27.8시간",
      diagram: { nodes: [req("운동화 사진", "muted"), N("contract", "선택 계약", "입력·출력", C[1], R[1], "muted"), N("goal", "학습 목표", "남는 능력", C[0], R[2], "muted"), N("cand", "후보 둘", "자기지도·정렬", C[1], R[2], "muted"), N("meas", "작은 실측", "같은 전처리", C[0], R[3]), N("cost", "교체 비용", "재색인·임계값", C[1], R[3], "accent")], edges: [{ from: "meas", to: "cost" }], pulses: [{ from: "meas", to: "cost", kind: "payload" }], zoom: ZOOM, highlight: ["cost"] },
      takeaway: "**교체 비용**을 성능 차이가 넘어야 바꾼다",
      narration: "교체 비용은 재색인과 두 색인 운영, 임계값 재조정이다. 1,000만 장을 장당 10밀리초로 처리하면 약 27.8시간이라는 가정 계산이다.",
      mentions: ["교체 비용"],
    },
    {
      label: "결정",
      title: "순서대로 확정하고 근거를 남긴다",
      subtitle: "네 단계",
      diagram: { nodes: [req("운동화 사진", "muted"), N("contract", "선택 계약", "입력·출력", C[1], R[1]), N("goal", "학습 목표", "남는 능력", C[0], R[1], "muted"), N("cand", "후보 둘", "자기지도·정렬", C[1], R[2]), N("meas", "작은 실측", "같은 전처리", C[0], R[2]), N("cost", "교체 비용", "재색인·임계값", C[1], R[3]), N("record", "결정 기록", "고른 근거", C[0], R[3], "store")], edges: [{ from: "cost", to: "record" }], pulses: [{ from: "cost", to: "record", kind: "payload" }], zoom: ZOOM, highlight: ["record"] },
      takeaway: "**결정 기록**이 다음 교체 검토의 기준이 된다",
      narration: "질의와 출력을 적고, 후보를 좁히고, 같은 조건에서 재고, 교체 비용을 더해 정한다. 결정 기록에는 고른 근거를 남긴다.",
      mentions: ["결정 기록"],
    },
  ],
};
