import { flowKey, type BookFlowEntry, type FlowScene } from "./types.ts";
import { AI_BOOK_FLOW_SHORT } from "./ai/book.shorts.ts";
import { INFERENCE_VOLUME_FLOW_SHORT } from "./ai/volume-inference.shorts.ts";
import { INFERENCE_ONE_SERVER_FLOW_SHORT } from "./ai/part-inference-one-server.shorts.ts";
import { RUN_MEASURE_SIZE_FLOW_SHORT } from "./ai/chapter-run-measure-size.shorts.ts";
import { INSIDE_ONE_STEP_FLOW_SHORT } from "./ai/chapter-inside-one-step.shorts.ts";
import { THEORY_VOLUME_FLOW_SHORT } from "./ai/volume-theory.shorts.ts";
import { THEORY_WHAT_FLOW_SHORT } from "./ai/part-theory-what.shorts.ts";
import { TOKEN_TO_NEXT_TOKEN_FLOW_SHORT } from "./ai/chapter-token-to-next-token.shorts.ts";
import { WORD_VECTORS_FLOW_SHORT } from "./ai/chapter-word-vectors.shorts.ts";
import { THEORY_WHY_FLOW_SHORT } from "./ai/part-theory-why.shorts.ts";
import { LEARNING_LOOP_FLOW_SHORT } from "./ai/chapter-learning-loop.shorts.ts";
import { LINEAR_ALGEBRA_FLOW_SHORT } from "./ai/chapter-linear-algebra.shorts.ts";
import { DERIVATIVES_FLOW_SHORT } from "./ai/chapter-derivatives.shorts.ts";
import { PROBABILITY_FLOW_SHORT } from "./ai/chapter-probability.shorts.ts";
import { NEURAL_NETWORKS_FLOW_SHORT } from "./ai/chapter-neural-networks.shorts.ts";

const targets = (...ids: readonly (string | null)[]): readonly FlowScene[] => ids.map((target) => ({ target }));

/**
 * AI 책의 흐름 애니메이션 원장. 키는 flowKey(layer, id)이다.
 * 시범은 책 전체, 2권(inference), 그 안의 1부(inference-one-server), 1·2장(run-measure-size, inside-one-step)이다.
 * 장면 i는 spec.scenes[i]이고 target은 아래 층 항목의 id(chapter 층은 절 slug)이다. 맨 앞 null은 도입 장면이다.
 */
const entries: readonly BookFlowEntry[] = [
  {
    layer: "book",
    id: "ai",
    spec: AI_BOOK_FLOW_SHORT,
    scenes: targets(null, "theory", "inference", "agents", "build"),
  },
  {
    layer: "volume",
    id: "inference",
    spec: INFERENCE_VOLUME_FLOW_SHORT,
    scenes: targets(null, "inference-one-server", "inference-many-gpus", "inference-build-cluster", "inference-operate"),
  },
  {
    layer: "part",
    id: "inference-one-server",
    spec: INFERENCE_ONE_SERVER_FLOW_SHORT,
    scenes: targets(null, "run-measure-size", "inside-one-step", "kv-memory", "kernel-runtime"),
  },
  {
    layer: "chapter",
    id: "run-measure-size",
    spec: RUN_MEASURE_SIZE_FLOW_SHORT,
    scenes: targets(
      null,
      "kv-cache-fundamentals",
      "vllm-serving",
      "serving-latency-metrics-and-slo",
      "model-vram-budgeting",
      "llm-serving-capacity",
      "inference-optimization-layers",
    ),
  },
  {
    layer: "chapter",
    id: "inside-one-step",
    spec: INSIDE_ONE_STEP_FLOW_SHORT,
    scenes: targets(null, "vllm-scheduler", "continuous-batching-step-anatomy", "prefill-decode-phase-dynamics"),
  },
  {
    layer: "volume",
    id: "theory",
    spec: THEORY_VOLUME_FLOW_SHORT,
    scenes: targets(null, "theory-what", "theory-why", "theory-transformer", "theory-training", "theory-extend", "theory-branches"),
  },
  {
    layer: "part",
    id: "theory-what",
    spec: THEORY_WHAT_FLOW_SHORT,
    scenes: targets(null, "token-to-next-token", "word-vectors"),
  },
  {
    layer: "chapter",
    id: "token-to-next-token",
    spec: TOKEN_TO_NEXT_TOKEN_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "llm-token-big-picture", position: { input: "문장 한 줄", label: "큰 그림", output: "다음 토큰" } },
      { target: "tokenizer", position: { input: "문자열", label: "토크나이저", output: "토큰 번호" } },
      { target: "llm-sampling-strategies", position: { input: "확률 분포", label: "샘플링", output: "토큰 하나" } },
    ],
  },
  {
    layer: "chapter",
    id: "word-vectors",
    spec: WORD_VECTORS_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "word2vec", position: { input: "단어 번호", label: "Word2Vec", output: "입력 벡터" } },
      { target: "distributional-semantics", position: { input: "주변 단어", label: "분포 의미론", output: "빈도 벡터" } },
    ],
  },
  {
    layer: "part",
    id: "theory-why",
    spec: THEORY_WHY_FLOW_SHORT,
    scenes: targets(null, "learning-loop", "linear-algebra", "derivatives", "probability", "neural-networks", "optimization"),
  },
  {
    layer: "chapter",
    id: "learning-loop",
    spec: LEARNING_LOOP_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "deep-learning-overview", position: { input: "스위치 둘", label: "표현", output: "답 0 또는 1" } },
      { target: "supervised-learning-loop", position: { input: "예측과 정답", label: "학습", output: "고친 값" } },
      { target: "train-validation-test", position: { input: "새 자료", label: "평가", output: "오답률" } },
    ],
  },
  {
    layer: "chapter",
    id: "linear-algebra",
    spec: LINEAR_ALGEBRA_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "math-vectors-inner-products", position: { input: "숫자 묶음", label: "길이·내적", output: "길이 5, 가로 (3,0)" } },
      { target: "math-matrices-svd", position: { input: "벡터와 규칙", label: "행렬·SVD", output: "(10,8), 방향별 배율" } },
    ],
  },
  {
    layer: "chapter",
    id: "derivatives",
    spec: DERIVATIVES_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "math-functions-composition", position: { input: "숫자 묶음", label: "함수와 합성", output: "중간값 7, 합성 49" } },
      { target: "math-functions-derivatives-gradients", position: { input: "이어진 계산", label: "미분·연쇄법칙", output: "배율 6, 14×3=42" } },
      { target: "math-gradients-jacobians", position: { input: "입력별 배율", label: "기울기·야코비안", output: "기울기 (4,3), 야코비안 표" } },
    ],
  },
  {
    layer: "chapter",
    id: "probability",
    spec: PROBABILITY_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "math-exponents-logarithms", position: { input: "숫자 묶음", label: "지수·로그", output: "1/8과 지수 −3, 곱을 합으로" } },
      { target: "math-probability-expectation-variance", position: { input: "곱으로 쌓인 가능성", label: "확률·조건부", output: "네 기록 1/4씩, 조건부 1/2과 2/3" } },
      { target: "math-random-variables-expectation", position: { input: "기록과 비중", label: "확률변수·평균", output: "비중 1/4·1/2·1/4, 기댓값 1" } },
      { target: "math-variance-sampling", position: { input: "점수 분포와 평균", label: "분산·표본", output: "분산 1/2, 평균의 분산 1/4" } },
    ],
  },
  {
    layer: "chapter",
    id: "neural-networks",
    spec: NEURAL_NETWORKS_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "perceptron", position: { input: "문 센서 둘의 입력", label: "퍼셉트론", output: "점수 −0.7·0.3, 직선 하나의 한계" } },
      { target: "neural-network", position: { input: "직선으로 못 가른 XOR", label: "신경망", output: "은닉 계산 둘과 4×2·2×2·2×1 행렬" } },
      { target: "activation-functions", position: { input: "층 사이의 점수", label: "활성화 함수", output: "2→0.880797과 기울기 0.104994" } },
      { target: "softmax", position: { input: "마지막 층의 점수", label: "Softmax", output: "확률 2/3과 1/3" } },
      { target: "cross-entropy", position: { input: "확률표와 실제 기록", label: "교차 엔트로피", output: "평균 비용 1.5 대 1.75자리" } },
      { target: "reverse-mode-autodiff", position: { input: "손실까지 이어진 계산", label: "자동 미분", output: "되돌아오는 변화율 13·26·39" } },
      { target: "backprop-optimization", position: { input: "점수와 정답의 차이", label: "역전파", output: "점수 변화율 (2/3, −2/3)과 가중치·편향 변화율" } },
    ],
  },
];

export const AI_BOOK_FLOW: Readonly<Record<string, BookFlowEntry>> = Object.fromEntries(entries.map((entry) => [flowKey(entry.layer, entry.id), entry]));
