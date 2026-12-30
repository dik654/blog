import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

// 1권 ‘왜 되나’ 칸. 3장 지도학습의 수치 예를 기준으로 나머지 장에서 필요한 계산을 짚는다.
// 6장의 확률은 별도의 분류 예시다. 회귀의 제곱 오차에 로그를 씌우지 않는다.
const steps: ShortNode[] = [
  { id: "x", label: "두 문제", role: "1 → 2, 2 → 4", x: C[0], y: R[0] },
  { id: "loop", label: "학습 한 바퀴", role: "예측과 정답 비교", x: C[1], y: R[0] },
  { id: "matrix", label: "벡터와 행렬", role: "두 행을 한꺼번에", x: C[1], y: R[1] },
  { id: "slope", label: "기울기", role: "손실의 변화율", x: C[0], y: R[1] },
  { id: "prob", label: "확률과 로그", role: "분류 문제의 손실", x: C[0], y: R[2] },
  { id: "back", label: "역전파", role: "층마다 변화율 계산", x: C[1], y: R[2] },
  { id: "update", label: "최적화", role: "곱할 수를 고침", x: C[1], y: R[3] },
];
// 장의 순서는 읽는 순서다. 화살표는 그 장에서 열어 볼 계산을 가리킨다.
function focus(index: number, role: string) {
  const nodes = steps.map((step, i): ShortNode => i === index ? { ...step, role, tone: "accent" } : { ...step, tone: i === 0 ? "base" : "muted" });
  // 입력을 행렬로 모을 때는 두 문제에서 다시 시작한다. 분류의 확률은 회귀 기울기에서 나오지 않는다.
  const from = index === 2 ? "x" : steps[index - 1]?.id;
  const edge = index && index !== 4 ? { from, to: steps[index].id } : null;
  return {
    nodes, edges: edge ? [edge] : [], pulses: edge ? [{ ...edge, kind: "request" as const }] : [],
    zoom: { path: ["1권 이론", "왜 되나"], origin: { x: 222, y: 99 } },
    highlight: [steps[index].id],
  };
}
export const THEORY_WHY_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-theory-why",
  tag: "2부 학습과 수학",
  question: "예측이 틀렸을 때 모델은 어느 수를 얼마나 바꿀까?",
  scenes: [
    {
      label: "문제", title: "1을 넣으면 2, 2를 넣으면 4가 나와야 한다",
      subtitle: "2부에서 따라갈 예시 · 입력에 곱할 수 찾기",
      diagram: focus(0, "1 → 2, 2 → 4"),
      takeaway: "**두 문제**에 공통으로 쓸 곱셈 규칙을 찾는다",
      narration: "두 문제를 놓고 시작한다. 1을 넣으면 2, 2를 넣으면 4를 내야 한다. 입력에 곱하는 수를 1로 두고 답을 고치는 방법을 살펴본다.",
      mentions: ["두 문제"],
    },
    {
      label: "3장", title: "정답에 못 미친 두 예측을 채점한다",
      subtitle: "3장 · 표현을 만들고 고친 뒤 새 문제로 확인하기",
      diagram: focus(1, "오차 −1, −2"),
      takeaway: "**학습 한 바퀴**는 예측과 정답의 차이에서 시작한다",
      narration: "두 문제에서 예측은 1과 2, 정답은 2와 4다. 학습 한 바퀴를 따라가며 오차 −1, −2가 다음 계산에 어떻게 쓰이는지 본다.",
      mentions: ["두 문제", "학습 한 바퀴", "오차 −1, −2"],
    },
    {
      label: "4장", title: "입력 두 개를 표의 두 행에 담는다",
      subtitle: "4장 · 같은 계산을 여러 입력에 적용하기",
      diagram: focus(2, "입력 2행 1열"),
      takeaway: "**벡터와 행렬**로 쓰면 두 행에 같은 수를 곱할 수 있다",
      narration: "두 문제를 묶어 입력 2행 1열에 1과 2를 담는다. 벡터와 행렬을 쓰면 두 입력에 같은 수를 곱해 두 예측을 한꺼번에 얻을 수 있다.",
      mentions: ["벡터와 행렬", "두 문제", "입력 2행 1열"],
    },
    {
      label: "5장", title: "곱하는 수를 키울 때 손실이 줄어드는지 본다",
      subtitle: "5장 · 변화의 방향과 크기 읽기",
      diagram: focus(3, "평균 −2.5"),
      takeaway: "이 지점의 **기울기**는 음수라서 조금 키우면 손실이 줄어든다",
      narration: "두 문제에서 오차를 각각 제곱해 절반을 취하면 손실은 0.5와 2다. 곱하는 수에 대한 기울기는 각각 −1과 −4로, 평균은 −2.5다. 지금은 곱하는 수를 조금 키우는 편이 손실을 줄인다.",
      mentions: ["두 문제", "기울기"],
    },
    {
      label: "6장", title: "분류 문제라면 정답에 준 확률로 채점한다",
      subtitle: "6장 · 정답의 확률이 낮을 때 손실이 커지는 이유",
      diagram: focus(4, "정답 확률 → 손실"),
      takeaway: "**확률과 로그**는 분류기의 답을 손실로 바꾸는 데 쓰인다",
      narration: "이번에는 분류 문제를 보자. 모델이 정답에 낮은 확률을 줄수록 벌점이 커지도록 손실을 정할 수 있다. 그 원리를 이해하려고 확률과 로그를 먼저 익힌다.",
      mentions: ["확률과 로그"],
    },
    {
      label: "7장", title: "여러 층이 계산한 답에서 거꾸로 출발한다",
      subtitle: "7장 · 각 층의 수가 손실에 미친 영향",
      diagram: focus(5, "출력층 → 앞 층"),
      takeaway: "**역전파**는 마지막 층에서 앞 층으로 변화율을 전한다",
      narration: "여러 층을 거쳐 답을 구했다면 어느 층을 얼마나 고칠지 알아야 한다. 역전파로 출력층에서 앞 층까지 각 수에 대한 손실의 변화율을 계산한다.",
      mentions: ["역전파", "출력층"],
    },
    {
      label: "8장", title: "처음의 두 문제로 돌아와 1을 1.25로 고친다",
      subtitle: "8장 · 기울기와 학습률로 한 걸음 정하기",
      diagram: focus(6, "1 → 1.25"),
      takeaway: "**최적화** 규칙이 실제로 움직일 거리를 정한다",
      narration: "처음의 두 문제로 돌아가 최적화 규칙을 적용한다. 기울기 −2.5에 학습률 0.1을 곱해 현재 수 1에서 빼면 1.25다. 8장에서는 시작값을 3으로 둔 별도 예로 갱신 방법을 비교한다.",
      mentions: ["두 문제", "기울기", "최적화"],
    },
  ],
};
