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
import { OPTIMIZATION_FLOW_SHORT } from "./ai/chapter-optimization.shorts.ts";
import { CONSTRAINED_OUTPUT_FLOW_SHORT } from "./ai/chapter-constrained-output.shorts.ts";
import { RECURRENT_MODELS_FLOW_SHORT } from "./ai/chapter-recurrent-models.shorts.ts";
import { ATTENTION_TRANSFORMER_FLOW_SHORT } from "./ai/chapter-attention-transformer.shorts.ts";
import { THEORY_TRANSFORMER_FLOW_SHORT } from "./ai/part-theory-transformer.shorts.ts";
import { BLOCK_PARTS_FLOW_SHORT } from "./ai/chapter-block-parts.shorts.ts";
import { ENCODER_BERT_FLOW_SHORT } from "./ai/chapter-encoder-bert.shorts.ts";
import { TRAINING_STAGES_FLOW_SHORT } from "./ai/chapter-training-stages.shorts.ts";
import { THEORY_TRAINING_FLOW_SHORT } from "./ai/part-theory-training.shorts.ts";
import { ALIGNMENT_FLOW_SHORT } from "./ai/chapter-alignment.shorts.ts";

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
  {
    layer: "chapter",
    id: "optimization",
    spec: OPTIMIZATION_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "optimizers", position: { input: "θ=3, 평균 4", label: "경사하강", output: "θ=2.6" } },
      { target: "momentum-optimizer", position: { input: "기울기 1, 1, −1", label: "모멘텀", output: "θ=2.639" } },
      { target: "adam-optimizer", position: { input: "기울기 2, −2", label: "Adam", output: "θ≈2.905263" } },
      { target: "training-memory-budget", position: { input: "매개변수 1,000개", label: "학습 메모리", output: "상태 16,000B" } },
    ],
  },
  {
    layer: "chapter",
    id: "constrained-output",
    spec: CONSTRAINED_OUTPUT_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "grammar-constrained-generation", position: { input: "배열의 시작 [0", label: "문법", output: "] 또는 쉼표" } },
      { target: "grammar-tokenizer-decoding", position: { input: "문법과 어휘표", label: "토큰 마스크", output: "허용 0번, 2번" } },
      { target: "structured-generation-serving", position: { input: "도구 호출", label: "요청별 검사", output: "실행 또는 거절" } },
    ],
  },
  {
    layer: "chapter",
    id: "recurrent-models",
    spec: RECURRENT_MODELS_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "rnn", position: { input: "입력 1, 0, 1", label: "상태 갱신", output: "약 0.654" } },
      { target: "bptt", position: { input: "기여분 2, −1, 3", label: "시간 역전파", output: "기울기 4" } },
      { target: "lstm", position: { input: "앞의 기억 2", label: "LSTM", output: "기억 1.375" } },
      { target: "seq2seq", position: { input: "Thank you", label: "번역", output: "고마워요" } },
    ],
  },
  {
    layer: "chapter",
    id: "attention-transformer",
    spec: ATTENTION_TRANSFORMER_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "attention-theory", position: { input: "질의와 키·값 후보", label: "어텐션 이론", output: "비중 2/3·1/3과 섞은 값 (2,2)" } },
      { target: "transformer-architecture", position: { input: "토큰 셋과 Q·K·V 읽기", label: "트랜스포머", output: "블록을 쌓아 어휘 128,000개의 점수" } },
    ],
  },
  {
    layer: "part",
    id: "theory-transformer",
    spec: THEORY_TRANSFORMER_FLOW_SHORT,
    scenes: targets(null, "attention-transformer", "block-parts", "encoder-bert"),
  },
  {
    layer: "chapter",
    id: "block-parts",
    spec: BLOCK_PARTS_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "yarn-rope-extension", position: { input: "순서를 모르는 어텐션 블록", label: "위치 확장", output: "회전으로 넣은 위치와 L=4096→32768 확장" } },
      { target: "gated-activations", position: { input: "위치가 들어간 층 입력", label: "게이트 활성화", output: "값 (2,−3)에 조절값을 곱한 (1.462117, 0.806824)" } },
      { target: "hyper-connections-residual-streams", position: { input: "층이 낸 출력", label: "잔차 통로", output: "n개 stream과 섞는 행렬 제약" } },
    ],
  },
  {
    layer: "chapter",
    id: "encoder-bert",
    spec: ENCODER_BERT_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "bert", position: { input: "이미 주어진 입력 전체", label: "BERT 인코더", output: "양쪽 문맥이 반영된 위치별 상태" } },
      { target: "bert-input-packing", position: { input: "문장 쌍의 토큰 줄", label: "입력 포장", output: "같은 길이의 네 tensor" } },
      { target: "bert-mlm-corruption", position: { input: "정렬된 네 tensor", label: "MLM", output: "선택 위치 1,500의 복원 손실" } },
    ],
  },
  {
    layer: "chapter",
    id: "training-stages",
    spec: TRAINING_STAGES_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "llm-training-stages", position: { input: "코딩 요청과 학습 자료", label: "학습 단계", output: "단계마다 바뀌는 가중치·실행 조건" } },
      { target: "supervised-fine-tuning", position: { input: "시연 응답과 프롬프트", label: "SFT", output: "응답 토큰만 채점하는 손실" } },
    ],
  },
  {
    layer: "part",
    id: "theory-training",
    spec: THEORY_TRAINING_FLOW_SHORT,
    scenes: targets(null, "training-stages", "alignment"),
  },
  {
    layer: "chapter",
    id: "alignment",
    spec: ALIGNMENT_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "rlhf", position: { input: "같은 질문의 응답 쌍과 선호 비교", label: "RLHF", output: "점수 차이 1.5와 정책 갱신" } },
      { target: "dpo", position: { input: "응답 쌍과 기준 정책의 확률", label: "DPO", output: "확률 변화 차이 2.5와 손실 0.25" } },
    ],
  },
];

export const AI_BOOK_FLOW: Readonly<Record<string, BookFlowEntry>> = Object.fromEntries(entries.map((entry) => [flowKey(entry.layer, entry.id), entry]));
