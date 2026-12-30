import { THEORY_BRANCHES_FLOW_SHORT } from "./ai/part-theory-branches.shorts.ts";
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
import { LONG_CONTEXT_FLOW_SHORT } from "./ai/chapter-long-context.shorts.ts";
import { THEORY_EXTEND_FLOW_SHORT } from "./ai/part-theory-extend.shorts.ts";
import { MIXTURE_OF_EXPERTS_FLOW_SHORT } from "./ai/chapter-mixture-of-experts.shorts.ts";
import { EFFICIENCY_AND_THINKING_FLOW_SHORT } from "./ai/chapter-efficiency-and-thinking.shorts.ts";
import { SMALL_MODELS_FLOW_SHORT } from "./ai/chapter-small-models.shorts.ts";
import { MODEL_ARCHITECTURES_FLOW_SHORT } from "./ai/chapter-model-architectures.shorts.ts";
import { AUTOENCODERS_FLOW_SHORT } from "./ai/chapter-autoencoders.shorts.ts";
import { SIGNAL_MATH_FLOW_SHORT } from "./ai/chapter-signal-math.shorts.ts";
import { GENERATIVE_BASICS_FLOW_SHORT } from "./ai/chapter-generative-basics.shorts.ts";
import { GAN_FLOW_SHORT } from "./ai/chapter-gan.shorts.ts";
import { DIFFUSION_FLOW_SHORT } from "./ai/chapter-diffusion.shorts.ts";
import { IMAGE_MODEL_ADAPTATION_FLOW_SHORT } from "./ai/chapter-image-model-adaptation.shorts.ts";
import { VISION_FLOW_SHORT } from "./ai/chapter-vision.shorts.ts";
import { SCENE_3D_FLOW_SHORT } from "./ai/chapter-scene-3d.shorts.ts";
import { WORLD_MODELS_FLOW_SHORT } from "./ai/chapter-world-models.shorts.ts";
import { ROBOT_ACTION_FLOW_SHORT } from "./ai/chapter-robot-action.shorts.ts";
import { TIME_SERIES_FLOW_SHORT } from "./ai/chapter-time-series.shorts.ts";
import { KV_MEMORY_FLOW_SHORT } from "./ai/chapter-kv-memory.shorts.ts";
import { KERNEL_RUNTIME_FLOW_SHORT } from "./ai/chapter-kernel-runtime.shorts.ts";
import { INSIDE_SERVER_FLOW_SHORT } from "./ai/chapter-inside-server.shorts.ts";
import { INFERENCE_MANY_GPUS_FLOW_SHORT } from "./ai/part-inference-many-gpus.shorts.ts";
import { SPLIT_ACROSS_GPUS_FLOW_SHORT } from "./ai/chapter-split-across-gpus.shorts.ts";
import { BETWEEN_SERVERS_FLOW_SHORT } from "./ai/chapter-between-servers.shorts.ts";
import { DEVICE_MEMORY_PATH_FLOW_SHORT } from "./ai/chapter-device-memory-path.shorts.ts";
import { INFERENCE_BUILD_CLUSTER_FLOW_SHORT } from "./ai/part-inference-build-cluster.shorts.ts";
import { BEFORE_DELIVERY_FLOW_SHORT } from "./ai/chapter-before-delivery.shorts.ts";
import { REQUIREMENTS_TO_BOM_FLOW_SHORT } from "./ai/chapter-requirements-to-bom.shorts.ts";
import { FACILITY_AND_ACCEPTANCE_FLOW_SHORT } from "./ai/chapter-facility-and-acceptance.shorts.ts";
import { SCHEDULER_STORAGE_NODE_FLOW_SHORT } from "./ai/chapter-scheduler-storage-node.shorts.ts";
import { INFERENCE_OPERATE_FLOW_SHORT } from "./ai/part-inference-operate.shorts.ts";
import { OPERATE_SERVING_FLOW_SHORT } from "./ai/chapter-operate-serving.shorts.ts";
import { DATACENTER_BUILD_FLOW_SHORT } from "./ai/chapter-datacenter-build.shorts.ts";
import { NODE_FAILURES_FLOW_SHORT } from "./ai/chapter-node-failures.shorts.ts";
import { DATACENTER_KOREA_FLOW_SHORT } from "./ai/chapter-datacenter-korea.shorts.ts";
import { DATACENTER_OPERATIONS_FLOW_SHORT } from "./ai/chapter-datacenter-operations.shorts.ts";
import { ENGINES_AND_MODELS_FLOW_SHORT } from "./ai/chapter-engines-and-models.shorts.ts";
import { AGENTS_VOLUME_FLOW_SHORT } from "./ai/volume-agents.shorts.ts";
import { AGENTS_LOOP_FLOW_SHORT } from "./ai/part-agents-loop.shorts.ts";
import { AGENT_LOOP_FLOW_SHORT } from "./ai/chapter-agent-loop.shorts.ts";
import { REASONING_WITH_TOOLS_FLOW_SHORT } from "./ai/chapter-reasoning-with-tools.shorts.ts";
import { TOOL_CONTRACT_FLOW_SHORT } from "./ai/chapter-tool-contract.shorts.ts";
import { WORKFLOW_OR_AGENT_FLOW_SHORT } from "./ai/chapter-workflow-or-agent.shorts.ts";
import { CACHE_AND_COST_FLOW_SHORT } from "./ai/chapter-cache-and-cost.shorts.ts";
import { AGENTS_CONTEXT_FLOW_SHORT } from "./ai/part-agents-context.shorts.ts";
import { CONTEXT_WINDOW_FLOW_SHORT } from "./ai/chapter-context-window.shorts.ts";
import { MANY_TOOLS_FLOW_SHORT } from "./ai/chapter-many-tools.shorts.ts";
import { MEMORY_FLOW_SHORT } from "./ai/chapter-memory.shorts.ts";
import { DELEGATION_FLOW_SHORT } from "./ai/chapter-delegation.shorts.ts";
import { AGENTS_CAPABILITIES_FLOW_SHORT } from "./ai/part-agents-capabilities.shorts.ts";
import { MCP_FLOW_SHORT } from "./ai/chapter-mcp.shorts.ts";
import { SKILLS_FLOW_SHORT } from "./ai/chapter-skills.shorts.ts";
import { AGENTS_SAFETY_FLOW_SHORT } from "./ai/part-agents-safety.shorts.ts";
import { APPROVAL_SANDBOX_FLOW_SHORT } from "./ai/chapter-approval-sandbox.shorts.ts";
import { PROMPT_INJECTION_FLOW_SHORT } from "./ai/chapter-prompt-injection.shorts.ts";
import { AGENT_EVALS_FLOW_SHORT } from "./ai/chapter-agent-evals.shorts.ts";
import { FAILURE_MODES_FLOW_SHORT } from "./ai/chapter-failure-modes.shorts.ts";
import { AGENTS_OPERATE_FLOW_SHORT } from "./ai/part-agents-operate.shorts.ts";
import { LONG_RUNNING_FLOW_SHORT } from "./ai/chapter-long-running.shorts.ts";
import { BUILD_VOLUME_FLOW_SHORT } from "./ai/volume-build.shorts.ts";
import { BUILD_DATA_TO_MODEL_FLOW_SHORT } from "./ai/part-build-data-to-model.shorts.ts";
import { DATA_FEATURES_FLOW_SHORT } from "./ai/chapter-data-features.shorts.ts";
import { EXPERIMENT_BASELINE_FLOW_SHORT } from "./ai/chapter-experiment-baseline.shorts.ts";
import { METRICS_FLOW_SHORT } from "./ai/chapter-metrics.shorts.ts";
import { REGISTRY_REPRODUCTION_FLOW_SHORT } from "./ai/chapter-registry-reproduction.shorts.ts";
import { SEARCH_ENSEMBLE_FLOW_SHORT } from "./ai/chapter-search-ensemble.shorts.ts";
import { TRAINING_PIPELINE_FLOW_SHORT } from "./ai/chapter-training-pipeline.shorts.ts";
import { VALIDATION_DESIGN_FLOW_SHORT } from "./ai/chapter-validation-design.shorts.ts";
import { EMBEDDING_RETRIEVAL_FLOW_SHORT } from "./ai/chapter-embedding-retrieval.shorts.ts";
import { LLM_APP_OPERATIONS_FLOW_SHORT } from "./ai/chapter-llm-app-operations.shorts.ts";
import { LORA_FLOW_SHORT } from "./ai/chapter-lora.shorts.ts";
import { PRACTICAL_CV_FLOW_SHORT } from "./ai/chapter-practical-cv.shorts.ts";
import { BUILD_LLM_PRODUCT_FLOW_SHORT } from "./ai/part-build-llm-product.shorts.ts";
import { RAG_FLOW_SHORT } from "./ai/chapter-rag.shorts.ts";
import { BUILD_BY_TASK_FLOW_SHORT } from "./ai/part-build-by-task.shorts.ts";
import { TABULAR_FLOW_SHORT } from "./ai/chapter-tabular.shorts.ts";
import { ADAPT_DATA_FLOW_SHORT } from "./ai/chapter-adapt-data.shorts.ts";
import { BUILD_ADAPT_FLOW_SHORT } from "./ai/part-build-adapt.shorts.ts";
import { ADAPT_DECIDE_FLOW_SHORT } from "./ai/chapter-adapt-decide.shorts.ts";
import { ADAPT_EVAL_SHIP_FLOW_SHORT } from "./ai/chapter-adapt-eval-ship.shorts.ts";
import { ADAPT_SMALL_FLOW_SHORT } from "./ai/chapter-adapt-small.shorts.ts";
import { ADAPT_TRAIN_FLOW_SHORT } from "./ai/chapter-adapt-train.shorts.ts";
import { ONTOLOGY_ACTIONS_FLOW_SHORT } from "./ai/chapter-ontology-actions.shorts.ts";
import { ONTOLOGY_AGENT_TOOLS_FLOW_SHORT } from "./ai/chapter-ontology-agent-tools.shorts.ts";
import { ONTOLOGY_DESIGN_FLOW_SHORT } from "./ai/chapter-ontology-design.shorts.ts";
import { ONTOLOGY_LIFT_FLOW_SHORT } from "./ai/chapter-ontology-lift.shorts.ts";
import { ONTOLOGY_TRADITIONS_FLOW_SHORT } from "./ai/chapter-ontology-traditions.shorts.ts";
import { BUILD_ONTOLOGY_FLOW_SHORT } from "./ai/part-build-ontology.shorts.ts";
import { ONTOLOGY_WALKTHROUGH_FLOW_SHORT } from "./ai/chapter-ontology-walkthrough.shorts.ts";
import { BUILD_SHRINK_SCRATCH_FLOW_SHORT } from "./ai/part-build-shrink-and-scratch.shorts.ts";
import { COMPRESSION_FLOW_SHORT } from "./ai/chapter-compression.shorts.ts";
import { FIELD_DATA_FLOW_SHORT } from "./ai/chapter-field-data.shorts.ts";
import { BUILD_FIELD_FLOW_SHORT } from "./ai/part-build-field.shorts.ts";
import { FIELD_ROLE_FLOW_SHORT } from "./ai/chapter-field-role.shorts.ts";
import { FIELD_TWELVE_WEEKS_FLOW_SHORT } from "./ai/chapter-field-twelve-weeks.shorts.ts";
import { FROM_SCRATCH_FLOW_SHORT } from "./ai/chapter-from-scratch.shorts.ts";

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
    layer: "volume",
    id: "theory",
    spec: THEORY_VOLUME_FLOW_SHORT,
    scenes: targets(null, "theory-what", "theory-why", "theory-transformer", "theory-training", "theory-extend", "theory-branches"),
  },
  {
    layer: "part",
    id: "theory-branches",
    spec: THEORY_BRANCHES_FLOW_SHORT,
    scenes: targets(null, "recurrent-models", "autoencoders", "signal-math", "generative-basics", "gan", "diffusion", "image-model-adaptation", "vision", "scene-3d", "world-models", "robot-action", "time-series"),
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
      { target: "math-functions-composition", position: { input: "입력값 2", label: "함수와 합성", output: "중간값 7, 합성 49" } },
      { target: "math-functions-derivatives-gradients", position: { input: "입력값 3과 이어진 계산", label: "미분·연쇄법칙", output: "배율 6, 14×3=42" } },
      { target: "math-gradients-jacobians", position: { input: "입력값 (2, −1)", label: "기울기·야코비안", output: "기울기 (4,3), 야코비안 표" } },
    ],
  },
  {
    layer: "chapter",
    id: "probability",
    spec: PROBABILITY_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "math-exponents-logarithms", position: { input: "앞면 확률 1/2, 세 번 던지기", label: "지수·로그", output: "1/8과 지수 −3, 곱을 합으로" } },
      { target: "math-probability-expectation-variance", position: { input: "곱으로 쌓인 가능성", label: "확률·조건부", output: "네 기록 1/4씩, 조건부 1/2과 2/3" } },
      { target: "math-random-variables-expectation", position: { input: "기록과 비중", label: "확률변수·평균", output: "비중 1/4·1/2·1/4, 기댓값 1" } },
      { target: "math-variance-sampling", position: { input: "점수 기록 3·2·2·1과 평균", label: "분산·표본", output: "분산 1/2, 평균의 분산 1/4" } },
    ],
  },
  {
    layer: "chapter",
    id: "neural-networks",
    spec: NEURAL_NETWORKS_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "perceptron", position: { input: "문 센서 둘의 입력", label: "퍼셉트론", output: "점수 −0.7·0.3, 직선 하나의 한계" } },
      { target: "neural-network", position: { input: "층의 입력이 될 XOR 네 상태", label: "신경망", output: "은닉 계산 둘과 4×2·2×2·2×1 행렬" } },
      { target: "activation-functions", position: { input: "층 사이 점수 2", label: "활성화 함수", output: "2→0.880797과 기울기 0.104994" } },
      { target: "softmax", position: { input: "마지막 층의 두 점수 ln 2와 0", label: "Softmax", output: "확률 2/3과 1/3" } },
      { target: "cross-entropy", position: { input: "확률표와 실제 기록", label: "교차 엔트로피", output: "평균 비용 1.5 대 1.75자리" } },
      { target: "reverse-mode-autodiff", position: { input: "계산 기록 3 → 6 → 42", label: "자동 미분", output: "되돌아오는 변화율 13·26·39" } },
      { target: "backprop-optimization", position: { input: "학습 예시의 점수와 정답 차이", label: "역전파", output: "점수 변화율 (2/3, −2/3)과 가중치·편향 변화율" } },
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
      { target: "attention-theory", position: { input: "질의와 키 둘, 대응하는 값", label: "어텐션 이론", output: "비중 2/3·1/3과 섞은 값 (2,2)" } },
      { target: "transformer-architecture", position: { input: "토큰 줄 [BOS, 나는, 밥을]", label: "트랜스포머", output: "블록을 쌓아 어휘 128,000개의 점수" } },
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
      { target: "bert", position: { input: "이미 주어진 토큰 줄 전체", label: "BERT 인코더", output: "양쪽 문맥이 반영된 위치별 상태" } },
      { target: "bert-input-packing", position: { input: "문장 쌍의 토큰 줄", label: "입력 포장", output: "같은 길이의 네 tensor" } },
      { target: "bert-mlm-corruption", position: { input: "토큰 줄에 맞춘 네 tensor", label: "MLM", output: "선택 위치 1,500의 복원 손실" } },
    ],
  },
  {
    layer: "chapter",
    id: "training-stages",
    spec: TRAINING_STAGES_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "llm-training-stages", position: { input: "코딩 모델과 학습 자료", label: "학습 단계", output: "단계마다 바뀌는 가중치·실행 조건" } },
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
  {
    layer: "chapter",
    id: "long-context",
    spec: LONG_CONTEXT_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "linear-attention-and-state-space-models", position: { input: "길게 쌓인 토큰 기록", label: "선형·SSM", output: "고정 크기 state와 검색 한계" } },
      { target: "sparse-windowed-attention-patterns", position: { input: "state로 줄여도 남는 검색 한계", label: "창·희소", output: "미리 줄인 볼 범위와 hybrid 층" } },
    ],
  },
  {
    layer: "part",
    id: "theory-extend",
    spec: THEORY_EXTEND_FLOW_SHORT,
    scenes: targets(null, "constrained-output", "long-context", "mixture-of-experts", "efficiency-and-thinking", "small-models", "model-architectures"),
  },
  {
    layer: "chapter",
    id: "mixture-of-experts",
    spec: MIXTURE_OF_EXPERTS_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "mixture-of-experts", position: { input: "FFN 앞의 토큰 하나", label: "전문가 여럿", output: "고른 전문가 둘의 가중합 0.60·0.40" } },
      { target: null },
    ],
  },
  {
    layer: "chapter",
    id: "efficiency-and-thinking",
    spec: EFFICIENCY_AND_THINKING_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "llm-efficiency-map", position: { input: "점수를 고정한 두 구성", label: "효율 지도", output: "과제당 140,000GB 대 24,000GB" } },
      { target: "thinking-tokens-and-effort", position: { input: "생각을 길게 쓰는 구성", label: "생각 토큰", output: "풀이 163토큰과 청구 0.078달러, 노력 단계" } },
      { target: "cost-per-solved-task", position: { input: "생각 길이와 청구 식", label: "과제당 비용", output: "성공당 0.0528 대 0.0371달러, 손익분기 22,750토큰" } },
    ],
  },
  {
    layer: "chapter",
    id: "small-models",
    spec: SMALL_MODELS_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "small-language-model-design", position: { input: "작은 모델의 설정과 크기 제한", label: "작은 모델", output: "단어표·깊이·저장량을 센 예산표" } },
      { target: null },
    ],
  },
  {
    layer: "chapter",
    id: "model-architectures",
    spec: MODEL_ARCHITECTURES_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "kimi-k3-architecture", position: { input: "토큰 하나", label: "Kimi K3", output: "MLA 24층, 토큰당 27KiB 기록" } },
      { target: "motif-3-architecture", position: { input: "토큰 하나", label: "Motif 3", output: "314B 중 13.2B 활성, 전문가 384개 중 8개" } },
    ],
  },
  {
    layer: "chapter",
    id: "autoencoders",
    spec: AUTOENCODERS_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "autoencoder", position: { input: "숫자 네 개로 된 입력 한 묶음", label: "오토인코더", output: "두 숫자 통로와 복원 오차" } },
      { target: "linear-autoencoder-pca", position: { input: "두 숫자 통로를 가진 복원 모델", label: "선형·PCA", output: "주성분 부분공간과 정리의 경계" } },
      { target: "denoising-masked-autoencoders", position: { input: "입력과 정답이 같은 복원", label: "손상 복원", output: "손상본에서 원본으로" } },
      { target: "sparse-autoencoder", position: { input: "복원 목표와 희소 제약", label: "희소 AE", output: "언어 모델 내부를 소수 특징 방향으로" } },
    ],
  },
  {
    layer: "chapter",
    id: "signal-math",
    spec: SIGNAL_MATH_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "math-complex-numbers-oscillations", position: { input: "점의 위치와 돌릴 양", label: "복소수 회전", output: "네 번 돌려 (3,4)로 복귀, 회전 성분 X₁=12+16i" } },
      { target: "fft", position: { input: "일정 간격으로 기록한 값 1, 2, 3, 4", label: "FFT", output: "회전별 합 (10,0), (−2,2), (−2,0), (−2,−2)" } },
      { target: "math-differential-equations-numerical-solvers", position: { input: "현재 양과 변화율", label: "미분방정식", output: "1→0.5→0.25와 간격 조건" } },
    ],
  },
  {
    layer: "chapter",
    id: "generative-basics",
    spec: GENERATIVE_BASICS_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "generative-theory", position: { input: "관측값과 조건", label: "생성 모델 지도", output: "분포를 쓰는 규칙과 계산 가능성 기준" } },
      { target: "autoregressive-generative-models", position: { input: "앞 칸 정보가 주어진 열", label: "자기회귀", output: "열 확률 .3과 순서대로 뽑는 생성" } },
      { target: "latent-variable-generative-models", position: { input: "원인을 모르는 관측값", label: "숨은 원인", output: "p(x)=.35와 ELBO 하한" } },
      { target: "vae", position: { input: "근사 사후 분포 q와 ELBO", label: "VAE", output: "인코더·디코더와 KL로 확인하는 잠재 변수" } },
    ],
  },
  {
    layer: "chapter",
    id: "gan",
    spec: GAN_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "gan", position: { input: "잠재 벡터 z와 진짜 표본", label: "GAN", output: "표본을 만드는 쪽과 점수를 매기는 쪽의 겨루기" } },
      { target: "gan-training-dynamics", position: { input: "두 신경망의 손실", label: "학습 역학", output: "번갈아 갱신과 실패 진단" } },
    ],
  },
  {
    layer: "chapter",
    id: "diffusion",
    spec: DIFFUSION_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "diffusion-models", position: { input: "잡음 낀 그림 한 장", label: "손상과 복원", output: "잡음 쌍 만들기와 복원 방향 묻기" } },
      { target: "diffusion-continuous-time", position: { input: "섞는 잡음과 복원 방향", label: "연속시간 전송", output: "경로의 속도와 풀이기 호출 수" } },
      { target: "latent-diffusion-guidance", position: { input: "경로와 풀이기 호출 수", label: "잠재공간 생성", output: "64×64 격자와 조건 방향" } },
      { target: "diffusion-transformer-architecture", position: { input: "작은 격자와 조건", label: "복원기 구조", output: "1024개 token과 같은 모양의 예측" } },
      { target: "modern-image-model-stack", position: { input: "복원기와 격자 압축기", label: "전체 조립", output: "부품별 경계와 학습 단계" } },
    ],
  },
  {
    layer: "chapter",
    id: "image-model-adaptation",
    spec: IMAGE_MODEL_ADAPTATION_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "image-video-lora-architecture", position: { input: "붙일 자리를 정할 이미지·영상 모델", label: "붙일 자리", output: "학습할 module 범위와 평가 항목" } },
      { target: "multi-component-finetuning-vram", position: { input: "붙일 자리가 정해진 어댑터", label: "VRAM 예산", output: "부품별 메모리 합과 줄이는 손잡이" } },
      { target: "in-context-lora", position: { input: "어댑터를 올릴 메모리 예산", label: "IC-LoRA", output: "참고와 목표를 한 줄로 잇는 조건 넣기" } },
    ],
  },
  {
    layer: "chapter",
    id: "vision",
    spec: VISION_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "cnn", position: { input: "숫자 격자로 놓인 이미지", label: "합성곱", output: "kernel 하나가 만든 feature map" } },
      { target: "cnn-receptive-fields", position: { input: "층마다 쌓인 feature map", label: "수용 영역", output: "한 칸이 읽는 범위와 실제 영향의 구분" } },
      { target: "resnet", position: { input: "깊이를 더하는 합성곱 층", label: "잔차 연결", output: "입력을 보존하는 block과 backbone feature" } },
      { target: "vision-task-spatial-contracts", position: { input: "backbone이 만든 feature 텐서", label: "출력 좌표", output: "과제별 답의 단위와 보존할 해상도" } },
      { target: "vision-language-model-architecture", position: { input: "과제별 출력과 patch 표현", label: "시각 언어", output: "LLM이 읽는 visual token" } },
    ],
  },
  {
    layer: "chapter",
    id: "scene-3d",
    spec: SCENE_3D_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "scene-3d-big-picture", position: { input: "깊이가 빠진 사진 120장", label: "저장 방식 지도", output: "네 번의 일과 여섯 저장 방식" } },
      { target: "camera-geometry-triangulation", position: { input: "카메라 자리가 필요한 사진", label: "카메라·깊이", output: "투영식과 시차-깊이 식" } },
      { target: "nerf-volume-rendering", position: { input: "광선과 포즈", label: "NeRF", output: "알파 합성식과 함수 저장" } },
      { target: "gaussian-splatting", position: { input: "합성식과 포즈", label: "가우시안", output: "타원체 조각과 실시간 렌더" } },
      { target: "feedforward-3d-reconstruction", position: { input: "카메라 기하와 장면 표현", label: "한 번에 예측", output: "점 지도와 가우시안을 한 번에" } },
    ],
  },
  {
    layer: "chapter",
    id: "world-models",
    spec: WORLD_MODELS_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "world-model-five-meanings", position: { input: "월드 모델이라는 말의 여러 쓰임", label: "다섯 갈래", output: "세 질문과 갈래 지도" } },
      { target: "model-based-rl-imagination", position: { input: "첫째 갈래인 전이 모델", label: "상상 속 학습", output: "짧은 상상, 오차 누적, Dreamer 계보" } },
      { target: "world-model-latent-planning", position: { input: "모델 안에서 후보를 미리 굴린다는 생각", label: "표현 계획", output: "후보 비교와 재관측, 붕괴와 계획 범위의 점검" } },
      { target: "jepa-predict-representations", position: { input: "표현 공간에서 예측하는 갈래", label: "표현 맞히기", output: "네 상자와 행동 없는 사전학습" } },
      { target: "jepa-collapse-and-regularizers", position: { input: "표현을 맞히는 구조의 쉬운 해", label: "붕괴 방지", output: "네 가지 방지법과 증명의 경계" } },
      { target: "jepa-action-conditioned-planning", position: { input: "붕괴를 피한 얼린 인코더", label: "행동 조건", output: "행동 예측기와 CEM 계획, 성공률의 조건" } },
      { target: "jepa-followups-and-open-questions", position: { input: "행동 조건 계획의 결과와 한계", label: "후속 논문", output: "보인 것과 못 본 것의 장부, 계획 범위" } },
      { target: "interactive-video-world-models", position: { input: "행동을 입력으로 받는 영상 갈래", label: "조작 영상", output: "프레임마다 키를 받는 모델과 공개 조건" } },
    ],
  },
  {
    layer: "chapter",
    id: "robot-action",
    spec: ROBOT_ACTION_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "vla-embodiment-gap", position: { input: "‘컵을 집어’ 요청", label: "실행 간극", output: "다섯 실행 계약" } },
      { target: "robot-action-representations", position: { input: "로봇이 쓸 행동 계약", label: "행동 표현", output: "연속·토큰·묶음·분포" } },
    ],
  },
  {
    layer: "chapter",
    id: "time-series",
    spec: TIME_SERIES_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "arima", position: { input: "예측 시점과 범위가 정해진 시계열 한 줄", label: "ARIMA", output: "차분·잔차로 점검한 기준선 예측" } },
      { target: "lstm-timeseries", position: { input: "ARIMA 기준선과 같은 예측 계약", label: "LSTM 예측", output: "같은 예측 시점에서 기준선과 견준 모델 선택" } },
    ],
  },
  {
    layer: "chapter",
    id: "run-measure-size",
    spec: RUN_MEASURE_SIZE_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "kv-cache-fundamentals", position: { input: "질문 한 줄", label: "KV 기록", output: "48→64byte 기록" } },
      { target: "vllm-serving", position: { input: "기록을 남기는 요청", label: "vLLM 입문", output: "차례로 오는 출력 조각" } },
      { target: "serving-latency-metrics-and-slo", position: { input: "응답 도착 시각", label: "지연 측정", output: "지연 분포와 SLO 판정" } },
      { target: "model-vram-budgeting", position: { input: "모델과 요청 길이", label: "VRAM 계산", output: "peak와 남는 여유" } },
      { target: "llm-serving-capacity", position: { input: "KV에 쓸 80 GiB", label: "요청 수용량", output: "최대 길이의 1.45배" } },
      { target: "inference-optimization-layers", position: { input: "100 ms 시간표", label: "최적화 비교", output: "80 ms, 비용은 따로" } },
    ],
  },
  {
    layer: "chapter",
    id: "inside-one-step",
    spec: INSIDE_ONE_STEP_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "vllm-scheduler", position: { input: "기다리는 요청들", label: "토큰 예산", output: "요청별 몫과 순서" } },
      { target: "continuous-batching-step-anatomy", position: { input: "남은 일과 한도", label: "스텝 배정", output: "요청별 토큰 수 목록" } },
      { target: "prefill-decode-phase-dynamics", position: { input: "읽기·생성 섞인 묶음", label: "읽기·생성", output: "다시 잴 조각 크기" } },
      { target: null },
    ],
  },
  {
    layer: "chapter",
    id: "kv-memory",
    spec: KV_MEMORY_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "vllm-paged-attention", position: { input: "길어지는 답의 KV 기록", label: "블록 나눔", output: "블록 순서표와 사용 수" } },
      { target: "serving-memory-admission-and-preemption", position: { input: "블록 단위 공간 장부", label: "받고 내보내기", output: "수용·중단·재개 판정" } },
      { target: "prefix-caching-radix-attention", position: { input: "앞부분이 같은 새 요청", label: "앞부분 공유", output: "재사용할 KV 위치와 잠금" } },
      { target: "kv-cache-tiering-offload-vs-recompute", position: { input: "자리가 차 밀려나는 KV", label: "GPU 밖으로", output: "가져올지 다시 계산할지" } },
    ],
  },
  {
    layer: "chapter",
    id: "kernel-runtime",
    spec: KERNEL_RUNTIME_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "inference-runtime-anatomy", position: { input: "올릴 모델과 GPU 메모리", label: "실행 준비", output: "KV 몫이 정해진 실행 공간" } },
      { target: "launch-overhead-and-cpu-gpu-synchronization", position: { input: "준비된 GPU와 반복 작업", label: "제출과 대기", output: "CPU와 GPU의 시간표" } },
      { target: "flash-attention-io-aware-kernel", position: { input: "질의 하나와 네 위치의 값", label: "어텐션 커널", output: "같은 답, 줄어든 메모리 왕복" } },
    ],
  },
  {
    layer: "chapter",
    id: "inside-server",
    spec: INSIDE_SERVER_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "gpu/gpu-interconnects", position: { input: "GPU 사이를 건널 데이터", label: "GPU 사이 길", output: "확인하고 잰 실제 경로" } },
      { target: null },
    ],
  },
  {
    layer: "part",
    id: "inference-many-gpus",
    spec: INFERENCE_MANY_GPUS_FLOW_SHORT,
    scenes: targets(null, "split-across-gpus", "inside-server", "device-memory-path", "between-servers"),
  },
  {
    layer: "chapter",
    id: "split-across-gpus",
    spec: SPLIT_ACROSS_GPUS_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "tensor-and-pipeline-parallel-inference", position: { input: "여러 GPU에 올릴 모델", label: "나누는 축", output: "축마다 다른 통신량" } },
      { target: "parallelism-strategy-and-placement", position: { input: "축마다 다른 통신량", label: "배치 고르기", output: "축별 GPU 수와 자리" } },
    ],
  },
  {
    layer: "chapter",
    id: "between-servers",
    spec: BETWEEN_SERVERS_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "gpu/hw-network", position: { input: "서버 밖으로 갈 데이터", label: "망 기초", output: "보낼 양과 goodput 상한" } },
      { target: "gpu/rdma-roce", position: { input: "보낼 메모리", label: "RDMA·RoCE", output: "RoCE로 건너간 바이트" } },
      { target: "gpu/roce-congestion-host-vs-switch", position: { input: "한곳에 몰린 흐름", label: "혼잡 제어", output: "멈춤과 감속 신호" } },
      { target: "gpu/gpu-collective-network", position: { input: "rank마다 낸 조각", label: "집합 통신", output: "모두가 받은 합" } },
    ],
  },
  {
    layer: "chapter",
    id: "device-memory-path",
    spec: DEVICE_MEMORY_PATH_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "gpu/device-addresses-and-pinning", position: { input: "1GiB 버퍼", label: "세 주소", output: "고정한 장치 주소" } },
      { target: "gpu/pcie-packets-and-links", position: { input: "장치가 쓸 주소", label: "PCIe 패킷", output: "주소로 가는 패킷" } },
      { target: "gpu/pcie-bar-mmio-dma", position: { input: "주소로 가는 패킷", label: "BAR·DMA", output: "장치가 내는 읽기·쓰기" } },
      { target: "gpu/iommu-acs-and-device-isolation", position: { input: "장치가 낸 주소", label: "IOMMU·ACS", output: "검사하거나 꺾는 길" } },
      { target: "gpu/rdma-verbs-queues-and-doorbells", position: { input: "장치가 닿는 버퍼", label: "큐·초인종", output: "RDMA 쓰기 요청" } },
      { target: "gpu/gpudirect-rdma-address-path", position: { input: "GPU에 있는 버퍼", label: "GPUDirect", output: "NIC가 GPU에 직접" } },
      { target: "gpu/device-io-path-diagnostics", position: { input: "직접 길의 측정값", label: "느린 길 찾기", output: "꺾인 구간" } },
    ],
  },
  {
    layer: "part",
    id: "inference-build-cluster",
    spec: INFERENCE_BUILD_CLUSTER_FLOW_SHORT,
    scenes: targets(null, "before-delivery", "requirements-to-bom", "scheduler-storage-node", "facility-and-acceptance"),
  },
  {
    layer: "chapter",
    id: "before-delivery",
    spec: BEFORE_DELIVERY_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "gpu/datacenter-site-readiness", position: { input: "들일 서버와 랙 후보", label: "현장 준비", output: "바닥·전력·냉각의 한계" } },
      { target: "gpu/hw-power-cooling", originNode: "power", position: { input: "건물의 전력·냉각 조건", label: "전력과 열 계산", output: "고장 때도 버틸 랙 부하" } },
    ],
  },
  {
    layer: "chapter",
    id: "requirements-to-bom",
    spec: REQUIREMENTS_TO_BOM_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "gpu/ai-infrastructure-b300-128-blueprint", originNode: "bom", position: { input: "GPU 128개 주문", label: "요구에서 BOM", output: "16대 구성과 BOM 초안" } },
      { target: "gpu/ai-cluster-software-compatibility", originNode: "ver", position: { input: "분산 작업용 16대와 BOM 초안", label: "호환성 원장", output: "같은 조합의 노드 16대" } },
    ],
  },
  {
    layer: "chapter",
    id: "facility-and-acceptance",
    spec: FACILITY_AND_ACCEPTANCE_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "gpu/b300-rack-power-cooling", position: { input: "올릴 GPU 서버 16대", label: "전력·열 계산", output: "랙별 전력·열 장부" } },
      { target: "gpu/ai-infrastructure-commissioning-acceptance", position: { input: "검수할 클러스터와 랙별 전력·열 장부", label: "검수와 인수", output: "시험 증거와 인수 서명" } },
    ],
  },
  {
    layer: "chapter",
    id: "scheduler-storage-node",
    spec: SCHEDULER_STORAGE_NODE_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "gpu/kubernetes-vs-slurm-gpu-scheduling", position: { input: "같은 조합의 노드 16대", label: "작업 배정", output: "8노드씩 자리 받은 작업" } },
      { target: "gpu/ai-cluster-storage-io", position: { input: "8노드 작업의 데이터와 체크포인트", label: "데이터 경로", output: "복원까지 확인한 저장" } },
    ],
  },
  {
    layer: "part",
    id: "inference-operate",
    spec: INFERENCE_OPERATE_FLOW_SHORT,
    scenes: targets(null, "operate-serving", "node-failures", "datacenter-build", "datacenter-korea", "datacenter-operations", "engines-and-models"),
  },
  {
    layer: "chapter",
    id: "operate-serving",
    spec: OPERATE_SERVING_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "llm-serving-ops", position: { input: "서비스에 온 요청", label: "요청 경로와 운영 규칙", output: "지연 목표와 준비된 서버" } },
      { target: "serving-benchmark-methodology", position: { input: "지연 목표와 준비된 서버", label: "부하를 높여 가며 재기", output: "지연 목표 안의 처리량" } },
      { target: "inference-cost-and-capacity-planning", position: { input: "지연 목표 안의 처리량", label: "GPU 수와 비용 계산", output: "GPU 수와 여유 용량" } },
      { target: "inference-failure-absorption", position: { input: "GPU 수와 여유 용량", label: "죽었을 때 흡수", output: "장애까지 견딜 GPU 풀" } },
      { target: "batch-inference-lane-and-shared-pool", position: { input: "장애까지 견딜 GPU 풀", label: "빈 시간에 배치 채우기", output: "한 풀을 나눠 쓰는 규칙" } },
      { target: "model-sleep-wake-and-load-time", position: { input: "한 풀을 나눠 쓰는 규칙", label: "덜 쓰는 모델 재우기", output: "올릴 서버와 깨우는 시간" } },
    ],
  },
  {
    layer: "chapter",
    id: "datacenter-build",
    spec: DATACENTER_BUILD_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "gpu/dc-ai-build-korea-map", position: { input: "AI 랙을 들일 새 센터", label: "건물 밖 조건 가르기", output: "먼저 따질 전기 일정" } },
      { target: "gpu/dc-site-tier-telecom-entry", position: { input: "전기가 쥔 일정", label: "터와 등급 고르기", output: "터·등급·회선 결정" } },
      { target: "gpu/dc-floor-load-structure", position: { input: "터와 등급이 선 건물", label: "랙 무게를 바닥에 맞춤", output: "랙당 필요한 바닥" } },
      { target: "gpu/dc-liquid-cooling-building-retrofit", position: { input: "바닥에 선 랙의 열", label: "물길을 건물에 들이기", output: "밖으로 나갈 열" } },
      { target: "gpu/dc-water-use-cooling", position: { input: "물에 실려 나온 열", label: "열 버릴 방식 고르기", output: "물과 전력의 맞바꿈" } },
      { target: "gpu/dc-rack-hvdc-power", position: { input: "1MW로 커지는 랙", label: "랙 안 전압 올리기", output: "설비에 넣을 고전압" } },
      { target: "gpu/dc-construction-commissioning", position: { input: "랙이 요구한 설비", label: "발주와 시운전 순서", output: "시험 기록 갖춘 건물" } },
    ],
  },
  {
    layer: "chapter",
    id: "node-failures",
    spec: NODE_FAILURES_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "gpu/gpu-node-failure-triage-and-ettr", originNode: "fix", position: { input: "GPU 한 장이 죽은 학습", label: "분류하고 격리하기", output: "다시 돈 작업과 ETTR" } },
      { target: null },
    ],
  },
  {
    layer: "chapter",
    id: "datacenter-korea",
    spec: DATACENTER_KOREA_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "gpu/dc-grid-impact-assessment-korea", position: { input: "10MW 이상 쓸 센터 계획", label: "전력계통영향평가", output: "평가 통보서와 수전 일정" } },
      { target: "gpu/dc-colocation-due-diligence-ai", position: { input: "평가 통보서와 센터 소개서", label: "계약 전 되묻기", output: "문서로 받은 답과 빈칸" } },
      { target: "gpu/dc-korea-siting-permits-opposition", position: { input: "터의 민원·착공 상태", label: "인허가·주민 갈등 점검", output: "일정 위험과 입지 후보" } },
      { target: "gpu/dc-korea-power-price-ppa-selfgen", position: { input: "40MW 센터의 입지와 전력 사용량", label: "요금·직접 구매 계산", output: "연 전기료와 조달 방법" } },
    ],
  },
  {
    layer: "chapter",
    id: "datacenter-operations",
    spec: DATACENTER_OPERATIONS_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "gpu/dc-power-intake-path", originNode: "power", position: { input: "장비가 들어온 랙", label: "함께 죽는 자리 찾기", output: "끊김에 버티는 전원" } },
      { target: "gpu/dc-power-usage-billing", originNode: "bill", position: { input: "전원을 공급받는 GPU 서버 10대", label: "쓴 양과 최대치 셈", output: "열로 바뀌는 전력" } },
      { target: "gpu/dc-cooling-operations", originNode: "cool", position: { input: "400kW 방에서 열로 바뀐 전력", label: "열 빼고 여유 시간 셈", output: "식혀 둔 랙" } },
      { target: "gpu/dc-rack-floor-practice", originNode: "rack", position: { input: "랙에 설치할 서버 32대", label: "꽂고 닦고 태우기", output: "일하는 서버와 표식" } },
      { target: "gpu/dc-incident-response", originNode: "incident", position: { input: "가동 중인 서버와 배터리 이전 작업", label: "대응 순서 지키기", output: "복구와 되짚은 기록" } },
    ],
  },
  {
    layer: "chapter",
    id: "engines-and-models",
    spec: ENGINES_AND_MODELS_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "inference-engine-design-axes", position: { input: "같은 요청 하나", label: "엔진 비교", output: "작업에 맞는 결정 기준" } },
      { target: null },
    ],
  },
  {
    layer: "volume",
    id: "agents",
    spec: AGENTS_VOLUME_FLOW_SHORT,
    scenes: targets(null, "agents-loop", "agents-context", "agents-capabilities", "agents-safety", "agents-operate"),
  },
  {
    layer: "part",
    id: "agents-loop",
    spec: AGENTS_LOOP_FLOW_SHORT,
    scenes: targets(null, "agent-loop", "tool-contract", "workflow-or-agent", "reasoning-with-tools"),
  },
  {
    layer: "chapter",
    id: "agent-loop",
    spec: AGENT_LOOP_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "agent-loop-foundations", position: { input: "실패 테스트 요청", label: "도구 루프", output: "수정 제안 답" } },
      { target: null },
    ],
  },
  {
    layer: "chapter",
    id: "reasoning-with-tools",
    spec: REASONING_WITH_TOOLS_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "search-based-reasoning-and-test-time-compute", position: { input: "24 만들기 문제와 생성 8번 예산", label: "더 생각하기", output: "검증해 고른 답" } },
      { target: null },
    ],
  },
  {
    layer: "chapter",
    id: "tool-contract",
    spec: TOOL_CONTRACT_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "tool-calling-lifecycle-and-costs", position: { input: "도구 하나로 돈 루프", label: "도구 계약", output: "테스트 통과 답" } },
      { target: null },
    ],
  },
  {
    layer: "chapter",
    id: "workflow-or-agent",
    spec: WORKFLOW_OR_AGENT_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "agent-control-boundaries", position: { input: "원인 모를 고장", label: "루프 경계", output: "test-1에만 반영" } },
      { target: null },
    ],
  },
  {
    layer: "chapter",
    id: "cache-and-cost",
    spec: CACHE_AND_COST_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "agent-prompt-cache-and-cost", position: { input: "매 턴 다시 보내는 모델 입력", label: "앞부분 캐시", output: "싸게 읽는 창 배치" } },
      { target: null },
    ],
  },
  {
    layer: "part",
    id: "agents-context",
    spec: AGENTS_CONTEXT_FLOW_SHORT,
    scenes: targets(null, "context-window", "cache-and-cost", "many-tools", "memory"),
  },
  {
    layer: "chapter",
    id: "context-window",
    spec: CONTEXT_WINDOW_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "context-engineering", position: { input: "40턴 쌓인 대화 기록", label: "차오른 창", output: "덜어 낸 창" } },
      { target: null },
    ],
  },
  {
    layer: "chapter",
    id: "many-tools",
    spec: MANY_TOOLS_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "agent-code-mode", position: { input: "늘어난 도구와 결과", label: "많은 도구", output: "필요한 것만 든 입력" } },
      { target: null },
    ],
  },
  {
    layer: "chapter",
    id: "memory",
    spec: MEMORY_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "agent-memory-lifecycle", position: { input: "테스트 수정 중 알아낸 사실", label: "세션 너머", output: "새 세션이 읽는 색인" } },
      { target: null },
    ],
  },
  {
    layer: "chapter",
    id: "delegation",
    spec: DELEGATION_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "agent-delegation-contracts", position: { input: "자료 두 개 조사 요청", label: "하위 에이전트", output: "중복 뺀 문제 4건" } },
      { target: null },
    ],
  },
  {
    layer: "part",
    id: "agents-capabilities",
    spec: AGENTS_CAPABILITIES_FLOW_SHORT,
    scenes: targets(null, "mcp", "skills", "delegation"),
  },
  {
    layer: "chapter",
    id: "mcp",
    spec: MCP_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "mcp-protocol", position: { input: "티켓 등록 요청", label: "MCP 연결", output: "서버의 실행 결과" } },
      { target: null },
    ],
  },
  {
    layer: "chapter",
    id: "skills",
    spec: SKILLS_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "skills-anatomy", position: { input: "실패 CI 수정 요청", label: "절차 꾸러미", output: "검사 결과와 남은 위험" } },
      { target: null },
    ],
  },
  {
    layer: "part",
    id: "agents-safety",
    spec: AGENTS_SAFETY_FLOW_SHORT,
    scenes: targets(null, "approval-sandbox", "prompt-injection"),
  },
  {
    layer: "chapter",
    id: "approval-sandbox",
    spec: APPROVAL_SANDBOX_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "agent-approval-and-sandbox", position: { input: "로그인 수정 요청", label: "승인·격리", output: "거른 실행 결과" } },
      { target: null },
    ],
  },
  {
    layer: "chapter",
    id: "prompt-injection",
    spec: PROMPT_INJECTION_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "prompt-injection-poisoning-and-data-protection", position: { input: "보고서 요약 요청", label: "주입 경계", output: "권한 안의 실행" } },
      { target: null },
    ],
  },
  {
    layer: "chapter",
    id: "agent-evals",
    spec: AGENT_EVALS_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "agent-verification", position: { input: "결과와 실행 기록", label: "결과 검증", output: "판정과 실패 사유" } },
      { target: null },
    ],
  },
  {
    layer: "chapter",
    id: "failure-modes",
    spec: FAILURE_MODES_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "agent-failure-modes-and-recovery", position: { input: "응답 끊긴 청구", label: "실패 복구", output: "재시도 또는 인계" } },
      { target: null },
    ],
  },
  {
    layer: "part",
    id: "agents-operate",
    spec: AGENTS_OPERATE_FLOW_SHORT,
    scenes: targets(null, "long-running", "agent-evals", "failure-modes"),
  },
  {
    layer: "chapter",
    id: "long-running",
    spec: LONG_RUNNING_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "agent-run-contract", position: { input: "화면 수정 요청", label: "실행 계약", output: "버전 붙은 검사 결과" } },
      { target: null },
    ],
  },
  {
    layer: "volume",
    id: "build",
    spec: BUILD_VOLUME_FLOW_SHORT,
    scenes: targets(null, "build-data-to-model", "build-by-task", "build-llm-product", "build-adapt", "build-ontology", "build-field", "build-shrink-and-scratch"),
  },
  {
    layer: "part",
    id: "build-data-to-model",
    spec: BUILD_DATA_TO_MODEL_FLOW_SHORT,
    scenes: targets(null, "data-features", "experiment-baseline", "validation-design", "metrics", "training-pipeline", "search-ensemble", "registry-reproduction"),
  },
  {
    layer: "chapter",
    id: "data-features",
    spec: DATA_FEATURES_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "eda-workflow", position: { input: "받은 데이터 표", label: "자료 살피기", output: "검증할 가설" } },
      { target: "feature-engineering", position: { input: "검증할 가설", label: "값 만들기", output: "시점에 맞춘 입력" } },
      { target: "data-augmentation", position: { input: "입력과 정답", label: "허용 변화", output: "함께 바꾼 쌍" } },
      { target: "imbalanced-data", position: { input: "입력과 정답", label: "드문 양성", output: "점수로 정한 행동" } },
    ],
  },
  {
    layer: "chapter",
    id: "experiment-baseline",
    spec: EXPERIMENT_BASELINE_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "experiment-tracking", position: { input: "만든 입력과 설정", label: "실행 기록", output: "되짚을 실행" } },
      { target: "competition-workflow", position: { input: "되짚을 실행", label: "평가 약속", output: "행·시점·점수 규칙" } },
      { target: "competition-baseline", position: { input: "행·시점·점수 규칙", label: "첫 결과물", output: "빠짐없는 첫 예측" } },
    ],
  },
  {
    layer: "chapter",
    id: "metrics",
    spec: METRICS_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "evaluation-metrics", position: { input: "행 밖 예측 점수", label: "행동 비용", output: "단위별 평균 비용" } },
      { target: "classification-metrics", position: { input: "점수와 행동 비용", label: "분류 채점", output: "문턱으로 정한 행동" } },
      { target: "regression-metrics", position: { input: "숫자 예측의 오차", label: "회귀 채점", output: "비용에 맞는 예측" } },
    ],
  },
  {
    layer: "chapter",
    id: "registry-reproduction",
    spec: REGISTRY_REPRODUCTION_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "learning-curve-tracking", position: { input: "실행마다 남긴 곡선", label: "곡선 비교", output: "같은 양의 비교" } },
      { target: "model-artifact-registry", position: { input: "비교해 고른 실행", label: "모델 등록", output: "승인한 버전 v21" } },
      { target: "reproducible-ml-execution", position: { input: "승인한 버전 v21", label: "다시 실행", output: "다시 확인한 결과" } },
    ],
  },
  {
    layer: "chapter",
    id: "search-ensemble",
    spec: SEARCH_ENSEMBLE_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "hyperparameter-tuning", position: { input: "끝까지 도는 학습", label: "설정 고르기", output: "고른 설정과 비용" } },
      { target: "search-space-design", position: { input: "탐색 횟수 예산", label: "탐색 공간", output: "실행 가능한 후보" } },
      { target: "ensemble-methods", position: { input: "학습한 후보 모델", label: "모델 합치기", output: "함께 쓸 모델 묶음" } },
    ],
  },
  {
    layer: "chapter",
    id: "training-pipeline",
    spec: TRAINING_PIPELINE_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "training-pipeline", position: { input: "고정한 분할과 지표", label: "이어 학습", output: "이어 받는 저장 상태" } },
      { target: "transfer-learning-practice", position: { input: "이어 받는 학습 루프", label: "전이 학습", output: "고칠 층의 범위" } },
      { target: "lr-scheduling", position: { input: "고칠 층과 자료 수", label: "학습률 일정", output: "갱신 횟수의 일정" } },
      { target: "regularization-practice", position: { input: "학습·검증 손실", label: "벌어진 오차", output: "원인 확인 뒤 처방" } },
      { target: "early-stopping", position: { input: "검증 손실의 궤적", label: "조기 종료", output: "최선의 저장본" } },
    ],
  },
  {
    layer: "chapter",
    id: "validation-design",
    spec: VALIDATION_DESIGN_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "cross-validation", position: { input: "예측 행과 규칙", label: "새 대상 분리", output: "새 대상 분할" } },
      { target: "fold-local-validation", position: { input: "새 대상 분할", label: "전처리 경계", output: "학습에서 배운 상태" } },
      { target: "oof-risk-estimation", position: { input: "분할과 저장 상태", label: "빠진 행 예측", output: "전체 행 위험 0.36" } },
    ],
  },
  {
    layer: "chapter",
    id: "embedding-retrieval",
    spec: EMBEDDING_RETRIEVAL_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "sentence-embeddings", position: { input: "길이가 다른 문장 A와 B", label: "문장 벡터", output: "고정 길이 벡터" } },
      { target: "contrastive-learning", position: { input: "SKU-42 정면과 비교 사진", label: "대조 학습", output: "쌍의 관계와 벡터" } },
      { target: "domain-finetuning", position: { input: "환불 질문에 옛 규정으로 답한 사례", label: "적응 지도", output: "바꿀 자리와 방법" } },
      { target: "bi-encoder-retrieval", position: { input: "질문과 문서", label: "이중 인코더", output: "후보와 새 순서" } },
      { target: "vector-search-and-ann-indexes", position: { input: "검색어에서 얻은 질의 벡터", label: "ANN 색인", output: "가까운 문서 top-k" } },
      { target: "embedding-evaluation", position: { input: "연차를 묻는 평가 질문과 검색 순위", label: "임베딩 평가", output: "통과한 후보 모델" } },
    ],
  },
  {
    layer: "chapter",
    id: "llm-app-operations",
    spec: LLM_APP_OPERATIONS_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "llm-gateway-and-model-routing", position: { input: "모델 호출 하나", label: "gateway 라우팅", output: "채택한 응답" } },
      { target: "llm-application-caching", position: { input: "비슷한 새 질문", label: "응답 캐시", output: "다시 쓴 답" } },
      { target: "llm-monitoring-observability-and-drift", position: { input: "처리한 요청 기록", label: "관측과 drift", output: "느린 구간과 변화" } },
      { target: "rate-limiting-and-reliability-patterns", position: { input: "몰리고 실패한 호출", label: "과부하 방어", output: "처리 또는 거절" } },
    ],
  },
  {
    layer: "chapter",
    id: "lora",
    spec: LORA_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "lora-finetuning", position: { input: "고정한 7B base와 학습 입력", label: "LoRA 원리", output: "작은 adapter" } },
      { target: "lora-training-and-release", position: { input: "학습 대화 한 건", label: "학습과 배포", output: "승인한 배포 묶음" } },
    ],
  },
  {
    layer: "chapter",
    id: "practical-cv",
    spec: PRACTICAL_CV_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "image-classification-pipeline", position: { input: "같은 상품의 사진 파일 네 장", label: "데이터 경계", output: "겹침 없는 분할" } },
      { target: "image-backbone-scaling", position: { input: "224px 사진", label: "백본 비용", output: "해상도별 계산량" } },
      { target: "image-training-stages", position: { input: "img-cls-07의 출발 체크포인트", label: "학습 조건", output: "원인이 갈린 결과" } },
      { target: "image-probability-decisions", position: { input: "분류 예측의 점수 4·2·0", label: "확률과 판정", output: "검토 대기 판정" } },
      { target: "vision-transformer", position: { input: "224×224×3 입력 이미지 한 장", label: "patch 순서열", output: "197개 token" } },
      { target: "vision-backbone-selection", position: { input: "운동화 사진을 쓰는 상품 검색", label: "백본 선택", output: "고른 백본과 근거" } },
    ],
  },
  {
    layer: "part",
    id: "build-llm-product",
    spec: BUILD_LLM_PRODUCT_FLOW_SHORT,
    scenes: targets(null, "rag", "lora", "llm-app-operations"),
  },
  {
    layer: "chapter",
    id: "rag",
    spec: RAG_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "rag-pipeline", position: { input: "환불 규정 질문", label: "RAG 전체 경로", output: "근거 붙은 답" } },
      { target: "rag-ingestion-and-chunking", position: { input: "새 판 v17 원문", label: "수집과 청킹", output: "출처 붙은 조각" } },
      { target: "retrieval-ranking-funnel", position: { input: "질문과 조각 색인", label: "검색과 재정렬", output: "좁힌 근거 후보" } },
      { target: "rag-context-assembly-and-evaluation", position: { input: "근거 후보 문서", label: "문맥 조립과 평가", output: "주장별 근거 판정" } },
    ],
  },
  {
    layer: "part",
    id: "build-by-task",
    spec: BUILD_BY_TASK_FLOW_SHORT,
    scenes: targets(null, "tabular", "practical-cv", "embedding-retrieval"),
  },
  {
    layer: "chapter",
    id: "tabular",
    spec: TABULAR_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "gradient-boosting", position: { input: "55㎡ 집의 첫 예측 4억", label: "경사 부스팅", output: "고친 예측 값" } },
      { target: "xgboost-tree-objective", position: { input: "행마다의 g·h", label: "XGBoost 목적", output: "분할과 잎 값" } },
      { target: "lightgbm-efficient-trees", position: { input: "행 1만 개의 통계", label: "LightGBM", output: "싸게 고른 분할" } },
      { target: "tabular-deep-learning", position: { input: "고객 표 한 줄", label: "표 딥러닝", output: "행 표현과 선택 기준" } },
    ],
  },
  {
    layer: "chapter",
    id: "adapt-data",
    spec: ADAPT_DATA_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "finetuning-data-sourcing", position: { input: "정한 모델과 수단", label: "자료 모으기", output: "출처 적은 자료" } },
      { target: "synthetic-training-data-recipes", position: { input: "모은 자료와 문서", label: "합성하기", output: "거른 합성 문답" } },
      { target: "korean-text-preprocessing", position: { input: "원문 섞인 글", label: "한글 다듬기", output: "형태 통일한 글" } },
      { target: "training-data-quality-gates", position: { input: "모은 문답 쌍", label: "품질 거르기", output: "누출 없는 분할" } },
      { target: "chat-format-and-loss-masking", position: { input: "분할한 자료", label: "대화 형식", output: "학습 파일 한 줄" } },
      { target: null },
    ],
  },
  {
    layer: "part",
    id: "build-adapt",
    spec: BUILD_ADAPT_FLOW_SHORT,
    scenes: targets(null, "adapt-decide", "adapt-data", "adapt-train", "adapt-eval-ship", "adapt-small"),
  },
  {
    layer: "chapter",
    id: "adapt-decide",
    spec: ADAPT_DECIDE_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "model-adaptation-project-map", position: { input: "공개 모델과 과제", label: "프로젝트 지도", output: "결핍별 수단" } },
      { target: "base-model-selection", position: { input: "공개 모델 후보 6개", label: "모델 고르기", output: "고른 기반 모델" } },
      { target: "tokenizer-adaptation-practice", position: { input: "600자 문서와 후보 어휘", label: "토큰 세기", output: "쓸 토크나이저" } },
      { target: null },
    ],
  },
  {
    layer: "chapter",
    id: "adapt-eval-ship",
    spec: ADAPT_EVAL_SHIP_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "finetune-evaluation-and-acceptance", position: { input: "학습한 어댑터", label: "합격 판정", output: "합격 여부와 근거" } },
      { target: "adapter-export-and-serving", position: { input: "합격한 어댑터", label: "내보내기", output: "서빙 모델 한 벌" } },
      { target: "grounded-qa-lora-walkthrough", position: { input: "근거 인용 과제", label: "근거 답변 사례", output: "판정과 오답 원인" } },
      { target: null },
    ],
  },
  {
    layer: "chapter",
    id: "adapt-small",
    spec: ADAPT_SMALL_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "encoder-classifier-finetuning", position: { input: "공개 뉴스 제목", label: "분류기", output: "건수별 점수 표" } },
      { target: "embedding-finetuning-walkthrough", position: { input: "공개 위키 문단", label: "검색 임베딩", output: "비교할 모델과 색인" } },
      { target: null },
    ],
  },
  {
    layer: "chapter",
    id: "adapt-train",
    spec: ADAPT_TRAIN_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "finetuning-run-guide", position: { input: "학습 파일", label: "한 번 돌리기", output: "학습한 어댑터" } },
      { target: null },
    ],
  },
  {
    layer: "chapter",
    id: "ontology-actions",
    spec: ONTOLOGY_ACTIONS_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "ontology-actions-writeback-permissions", position: { input: "지연 판정 객체", label: "쓰는 행위", output: "기록 남는 지시" } },
      { target: null },
    ],
  },
  {
    layer: "chapter",
    id: "ontology-agent-tools",
    spec: ONTOLOGY_AGENT_TOOLS_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "ontology-as-agent-tools", position: { input: "객체와 행위", label: "도구로 주기", output: "권한 안의 제안" } },
      { target: null },
    ],
  },
  {
    layer: "chapter",
    id: "ontology-design",
    spec: ONTOLOGY_DESIGN_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "ontology-design-from-decisions", position: { input: "결정 한 문장", label: "거꾸로 설계", output: "개체와 관계" } },
      { target: "ontology-identifiers-time-history", position: { input: "개체와 관계", label: "키와 시간", output: "정본 키와 이력" } },
      { target: null },
    ],
  },
  {
    layer: "chapter",
    id: "ontology-lift",
    spec: ONTOLOGY_LIFT_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "source-tables-to-objects-entity-resolution", position: { input: "키 안 맞는 표 셋", label: "표를 객체로", output: "관문 통과 객체" } },
      { target: null },
    ],
  },
  {
    layer: "chapter",
    id: "ontology-traditions",
    spec: ONTOLOGY_TRADITIONS_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "ontology-four-traditions", position: { input: "온톨로지란 말", label: "네 가지 뜻", output: "쓸 뜻 고르기" } },
      { target: null },
    ],
  },
  {
    layer: "part",
    id: "build-ontology",
    spec: BUILD_ONTOLOGY_FLOW_SHORT,
    scenes: targets(null, "ontology-walkthrough", "ontology-traditions", "ontology-design", "ontology-lift", "ontology-actions", "ontology-agent-tools"),
  },
  {
    layer: "chapter",
    id: "ontology-walkthrough",
    spec: ONTOLOGY_WALKTHROUGH_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "late-order-ontology-walkthrough", position: { input: "아침 40분 대조", label: "결정 하나", output: "객체·관계·행위" } },
      { target: null },
    ],
  },
  {
    layer: "part",
    id: "build-shrink-and-scratch",
    spec: BUILD_SHRINK_SCRATCH_FLOW_SHORT,
    scenes: targets(null, "compression", "from-scratch"),
  },
  {
    layer: "chapter",
    id: "compression",
    spec: COMPRESSION_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "quantization", position: { input: "실수 가중치", label: "양자화 기초", output: "눈금과 오차" } },
      { target: "ptq-calibration", position: { input: "눈금과 오차", label: "눈금 보정", output: "보정한 배율" } },
      { target: "weight-only-quantization", position: { input: "낮출 가중치", label: "가중치 양자화", output: "출력을 지킨 가중치" } },
      { target: "block-scaled-fp4-formats", position: { input: "더 낮출 비트", label: "4비트 블록", output: "블록별 배율과 값" } },
      { target: "quantized-model-deployment", position: { input: "줄인 가중치 파일", label: "배포 메모리", output: "실행 때의 바이트" } },
      { target: "pruning", position: { input: "덜 쓸 연결", label: "가지치기", output: "남길 자리 mask" } },
      { target: "knowledge-distillation", position: { input: "큰 모델의 판단", label: "지식 증류", output: "작은 student 모델" } },
      { target: "compression-pipeline", position: { input: "줄인 후보들", label: "함께 비교", output: "승인한 실행 파일" } },
    ],
  },
  {
    layer: "chapter",
    id: "field-data",
    spec: FIELD_DATA_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "field-data-discovery-and-access", position: { input: "받은 표 두 장", label: "표 읽기", output: "믿을 열과 접근 조건" } },
      { target: null },
    ],
  },
  {
    layer: "part",
    id: "build-field",
    spec: BUILD_FIELD_FLOW_SHORT,
    scenes: targets(null, "field-role", "field-twelve-weeks", "field-data"),
  },
  {
    layer: "chapter",
    id: "field-role",
    spec: FIELD_ROLE_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "forward-deployed-engineering-role", position: { input: "고객의 업무 문제", label: "직무의 일", output: "현장 일의 기준" } },
      { target: "forward-deployed-field-cases", position: { input: "현장 일의 기준", label: "현장 사례", output: "막힌 곳과 대응" } },
    ],
  },
  {
    layer: "chapter",
    id: "field-twelve-weeks",
    spec: FIELD_TWELVE_WEEKS_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "field-project-twelve-weeks", position: { input: "고객의 요청서", label: "12주 일정", output: "넘겨줄 다섯 묶음" } },
      { target: null },
    ],
  },
  {
    layer: "chapter",
    id: "from-scratch",
    spec: FROM_SCRATCH_FLOW_SHORT,
    scenes: [
      { target: null },
      { target: "dezero-autodiff", position: { input: "계산식과 입력", label: "자동 미분", output: "가중치의 기울기" } },
      { target: "dezero-nn", position: { input: "가중치의 기울기", label: "학습 루프", output: "갱신한 파라미터" } },
      { target: "dezero-advanced", position: { input: "갱신 가능한 층", label: "기억하는 층", output: "상태를 잇는 층" } },
    ],
  },
];

export const AI_BOOK_FLOW: Readonly<Record<string, BookFlowEntry>> = Object.fromEntries(entries.map((entry) => [flowKey(entry.layer, entry.id), entry]));
