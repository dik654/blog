import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 2부 7장 ‘신경망과 역전파’ 흐름. 부 층 7장 칸(C1·R2)의 확대다: zoom.origin이 그 상자 가운데(222, 173)이고 경로는 "1권 이론 › 왜 되나 › 신경망과 역전파"이다.
 * 장면 i ↔ 본문 절: 7.1 perceptron, 7.2 neural-network, 7.3 activation-functions, 7.4 softmax, 7.5 cross-entropy, 7.6 reverse-mode-autodiff, 7.7 backprop-optimization (맨 앞 장면은 도입, target null).
 * 숫자는 모두 해당 글에 있는 값이다: 7.1은 센서 점수 −0.7·0.3, 7.2는 XOR의 4×2·2×2·2×1, 7.3은 2→0.880797과 기울기 0.104994, 7.4는 점수 ln 2와 0에서 2/3·1/3,
 * 7.5는 기록 A·A·B·C의 평균 길이 1.5와 1.75자리, 7.6은 3→6→42와 되돌아오는 13·26·39, 7.7은 (2/3, −2/3).
 * 주인공 ‘입력값’은 6장에서 이어받은 분홍 원 점이고, 이 장에서는 층을 지나 손실이 되었다가 변화율로 되돌아오는 값이다.
 * 무대 틀: 상자 8개를 시계 방향 한 길로 모두 처음부터 놓는다(입력값 C0·R0 → 퍼셉트론 C1·R0 → 신경망 C1·R1 → 활성화 C0·R1 → Softmax C0·R2 → 교차 엔트로피 C1·R2 → 자동 미분 C1·R3 → 역전파 C0·R3).
 * 장면은 도입 1 + 글 7 = 8개로 장 그림 한도 9 안이고, 장면마다 켜지는 칸은 하나라 이전 칸은 흐리게 남고 이어진 선만 늘어난다.
 */
const ZOOM = { path: ["1권 이론", "왜 되나", "신경망과 역전파"], origin: { x: 222, y: 173 } } as const;

const SLOTS = [
  { id: "bundle", label: "입력값", x: C[0], y: R[0] },
  { id: "perceptron", label: "퍼셉트론", x: C[1], y: R[0] },
  { id: "network", label: "신경망", x: C[1], y: R[1] },
  { id: "activation", label: "활성화 함수", x: C[0], y: R[1] },
  { id: "softmax", label: "Softmax", x: C[0], y: R[2] },
  { id: "entropy", label: "교차 엔트로피", x: C[1], y: R[2] },
  { id: "autodiff", label: "자동 미분", x: C[1], y: R[3] },
  { id: "backprop", label: "역전파", x: C[0], y: R[3] },
] as const;

const ROLES = {
  bundle: "입력",
  perceptron: "선 하나로 가르기",
  network: "층을 쌓아 XOR",
  activation: "값을 구부리기",
  softmax: "점수를 확률로",
  entropy: "확률을 비용으로",
  autodiff: "계산을 기록",
  backprop: "손실에서 거꾸로",
};

/** index번째 칸을 켠다(0이면 도입). roles는 켜진 칸의 role과 입력값의 role을 바꾼다. */
function scene(index: number, bundleRole: string, activeRole?: string, label: string = SLOTS[0].label) {
  const nodes = SLOTS.map((slot, i): ShortNode => {
    if (i === 0) return { ...slot, label, role: bundleRole, tone: "base" };
    if (index >= 3 && index <= 5 && slot.id === "perceptron") return { ...slot, role: "곱하고 더하기", tone: "muted" };
    if (index >= 3 && index <= 5 && slot.id === "network") {
      const role = index === 3 ? "층의 점수 2" : index === 4 ? "점수 ln 2, 0" : "세 글자의 점수";
      return { ...slot, role, tone: "base" };
    }
    if (index === 5 && slot.id === "softmax") return { ...slot, role: "세 글자 확률표", tone: "base" };
    if (index === 7 && slot.id === "softmax") return { ...slot, role: "예측 (2/3, 1/3)", tone: "base" };
    return { ...slot, role: i === index && activeRole ? activeRole : ROLES[slot.id], tone: i === index ? "accent" : "muted" };
  });
  // 3→6→42는 별도 계산이다. 역전파 예에서는 두 후보의 예측과 정답을 함께 쓴다.
  const path = SLOTS.slice(0, index + 1).filter((slot) =>
    (index !== 4 && index !== 5) || slot.id !== "activation",
  );
  const edges = index === 6 ? [{ from: "bundle", to: "autodiff" }]
    : index === 7 ? [
        { from: "softmax", to: "entropy" },
        { from: "entropy", to: "autodiff" },
        { from: "autodiff", to: "backprop" },
        { from: "bundle", to: "backprop" },
      ]
    : path.slice(1).map((slot, i) => ({ from: path[i].id, to: slot.id }));
  const incoming = edges.filter((edge) => edge.to === SLOTS[index].id);
  return {
    nodes,
    edges,
    pulses: incoming.map((edge) => ({ ...edge, kind: index === 7 ? ("payload" as const) : ("request" as const) })),
    marks: index === 5 ? [{ x: 222, y: 109, text: "기록 A, A, B, C", tone: "accent" as const }] : undefined,
    zoom: ZOOM,
    highlight: [SLOTS[index].id],
  };
}

export const NEURAL_NETWORKS_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-neural-networks",
  tag: "7장 신경망",
  question: "틀린 예측을 어떻게 고쳐 나갈까?",
  scenes: [
    {
      label: "입력값",
      title: "입력에서 예측을 구하고 손실에서 거꾸로 변화율을 계산한다",
      subtitle: "장의 흐름: 퍼셉트론에서 역전파까지",
      diagram: scene(0, "문 센서 둘"),
      takeaway: "**입력값**으로 손실을 구한 뒤 변화율을 거꾸로 계산한다",
      narration: "6장까지 모은 도구로 이 장은 층을 쌓은 계산을 만든다. 퍼셉트론이 입력을 점수 하나로 줄여 가르고, 신경망이 그 계산을 층으로 쌓고, 활성화 함수가 값을 구부린다. Softmax와 교차 엔트로피가 점수를 확률과 비용으로 바꾼 뒤, 자동 미분과 역전파가 손실에서 거꾸로 변화율을 보낸다.",
      mentions: ["퍼셉트론", "역전파"],
    },
    {
      label: "퍼셉트론",
      title: "두 센서를 점수 0.3 하나로 줄여 문을 연다",
      subtitle: "7.1절 · 입력을 점수로 줄이고 부호만 남기기",
      diagram: scene(1, "(1, 1)", "점수 −0.7, 0.3", "센서 입력"),
      takeaway: "**퍼셉트론**은 입력을 점수 하나로 줄여 0보다 큰지만 본다",
      narration: "문의 센서 두 개가 모두 켜진 (1, 1)에서만 문이 열려야 한다. 두 센서에 0.5씩 곱해 더하고 0.7을 빼면 네 점수는 −0.7, −0.2, −0.2, 0.3이다. 0보다 큰 마지막 점수만 문을 연다. 이 계산은 직선 하나로 가를 수 있는 문제까지만 풀어서, 직선으로 못 가르는 XOR이 다음 글의 질문이 된다.",
      mentions: ["퍼셉트론", "0.3"],
    },
    {
      label: "신경망",
      title: "은닉 계산 두 개를 거치면 직선으로 못 가르던 XOR이 갈린다",
      subtitle: "7.2절 · 중간 계산이 입력을 새 좌표로 바꾸기",
      diagram: scene(2, "XOR 네 상태", "OR·NAND 은닉 둘", "층의 입력"),
      takeaway: "**신경망**은 은닉층의 새 좌표에서 직선을 다시 긋는다",
      narration: "같은 네 상태로 XOR을 다시 푼다. 은닉 계산 하나는 하나 이상 켜졌는지(OR), 다른 하나는 둘 다 켜진 것은 아닌지(NAND)를 표시하고, 출력이 두 표시가 모두 1인지 본다. 네 상태를 4×2 행렬로 묶으면 첫 가중치는 2×2, 둘째는 2×1이어서 자료 수 4는 그대로 남고 마지막 축만 층의 크기에 맞게 바뀐다.",
      mentions: ["신경망", "XOR"],
    },
    {
      label: "활성화",
      title: "입력 2에서 기울기는 약 0.104994이고 앞에 돌려주는 값은 약 0.314981이다",
      subtitle: "7.3절 · 앞으로 보낼 값과 뒤로 보낼 변화율",
      diagram: scene(3, "입력 2", "2 → 0.880797", "층 사이 점수"),
      takeaway: "**활성화 함수**는 값을 구부리면서 그 자리의 기울기를 남긴다",
      narration: "곱하고 더하는 계산만 이으면 한 번의 계산으로 합쳐지므로 층 사이에 값을 구부리는 함수가 필요하다. 활성화 함수인 Sigmoid에 2를 넣으면 약 0.880797이 나온다. 이 자리의 기울기는 약 0.104994다. 반올림하기 전의 기울기에 뒤에서 받은 변화율 3을 곱하면 앞에 돌려주는 값은 약 0.314981이다. 계단 함수에서는 이 자리의 기울기가 0이다.",
      mentions: ["활성화 함수", "0.880797"],
    },
    {
      label: "Softmax",
      title: "점수 ln 2와 0이 확률 2/3과 1/3이 된다",
      subtitle: "7.4절 · 점수를 합이 1인 몫으로 나누기",
      diagram: scene(4, "ln 2와 0", "2/3과 1/3", "두 점수"),
      takeaway: "**Softmax**는 후보들이 같은 합계를 나누어 갖게 만든다",
      narration: "마지막 층이 낸 두 점수 ln 2와 0은 그대로 확률로 읽을 수 없다. 지수로 바꾸면 2와 1이고 합 3으로 나누면 2/3과 1/3이 된다. 점수가 0인 후보도 몫을 가지며, 둘째 점수를 ln 2로 올리면 첫 후보의 몫이 1/2로 줄어든다. 공유하는 분모가 후보들을 서로 묶기 때문이다.",
      mentions: ["Softmax", "2/3"],
    },
    {
      label: "교차 엔트로피",
      title: "기록 A, A, B, C의 평균 비용은 확률표에 따라 달라진다",
      subtitle: "7.5절 · 확률을 더할 수 있는 비용으로 바꾸기",
      diagram: scene(5, "A, A, B, C", "평균 1.5 대 1.75", "기록"),
      takeaway: "**교차 엔트로피**는 실제 비중으로 평균낸 비용이다",
      narration: "기록 A, A, B, C를 A=0, B=10, C=11로 적으면 6자리이고 평균 1.5자리다. C를 짧게 준 표로 적으면 7자리, 평균 1.75자리로 늘어난다. 달라진 것은 기록이 아니라 쓴 표다. 예측이 실제 글자에 준 확률이 작을수록 비용이 커지는 이 평균이 교차 엔트로피이고, Softmax의 확률을 학습에 쓰는 손실로 바꾼다.",
      mentions: ["교차 엔트로피", "1.75"],
    },
    {
      label: "자동 미분",
      title: "3→6→42를 거꾸로 되짚으면 13, 26, 39가 남는다",
      subtitle: "7.6절 · 앞으로 값을 기록하고 뒤로 변화율을 더하기",
      diagram: scene(6, "3 → 6 → 42", "42에서 13, 26, 39", "계산 기록"),
      takeaway: "**자동 미분**은 계산 순서를 기록해 거꾸로 변화율을 모은다",
      narration: "이번에는 새 예로 계산 과정을 거슬러 올라간다. 3에 2를 곱해 6을 만들고 6을 제곱해 6을 더하면 42다. 앞으로 계산하는 동안 연산 순서와 중간값을 기록해 둔다. 거꾸로 돌 때는 42의 변화율 1에서 출발해, 제곱을 지난 길의 12와 그대로 더한 길의 1이 6에서 만나 13이 된다. 이 13에서 곱셈의 두 입력으로 가면 26과 39다. 결과 하나에 입력이 많아도 한 번만 거꾸로 돌면 된다.",
      mentions: ["자동 미분", "26"],
    },
    {
      label: "역전파",
      title: "예측에서 정답을 빼면 점수의 변화율 (2/3, −2/3)이 남는다",
      subtitle: "7.7절 · 손실에서 가중치까지 변화율을 나누어 보내기",
      diagram: scene(7, "정답 (0, 1)", "G=(2/3, −2/3)", "학습 예시"),
      takeaway: "**역전파**는 점수의 변화율을 입력·가중치·편향으로 나눈다",
      narration: "Softmax와 교차 엔트로피를 함께 미분하면 점수의 변화율은 예측에서 정답을 뺀 값이다. 예측 (2/3, 1/3)에서 정답 (0, 1)을 빼면 (2/3, −2/3)이다. 이 값을 입력 행렬의 전치와 곱해 가중치의 변화율을, 행으로 합쳐 편향의 변화율을 만들며, 변화율의 모양은 원래 수의 모양과 같아야 한다. 이렇게 얻은 변화율이 다음 장에서 곱할 수를 고치는 재료가 된다.",
      mentions: ["역전파", "(2/3, −2/3)"],
    },
  ].map(withBranches("neural-networks")),
};
