import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** dezero-nn의 절 머리 흐름 그림. θ=2·g=0.5·η=0.1과 β=0.9는 본문의 설명용 가정 값이다. */

export const DZ_ACTIVATION: ShortExplainerSpec = {
  id: "dz-activation",
  tag: "활성화",
  question: "층 사이에 왜 꺾나?",
  scenes: [
    {
      label: "꺾기",
      title: "선형 출력에 비선형 함수를 씌운다",
      subtitle: "ReLU · sigmoid · tanh · GELU",
      diagram: {
        nodes: [
          { id: "lin", label: "Linear 출력", role: "선형 값", x: C[0], y: R[0], tone: "base" },
          { id: "act", label: "활성화", role: "꺾어 주기", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "lin", to: "act" }],
        pulses: [{ from: "lin", to: "act", kind: "request" }],
        marks: [{ x: C[1] + 64, y: R[1] + 24, text: "층 사이에", anchor: "middle", tone: "muted" }],
        highlight: ["act"],
      },
      takeaway: "**활성화**가 층을 하나로 합쳐지지 않게 한다",
      narration: "Linear 출력을 그대로 다음 Linear에 넣으면 전체가 선형 하나가 된다. 활성화를 거쳐야 입력에 따라 다른 경계를 배운다.",
      mentions: ["Linear 출력", "활성화"],
    },
    {
      label: "미분",
      title: "forward에서 얻은 값을 backward가 다시 쓴다",
      subtitle: "sigmoid y = 0.8",
      diagram: {
        nodes: [
          { id: "lin", label: "Linear 출력", role: "선형 값", x: C[0], y: R[0], tone: "base" },
          { id: "act", label: "활성화", role: "꺾어 주기", x: C[1], y: R[0], tone: "base" },
          { id: "der", label: "미분 재사용", role: "0.8 → 0.16", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "lin", to: "act" }, { from: "act", to: "der" }],
        pulses: [{ from: "act", to: "der", kind: "request" }],
        highlight: ["der"],
      },
      takeaway: "**미분 재사용**은 y = 0.8이면 0.16이다",
      narration: "sigmoid의 출력이 y일 때 미분은 y(1−y)라서 지수함수를 다시 부르지 않는다. y가 0.8이면 0.16이다. GELU는 forward에 쓴 근사식과 같은 식을 미분한다.",
      mentions: ["미분 재사용"],
    },
    {
      label: "자리",
      title: "함수는 모양이 아니라 쓰는 자리로 고른다",
      subtitle: "출력층·gate·중간층",
      diagram: {
        nodes: [
          { id: "lin", label: "Linear 출력", role: "선형 값", x: C[0], y: R[0], tone: "base" },
          { id: "act", label: "활성화", role: "꺾어 주기", x: C[1], y: R[0], tone: "base" },
          { id: "der", label: "미분 재사용", role: "y(1−y)", x: C[1], y: R[1], tone: "base" },
          { id: "pick", label: "쓸 자리", role: "목적에 따라", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "lin", to: "act" }, { from: "act", to: "der" }, { from: "der", to: "pick" }],
        pulses: [{ from: "der", to: "pick", kind: "request" }],
        highlight: ["pick"],
      },
      takeaway: "**쓸 자리**에 따라 함수를 고른다",
      narration: "sigmoid는 이진 확률이나 gate에, 여러 class의 마지막 층은 softmax와 cross-entropy를 함께 쓴다. 쓸 자리와 gradient 특성을 보고 고른다.",
      mentions: ["쓸 자리"],
    },
  ],
};

export const DZ_OPTIMIZER: ShortExplainerSpec = {
  id: "dz-optimizer",
  tag: "갱신",
  question: "gradient를 어떻게 걸음으로?",
  scenes: [
    {
      label: "SGD",
      title: "gradient 반대쪽으로 학습률만큼 옮긴다",
      subtitle: "g = 0.5, η = 0.1",
      diagram: {
        nodes: [
          { id: "w", label: "가중치 하나", role: "θ = 2", x: C[0], y: R[0], tone: "base" },
          { id: "sgd", label: "SGD 걸음", role: "2 → 1.95", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "w", to: "sgd" }],
        pulses: [{ from: "w", to: "sgd", kind: "request" }],
        marks: [{ x: C[1] + 64, y: R[1] + 24, text: "θ − 0.1×0.5", anchor: "middle", tone: "muted" }],
        highlight: ["sgd"],
      },
      takeaway: "**SGD 걸음**은 θ를 2에서 1.95로 옮긴다",
      narration: "가중치 하나 θ=2에서 gradient가 0.5이고 학습률이 0.1이면, SGD 걸음은 0.05를 빼 1.95로 만든다.",
      mentions: ["가중치 하나", "SGD 걸음"],
    },
    {
      label: "상태",
      title: "Adam은 방향과 크기의 평균을 파라미터마다 들고 있다",
      subtitle: "1차 m, 2차 v",
      diagram: {
        nodes: [
          { id: "w", label: "가중치 하나", role: "θ = 2", x: C[0], y: R[0], tone: "base" },
          { id: "sgd", label: "SGD 걸음", role: "2 → 1.95", x: C[1], y: R[0], tone: "base" },
          { id: "mom", label: "Adam 상태", role: "m과 v", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "w", to: "sgd" }, { from: "sgd", to: "mom" }],
        pulses: [{ from: "sgd", to: "mom", kind: "request" }],
        highlight: ["mom"],
      },
      takeaway: "**Adam 상태**는 파라미터마다 따로 둔다",
      narration: "Adam 상태는 gradient의 1차 평균 m과 제곱의 평균 v다. 두 값은 파라미터마다 따로 저장한다.",
      mentions: ["Adam 상태"],
    },
    {
      label: "보정",
      title: "0에서 시작한 평균은 처음에 작게 나온다",
      subtitle: "첫 m은 0.05",
      diagram: {
        nodes: [
          { id: "w", label: "가중치 하나", role: "θ = 2", x: C[0], y: R[0], tone: "base" },
          { id: "sgd", label: "SGD 걸음", role: "2 → 1.95", x: C[1], y: R[0], tone: "base" },
          { id: "mom", label: "Adam 상태", role: "m과 v", x: C[1], y: R[1], tone: "base" },
          { id: "fix", label: "편향 보정", role: "1−0.9ᵗ로 나눔", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "w", to: "sgd" }, { from: "sgd", to: "mom" }, { from: "mom", to: "fix" }],
        pulses: [{ from: "mom", to: "fix", kind: "request" }],
        highlight: ["fix"],
      },
      takeaway: "**편향 보정**이 작게 나온 평균을 되돌린다",
      narration: "β=0.9에서 첫 m은 0.5의 10%인 0.05다. 편향 보정은 1−0.9ᵗ로 나눠 0.5로 되돌린다.",
      mentions: ["편향 보정"],
    },
    {
      label: "이름표",
      title: "상태는 순번이 아니라 ID에 묶는다",
      subtitle: "checkpoint에 함께 저장",
      diagram: {
        nodes: [
          { id: "w", label: "가중치 하나", role: "θ = 2", x: C[0], y: R[0], tone: "base" },
          { id: "sgd", label: "SGD 걸음", role: "2 → 1.95", x: C[1], y: R[0], tone: "base" },
          { id: "mom", label: "Adam 상태", role: "m과 v", x: C[1], y: R[1], tone: "base" },
          { id: "fix", label: "편향 보정", role: "1−0.9ᵗ로 나눔", x: C[0], y: R[1], tone: "base" },
          { id: "id", label: "파라미터 ID", role: "상태의 주인", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "w", to: "sgd" }, { from: "sgd", to: "mom" }, { from: "mom", to: "fix" }, { from: "fix", to: "id" }],
        pulses: [{ from: "fix", to: "id", kind: "request" }],
        highlight: ["id"],
      },
      takeaway: "**파라미터 ID**가 바뀌면 상태가 엉뚱한 곳에 붙는다",
      narration: "순회 순서가 바뀌면 같은 모양의 다른 weight에 상태가 조용히 붙을 수 있다. 파라미터 ID에 묶어 step과 함께 checkpoint에 담는다.",
      mentions: ["파라미터 ID"],
    },
  ],
};

export const DZ_TRAINING: ShortExplainerSpec = {
  id: "dz-training",
  tag: "학습 루프",
  question: "한 step은 어떤 순서일까?",
  scenes: [
    {
      label: "예측",
      title: "고정 batch를 모델에 통과시킨다",
      subtitle: "첫 두 단계",
      diagram: {
        nodes: [
          { id: "fwd", label: "순전파", role: "batch 예측", x: C[0], y: R[0], tone: "base" },
          { id: "loss", label: "loss", role: "스칼라 하나", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "fwd", to: "loss" }],
        pulses: [{ from: "fwd", to: "loss", kind: "request" }],
        marks: [{ x: C[1] + 64, y: R[1] + 24, text: "고정 batch", anchor: "middle", tone: "muted" }],
        highlight: ["loss"],
      },
      takeaway: "**loss**는 예측과 정답의 차이를 수 하나로 만든다",
      narration: "순전파로 batch를 예측하고 loss를 계산한다. logits가 클 때는 행의 최댓값을 빼는 log-sum-exp로 넘침을 막는다.",
      mentions: ["순전파", "loss"],
    },
    {
      label: "미분",
      title: "이전 gradient를 비운 다음 backward를 돌린다",
      subtitle: "누적이 목적이 아니면",
      diagram: {
        nodes: [
          { id: "fwd", label: "순전파", role: "batch 예측", x: C[0], y: R[0], tone: "base" },
          { id: "loss", label: "loss", role: "스칼라 하나", x: C[1], y: R[0], tone: "base" },
          { id: "bwd", label: "비우고 backward", role: "이전 값 지움", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "fwd", to: "loss" }, { from: "loss", to: "bwd" }],
        pulses: [{ from: "loss", to: "bwd", kind: "request" }],
        highlight: ["bwd"],
      },
      takeaway: "**비우고 backward**해야 옛 기울기가 섞이지 않는다",
      narration: "누적할 생각이 없다면 이전 step의 gradient를 먼저 지운다. 그다음 비우고 backward 순서로 파라미터까지 전파한다.",
      mentions: ["비우고 backward"],
    },
    {
      label: "갱신",
      title: "파라미터는 step당 한 번만 바뀐다",
      subtitle: "평가 때는 갱신 없음",
      diagram: {
        nodes: [
          { id: "fwd", label: "순전파", role: "batch 예측", x: C[0], y: R[0], tone: "base" },
          { id: "loss", label: "loss", role: "스칼라 하나", x: C[1], y: R[0], tone: "base" },
          { id: "bwd", label: "비우고 backward", role: "이전 값 지움", x: C[1], y: R[1], tone: "base" },
          { id: "upd", label: "갱신", role: "한 번만", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "fwd", to: "loss" }, { from: "loss", to: "bwd" }, { from: "bwd", to: "upd" }],
        pulses: [{ from: "bwd", to: "upd", kind: "request" }],
        highlight: ["upd"],
      },
      takeaway: "**갱신**은 step마다 한 번이다",
      narration: "optimizer가 갱신을 한 번 한다. 평가 구간에서는 그래프 기록과 dropout을 끄고 갱신하지 않는다.",
      mentions: ["갱신"],
    },
    {
      label: "재개",
      title: "멈췄다 이어도 같은 학습이 되게 한다",
      subtitle: "20 step과 견줌",
      diagram: {
        nodes: [
          { id: "fwd", label: "순전파", role: "batch 예측", x: C[0], y: R[0], tone: "base" },
          { id: "loss", label: "loss", role: "스칼라 하나", x: C[1], y: R[0], tone: "base" },
          { id: "bwd", label: "비우고 backward", role: "이전 값 지움", x: C[1], y: R[1], tone: "base" },
          { id: "upd", label: "갱신", role: "한 번만", x: C[0], y: R[1], tone: "base" },
          { id: "res", label: "저장·재개", role: "12+8 step", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "fwd", to: "loss" }, { from: "loss", to: "bwd" }, { from: "bwd", to: "upd" }, { from: "upd", to: "res" }],
        pulses: [{ from: "upd", to: "res", kind: "request" }],
        highlight: ["res"],
      },
      takeaway: "**저장·재개**에는 weight 말고도 상태가 필요하다",
      narration: "12 step 뒤 저장해 새 process에서 8 step을 잇는다. 저장·재개에는 optimizer 상태, step, RNG, 데이터 위치까지 있어야 연속 20 step과 견줄 수 있다.",
      mentions: ["저장·재개"],
    },
  ],
};
