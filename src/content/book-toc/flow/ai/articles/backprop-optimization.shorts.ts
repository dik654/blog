// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 parts, 장면 5 why-reuse, 장면 6 names, 장면 7 loss-function, 장면 8 trace, 장면 9 tensor-backward, 장면 10 source-paper, 장면 11 source-code, 장면 12 boundaries
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/backprop-optimization(1권 2부 7장 7.7절). 장 층(chapter:neural-networks)의 "역전파" 칸(C0·R3)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(12개, 순서 그대로): 위 주석의 목록과 같다. 이 글은 Overview·LossFunction·BackpropDerivation 세 파일만 렌더한다
 * (Softmax·ForwardPass·ChainRule은 7.4·7.6 글의 절이다).
 * 무대 틀: 주인공 "학습 예시"(속이 빈 분홍 원)는 장 층과 같은 자리(C0·R0)에서 입력 (1,2)로 시작해 점수·답·오차를 거쳐 변화율로 되돌아온다.
 * 숫자는 모두 글에 있는 값이다: 입력 (1,2), 점수 (ln 2, 0), 답 (2/3, 1/3), 정답 (0, 1), 오차 ln 3 ≈ 1.098612,
 * 곱셈 값 0.001 변화에 둘째 점수 +0.001·+0.002, 차분 ≈ −1.332889와 정확한 −4/3, 확률 0.8의 오차 ≈ 0.223144,
 * G=(2/3, −2/3), dW=[[2/3,−2/3],[4/3,−4/3]], db=(2/3,−2/3), dX₁≈0.462098, 원문 식 (6)·(7), 공식 코드 168·196·198·200행, .grad −8/3(가정).
 * 질문 하나: 변화율을 어느 수에 얼마씩 보낼까?
 */
const ZOOM = { path: ["1권 이론", "왜 되나", "신경망과 역전파"], origin: { x: 222, y: 22 } } as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "s1", x: C[1], y: R[0] },
  { id: "s2", x: C[1], y: R[1] },
  { id: "s3", x: C[0], y: R[1] },
  { id: "s4", x: C[0], y: R[2] },
] as const;

/** 학습 예시(req)에서 시작해 s1→s2→s3→s4로 이어지는 같은 길. 마지막 상자가 이번 장면의 새 요소다. */
function scene(
  label: string,
  title: string,
  subtitle: string,
  reqRole: string,
  steps: readonly Spec[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
) {
  const nodes: ShortNode[] = [{ id: "req", label: "학습 예시", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
  steps.forEach(([l, role, tone], i) => {
    const slot = SLOTS[i];
    nodes.push({ id: slot.id, label: l, role, x: slot.x, y: slot.y, tone: tone ?? (i === steps.length - 1 ? "accent" : "base") });
  });
  const edges = steps.map((_, i) => ({ from: i === 0 ? "req" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = SLOTS[steps.length - 1].id;
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges,
      pulses: [{ from: steps.length > 1 ? SLOTS[steps.length - 2].id : "req", to: last, kind: "payload" as const }],
      zoom: ZOOM,
      highlight: [last],
    },
    takeaway,
    narration,
    mentions: mentions.filter((m) => norm(takeaway + narration).includes(norm(m))),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-backprop",
  tag: "신경망 역전파",
  question: "변화율을 어느 수에 얼마씩 보낼까?",
  scenes: [
    scene(
      "개요",
      "오답 하나가 곱셈 값마다 다른 신호를 보낸다",
      "1절 · 둘째가 정답인데 둘째에 1/3",
      "입력 (1,2)",
      [["오차 하나", "답 2/3, 1/3"], ["공유 곱셈 값", "입력에 공통으로 씀"]],
      "오차는 하나여도 **곱셈 값**마다 닿는 길이 다르다",
      "학습 예시의 입력 (1,2)로 구한 확률은 첫째가 2/3, 둘째가 1/3인데 정답은 둘째라서 오차 하나가 남는다. 이 오차를 줄이려면 입력에 공통으로 쓰인 곱셈 값을 얼마나 바꿔야 하는지 알아야 한다. 각 값의 변화가 답에 닿는 길은 서로 다르다.",
      ["학습 예시", "오차 하나", "공유 곱셈 값"],
    ),
    scene(
      "순서",
      "답과 오차를 만든 뒤 같은 계산을 반대로 따라간다",
      "2절 · 점수, 비율, 오차",
      "입력 (1,2)",
      [["두 점수", "(ln 2, 0)"], ["배정한 비율", "(2/3, 1/3)"], ["오차 ln 3", "약 1.098612"]],
      "돌아올 때는 **두 점수**의 변화율부터 구한다",
      "학습 예시의 입력 (1,2)는 두 점수 (ln 2, 0)이 된다. 각각을 양수로 바꿔 합 3으로 나누면 비율은 (2/3, 1/3)이다. 정답인 둘째의 1/3으로 센 오차 ln 3은 약 1.098612이다. 뒤로 돌아올 때는 두 점수의 변화율부터 구한다.",
      ["학습 예시", "두 점수", "배정한 비율", "오차 ln 3"],
    ),
    scene(
      "사례",
      "같은 0.001도 입력 2에서는 점수를 두 배 움직인다",
      "3절 · 입력 1의 값과 입력 2의 값",
      "입력 (1,2)",
      [["입력 1의 값", "둘째 점수 +0.001"], ["입력 2의 값", "둘째 점수 +0.002"], ["오차의 차분", "약 −1.332889"]],
      "차분 약 **−1.332889**는 정확한 −4/3에 가깝다",
      "이 학습 예시에서 입력 1에 붙은 값을 0.001 늘리면 둘째 점수는 0.001 늘고, 입력 2에 붙은 값을 같은 폭으로 늘리면 0.002 늘어난다. 오차 1.098612가 약 1.097279로 내려가므로 차분은 약 −1.332889이고, 뒤에서 구할 정확한 값 −4/3에 가깝다.",
      ["학습 예시", "입력 1의 값", "입력 2의 값", "오차의 차분"],
    ),
    scene(
      "구분",
      "공유 곱셈 값과 자료마다 다른 입력을 구분한다",
      "4절 · 복사하면 안 된다",
      "입력 (1,2)",
      [["입력 1·2", "이번 자료의 값"], ["공유 곱셈 값", "신호×입력"], ["더하는 값", "신호 그대로"]],
      "신호를 **공유 값** 넷에 똑같이 복사하지 않는다",
      "학습 예시의 입력 1·2는 이번 자료의 값이고 공유 곱셈 값은 다른 자료도 함께 쓴다. 입력 1에 붙은 값은 신호에 1을 곱하고 입력 2에 붙은 값은 2를 곱하며, 더하는 값은 점수의 신호를 그대로 받는다.",
      ["학습 예시", "입력 1·2", "공유 곱셈 값", "더하는 값"],
    ),
    scene(
      "재사용",
      "받은 변화율을 입력 1과 2에 다시 쓴다",
      "5절 · 전체 계산을 되풀이하지 않는다",
      "점수의 변화율",
      [["입력 1과 2", "같은 값을 재사용"], ["배열 크기", "곱셈 수와 저장량"], ["합 또는 평균", "정의에 따라 다름"]],
      "비용은 층 수보다 **배열 크기**에 달렸다",
      "점수 둘에서 받은 변화율을 학습 예시의 두 입력 1과 2에 각각 적용한다. 같은 층이어도 배열 크기가 커지면 곱셈 수와 저장량이 늘어난다. 같은 자료를 복제하면 합 오차의 변화율은 두 배이고 평균 오차의 변화율은 그대로여서, 합 또는 평균을 먼저 정한다.",
      ["학습 예시", "입력 1과 2", "배열 크기", "합 또는 평균"],
    ),
    scene(
      "이름",
      "이미 본 값과 두 작업에 이름을 붙인다",
      "6절 · X, W, Z, p, L, Gradient",
      "Input X",
      [["Logits Z", "[[ln2,0]]"], ["Scalar loss L", "ln3"], ["Gradient", "둘째 점수에 −2/3"]],
      "**Gradient**는 한 칸을 바꿀 때 오차가 변하는 비율이다",
      "Input X는 [[1,2]]이고 가중치 W와 bias b가 만든 Logits Z는 [[ln2,0]]이다. 정답과 비교한 Scalar loss L은 ln3이고, 이 오차를 되짚어 얻는 Gradient는 이번 사례에서 둘째 점수에 −2/3이다.",
      ["Input X", "Logits Z", "Scalar loss L", "Gradient"],
    ),
    scene(
      "손실",
      "오차의 정의가 돌아올 신호의 뜻과 크기를 정한다",
      "7절 · −ln(p정답)과 출발값",
      "정답 (0,1)",
      [["오차 −ln p", "정답에 준 확률"], ["확률 0.8", "오차 약 0.223144"], ["출발값 1", "dL/dL = 1"]],
      "scalar 하나의 **출발값 1**에서 미분이 이어진다",
      "학습 예시의 정답이 (0,1)일 때 정답에 준 확률을 p라 하면 오차는 −ln p이다. 확률 1/3은 ln3이고 확률 0.8은 약 0.223144이다. 단일 scalar에서 시작하면 출발값 1로 전체 미분을 연결할 수 있다.",
      ["학습 예시", "오차 −ln p", "확률 0.8", "출발값 1"],
    ),
    scene(
      "추적",
      "두 점수의 신호를 입력과 짝지으면 네 가중치의 답이 나온다",
      "8절 · G, dW, db, dX",
      "답 (2/3, 1/3)",
      [["신호 G", "(2/3, −2/3)"], ["dW", "(4/3, −4/3)"], ["dX₁", "약 0.462098"]],
      "**dW** 둘째 행은 입력 2를 곱해 (4/3, −4/3)이다",
      "학습 예시의 예측값 (2/3, 1/3)에서 정답 (0,1)을 빼면 점수의 신호 G=(2/3, −2/3)이다. 입력 2를 곱한 dW의 둘째 행은 (4/3, −4/3)이고, 입력 쪽으로 돌아간 dX₁은 약 0.462098이다.",
      ["학습 예시", "신호 G", "dW", "dX₁"],
    ),
    scene(
      "모양",
      "전치 위치와 합산 축은 모양과 미분으로 확인한다",
      "9절 · p−y, B×D, D×C, B×C",
      "신호 G",
      [["열 합", "p−y=(2/3, −2/3)"], ["XᵀG", "W와 같은 모양"], ["복제와 평균", "합 2배, 평균 1/2"]],
      "**XᵀG**는 W와 같은 D×C 모양이다",
      "이 학습 예시의 신호 G는 열 합으로 p−y=(2/3, −2/3)이 된다. X는 B×D, W는 D×C, G는 B×C이므로 XᵀG는 W와 같은 D×C이다. 같은 자료를 복제하면 합 loss는 가중치와 편향의 변화율이 2배이고 평균 loss는 입력 쪽 변화율이 행마다 1/2이 된다.",
      ["학습 예시", "열 합", "XᵀG", "복제와 평균"],
    ),
    scene(
      "원문",
      "1986년 원문 식에 같은 숫자를 넣는다",
      "10절 · 식 (6)과 식 (7)",
      "신호 −2/3",
      [["원문 식 (6)", "(−2/3)×2 = −4/3"], ["원문 식 (7)", "입력 쪽 0.462098"]],
      "원문 식 (6)은 뒤 기여에 입력을 곱해 **−4/3**을 낸다",
      "학습 예시에서 둘째 점수의 신호 −2/3에 입력 2를 곱하는 원문 식 (6)은 −4/3을 낸다. 입력 쪽으로 모으는 원문 식 (7)은 (2/3)ln2+(−2/3)×0으로 8절의 약 0.462098과 같다.",
      ["학습 예시", "원문 식 (6)", "원문 식 (7)"],
    ),
    scene(
      "코드",
      "저장 방향이 달라도 공식 코드는 같은 변화율을 낸다",
      "11절 · 168·196·198·200행",
      "신호 G",
      [["weight", "Wᵀ를 저장"], ["grad_weight", "dW의 전치"], ["반환 순서", "세 값이 나옴"]],
      "**grad_weight**는 본문의 가중치 변화율을 전치한 값이다",
      "이 학습 예시의 신호 G를 공식 코드의 grad_output에 넣는다. 코드는 W 대신 weight=Wᵀ를 저장해서 198행의 grad_weight가 본문 가중치 변화율의 전치이고, 반환 순서는 input, weight, bias이다.",
      ["학습 예시", "weight", "grad_weight", "반환 순서"],
    ),
    scene(
      "경계",
      "gradient 계산이 끝나도 가중치는 아직 그대로다",
      "12절 · backward, clipping, optimizer.step()",
      "변화율 −4/3",
      [["backward", ".grad에 쌓임"], ["clipping", "gradient만 조절"], ["optimizer", "step()에서 바뀜"], ["비우지 않음", ".grad −8/3 (가정)", "warn"]],
      "가중치는 **optimizer**의 step()에서 바뀐다",
      "이번 학습 예시에서 구한 변화율 −4/3은 backward가 .grad에 쌓은 값이고 clipping은 이 값의 크기를 조절할 수 있다. 가중치를 바꾸는 곳은 optimizer의 step()이다. 비우지 않고 backward를 한 번 더 부르면 .grad가 −8/3이 된다(가정).",
      ["학습 예시", "backward", "clipping", "optimizer", "비우지 않음"],
    ),
  ],
};
