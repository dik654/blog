/**
 * 곁가지 글(더 읽기·사례)의 위치 원장. 장 흐름 그림의 장면은 본문 글만 다루고
 * 장면 수에 상한이 있으므로, 갈라져 나온 글의 "입력 → 맡은 일 → 출력"은 여기 둔다.
 * key·parent는 route("ai/slug", "gpu/slug")이고 parent는 같은 장의 본문 글이다.
 */
export interface ArticleBranch {
  parent: string;
  position: { input: string; label: string; output: string };
}

export const AI_BRANCHES: Record<string, ArticleBranch> = {
  "ai/mcp-primitives": {
    parent: "ai/mcp-protocol",
    position: { input: "서버의 기능", label: "세 종류 가르기", output: "맡길 자리" },
  },
  "ai/mcp-transports": {
    parent: "ai/mcp-protocol",
    position: { input: "같은 메시지", label: "운반 길", output: "연결 방식" },
  },
  "ai/mcp-server-operations": {
    parent: "ai/mcp-protocol",
    position: { input: "호출 제안", label: "서버 운영", output: "실행 판정" },
  },
  "ai/multi-agent-implementation": {
    parent: "ai/agent-delegation-contracts",
    position: { input: "나눌 일", label: "worker 구성", output: "합류 계약" },
  },
  "ai/agent-frameworks": {
    parent: "ai/agent-run-contract",
    position: { input: "실행 기록", label: "중단 뒤 재개", output: "구현 선택" },
  },
  "ai/agent-runtime-selection": {
    parent: "ai/agent-run-contract",
    position: { input: "실행 기록", label: "소유 고르기", output: "런타임 선택" },
  },
  "ai/llm-guardrails-and-output-validation": {
    parent: "ai/prompt-injection-poisoning-and-data-protection",
    position: { input: "좁은 권한", label: "검사 위치", output: "막는 방식" },
  },
  "ai/text-unicode-encoding": {
    parent: "ai/tokenizer",
    position: { input: "문장 Aé가😀", label: "글자 세는 단위", output: "세 길이와 묶음 4개" },
  },
  "ai/word2vec-negative-sampling": {
    parent: "ai/word2vec",
    position: { input: "관찰한 saw→cat", label: "뽑아 비교하기", output: "cat·뽑은 둘의 벌점" },
  },
  "ai/word2vec-prediction-objectives": {
    parent: "ai/word2vec",
    position: { input: "같은 cat 문장", label: "예측 목표", output: "두 가지 문제 꼴" },
  },
  "ai/subword-static-embeddings": {
    parent: "ai/word2vec",
    position: { input: "사전에 없는 runs", label: "글자 조각", output: "조각 평균 벡터" },
  },
  "ai/math-numerical-precision-stability": {
    parent: "ai/math-vectors-inner-products",
    position: { input: "작은 수 덧셈", label: "수치 정밀도", output: "형식·순서·기준값" },
  },
  "ai/math-high-dimensional-geometry": {
    parent: "ai/math-vectors-inner-products",
    position: { input: "네 칸짜리 점", label: "거리 지키며 축소", output: "ε와 실패 확률" },
  },
  "ai/rectifier-activations": {
    parent: "ai/activation-functions",
    position: { input: "묶음 (−2,3)", label: "음수의 길", output: "음수 처리별 차이" },
  },
  "ai/spiking-neural-networks": {
    parent: "ai/activation-functions",
    position: { input: "전압 1.18", label: "스파이크 뉴런", output: "발화와 선택 기준" },
  },
  "ai/math-gradient-descent-convergence": {
    parent: "ai/optimizers",
    position: { input: "위치와 기울기", label: "보폭과 수렴", output: "줄어드는 보폭 범위" },
  },
  "ai/math-optimization-convexity": {
    parent: "ai/optimizers",
    position: { input: "한 점의 기울기", label: "볼록·매끄러움", output: "믿을 수 있는 보폭" },
  },
  "ai/math-optimization-objectives": {
    parent: "ai/optimizers",
    position: { input: "점수와 규칙", label: "목적과 제약", output: "통과한 최솟값" },
  },
  "ai/matrix-orthogonal-optimizers": {
    parent: "ai/adam-optimizer",
    position: { input: "행렬 모양 갱신", label: "행렬 직교화", output: "이득과 반론" },
  },
  "ai/bert-task-heads": {
    parent: "ai/bert",
    position: { input: "BERT의 상태", label: "태스크 헤드", output: "과제별 답의 축" },
  },
  "ai/bert-pretraining-objectives": {
    parent: "ai/bert-mlm-corruption",
    position: { input: "가린 입력", label: "사전학습 목표", output: "목표별 정답 단위" },
  },
  "ai/llm-dataset-engineering-and-cleaning": {
    parent: "ai/llm-training-stages",
    position: { input: "원본 문서 8개", label: "데이터 정제", output: "batch 순서와 비율" },
  },
  "ai/qwen-korean-consistency": {
    parent: "ai/llm-training-stages",
    position: { input: "9,600원 질문", label: "한국어 혼용 진단", output: "고를 개입 방법" },
  },
  "ai/smoothie-qwen-weight-editing": {
    parent: "ai/llm-training-stages",
    position: { input: "출력층 weight", label: "학습 없는 보정", output: "억제·예외 채점" },
  },
  "ai/qwen-korean-reasoning-posttraining": {
    parent: "ai/supervised-fine-tuning",
    position: { input: "9,600원 문제", label: "추론 재학습", output: "보상 기준과 결과" },
  },
  "ai/synthetic-data-and-data-flywheel": {
    parent: "ai/supervised-fine-tuning",
    position: { input: "seed 과제 175개", label: "합성 데이터", output: "걸러낸 시연 순환" },
  },
  "ai/constitutional-ai": {
    parent: "ai/rlhf",
    position: { input: "원칙과 초안", label: "헌법 AI", output: "AI가 만든 선호" },
  },
  "ai/open-r1": {
    parent: "ai/rlhf",
    position: { input: "공개된 weight", label: "Open-R1 재현", output: "세 경로와 평가 조건" },
  },
  "ai/reward-design-for-verifiable-rl": {
    parent: "ai/rlhf",
    position: { input: "답 100개", label: "보상 설계", output: "통과 정답률 76%" },
  },
  "ai/rl-foundations-for-llm-post-training": {
    parent: "ai/rlhf",
    position: { input: "마지막 보상 +1", label: "RL 기초", output: "선택마다의 몫" },
  },
  "ai/kto": {
    parent: "ai/dpo",
    position: { input: "좋아요·싫어요", label: "KTO", output: "짝 없는 학습 신호" },
  },
  "ai/orpo": {
    parent: "ai/dpo",
    position: { input: "같은 응답 쌍", label: "ORPO", output: "한 번에 더한 손실" },
  },
  "ai/cfg-pushdown-automata": {
    parent: "ai/grammar-constrained-generation",
    position: { input: "중첩 괄호 (())", label: "CFG와 PDA", output: "스택에 남는 깊이" },
  },
  "ai/incremental-parsing-tree-sitter": {
    parent: "ai/grammar-constrained-generation",
    position: { input: "고친 코드 한 줄", label: "증분 파싱", output: "다시 본 syntax tree" },
  },
  "ai/differential-attention": {
    parent: "ai/linear-attention-and-state-space-models",
    position: { input: "새어 나간 점수", label: "차분 어텐션", output: "잡음 뺀 분포" },
  },
  "ai/multi-head-latent-attention-mechanics": {
    parent: "ai/linear-attention-and-state-space-models",
    position: { input: "KV 32,768개", label: "잠재 KV 압축", output: "576개와 늘어난 곱셈" },
  },
  "ai/fast-weight-memory-and-chunkwise-recurrence": {
    parent: "ai/linear-attention-and-state-space-models",
    position: { input: "토큰 기록", label: "빠른 가중치", output: "고쳐 쓴 기억 M" },
  },
  "ai/learned-sparse-attention": {
    parent: "ai/sparse-windowed-attention-patterns",
    position: { input: "100만 칸 기록", label: "읽을 칸 고르기", output: "줄인 메모리와 한계" },
  },
  "ai/moe-routing-and-load-balancing": {
    parent: "ai/mixture-of-experts",
    position: { input: "몰린 slot 614개", label: "부하 균형", output: "넘친 몫과 활용률" },
  },
  "ai/total-vs-active-parameters": {
    parent: "ai/llm-efficiency-map",
    position: { input: "671B와 37B", label: "총량과 활성량", output: "메모리·계산 장부" },
  },
  "ai/looped-depth-and-recursive-models": {
    parent: "ai/thinking-tokens-and-effort",
    position: { input: "층 설정 파일", label: "층 되풀이", output: "메모리 78·연산 106" },
  },
  "ai/capability-price-and-benchmark-saturation": {
    parent: "ai/cost-per-solved-task",
    position: { input: "연 13배 추세", label: "가격과 점수 포화", output: "예산의 벌어진 범위" },
  },
  "ai/kimi-k3-depth-routing": {
    parent: "ai/kimi-k3-architecture",
    position: { input: "93층의 상태", label: "깊이 축", output: "층 고르기와 비용" },
  },
  "ai/kimi-k3-latent-moe": {
    parent: "ai/kimi-k3-architecture",
    position: { input: "7168 폭 토큰", label: "전문가 폭 축", output: "세 실패의 장부" },
  },
  "ai/kimi-k3-sequence-mixer": {
    parent: "ai/kimi-k3-architecture",
    position: { input: "새 토큰 하나", label: "과거 읽기 축", output: "고정 state와 순서" },
  },
  "ai/rnn-language-model": {
    parent: "ai/rnn",
    position: { input: "[BOS,나,간다,EOS]", label: "RNN 언어 모델", output: "다음 token 확률" },
  },
  "ai/gru": {
    parent: "ai/lstm",
    position: { input: "이전 상태 (2,−1)", label: "GRU", output: "36 대 48 매개변수" },
  },
  "ai/reconstruction-anomaly-detection": {
    parent: "ai/autoencoder",
    position: { input: "복원 오차", label: "이상 탐지", output: "판정값 버전" },
  },
  "ai/adversarial-density-ratios": {
    parent: "ai/generative-theory",
    position: { input: "같은 위치의 x", label: "밀도비 비교", output: "판별값과 한계" },
  },
  "ai/normalizing-flows": {
    parent: "ai/generative-theory",
    position: { input: "쉬운 기준 z", label: "정규화 흐름", output: "정확한 밀도" },
  },
  "ai/score-based-generative-models": {
    parent: "ai/generative-theory",
    position: { input: "점 x의 밀도", label: "점수 방향", output: "잡음 되돌릴 방향" },
  },
  "ai/gan-conditional-evaluation": {
    parent: "ai/gan-training-dynamics",
    position: { input: "조건 c와 생성물", label: "조건부 평가", output: "평가 계약" },
  },
  "ai/gan-wasserstein-critics": {
    parent: "ai/gan-training-dynamics",
    position: { input: "critic 점수", label: "WGAN 제약", output: "거리와 보장 범위" },
  },
  "ai/diffusion-language-models": {
    parent: "ai/diffusion-models",
    position: { input: "가려 둔 문장", label: "확산 언어 모델", output: "여러 step 채우기" },
  },
  "ai/visual-representation-tokenizers": {
    parent: "ai/latent-diffusion-guidance",
    position: { input: "image 한 장", label: "시각 토크나이저", output: "loss별로 남는 것" },
  },
  "ai/generative-measurement-controls": {
    parent: "ai/image-video-lora-architecture",
    position: { input: "0.71과 0.66", label: "측정 통제", output: "비교 가능한 숫자" },
  },
  "ai/image-lora-dataset-and-captions": {
    parent: "ai/image-video-lora-architecture",
    position: { input: "컵 후보 40장", label: "학습 자료·캡션", output: "20장과 검증 격자" },
  },
  "ai/generative-identity-diversity": {
    parent: "ai/in-context-lora",
    position: { input: "얼굴 100개 요구", label: "인물 다양성", output: "원인 가르는 실험" },
  },
  "ai/masked-edit-verb-routing": {
    parent: "ai/in-context-lora",
    position: { input: "마스크 편집 요청", label: "동작별 라우팅", output: "모델 고르는 표" },
  },
  "ai/negative-result-3d-face-control": {
    parent: "ai/in-context-lora",
    position: { input: "3D 메쉬 얼굴", label: "형태 전달 검사", output: "점검표와 실패 경로" },
  },
  "ai/reference-identity-pose-separation": {
    parent: "ai/in-context-lora",
    position: { input: "참조 얼굴 사진", label: "인물·자세 분리", output: "신호별 역할 하나" },
  },
  "ai/removal-is-not-inpainting": {
    parent: "ai/in-context-lora",
    position: { input: "가방 지우기 요청", label: "지우기와 채우기", output: "도구 종류 판단" },
  },
  "ai/roi-resolution-identity-budget": {
    parent: "ai/in-context-lora",
    position: { input: "96픽셀 얼굴", label: "얼굴 해상도 예산", output: "잘라 키울 기준" },
  },
  "ai/cnn-translation-equivariance": {
    parent: "ai/cnn",
    position: { input: "한 칸 옮긴 무늬", label: "이동 관계", output: "깨진 연산 찾기" },
  },
  "ai/depthwise-separable-convolution": {
    parent: "ai/cnn",
    position: { input: "kernel 하나의 일", label: "분리 합성곱", output: "18,432→2,336번" },
  },
  "ai/sam3-promptable-concept-segmentation": {
    parent: "ai/vision-task-spatial-contracts",
    position: { input: "이름 ‘버스’", label: "개념 분할", output: "모든 버스 마스크" },
  },
  "ai/multimodal-retrieval-and-visual-grounding": {
    parent: "ai/vision-language-model-architecture",
    position: { input: "‘빨간 컵’ 질의", label: "검색과 위치", output: "고른 사진과 위치" },
  },
  "ai/vision-language-navigation": {
    parent: "ai/vla-embodiment-gap",
    position: { input: "‘왼쪽 방’ 지시", label: "언어 길찾기", output: "층별 실패 구분" },
  },
  "ai/imitation-learning-and-policy-generalization": {
    parent: "ai/robot-action-representations",
    position: { input: "컵 옮기기 시연", label: "모방 학습", output: "일반화 실패 구분" },
  },
};
