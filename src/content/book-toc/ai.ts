import type { BookChapterSource, CategoryBook } from "./types";

function list(
  main: readonly string[],
  more: readonly string[] = [],
  cases: readonly string[] = [],
): BookChapterSource {
  return { kind: "list", main, more, cases };
}

function stage(
  category: string,
  subcategory: string,
  stageId: string,
  options: { main?: readonly string[]; omit?: readonly string[] } = {},
): BookChapterSource {
  return { kind: "drawer-stage", category, subcategory, stage: stageId, ...options };
}

function drawer(
  category: string,
  subcategory: string,
  main: readonly string[],
  options: { cases?: readonly string[]; omit?: readonly string[] } = {},
): BookChapterSource {
  return { kind: "drawer", category, subcategory, main, ...options };
}

/**
 * AI 카테고리 책 목차.
 *
 * 1권은 역사순(퍼셉트론 → CNN → RNN → 트랜스포머)이 아니라, 지금 기준 모델인
 * 트랜스포머·LLM을 이해하는 데 필요한 순서로 짰습니다. 그래서 장은 기존 분류
 * (Foundations · NLP & Attention · 이론 & 정렬) 경계를 넘어 글을 고릅니다.
 * 순환 신경망처럼 배경이 되는 주제는 마지막 부에 두고 필요할 때 읽게 합니다.
 *
 * 2권은 이미 단계가 매겨진 서빙 분류와 gpu 카테고리 분류의 단계를 장으로 옮겼습니다.
 * 3권은 다시 잡은 에이전트 범위(5부)를 따릅니다. 아직 글이 없는 장은 두지 않았고,
 * 새 글이 들어갈 자리는 3권 머리의 주석에 장 id로 적어 두었습니다.
 */
export const AI_BOOK: CategoryBook = {
  category: "ai",
  title: "AI 목차",
  description:
    "AI 이론부터 모델을 만들고 서비스에서 쓰는 방법까지 네 권에 나눠 담았다. 각 권의 처음부터 읽거나 ‘이 장을 읽기 전에’에 나온 내용을 확인하고 필요한 장부터 읽을 수 있다.",
  goals: [
    { goal: "모델이 어떻게 계산하고 배우는지 잡고 싶다", volume: "theory" },
    { goal: "모델을 서버에 올려 돌리고 싶다", volume: "inference" },
    { goal: "에이전트를 만들고 싶다", volume: "agents" },
    { goal: "데이터로 모델을 만들고 싶다", volume: "build" },
  ],
  volumes: [
    {
      id: "theory",
      title: "AI 이론",
      question: "모델은 어떻게 배우고, 토큰 하나를 어떻게 계산하나?",
      howToRead: [
        "처음에는 1부에서 모델이 어떤 계산을 하는지 본다. 그 계산이 왜 통하는지는 2부에서 살펴본다.",
        "수식에 익숙하면 3부의 트랜스포머부터 읽고, 낯선 수식이 나올 때 2부의 해당 장을 찾아본다.",
        "모델을 서버에서 실행하는 게 목적이라면 1부 1장을 읽은 뒤 2권으로 넘어가도 된다.",
        "6부는 생성 모델이나 비전, 순환 신경망처럼 관심 있는 주제부터 골라 읽는다.",
      ],
      guides: [
        { kind: "article", route: "ai/llm-token-big-picture", label: "큰 그림: 토큰 하나가 나오기까지" },
        { kind: "article", route: "ai/supervised-learning-loop", label: "큰 그림: 학습 한 바퀴" },
      ],
      parts: [
        {
          id: "theory-what",
          title: "모델이 하는 일을 먼저 본다",
          summary: "문장을 토큰 번호로 바꾸고 각 번호에 맞는 벡터를 찾는다. 모델은 이 벡터를 바탕으로 다음 토큰 하나를 고른다.",
          chapters: [
            {
              id: "token-to-next-token",
              title: "토큰 하나가 나오기까지",
              summary: "문장이 토큰 번호로 바뀌고 모델이 다음 토큰을 고르는 전체 흐름",
              opening: "big-picture",
              skipIf: "토큰화로 문장이 어떻게 나뉘고 로짓과 온도가 다음 토큰의 확률에 어떤 영향을 주는지 설명할 수 있으면 이 장을 건너뛰어도 된다.",
              source: list(
                ["llm-token-big-picture", "tokenizer", "llm-sampling-strategies"],
                ["text-unicode-encoding"],
              ),
            },
            {
              id: "word-vectors",
              title: "단어를 벡터로 바꾼다",
              summary: "토큰 번호가 의미를 담은 숫자 행이 되는 과정",
              requires: ["token-to-next-token"],
              skipIf: "임베딩 표에서 어느 행을 읽는지, 두 벡터의 내적이 무엇을 뜻하는지 알면 이 장을 건너뛰어도 된다.",
              source: list(
                ["word2vec", "distributional-semantics"],
                [
                  "word2vec-prediction-objectives",
                  "word2vec-negative-sampling",
                  "subword-static-embeddings",
                ],
              ),
            },
          ],
        },
        {
          id: "theory-why",
          title: "그 계산이 왜 되는가",
          summary: "모델이 한 번 학습하는 과정을 먼저 본다. 이어서 신경망이 오차를 계산하고 가중치를 조정하는 데 필요한 수학을 익힌다.",
          chapters: [
            {
              id: "learning-loop",
              title: "학습 한 바퀴",
              summary: "예측하고, 틀린 만큼 재고, 매개변수를 고치는 한 스텝",
              opening: "big-picture",
              skipIf: "학습할 때 손실과 기울기를 어디에 쓰고 검증 데이터로 무엇을 확인하는지 알면 이 장을 건너뛰어도 된다.",
              source: list([
                "deep-learning-overview",
                "supervised-learning-loop",
                "train-validation-test",
              ]),
            },
            {
              id: "linear-algebra",
              title: "벡터와 행렬",
              summary: "내적·노름·행렬 곱처럼 수식을 읽는 데 필요한 최소 선형대수",
              skipIf: "두 벡터의 내적과 행렬 곱을 손으로 계산할 수 있으면 이 장을 건너뛰어도 된다.",
              source: list(
                ["math-vectors-inner-products", "math-matrices-svd"],
                ["math-high-dimensional-geometry", "math-numerical-precision-stability"],
              ),
            },
            {
              id: "derivatives",
              title: "변화율과 기울기",
              summary: "함수 합성, 미분, 여러 입력의 기울기를 한 줄로 잇기",
              requires: ["linear-algebra"],
              skipIf: "연쇄 법칙과 기울기 벡터의 뜻을 알면 이 장을 건너뛰어도 된다.",
              source: list([
                "math-functions-composition",
                "math-functions-derivatives-gradients",
                "math-gradients-jacobians",
              ]),
            },
            {
              id: "probability",
              title: "확률과 로그",
              summary: "로그, 조건부 확률, 기댓값, 분산으로 손실 식을 읽기",
              requires: ["linear-algebra", "derivatives"],
              skipIf: "기댓값과 분산을 구하고 로그 확률을 더하는 계산에 익숙하면 이 장을 건너뛰어도 된다.",
              source: list([
                "math-exponents-logarithms",
                "math-probability-expectation-variance",
                "math-random-variables-expectation",
                "math-variance-sampling",
              ]),
            },
            {
              id: "neural-networks",
              title: "신경망과 역전파",
              summary: "층을 쌓아 예측을 만들고, 손실에서 거꾸로 기울기를 보내는 계산",
              requires: ["learning-loop", "derivatives", "probability"],
              skipIf: "소프트맥스와 교차 엔트로피를 거쳐 역전파로 기울기를 구하는 과정을 설명할 수 있으면 이 장을 건너뛰어도 된다.",
              source: list(
                [
                  "perceptron",
                  "neural-network",
                  "activation-functions",
                  "softmax",
                  "cross-entropy",
                  "reverse-mode-autodiff",
                  "backprop-optimization",
                ],
                ["rectifier-activations", "spiking-neural-networks"],
              ),
            },
            {
              id: "optimization",
              title: "최적화",
              summary: "기울기를 실제 갱신으로 바꾸는 규칙과 학습 메모리",
              requires: ["neural-networks"],
              skipIf: "SGD와 Adam의 차이와 학습 중 메모리 사용량이 늘어나는 이유를 알면 이 장을 건너뛰어도 된다.",
              source: list(
                ["optimizers", "momentum-optimizer", "adam-optimizer", "training-memory-budget"],
                [
                  "math-optimization-objectives",
                  "math-optimization-convexity",
                  "math-gradient-descent-convergence",
                  "matrix-orthogonal-optimizers",
                ],
              ),
            },
          ],
        },
        {
          id: "theory-transformer",
          title: "트랜스포머를 뜯어 본다",
          summary: "어텐션 한 층의 계산부터 시작해 트랜스포머 블록을 이루는 각 부분의 역할을 살펴본다.",
          chapters: [
            {
              id: "attention-transformer",
              title: "어텐션에서 트랜스포머까지",
              summary: "각 토큰이 다른 토큰을 얼마나 볼지 정하는 계산과 그것을 쌓은 구조",
              opening: "big-picture",
              requires: ["word-vectors", "neural-networks"],
              skipIf: "질의와 키로 가중치를 구하고 그 가중치로 값을 합치는 셀프 어텐션 한 층을 그릴 수 있으면 이 장을 건너뛰어도 된다.",
              source: list(["attention-theory", "transformer-architecture"]),
            },
            {
              id: "block-parts",
              title: "블록의 부품: 위치, 게이트, 잔차",
              summary: "순서를 알려 주는 위치 정보, 게이트가 달린 활성화, 층을 건너는 신호 길",
              requires: ["attention-transformer"],
              source: list([
                "yarn-rope-extension",
                "gated-activations",
                "hyper-connections-residual-streams",
              ]),
            },
            {
              id: "encoder-bert",
              title: "양쪽을 다 보는 인코더",
              summary: "같은 블록을 문장 이해에 쓰는 방식과 가려 놓고 맞히는 학습",
              requires: ["attention-transformer"],
              source: list(
                ["bert", "bert-input-packing", "bert-mlm-corruption"],
                ["bert-pretraining-objectives", "bert-task-heads"],
              ),
            },
          ],
        },
        {
          id: "theory-training",
          title: "어떻게 학습시키나",
          summary: "사전학습에서 미세조정, 사람의 선호를 반영하는 정렬까지.",
          chapters: [
            {
              id: "training-stages",
              title: "학습 단계와 미세조정",
              summary: "사전학습부터 미세조정까지 단계가 나뉘는 이유와 예시로 가르치는 법",
              opening: "big-picture",
              requires: ["learning-loop", "attention-transformer"],
              skipIf: "사전학습과 미세조정이 각각 모델의 무엇을 바꾸는지 설명할 수 있으면 이 장을 건너뛰어도 된다.",
              source: list(
                ["llm-training-stages", "supervised-fine-tuning"],
                [
                  "llm-dataset-engineering-and-cleaning",
                  "synthetic-data-and-data-flywheel",
                  // 모델에 개입하는 글이라 에이전트 권에서 이 장으로 옮겼습니다.
                  "smoothie-qwen-weight-editing",
                  "qwen-korean-reasoning-posttraining",
                  "qwen-korean-consistency",
                ],
              ),
            },
            {
              id: "alignment",
              title: "선호를 학습 신호로 바꾼다",
              summary: "사람의 비교·평가를 보상이나 손실로 바꿔 모델을 고치는 방법",
              requires: ["training-stages"],
              source: list(
                ["rlhf", "dpo"],
                [
                  "rl-foundations-for-llm-post-training",
                  "reward-design-for-verifiable-rl",
                  "orpo",
                  "kto",
                  "constitutional-ai",
                ],
                ["open-r1"],
              ),
            },
          ],
        },
        {
          id: "theory-extend",
          title: "늘리고 바꾸기",
          summary: "출력 형식, 긴 문맥, 전문가 분할처럼 기본 구조를 고쳐 쓰는 방법.",
          chapters: [
            {
              id: "constrained-output",
              title: "출력 형식을 강제한다",
              summary: "문법으로 허용 토큰을 걸러 JSON 같은 형식을 지키게 하는 법",
              opening: "practice",
              requires: ["token-to-next-token"],
              source: list(
                [
                  "grammar-constrained-generation",
                  "grammar-tokenizer-decoding",
                  "structured-generation-serving",
                ],
                ["cfg-pushdown-automata", "incremental-parsing-tree-sitter"],
              ),
            },
            {
              id: "long-context",
              title: "긴 문맥을 감당하는 어텐션",
              summary: "기록이 길이에 비례해 늘지 않게 어텐션을 바꾸는 방법들",
              requires: ["attention-transformer", "block-parts"],
              source: list(
                ["linear-attention-and-state-space-models", "sparse-windowed-attention-patterns"],
                [
                  "learned-sparse-attention",
                  "fast-weight-memory-and-chunkwise-recurrence",
                  "differential-attention",
                  "multi-head-latent-attention-mechanics",
                ],
              ),
            },
            {
              id: "mixture-of-experts",
              title: "전문가 여럿으로 나눈다",
              summary: "토큰마다 일부 전문가만 계산하게 해 크기와 비용을 분리하는 구조",
              requires: ["attention-transformer"],
              source: list(["mixture-of-experts"], ["moe-routing-and-load-balancing"]),
            },
            {
              id: "efficiency-and-thinking",
              title: "생각을 더 쓰면 얼마가 드나",
              summary: "생각 토큰과 노력 설정이 비용·지연에 미치는 영향, 풀린 과제 하나당 비용으로 세기",
              requires: ["attention-transformer"],
              source: list(
                ["llm-efficiency-map", "thinking-tokens-and-effort", "cost-per-solved-task"],
                [
                  "total-vs-active-parameters",
                  "looped-depth-and-recursive-models",
                  "capability-price-and-benchmark-saturation",
                ],
              ),
            },
            {
              id: "small-models",
              title: "작은 모델은 무엇을 줄여 만드나",
              summary: "단어표·깊이·폭·맥락 저장량으로 작은 모델의 예산을 계산하기",
              requires: ["block-parts"],
              source: list(["small-language-model-design"]),
            },
            {
              id: "model-architectures",
              title: "최신 모델 구조 읽기",
              summary: "앞 장의 부품이 실제 모델에서 어떻게 조합되는지",
              requires: ["long-context", "mixture-of-experts"],
              source: list(
                ["kimi-k3-architecture", "motif-3-architecture"],
                [],
                ["kimi-k3-sequence-mixer", "kimi-k3-depth-routing", "kimi-k3-latent-moe"],
              ),
            },
          ],
        },
        {
          id: "theory-branches",
          title: "필요할 때 읽는 주제",
          summary: "앞 장의 배경이 궁금하거나 다른 분야에 모델을 적용해 보고 싶을 때 필요한 장부터 골라 읽는다.",
          chapters: [
            {
              id: "recurrent-models",
              title: "순환 신경망: 어텐션 이전의 순차 모델",
              summary: "앞 상태를 다음 시점으로 넘기는 구조와 번역기, 어텐션이 나온 배경",
              requires: ["neural-networks"],
              source: list(["rnn", "bptt", "lstm", "seq2seq"], ["rnn-language-model", "gru"]),
            },
            {
              id: "autoencoders",
              title: "오토인코더와 표현 읽기",
              summary: "입력을 줄였다가 복원하며 표현을 배우고, 모델 내부를 특징 사전으로 읽기",
              requires: ["neural-networks"],
              source: list(
                [
                  "autoencoder",
                  "linear-autoencoder-pca",
                  "denoising-masked-autoencoders",
                  "sparse-autoencoder",
                ],
                ["reconstruction-anomaly-detection"],
              ),
            },
            {
              id: "signal-math",
              title: "주파수와 연속 시간의 수학",
              summary: "복소수 회전, 푸리에 변환, 미분방정식 수치 풀이",
              requires: ["derivatives", "probability"],
              source: list([
                "math-complex-numbers-oscillations",
                "fft",
                "math-differential-equations-numerical-solvers",
              ]),
            },
            {
              id: "generative-basics",
              title: "생성 모델의 출발점",
              summary: "데이터 분포를 배운다는 말의 뜻과 대표적인 세 가지 길",
              requires: ["neural-networks", "probability"],
              source: list(
                [
                  "generative-theory",
                  "autoregressive-generative-models",
                  "latent-variable-generative-models",
                  "vae",
                ],
                ["normalizing-flows", "adversarial-density-ratios", "score-based-generative-models"],
              ),
            },
            {
              id: "gan",
              title: "GAN",
              summary: "만드는 쪽과 가려내는 쪽이 겨루며 배우는 구조와 학습이 흔들리는 이유",
              requires: ["generative-basics"],
              source: list(
                ["gan", "gan-training-dynamics"],
                ["gan-wasserstein-critics", "gan-conditional-evaluation"],
              ),
            },
            {
              id: "diffusion",
              title: "디퓨전과 이미지 생성 모델",
              summary: "잡음을 조금씩 걷어 내는 생성과 오늘날 이미지 모델의 부품 구성",
              requires: ["generative-basics", "attention-transformer"],
              source: list(
                [
                  "diffusion-models",
                  "diffusion-continuous-time",
                  "latent-diffusion-guidance",
                  "diffusion-transformer-architecture",
                  "modern-image-model-stack",
                ],
                [
                  "visual-representation-tokenizers",
                  "diffusion-language-models",
                ],
              ),
            },
            {
              id: "image-model-adaptation",
              title: "이미지·영상 모델 고쳐 쓰기",
              summary: "작은 덧붙임 가중치로 모델을 맞추는 법과 편집 실험에서 얻은 기록",
              requires: ["diffusion"],
              source: list(
                ["image-video-lora-architecture", "multi-component-finetuning-vram", "in-context-lora"],
                ["image-lora-dataset-and-captions"],
                [
                  "generative-measurement-controls",
                  "masked-edit-verb-routing",
                  "removal-is-not-inpainting",
                  "roi-resolution-identity-budget",
                  "reference-identity-pose-separation",
                  "generative-identity-diversity",
                  "negative-result-3d-face-control",
                ],
              ),
            },
            {
              id: "vision",
              title: "비전: 합성곱에서 시각 언어 모델까지",
              summary: "이미지 격자를 읽는 합성곱, 깊은 망을 가능하게 한 잔차 연결, 이미지를 토큰으로",
              requires: ["neural-networks"],
              source: list(
                [
                  "cnn",
                  "cnn-receptive-fields",
                  "resnet",
                  "vision-task-spatial-contracts",
                  "vision-language-model-architecture",
                ],
                [
                  "cnn-translation-equivariance",
                  "depthwise-separable-convolution",
                  "multimodal-retrieval-and-visual-grounding",
                  "sam3-promptable-concept-segmentation",
                ],
              ),
            },
            {
              id: "scene-3d",
              title: "사진에서 3D 장면으로",
              summary: "사진 여러 장에서 카메라 자리와 깊이를 되찾고, 돌아다닐 수 있는 장면으로 저장하는 방법들",
              opening: "big-picture",
              requires: ["neural-networks", "vision"],
              skipIf: "삼각측량으로 깊이를 구하는 원리와 NeRF, 가우시안 스플래팅이 각각 저장하는 정보를 설명할 수 있으면 이 장을 건너뛰어도 된다.",
              source: list([
                "scene-3d-big-picture",
                "camera-geometry-triangulation",
                "nerf-volume-rendering",
                "gaussian-splatting",
                "feedforward-3d-reconstruction",
              ]),
            },
            {
              id: "world-models",
              title: "월드 모델: 다음에 일어날 일을 예측하는 모델",
              summary: "행동의 결과를 미리 굴려 보는 모델의 다섯 갈래와 각자의 쓰임·한계",
              requires: ["diffusion", "neural-networks"],
              source: list([
                "world-model-five-meanings",
                "model-based-rl-imagination",
                "world-model-latent-planning",
                "jepa-predict-representations",
                "jepa-collapse-and-regularizers",
                "jepa-action-conditioned-planning",
                "jepa-followups-and-open-questions",
                "interactive-video-world-models",
              ]),
            },
            {
              id: "robot-action",
              title: "로봇과 행동 모델",
              summary: "보고 이해한 것을 물리 행동으로 옮길 때 생기는 간극",
              requires: ["vision"],
              source: list(
                ["vla-embodiment-gap", "robot-action-representations"],
                ["imitation-learning-and-policy-generalization", "vision-language-navigation"],
              ),
            },
            {
              id: "time-series",
              title: "시계열 예측",
              summary: "해석 가능한 기준선과 순환 신경망 예측을 같은 검증 틀에서 보기",
              requires: ["recurrent-models"],
              source: list(["arima", "lstm-timeseries"]),
            },
          ],
        },
      ],
    },
    {
      id: "inference",
      title: "추론 인프라",
      question: "만든 모델을 어떻게 돌려서 응답을 내보내나?",
      howToRead: [
        "먼저 지도에서 요청 하나가 지나가는 경로를 살펴본다. 1장에서는 모델을 실행하고 성능을 잰 뒤 그 결과로 서버가 감당할 부하를 판단한다.",
        "모델 안에서 무슨 일이 일어나는지 낯설다면 1권 1장 ‘토큰 하나가 나오기까지’를 먼저 읽으면 된다.",
        "장비를 고르거나 클러스터를 구축할 때는 3부부터 읽는다. 3부와 4부의 일부 장은 GPU 분야의 글로 이어진다.",
      ],
      guides: [
        { kind: "page", path: "/cs/ai/map", label: "지도: AI 추론 인프라 큰 그림" },
        { kind: "article", route: "ai/llm-token-big-picture", label: "큰 그림: 토큰 하나가 나오기까지" },
      ],
      parts: [
        {
          id: "inference-one-server",
          title: "서버 한 대에서 띄우고 잰다",
          summary: "모델을 실행해 응답 시간을 재고, 서버 안에서 어느 작업이 그만큼의 시간을 썼는지 살펴본다.",
          chapters: [
            {
              id: "run-measure-size",
              title: "띄우고, 재고, 판단한다",
              summary: "서버를 띄워 지연과 메모리를 재고 몇 명까지 받을지 정하는 순서",
              opening: "practice",
              source: stage("ai", "ai-llm-serving", "run-measure-size"),
            },
            {
              id: "inside-one-step",
              title: "한 스텝 안에서 일어나는 일",
              summary: "여러 요청이 한 번의 계산에 묶이고 입력 처리와 생성이 갈리는 과정",
              requires: ["run-measure-size", "token-to-next-token"],
              source: stage("ai", "ai-llm-serving", "inside-one-step", {
                main: [
                  "vllm-scheduler",
                  "continuous-batching-step-anatomy",
                  "prefill-decode-phase-dynamics",
                ],
                omit: ["llm-token-big-picture"],
              }),
            },
            {
              id: "kv-memory",
              title: "KV 기록이 놓이는 자리",
              summary: "요청마다 쌓이는 기록을 블록으로 나눠 주고, 모자랄 때 누구를 내보내나",
              requires: ["run-measure-size"],
              source: stage("ai", "ai-llm-serving", "kv-memory", {
                main: [
                  "vllm-paged-attention",
                  "serving-memory-admission-and-preemption",
                  "prefix-caching-radix-attention",
                  "kv-cache-tiering-offload-vs-recompute",
                ],
              }),
            },
            {
              id: "kernel-runtime",
              title: "제출 방식과 커널",
              summary: "같은 계산을 GPU에 어떻게 넘기고 어떤 커널로 푸는지",
              requires: ["inside-one-step"],
              source: stage("ai", "ai-llm-serving", "kernel-runtime", {
                main: [
                  "inference-runtime-anatomy",
                  "launch-overhead-and-cpu-gpu-synchronization",
                  "flash-attention-io-aware-kernel",
                ],
              }),
            },
          ],
        },
        {
          id: "inference-many-gpus",
          title: "GPU 여러 장, 서버 여러 대",
          summary: "한 장에 안 들어가거나 한 대로 모자랄 때 나누는 방법과 그 사이의 통신 길.",
          chapters: [
            {
              id: "split-across-gpus",
              title: "여러 GPU로 나눈다",
              summary: "모델을 쪼갤지 복제할지, 어떤 축으로 나눌지 정하기",
              requires: ["run-measure-size", "kv-memory"],
              source: stage("ai", "ai-llm-serving", "split-across-gpus", {
                main: [
                  "tensor-and-pipeline-parallel-inference",
                  "parallelism-strategy-and-placement",
                ],
              }),
            },
            {
              id: "inside-server",
              title: "서버 안의 길",
              summary: "GPU와 GPU가 한 서버 안에서 데이터를 주고받는 경로",
              requires: ["split-across-gpus"],
              source: stage("gpu", "hw-infra", "inside-server"),
            },
            {
              id: "device-memory-path",
              title: "장치가 메모리와 데이터를 주고받는 길",
              summary: "주소 세 종류에서 PCIe 패킷, BAR와 DMA, IOMMU, RDMA 큐, GPUDirect까지 한 줄로 따라가고 느려진 길 찾기",
              requires: ["inside-server"],
              source: drawer("gpu", "hw-device-io", [
                "device-addresses-and-pinning",
                "pcie-packets-and-links",
                "pcie-bar-mmio-dma",
                "iommu-acs-and-device-isolation",
                "rdma-verbs-queues-and-doorbells",
                "gpudirect-rdma-address-path",
                "device-io-path-diagnostics",
              ]),
            },
            {
              id: "between-servers",
              title: "서버 사이의 길",
              summary: "서버를 넘는 GPU 통신에 쓰는 망과 그 망이 지켜야 할 조건",
              requires: ["inside-server"],
              source: stage("gpu", "hw-infra", "between-servers"),
            },
          ],
        },
        {
          id: "inference-build-cluster",
          title: "클러스터를 짓는다",
          summary: "장비를 들이기 전 확인부터 요구사항·장비 목록·검수까지.",
          chapters: [
            {
              id: "before-delivery",
              title: "장비를 들이기 전에 확인한다",
              summary: "전력·냉각·바닥처럼 장비가 오기 전에 닫아야 하는 조건",
              opening: "practice",
              source: stage("gpu", "hw-infra", "before-delivery"),
            },
            {
              id: "requirements-to-bom",
              title: "요구사항을 장비 목록으로 바꾼다",
              summary: "돌릴 일에서 거꾸로 장비 구성과 소프트웨어 호환성을 정하기",
              source: stage("gpu", "hw-ai-cluster", "requirements-to-bom"),
            },
            {
              id: "scheduler-storage-node",
              title: "스케줄러·스토리지·노드를 고른다",
              summary: "일을 나눠 주는 방식과 데이터를 읽어 오는 경로 정하기",
              requires: ["requirements-to-bom"],
              source: stage("gpu", "hw-ai-cluster", "scheduler-storage-node"),
            },
            {
              id: "facility-and-acceptance",
              title: "시설에 올리고 검수한다",
              summary: "랙 전력·냉각을 맞추고 인수 전에 무엇을 시험할지",
              requires: ["before-delivery", "requirements-to-bom"],
              source: stage("gpu", "hw-ai-cluster", "facility-and-acceptance"),
            },
          ],
        },
        {
          id: "inference-operate",
          title: "운영한다",
          summary: "부하 시험, 비용, 라우팅, 장애, 그리고 장비가 들어온 뒤의 시설 운영.",
          chapters: [
            {
              id: "operate-serving",
              title: "부하 시험·비용·라우팅·장애",
              summary: "약속한 지연을 지키는지 재고, 비용을 세고, 장애를 흡수하는 법",
              opening: "practice",
              requires: ["run-measure-size"],
              source: stage("ai", "ai-llm-serving", "operate", {
                main: [
                  "llm-serving-ops",
                  "serving-benchmark-methodology",
                  "inference-cost-and-capacity-planning",
                  "inference-failure-absorption",
                  "batch-inference-lane-and-shared-pool",
                  "model-sleep-wake-and-load-time",
                ],
              }),
            },
            {
              id: "node-failures",
              title: "운영 중 GPU가 죽을 때",
              summary: "고장 난 노드를 분류해 격리하고, 학습이 얼마나 잃고 얼마 만에 이어지는지 읽기",
              requires: ["scheduler-storage-node"],
              source: stage("gpu", "hw-ai-cluster", "node-failures"),
            },
            {
              id: "datacenter-build",
              title: "AI 데이터센터를 짓는다",
              summary: "입지·등급에서 하중·액체 냉각·물·직류 전력·공사 일정까지, 건물이 AI 랙에 요구하는 것",
              requires: ["facility-and-acceptance"],
              source: drawer(
                "gpu",
                "hw-dc-build",
                [
                  "dc-ai-build-korea-map",
                  "dc-site-tier-telecom-entry",
                  "dc-floor-load-structure",
                  "dc-liquid-cooling-building-retrofit",
                  "dc-water-use-cooling",
                  "dc-rack-hvdc-power",
                  "dc-construction-commissioning",
                ],
                {
                  omit: [
                    "dc-grid-impact-assessment-korea",
                    "dc-colocation-due-diligence-ai",
                    "dc-korea-siting-permits-opposition",
                    "dc-korea-power-price-ppa-selfgen",
                    "dc-korea-project-status-2026",
                    "dc-overseas-grid-rules",
                  ],
                },
              ),
            },
            {
              id: "datacenter-korea",
              title: "한국에서 짓고 계약한다",
              summary: "전력계통 영향평가·입주 계약·인허가와 주민 반대·전기요금과 직접 구매, 사업 현황과 해외 규칙",
              requires: ["datacenter-build"],
              source: drawer(
                "gpu",
                "hw-dc-build",
                [
                  "dc-grid-impact-assessment-korea",
                  "dc-colocation-due-diligence-ai",
                  "dc-korea-siting-permits-opposition",
                  "dc-korea-power-price-ppa-selfgen",
                ],
                {
                  cases: ["dc-korea-project-status-2026", "dc-overseas-grid-rules"],
                  omit: [
                    "dc-ai-build-korea-map",
                    "dc-site-tier-telecom-entry",
                    "dc-floor-load-structure",
                    "dc-liquid-cooling-building-retrofit",
                    "dc-water-use-cooling",
                    "dc-rack-hvdc-power",
                    "dc-construction-commissioning",
                  ],
                },
              ),
            },
            {
              id: "datacenter-operations",
              title: "데이터센터 운영",
              summary: "전기가 들어오는 경로에서 요금·냉각·랙 작업·장애 대응까지",
              requires: ["facility-and-acceptance"],
              source: drawer("gpu", "hw-dc-ops", [
                "dc-power-intake-path",
                "dc-power-usage-billing",
                "dc-cooling-operations",
                "dc-rack-floor-practice",
                "dc-incident-response",
              ]),
            },
            {
              id: "engines-and-models",
              title: "다른 엔진과 특정 모델",
              summary: "엔진을 비교하는 축과, 특정 엔진·모델을 실제로 올린 기록",
              requires: ["inside-one-step", "kv-memory"],
              source: stage("ai", "ai-llm-serving", "engines-and-models", {
                main: ["inference-engine-design-axes"],
              }),
            },
          ],
        },
      ],
    },
    {
      id: "agents",
      title: "에이전트",
      question: "모델에 도구와 실행 환경을 붙이면 무엇을 더 설계해야 하나?",
      howToRead: [
        "처음에는 1장에서 도구 하나를 연결해 에이전트가 작업을 반복하는 모습을 보고 2장까지 읽는다. 모델의 내부 계산은 몰라도 된다.",
        "긴 작업에서 비용이 늘거나 품질이 떨어질 때는 2부에서 모델에 보여 줄 정보를 고르는 법을 본다. 셸이나 외부 입력을 다룬다면 4부부터 읽는다.",
        "각 장의 본문을 읽은 뒤 실제 도구가 어떻게 작동하는지 사례에서 확인한다.",
      ],
      guides: [
        { kind: "article", route: "ai/agent-loop-foundations", label: "큰 그림: 에이전트 한 바퀴" },
      ],
      // 새 글을 등록하면 아래 주석의 장 id 자리에 한 줄로 넣습니다.
      //  - agent-reasoning-and-tools      → reasoning-with-tools 본문 첫 줄 (지금 본문은 가장 가까운 기존 글)
      //  - mcp-authorization, mcp-extensions-tasks-apps → mcp 더 읽기
      //  - a2a-protocol-basics            → delegation 뒤에 새 장(id: a2a, requires: mcp·delegation). 지금은 글이 없어 장을 두지 않았습니다.
      //  - computer-and-browser-use       → prompt-injection 뒤에 새 장(id: computer-use, requires: agent-loop·approval-sandbox·prompt-injection)
      //  - long-running-agents-and-resume → long-running 본문 첫 줄
      //  - agent-evals-and-trajectories   → agent-evals 본문 첫 줄
      parts: [
        {
          id: "agents-loop",
          title: "루프를 돌려 본다",
          summary: "에이전트가 도구를 호출해 결과를 받고 다음 행동을 정하는 과정을 따라간다. 한 번의 호출로 충분한 경우도 살펴본다.",
          chapters: [
            {
              id: "agent-loop",
              title: "도구 하나 붙인 루프를 돌려 본다",
              summary: "모델 호출 한 번과 에이전트의 차이, 루프가 끝나는 조건",
              opening: "practice",
              source: list(
                ["agent-loop-foundations"],
                [],
                ["llm-harness", "claude-code", "openclaw-assistant", "claw-overview", "claw-config", "claw-cli"],
              ),
            },
            {
              id: "tool-contract",
              title: "도구를 정의하고 부르는 계약",
              summary: "도구 정의에 쓰는 것과, 호출이 틀렸을 때 잡는 자리",
              requires: ["agent-loop"],
              source: list(
                ["tool-calling-lifecycle-and-costs"],
                ["prompt-structured-output"],
                ["claw-tool-system", "claw-file-ops"],
              ),
            },
            {
              id: "workflow-or-agent",
              title: "루프를 쓰지 않아도 되는 때",
              summary: "정해진 단계로 충분한 일과 에이전트가 필요한 일 가르기",
              requires: ["agent-loop"],
              source: list(["agent-control-boundaries"]),
            },
            {
              id: "reasoning-with-tools",
              title: "생각에 계산을 더 쓴다",
              summary: "후보를 여럿 만들어 검증·탐색으로 고르는 방식과 추론 유도",
              requires: ["agent-loop", "tool-contract"],
              source: list(["search-based-reasoning-and-test-time-compute"], ["prompt-reasoning"]),
            },
          ],
        },
        {
          id: "agents-context",
          title: "창 안에 무엇을 두나",
          summary: "긴 작업에서 차오르는 창을 관리하고, 도구가 많아질 때와 세션을 넘길 때의 방법.",
          chapters: [
            {
              id: "context-window",
              title: "긴 작업에서 창이 차오른다",
              summary: "수십 턴 뒤 창에 무엇이 얼마나 들어 있고 무엇부터 덜어 내는지",
              opening: "practice",
              requires: ["agent-loop"],
              source: list(["context-engineering"], [], ["claw-compaction"]),
            },
            {
              id: "cache-and-cost",
              title: "창의 예산: 토큰·위치·캐시",
              summary: "같은 앞부분을 다시 내지 않게 배치하고 비용이 어디서 나오는지 보기",
              requires: ["context-window"],
              source: list(["agent-prompt-cache-and-cost"], ["context-window-optimization"], ["claw-api-client"]),
            },
            {
              id: "many-tools",
              title: "도구가 백 개가 되면",
              summary: "도구 정의와 중간 결과가 창을 채울 때 코드로 묶어 부르는 방법",
              requires: ["tool-contract", "context-window"],
              source: list(["agent-code-mode"], ["code-mode-runtime-contracts"]),
            },
            {
              id: "memory",
              title: "세션이 끝나도 남는 것: 메모리와 지시 파일",
              summary: "무엇을 적어 두고 무엇을 매번 싣는지, 기록을 누가 관리하는지",
              requires: ["context-window"],
              source: list(
                ["agent-memory-lifecycle"],
                [],
                [
                  "claude-code-instructions-memory",
                  "agent-devlog-patterns",
                  "engineering-lessons-ledger",
                  "architecture-decision-records",
                  "agent-changelog-evidence",
                ],
              ),
            },
          ],
        },
        {
          id: "agents-capabilities",
          title: "능력을 붙인다",
          summary: "외부 도구를 연결하고 자주 쓰는 절차를 다시 쓸 수 있게 정리한 뒤 여러 에이전트에게 일을 나눠 맡긴다.",
          chapters: [
            {
              id: "mcp",
              title: "MCP 서버 하나를 붙여 본다",
              summary: "남이 만든 도구를 붙일 때 오가는 것과 여전히 내 책임인 것",
              opening: "practice",
              requires: ["tool-contract"],
              source: list(
                ["mcp-protocol"],
                ["mcp-primitives", "mcp-transports", "mcp-server-operations"],
                ["claw-mcp"],
              ),
            },
            {
              id: "skills",
              title: "절차를 꾸러미로: Skills와 플러그인",
              summary: "도구로 만들 것과 문서로 줄 것, 여러 절차를 창을 채우지 않고 들고 있기",
              requires: ["context-window"],
              source: list(
                ["skills-anatomy"],
                ["agent-extension-boundaries"],
                ["claude-code-hooks", "claw-hooks", "claw-plugin"],
              ),
            },
            {
              id: "delegation",
              title: "일을 나눠 맡긴다: 하위 에이전트",
              summary: "언제 다른 창에 맡기고, 무엇을 넘기고 무엇을 돌려받는지",
              requires: ["context-window"],
              source: list(
                ["agent-delegation-contracts"],
                ["multi-agent-implementation"],
                ["claude-code-subagents", "claw-subagent-orchestration", "claw-task-team"],
              ),
            },
          ],
        },
        {
          id: "agents-safety",
          title: "손을 묶는다: 실행 환경과 안전",
          summary: "명령을 실행하게 할 때의 승인과 격리, 읽은 글이 명령이 되는 것을 막는 법.",
          chapters: [
            {
              id: "approval-sandbox",
              title: "셸을 쥐여 준다: 승인과 샌드박스",
              summary: "해도 되는지를 정하는 것과 할 수 있는지를 정하는 것은 다른 장치",
              opening: "practice",
              requires: ["agent-loop", "tool-contract"],
              source: list(
                ["agent-approval-and-sandbox"],
                [
                  "agent-sandbox-security",
                  "sandbox-runtime-isolation",
                  "sandbox-gpu-isolation",
                  "sandbox-deployment-controls",
                ],
                ["claude-code-permissions", "claw-permissions", "claw-bash", "claw-worker-boot"],
              ),
            },
            {
              id: "prompt-injection",
              title: "읽은 글이 명령이 될 때: 프롬프트 인젝션",
              summary: "도구 결과 속 문장이 에이전트를 조종하지 못하게 막는 경계",
              requires: ["approval-sandbox"],
              source: list(
                ["prompt-injection-poisoning-and-data-protection"],
                ["context-instruction-boundaries", "llm-guardrails-and-output-validation"],
              ),
            },
          ],
        },
        {
          id: "agents-operate",
          title: "오래 돌리고, 재고, 고친다",
          summary: "중간에 멈춘 작업을 이어 가고, 변경 전후의 결과를 비교한다. 실패했을 때는 증상을 단서로 어느 단계에서 문제가 생겼는지 찾는다.",
          chapters: [
            {
              id: "long-running",
              title: "오래 도는 일을 맡긴다: 실행 계약과 재개",
              summary: "여러 창과 여러 번의 실행에 걸친 작업을 이어 붙이는 약속",
              opening: "practice",
              requires: ["context-window", "memory", "approval-sandbox"],
              source: list(
                ["agent-run-contract"],
                ["agent-plan-replanning", "agent-runtime-selection"],
                [
                  "agent-frameworks",
                  "claude-code-checkpointing",
                  "claw-session",
                  "claw-policy-engine",
                ],
              ),
            },
            {
              id: "agent-evals",
              title: "에이전트를 잰다",
              summary: "결과물·과정·부수 효과를 확인하고 좋아졌다는 말을 숫자로 하기",
              requires: ["agent-loop"],
              source: list(
                ["agent-verification"],
                [
                  "llm-evaluation-criteria-and-methods",
                  "evaluation-datasets-and-pipelines",
                  "llm-as-a-judge",
                ],
                ["claw-telemetry"],
              ),
            },
            {
              id: "failure-modes",
              title: "어떻게 실패하는가: 증상에서 층으로",
              summary: "거짓 완료, 도구 오선택, 같은 자리 맴돌기를 봤을 때 고칠 층 찾기",
              requires: ["agent-evals"],
              source: list(
                ["agent-failure-modes-and-recovery"],
                ["harness-failure-ablation"],
                ["cross-review-error-classes", "claw-recovery"],
              ),
            },
          ],
        },
      ],
    },
    {
      id: "build",
      title: "만들기·실전",
      question: "직접 만들고 데이터로 검증하면 무엇을 지켜야 하나?",
      howToRead: [
        "1부에서는 데이터를 살펴보고 비교 기준을 정한 다음 검증 방법을 정한다. 처음이라면 장 순서대로 읽는다.",
        "해결할 문제가 정해져 있으면 2부에서 표 데이터, 이미지, 임베딩 중 해당하는 장으로 바로 간다.",
        "제품에 언어 모델을 붙이려면 3부부터 읽어도 된다. 손실과 최적화가 낯설면 1권 2부를 함께 본다.",
      ],
      guides: [
        { kind: "article", route: "ai/eda-workflow", label: "시작: 데이터를 처음 받았을 때" },
        { kind: "article", route: "ai/rag-pipeline", label: "시작: 문서를 찾아 답하게 만들기" },
      ],
      parts: [
        {
          id: "build-data-to-model",
          title: "데이터에서 모델까지",
          summary: "처음 받은 데이터를 살펴보고 기준 모델을 정한다. 검증 방법과 평가 지표를 고정한 뒤 학습을 시작한다.",
          chapters: [
            {
              id: "data-features",
              title: "데이터를 읽고 입력을 만든다",
              summary: "데이터의 가정을 확인하고 모델 입력으로 바꾸기",
              opening: "practice",
              source: drawer("ai", "ai-practical-data", [
                "eda-workflow",
                "feature-engineering",
                "data-augmentation",
                "imbalanced-data",
              ]),
            },
            {
              id: "experiment-baseline",
              title: "실험 기록과 첫 기준선",
              summary: "무엇을 바꿨는지 남기고, 끝까지 도는 첫 결과물을 만들기",
              source: list(
                ["experiment-tracking", "competition-workflow", "competition-baseline"],
                [
                  "model-selection-bias",
                  "prediction-time-feature-availability",
                  "paired-experiment-design",
                  "competition-submission-control",
                ],
              ),
            },
            {
              id: "validation-design",
              title: "검증 설계",
              summary: "배포 때 받을 질문과 같은 방식으로 데이터를 나누기",
              requires: ["experiment-baseline"],
              source: list(
                ["cross-validation", "fold-local-validation", "oof-risk-estimation"],
                ["grouped-validation", "walk-forward-validation", "validation-feedback-audit"],
              ),
            },
            {
              id: "metrics",
              title: "평가 지표",
              summary: "틀렸을 때의 비용에 맞춰 점수를 고르기",
              requires: ["experiment-baseline"],
              source: list(
                ["evaluation-metrics", "classification-metrics", "regression-metrics"],
                ["ranking-metrics", "metric-selection-protocol"],
              ),
            },
            {
              id: "training-pipeline",
              title: "학습 파이프라인",
              summary: "학습을 끝까지 돌리고 이어 받는 구조, 학습률 일정과 과적합 대응",
              requires: ["validation-design"],
              source: drawer("ai", "ai-practical-pipeline", [
                "training-pipeline",
                "transfer-learning-practice",
                "lr-scheduling",
                "regularization-practice",
                "early-stopping",
              ]),
            },
            {
              id: "search-ensemble",
              title: "탐색과 앙상블",
              summary: "설정값을 찾는 예산 쓰는 법과 여러 모델을 합치는 근거",
              requires: ["validation-design"],
              source: list(
                ["hyperparameter-tuning", "search-space-design", "ensemble-methods"],
                [
                  "adaptive-hyperparameter-search",
                  "multi-fidelity-pruning",
                  "multi-objective-hpo",
                ],
              ),
            },
            {
              id: "registry-reproduction",
              title: "기록·등록·재현",
              summary: "학습 곡선을 비교 가능하게 남기고 승인한 모델을 다시 돌려 보기",
              requires: ["experiment-baseline"],
              source: list([
                "learning-curve-tracking",
                "model-artifact-registry",
                "reproducible-ml-execution",
              ]),
            },
          ],
        },
        {
          id: "build-by-task",
          title: "과제별 모델",
          summary: "표 데이터, 이미지·영상, 임베딩과 검색.",
          chapters: [
            {
              id: "tabular",
              title: "표 데이터 모델링",
              summary: "트리 부스팅에서 표 데이터용 신경망, 시간·이벤트 피처까지",
              requires: ["data-features", "validation-design"],
              source: drawer("ai", "ai-practical-tabular", [
                "gradient-boosting",
                "xgboost-tree-objective",
                "lightgbm-efficient-trees",
                "tabular-deep-learning",
              ]),
            },
            {
              id: "practical-cv",
              title: "이미지와 영상",
              summary: "이미지 분류의 데이터 경계에서 백본 선택, 영상 입력까지",
              requires: ["data-features", "training-pipeline"],
              source: drawer(
                "ai",
                "ai-practical-cv",
                [
                  "image-classification-pipeline",
                  "image-backbone-scaling",
                  "image-training-stages",
                  "image-probability-decisions",
                  "vision-transformer",
                  "vision-backbone-selection",
                ],
                {
                  cases: [
                    "deepfake-detection",
                    "deepfake-preprocessing-lineage",
                    "deepfake-frequency-evidence",
                    "deepfake-video-decisions",
                    "deepfake-dataset-governance",
                  ],
                },
              ),
            },
            {
              id: "embedding-retrieval",
              title: "임베딩과 검색",
              summary: "문장을 벡터로 바꿔 가까운 것을 찾고, 도메인에 맞게 다시 가르치기",
              requires: ["training-pipeline"],
              source: drawer(
                "ai",
                "ai-practical-embedding",
                [
                  "sentence-embeddings",
                  "contrastive-learning",
                  "domain-finetuning",
                  "bi-encoder-retrieval",
                  "vector-search-and-ann-indexes",
                  "embedding-evaluation",
                ],
                {
                  cases: ["retrieval-embedding-distillation-pipeline"],
                  omit: [
                    "finetuning-data-sourcing",
                    "synthetic-training-data-recipes",
                    "korean-text-preprocessing",
                    "training-data-quality-gates",
                    "chat-format-and-loss-masking",
                    "embedding-finetuning-walkthrough",
                  ],
                },
              ),
            },
          ],
        },
        {
          id: "build-llm-product",
          title: "LLM을 제품에 붙인다",
          summary: "모델이 문서를 찾아 근거를 붙여 답하도록 만든다. 이어서 가중치 일부를 조정하는 법과 서비스에서 모델을 호출하는 법을 살펴본다.",
          chapters: [
            {
              id: "rag",
              title: "문서를 찾아 답하게 한다",
              summary: "문서를 자르고, 찾고, 다시 줄 세우고, 근거를 붙여 답하는 경로",
              opening: "practice",
              source: list(
                [
                  "rag-pipeline",
                  "rag-ingestion-and-chunking",
                  "retrieval-ranking-funnel",
                  "rag-context-assembly-and-evaluation",
                ],
                [
                  "document-parsing-and-table-extraction",
                  "query-transformation-and-adaptive-retrieval",
                  "knowledge-graph-construction",
                  "graphrag-community-and-multihop-search",
                  "context-provenance-freshness",
                ],
              ),
            },
            {
              id: "lora",
              title: "작은 가중치로 모델을 맞춘다",
              summary: "변화량만 학습해 붙이는 방법과 학습에서 배포 승인까지",
              requires: ["training-stages"],
              source: list(
                ["lora-finetuning", "lora-training-and-release"],
                ["fine-tuning-tradeoffs-forgetting-and-merging", "continual-learning-foundations"],
              ),
            },
            {
              id: "llm-app-operations",
              title: "LLM 호출을 운영한다",
              summary: "여러 모델로 나눠 보내고, 캐시하고, 지켜보고, 과부하를 막기",
              source: list(
                [
                  "llm-gateway-and-model-routing",
                  "llm-application-caching",
                  "llm-monitoring-observability-and-drift",
                  "rate-limiting-and-reliability-patterns",
                ],
                // 프롬프트 기초 글. 에이전트 권의 범위를 다시 잡으면서 이 장의 더 읽기로 옮겼습니다.
                ["prompt-engineering", "prompt-few-shot", "xml-prompting"],
                ["laya-system1-decision-model"],
              ),
            },
          ],
        },
        {
          id: "build-adapt",
          title: "공개 모델을 내 도메인에 맞춘다",
          summary: "한 사례를 따라 모델을 고르고 학습 자료를 추린다. 한 차례 학습한 뒤 목표를 충족했는지 평가한다.",
          chapters: [
            {
              id: "adapt-decide",
              title: "무엇을 어떻게 맞출지 정한다",
              summary: "틀린 답을 지식·형식·능력으로 나누고, 후보 모델을 라이선스·크기·한국어로 거르기",
              requires: ["training-stages"],
              source: list(
                ["model-adaptation-project-map", "base-model-selection", "tokenizer-adaptation-practice"],
                ["model-and-data-licensing"],
              ),
            },
            {
              id: "adapt-data",
              title: "자료를 모으고 거른다",
              summary: "출처와 건수, 합성 자료, 누수·개인정보 거르기, 대화 형식과 손실 가리기",
              requires: ["adapt-decide"],
              source: list([
                "finetuning-data-sourcing",
                "synthetic-training-data-recipes",
                "korean-text-preprocessing",
                "training-data-quality-gates",
                "chat-format-and-loss-masking",
              ]),
            },
            {
              id: "adapt-train",
              title: "한 번 돌려 본다",
              summary: "설정과 메모리 견적, 손실 곡선 읽기",
              requires: ["adapt-data", "lora"],
              source: list(["finetuning-run-guide"], ["lora-variants-and-settings"]),
            },
            {
              id: "adapt-eval-ship",
              title: "합격을 판정한다",
              summary: "맞춘 모델 한 건의 합격 기준과 신뢰구간, 근거 있는 답변 사례",
              requires: ["adapt-train"],
              source: list([
                "finetune-evaluation-and-acceptance",
                "adapter-export-and-serving",
                "grounded-qa-lora-walkthrough",
              ]),
            },
            {
              id: "adapt-small",
              title: "분류기와 임베딩 모델을 맞춘다",
              summary: "생성 모델이 아닌 작은 모델을 공개 데이터로 맞추는 두 사례",
              requires: ["adapt-decide"],
              source: list(["encoder-classifier-finetuning", "embedding-finetuning-walkthrough"], ["response-distillation-practice"]),
            },
          ],
        },
        {
          id: "build-ontology",
          title: "업무 데이터를 개체 모델로 올린다",
          summary: "납기가 늦어진 주문 한 건을 두고 어떤 결정을 내려야 하는지부터 정한다. 표의 행을 업무 객체로 바꾸고, 조치한 결과를 원래 시스템에 기록하는 과정까지 따라간다.",
          chapters: [
            {
              id: "ontology-walkthrough",
              title: "결정 하나로 끝까지 따라간다",
              summary: "구매 담당자의 질문 다섯 개에서 개체·관계·행위·화면까지, 이어지는 글이 같이 쓰는 예제",
              opening: "practice",
              source: list(["late-order-ontology-walkthrough"]),
            },
            {
              id: "ontology-traditions",
              title: "온톨로지라는 말의 네 가지 뜻",
              summary: "트리플, 속성 그래프, 업무 객체, 지표 정의로 같은 주문 라인을 적어 보고 추론과 검사의 차이 알기",
              requires: ["ontology-walkthrough"],
              source: list(["ontology-four-traditions"], ["owl-inference-shacl-validation-sparql"]),
            },
            {
              id: "ontology-design",
              title: "결정에서 거꾸로 설계한다",
              summary: "결정 문장과 역량 질문에서 개체를 뽑고, 키와 시간과 이력을 정하기",
              requires: ["ontology-walkthrough"],
              source: list(["ontology-design-from-decisions", "ontology-identifiers-time-history"], ["ontology-schema-evolution-and-failures"]),
            },
            {
              id: "ontology-lift",
              title: "표에서 객체로 올린다",
              summary: "표 세 장의 키를 맞추고 같은 거래처를 하나로 묶는 개체 해소와 품질 관문",
              requires: ["ontology-design"],
              source: list(["source-tables-to-objects-entity-resolution"]),
            },
            {
              id: "ontology-actions",
              title: "읽기에서 행위로",
              summary: "원 시스템에 되쓰는 순서, 실패 처리, 권한",
              requires: ["ontology-design"],
              source: list(["ontology-actions-writeback-permissions"]),
            },
            {
              id: "ontology-agent-tools",
              title: "에이전트에게 쥐여 준다",
              summary: "표 대신 객체와 행위를 도구로 노출할 때 정할 것과 자유 SQL이 틀리는 모습",
              requires: ["ontology-actions"],
              source: list(["ontology-as-agent-tools"]),
            },
          ],
        },
        {
          id: "build-field",
          title: "고객 현장에 올린다",
          summary: "현장 엔지니어가 첫 방문에서 인수인계까지 12주를 보내는 방식.",
          chapters: [
            {
              id: "field-role",
              title: "현장에서 일한다는 것",
              summary: "현장 엔지니어가 하는 일과, 실제로 마주친 문제와 해결·실패 장면",
              opening: "big-picture",
              source: list(["forward-deployed-engineering-role", "forward-deployed-field-cases"]),
            },
            {
              id: "field-twelve-weeks",
              title: "12주를 따라간다",
              summary: "주마다 남기는 것과, 지어낸 장면과 실제 사례에 기댄 장면의 구분",
              requires: ["field-role", "ontology-walkthrough"],
              source: list(["field-project-twelve-weeks"]),
            },
            {
              id: "field-data",
              title: "낯선 회사의 데이터를 읽는다",
              summary: "한 행이 무엇인지부터 믿을 열의 조건까지, 접근과 보안을 협상하는 순서",
              requires: ["field-twelve-weeks"],
              source: list(["field-data-discovery-and-access"]),
            },
          ],
        },
        {
          id: "build-shrink-and-scratch",
          title: "줄이고, 직접 만든다",
          summary: "모델을 가볍게 만드는 방법과 학습 엔진을 손으로 짜 보기.",
          chapters: [
            {
              id: "compression",
              title: "모델 경량화",
              summary: "숫자 폭을 줄이고, 가지를 치고, 작은 모델에 옮겨 가르치기",
              requires: ["training-pipeline"],
              source: drawer("ai", "ai-practical-compression", [
                "quantization",
                "ptq-calibration",
                "weight-only-quantization",
                "block-scaled-fp4-formats",
                "quantized-model-deployment",
                "pruning",
                "knowledge-distillation",
                "compression-pipeline",
              ], { cases: ["sub-4bit-quantization"] }),
            },
            {
              id: "from-scratch",
              title: "Rust로 학습 엔진 만들기",
              summary: "자동 미분에서 학습 루프, 상태가 있는 층까지 직접 구현",
              requires: ["neural-networks"],
              source: drawer("ai", "ai-from-scratch", [
                "dezero-autodiff",
                "dezero-nn",
                "dezero-advanced",
              ]),
            },
          ],
        },
      ],
    },
  ],
};
