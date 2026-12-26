import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 4권 1부 ‘데이터에서 모델까지’ 흐름. 권 그림의 1부 칸(C1·R0)의 확대다: zoom.origin이 그 상자 가운데(222, 25)다.
 * 본문 대응: 1부의 일곱 장(data-features → experiment-baseline → validation-design → metrics → training-pipeline → search-ensemble → registry-reproduction).
 * 주인공 ‘자료 한 행’은 분홍 원 점이다. 장마다 글의 예시는 서로 다르며, 한 자료를 실제로 이어 쓴 실험이 아니다.
 */
const ZOOM = { path: ["4권 만들기", "자료에서 모델"], origin: { x: 222, y: 25 } } as const;
const SLOTS = [
  { id: "row", label: "자료 한 행", role: "모델의 재료", x: C[0], y: R[0] },
  { id: "c1", label: "입력 만들기", role: "가정과 변환", x: C[1], y: R[0] },
  { id: "c2", label: "첫 기준선", role: "기록과 첫 결과", x: C[1], y: R[1] },
  { id: "c3", label: "검증 설계", role: "나누는 방식", x: C[0], y: R[1] },
  { id: "c4", label: "평가 지표", role: "틀림의 비용", x: C[0], y: R[2] },
  { id: "c5", label: "학습 돌리기", role: "이어 받고 멈춤", x: C[1], y: R[2] },
  { id: "c6", label: "탐색·앙상블", role: "고르고 합치기", x: C[1], y: R[3] },
  { id: "c7", label: "등록·재현", role: "다시 확인", x: C[0], y: R[3] },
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

export const BUILD_DATA_TO_MODEL_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-build-p1",
  tag: "1부 데이터",
  question: "자료는 어떻게 모델이 되나?",
  scenes: [
    {
      label: "자료",
      title: "자료 한 행이 모델이 되기까지 따라간다",
      subtitle: "부의 흐름: 읽기에서 재현",
      diagram: focus(0),
      takeaway: "**자료 한 행**이 일곱 장을 차례로 지난다",
      narration: "모델의 재료는 자료 한 행이다. 이 행을 읽는 일에서 출발해, 만든 모델을 다시 돌려 확인하는 데까지 간다.",
      mentions: ["자료 한 행"],
    },
    {
      label: "1장",
      title: "행의 가정을 확인하고 입력으로 바꾼다",
      subtitle: "다음 층에서 확대: 1장의 글 4편",
      diagram: focus(1, { 0: "읽고 바꿈" }),
      takeaway: "**입력 만들기**는 예측 순간에 알 수 있는 값만 쓴다",
      narration: "먼저 결측과 분포를 살펴 가정을 세운다. 그다음 입력 만들기에서 시점에 맞는 값을 만들고, 허용할 변형과 드문 정답까지 다룬다.",
      mentions: ["입력 만들기"],
    },
    {
      label: "2장",
      title: "무엇을 바꿨는지 남기고 첫 결과물을 낸다",
      subtitle: "다음 층에서 확대: 2장의 글 3편",
      diagram: focus(2, { 0: "첫 예측을 받음" }),
      takeaway: "**첫 기준선**은 끝까지 도는 실행 하나다",
      narration: "비교하려면 첫 기준선이 있어야 한다. 실행을 기록하고, 예측 한 행과 점수의 뜻을 고정한 뒤 빠진 행 없이 첫 결과를 낸다.",
      mentions: ["첫 기준선"],
    },
    {
      label: "3장",
      title: "배포 때 받을 질문처럼 행을 나눈다",
      subtitle: "다음 층에서 확대: 3장의 글 3편",
      diagram: focus(3, { 0: "학습·평가 나뉨" }),
      takeaway: "**검증 설계**는 평가 행이 학습에 새지 않게 막는다",
      narration: "검증 설계에서는 누구를 처음 만나는지에 맞춰 행을 나눈다. 전처리의 평균도 학습 쪽에서만 배우고, 모든 행에 안 배운 예측을 붙인다.",
      mentions: ["검증 설계"],
    },
    {
      label: "4장",
      title: "틀렸을 때의 비용에 맞춰 점수를 고른다",
      subtitle: "다음 층에서 확대: 4장의 글 3편",
      diagram: focus(4, { 0: "채점을 받음" }),
      takeaway: "**평가 지표**는 행동의 비용에서 정한다",
      narration: "평가 지표는 이름을 고르기 전에 그 예측으로 무엇을 할지 본다. 분류와 회귀는 틀림에 값을 매기는 방식이 서로 다르다.",
      mentions: ["평가 지표"],
    },
    {
      label: "5장",
      title: "학습을 끝까지 돌리고 멈출 곳을 정한다",
      subtitle: "다음 층에서 확대: 5장의 글 5편",
      diagram: focus(5, { 0: "학습에 들어감" }),
      takeaway: "**학습 돌리기**는 재개, 일정, 과적합을 함께 다룬다",
      narration: "학습 돌리기에 들어간 행은 여러 번 쓰인다. 중단 뒤 이어 받는 상태, 학습률 일정, 벌어지는 오차와 조기 종료를 차례로 본다.",
      mentions: ["학습 돌리기"],
    },
    {
      label: "6장",
      title: "설정을 찾는 예산을 쓰고 모델을 합친다",
      subtitle: "다음 층에서 확대: 6장의 글 3편",
      diagram: focus(6, { 0: "후보마다 채점" }),
      takeaway: "**탐색·앙상블**은 고른 근거와 비용을 함께 남긴다",
      narration: "설정값은 정해 둔 예산 안에서 찾는다. 탐색·앙상블 장은 후보 하나를 고르는 법과 여러 모델의 오류를 상쇄하는 법을 잇는다.",
      mentions: ["탐색·앙상블"],
    },
    {
      label: "7장",
      title: "곡선을 남기고 승인한 모델을 다시 돌린다",
      subtitle: "다음 층에서 확대: 7장의 글 3편",
      diagram: focus(7, { 0: "근거를 되짚음" }),
      takeaway: "**등록·재현**으로 배포한 것이 승인한 것인지 확인한다",
      narration: "끝은 등록·재현이다. 학습 곡선을 같은 좌표로 비교하고, 승인한 버전을 빈 환경에서 다시 검증해 근거를 되짚는다.",
      mentions: ["등록·재현"],
    },
  ],
};
