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
    position: { input: "문장 Ae\u0301가😀", label: "글자 세는 단위", output: "세 길이와 묶음 4개" },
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
    position: { input: "층 사이 점수 (−2,3)", label: "음수의 길", output: "음수 처리별 차이" },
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
    position: { input: "새어 나간 점수", label: "차분 어텐션", output: "음수도 되는 점수" },
  },
  "ai/multi-head-latent-attention-mechanics": {
    parent: "ai/linear-attention-and-state-space-models",
    position: { input: "KV 원소 32,768개", label: "잠재 KV 압축", output: "저장 원소 576개" },
  },
  "ai/fast-weight-memory-and-chunkwise-recurrence": {
    parent: "ai/linear-attention-and-state-space-models",
    position: { input: "토큰 기록", label: "빠른 가중치", output: "고쳐 쓴 기억 M" },
  },
  "ai/learned-sparse-attention": {
    parent: "ai/sparse-windowed-attention-patterns",
    position: { input: "기록 약 100만 칸", label: "읽을 칸 고르기", output: "읽는 양과 저장량의 차이" },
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
    position: { input: "입력 3칸, 상태 (2,−1), 편향 한 벌", label: "GRU", output: "GRU 36개와 LSTM 48개" },
  },
  "ai/reconstruction-anomaly-detection": {
    parent: "ai/autoencoder",
    position: { input: "센서 12개의 복원 오차", label: "이상 탐지", output: "점수 0.135와 판정값 0.1 비교" },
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
  "ai/vllm-spec-decode": {
    parent: "ai/prefill-decode-phase-dynamics",
    position: { input: "후보 A·B·B·A", label: "추측 디코딩", output: "확정 글 A·B·A" },
  },
  "ai/speculative-decoding-variants": {
    parent: "ai/prefill-decode-phase-dynamics",
    position: { input: "순차 생성", label: "후보 만드는 법", output: "방식별 조건" },
  },
  "ai/speculation-length-adaptation": {
    parent: "ai/prefill-decode-phase-dynamics",
    position: { input: "후보 4개", label: "추측 길이 조절", output: "요청별 길이" },
  },
  "ai/sliding-window-kv-and-attention-sinks": {
    parent: "ai/vllm-paged-attention",
    position: { input: "긴 대화의 KV", label: "슬라이딩 창", output: "남길 KV" },
  },
  "ai/kv-cache-quantization": {
    parent: "ai/vllm-paged-attention",
    position: { input: "2 byte KV", label: "8비트 저장", output: "절반의 KV 자리" },
  },
  "ai/hybrid-kv-cache-allocation": {
    parent: "ai/vllm-paged-attention",
    position: { input: "층별 읽기 범위", label: "KV 층별 배정", output: "회수할 KV 칸" },
  },
  "ai/multi-adapter-serving": {
    parent: "ai/serving-memory-admission-and-preemption",
    position: { input: "고객별 어댑터", label: "base 한 벌 공유", output: "섞이지 않는 KV" },
  },
  "ai/multimodal-serving-pipeline": {
    parent: "ai/prefix-caching-radix-attention",
    position: { input: "사진과 질문 넷", label: "사진 계산 재사용", output: "엔진별 계산 횟수" },
  },
  "ai/cuda-graph-capture": {
    parent: "ai/launch-overhead-and-cpu-gpu-synchronization",
    position: { input: "반복해서 제출할 연산 순서", label: "CUDA Graph", output: "줄인 제출 준비" },
  },
  "ai/attention-kernel-anatomy-and-backends": {
    parent: "ai/flash-attention-io-aware-kernel",
    position: { input: "Q·K·V", label: "커널과 백엔드", output: "미래 가린 결과" },
  },
  "ai/expert-parallelism-moe-systems": {
    parent: "ai/parallelism-strategy-and-placement",
    position: { input: "고른 expert", label: "expert 병렬", output: "GPU 간 교환" },
  },
  "ai/mla-kv-replication-and-decode-context-parallel": {
    parent: "ai/parallelism-strategy-and-placement",
    position: { input: "나뉜 가중치", label: "MLA KV 복제", output: "줄일 수 있는 것" },
  },
  "ai/serving-architecture-matrix": {
    parent: "ai/parallelism-strategy-and-placement",
    position: { input: "모델 구조", label: "장비 맞춤 표", output: "받는 에이전트 수" },
  },
  "gpu/consumer-gpu-moe-communication-gap": {
    parent: "gpu/gpu-interconnects",
    position: { input: "32GB 카드 둘", label: "통신 병목 판정", output: "승인·보류" },
  },
  "gpu/rdma-congestion-signals": {
    parent: "gpu/roce-congestion-host-vs-switch",
    position: { input: "스위치 큐", label: "혼잡 신호 읽기", output: "조절 방법" },
  },
  "gpu/ai-fabric-ecmp-skew-and-placement": {
    parent: "gpu/roce-congestion-host-vs-switch",
    position: { input: "남는 링크", label: "해시 쏠림 진단", output: "배치·배선 조치" },
  },
  "gpu/ethernet-ai-fabric-cases": {
    parent: "gpu/hw-network",
    position: { input: "서버 16대 연결", label: "업체별 선택", output: "바꾼 층" },
  },
  "gpu/b300-switchless-network": {
    parent: "gpu/gpu-collective-network",
    position: { input: "노드 8대 케이블", label: "직결망 검증", output: "확인된 peer" },
  },
  "gpu/gpu-fragmentation-bin-packing-and-scale-in": {
    parent: "gpu/kubernetes-vs-slurm-gpu-scheduling",
    position: { input: "흩어진 빈 GPU", label: "조각 줄이기", output: "뜨는 8장 파드" },
  },
  "gpu/multi-cluster-gpu-queues": {
    parent: "gpu/kubernetes-vs-slurm-gpu-scheduling",
    position: { input: "24장 Job", label: "클러스터 고르기", output: "먼저 받는 곳" },
  },
  "gpu/pcie-blackwell-moe-node-build": {
    parent: "gpu/kubernetes-vs-slurm-gpu-scheduling",
    position: { input: "같은 카드 8장", label: "PCIe 노드 구성", output: "속도 차의 원인" },
  },
  "gpu/nvidia-nca-aiio-study-guide": {
    parent: "gpu/ai-infrastructure-commissioning-acceptance",
    position: { input: "GPU 연결 멈춤", label: "자격 시험 준비", output: "증명하는 범위" },
  },
  "ai/region-agnostic-inference-routing": {
    parent: "ai/llm-serving-ops",
    position: { input: "리전 없는 요청", label: "리전·버전 선택", output: "보낼 백엔드" },
  },
  "ai/inference-stack-standard-levels": {
    parent: "ai/llm-serving-ops",
    position: { input: "옮길 추론 서비스", label: "표준 계층 확인", output: "남는 선언" },
  },
  "ai/disaggregated-prefill-decode-serving": {
    parent: "ai/inference-cost-and-capacity-planning",
    position: { input: "긴 입력의 간섭", label: "읽기·생성 분리", output: "장치 둘의 인계" },
  },
  "ai/own-vs-rent-inference-capacity": {
    parent: "ai/inference-cost-and-capacity-planning",
    position: { input: "GPU 시간당 값", label: "살지 빌릴지", output: "가동률별 단가" },
  },
  "ai/agent-serving-slo-and-capacity": {
    parent: "ai/serving-benchmark-methodology",
    position: { input: "서버 합계 처리량", label: "SLO 용량 계산", output: "받는 에이전트 수" },
  },
  "ai/onprem-k8s-inference-platform": {
    parent: "ai/inference-failure-absorption",
    position: { input: "자체 클러스터", label: "일의 주인 정하기", output: "지표와 이전 순서" },
  },
  "gpu/dc-korea-project-status-2026": {
    parent: "gpu/dc-grid-impact-assessment-korea",
    position: { input: "착공 기사", label: "사업 단계 확인", output: "가동 여부 근거" },
  },
  "gpu/dc-overseas-grid-rules": {
    parent: "gpu/dc-grid-impact-assessment-korea",
    position: { input: "대형 전력 신청", label: "나라별 접속 규칙", output: "내야 할 것" },
  },
  "ai/sglang-runtime-anatomy": {
    parent: "ai/inference-engine-design-axes",
    position: { input: "KV 칸 4,096", label: "SGLang 장부", output: "받는 요청 수" },
  },
  "ai/tensorrt-llm-kv-cache-and-kernels": {
    parent: "ai/inference-engine-design-axes",
    position: { input: "같은 KV 자리", label: "TensorRT", output: "4개와 10개" },
  },
  "ai/llama-cpp-local-inference": {
    parent: "ai/inference-engine-design-axes",
    position: { input: "GPU 6GB", label: "기기에 배치", output: "네 대화의 자리" },
  },
  "ai/on-device-llm-constraints": {
    parent: "ai/inference-engine-design-axes",
    position: { input: "4비트 15억 모델", label: "온디바이스 상한", output: "초당 토큰" },
  },
  "ai/qwen36-hybrid-architecture": {
    parent: "ai/inference-engine-design-axes",
    position: { input: "64층 모델", label: "두 가지 기억", output: "KV와 state" },
  },
  "ai/qwen36-hybrid-runtime": {
    parent: "ai/inference-engine-design-axes",
    position: { input: "KV와 state", label: "두 기억 맞추기", output: "승인 경계" },
  },
  "ai/qwen36-long-context-deployment": {
    parent: "ai/inference-engine-design-axes",
    position: { input: "262,144칸", label: "긴 문맥 배치", output: "감당할 조건" },
  },
  "ai/qwen38-flash-next-architecture": {
    parent: "ai/inference-engine-design-axes",
    position: { input: "48층 모델", label: "층별 기억", output: "요청당 상태" },
  },
  "ai/moe-decode-kernel-roofline": {
    parent: "ai/inference-engine-design-axes",
    position: { input: "token 한 개", label: "decode 상한", output: "느린 원인" },
  },
  "ai/realtime-world-model-serving": {
    parent: "ai/inference-engine-design-axes",
    position: { input: "41.7ms 마감", label: "프레임 서빙", output: "지킬 마감" },
  },
  "ai/claude-code": {
    parent: "ai/agent-loop-foundations",
    position: { input: "로그인 실패 요청", label: "제안과 실행", output: "통제된 변경" },
  },
  "ai/openclaw-assistant": {
    parent: "ai/agent-loop-foundations",
    position: { input: "메신저 요청", label: "Gateway 전달", output: "같은 대화의 답" },
  },
  "ai/llm-harness": {
    parent: "ai/agent-loop-foundations",
    position: { input: "모델의 최종 답", label: "하네스 검사", output: "확인된 완료" },
  },
  "ai/claw-overview": {
    parent: "ai/agent-loop-foundations",
    position: { input: "로그인 401 요청", label: "host 경유 실행", output: "test로 확인" },
  },
  "ai/claw-config": {
    parent: "ai/agent-loop-foundations",
    position: { input: "설정 파일 셋", label: "설정 병합", output: "값과 출처" },
  },
  "ai/claw-cli": {
    parent: "ai/agent-loop-foundations",
    position: { input: "입력 한 줄", label: "CLI 분기", output: "turn·명령·종료" },
  },
  "ai/prompt-structured-output": {
    parent: "ai/tool-calling-lifecycle-and-costs",
    position: { input: "답 문자열", label: "네 단계 검증", output: "record나 실패" },
  },
  "ai/claw-tool-system": {
    parent: "ai/tool-calling-lifecycle-and-costs",
    position: { input: "도구 제안", label: "host의 검사", output: "실행 증거" },
  },
  "ai/claw-file-ops": {
    parent: "ai/tool-calling-lifecycle-and-costs",
    position: { input: "파일 수정 요청", label: "탐색과 변경", output: "경계 안 수정" },
  },
  "ai/prompt-reasoning": {
    parent: "ai/search-based-reasoning-and-test-time-compute",
    position: { input: "여러 풀이 경로", label: "풀이와 판정", output: "믿을 범위" },
  },
  "ai/claw-compaction": {
    parent: "ai/context-engineering",
    position: { input: "긴 작업 기록", label: "기록 압축", output: "검사한 새 창" },
  },
  "ai/context-window-optimization": {
    parent: "ai/agent-prompt-cache-and-cost",
    position: { input: "문맥 창에 담은 내용", label: "창 배치 점검", output: "활용·재사용 판정" },
  },
  "ai/claw-api-client": {
    parent: "ai/agent-prompt-cache-and-cost",
    position: { input: "공급자별 형식", label: "공통 모델 변환", output: "같은 의미의 요청" },
  },
  "ai/code-mode-runtime-contracts": {
    parent: "ai/agent-code-mode",
    position: { input: "모델의 코드", label: "runtime 계약", output: "한도와 재시도" },
  },
  "ai/claude-code-instructions-memory": {
    parent: "ai/agent-memory-lifecycle",
    position: { input: "지시와 메모", label: "언제 실리나", output: "참고 문맥" },
  },
  "ai/agent-devlog-patterns": {
    parent: "ai/agent-memory-lifecycle",
    position: { input: "run-1842 원문", label: "기록 자리 고르기", output: "승인한 기록" },
  },
  "ai/engineering-lessons-ledger": {
    parent: "ai/agent-memory-lifecycle",
    position: { input: "잃어버린 작업 기록 12개", label: "교훈으로 바꾸기", output: "범위 있는 규칙" },
  },
  "ai/architecture-decision-records": {
    parent: "ai/agent-memory-lifecycle",
    position: { input: "저장 파일 분리", label: "결정 이유 기록", output: "ADR-005" },
  },
  "ai/agent-changelog-evidence": {
    parent: "ai/agent-memory-lifecycle",
    position: { input: "고친 동작", label: "공개 변경 기록", output: "버전별 항목" },
  },
  "ai/claw-mcp": {
    parent: "ai/mcp-protocol",
    position: { input: "docs 서버", label: "발견과 호출", output: "search 결과" },
  },
  "ai/agent-extension-boundaries": {
    parent: "ai/skills-anatomy",
    position: { input: "운영 DB 변경", label: "확장 책임 나누기", output: "세 가지 결과" },
  },
  "ai/claude-code-hooks": {
    parent: "ai/skills-anatomy",
    position: { input: "도구 호출 event", label: "handler 고르기", output: "실행할 검사" },
  },
  "ai/claw-hooks": {
    parent: "ai/skills-anatomy",
    position: { input: "git push 요청", label: "실행 전 검문", output: "허용·차단" },
  },
  "ai/claw-plugin": {
    parent: "ai/skills-anatomy",
    position: { input: "외부 plugin", label: "설치와 활성", output: "검사한 배포" },
  },
  "ai/claude-code-subagents": {
    parent: "ai/agent-delegation-contracts",
    position: { input: "INC-81 조사", label: "일반과 fork", output: "넘길 다섯 항목" },
  },
  "ai/claw-subagent-orchestration": {
    parent: "ai/agent-delegation-contracts",
    position: { input: "로그인 401 작업", label: "작업 계약 분배", output: "맡길 worker" },
  },
  "ai/claw-task-team": {
    parent: "ai/agent-delegation-contracts",
    position: { input: "맡길 요청", label: "TaskPacket", output: "완료 판정 조건" },
  },
  "ai/claude-code-permissions": {
    parent: "ai/agent-approval-and-sandbox",
    position: { input: "명령 제안", label: "권한 판정", output: "호출별 판정" },
  },
  "ai/claw-permissions": {
    parent: "ai/agent-approval-and-sandbox",
    position: { input: "edit 제안", label: "host의 판정", output: "executor 개폐" },
  },
  "ai/claw-bash": {
    parent: "ai/agent-approval-and-sandbox",
    position: { input: "rg 명령 문자열", label: "effect 검사", output: "실행 상한" },
  },
  "ai/claw-worker-boot": {
    parent: "ai/agent-approval-and-sandbox",
    position: { input: "뜬 process", label: "준비 확인", output: "작업 전달 시점" },
  },
  "ai/agent-sandbox-security": {
    parent: "ai/agent-approval-and-sandbox",
    position: { input: "컨테이너 실행", label: "나눠지는 것", output: "남는 host 영향" },
  },
  "ai/sandbox-runtime-isolation": {
    parent: "ai/agent-approval-and-sandbox",
    position: { input: "openat 호출", label: "커널 경계 비교", output: "런타임 후보" },
  },
  "ai/sandbox-gpu-isolation": {
    parent: "ai/agent-approval-and-sandbox",
    position: { input: "GPU 장치 노출", label: "드라이버 경계", output: "검증한 조합" },
  },
  "ai/sandbox-deployment-controls": {
    parent: "ai/agent-approval-and-sandbox",
    position: { input: "남는 외부 효과", label: "효과별 통제", output: "통제 행렬" },
  },
  "ai/context-instruction-boundaries": {
    parent: "ai/prompt-injection-poisoning-and-data-protection",
    position: { input: "명령 섞인 이메일", label: "데이터와 지시", output: "실행 세 조건" },
  },
  "ai/agent-plan-replanning": {
    parent: "ai/agent-run-contract",
    position: { input: "바뀐 전제", label: "다시 계획", output: "다시 할 작업" },
  },
  "ai/claw-policy-engine": {
    parent: "ai/agent-run-contract",
    position: { input: "lane-17 상태", label: "규칙 대입", output: "다음 action" },
  },
  "ai/claude-code-checkpointing": {
    parent: "ai/agent-run-contract",
    position: { input: "세 가지 변경", label: "파일 복원", output: "남은 복구 대상" },
  },
  "ai/claw-session": {
    parent: "ai/agent-run-contract",
    position: { input: "401 수정 작업", label: "session 저장", output: "다시 열 기록" },
  },
  "ai/llm-evaluation-criteria-and-methods": {
    parent: "ai/agent-verification",
    position: { input: "다섯 출력", label: "재는 법 고르기", output: "달라지는 순위" },
  },
  "ai/evaluation-datasets-and-pipelines": {
    parent: "ai/agent-verification",
    position: { input: "표본 200개", label: "표본과 배포 관문", output: "통과 판정" },
  },
  "ai/llm-as-a-judge": {
    parent: "ai/agent-verification",
    position: { input: "답 A와 B", label: "judge 검증", output: "믿을 조건" },
  },
  "ai/claw-telemetry": {
    parent: "ai/agent-verification",
    position: { input: "시험 초과", label: "실행 span 추적", output: "원인 되짚기" },
  },
  "ai/harness-failure-ablation": {
    parent: "ai/agent-failure-modes-and-recovery",
    position: { input: "틀린 답", label: "한 요소씩 빼기", output: "고칠 곳" },
  },
  "ai/cross-review-error-classes": {
    parent: "ai/agent-failure-modes-and-recovery",
    position: { input: "조사 원고", label: "검증 세 라운드", output: "오류의 모양" },
  },
  "ai/claw-recovery": {
    parent: "ai/agent-failure-modes-and-recovery",
    position: { input: "끊긴 test 실행", label: "상태 확인 복구", output: "재시도나 인계" },
  },
  "ai/cosine-restart-scheduling": {
    parent: "ai/lr-scheduling",
    position: { input: "학습률 일정", label: "Cosine 주기", output: "다시 올린 보폭" },
  },
  "ai/lr-decay-policies": {
    parent: "ai/lr-scheduling",
    position: { input: "학습률 일정", label: "감소 정책", output: "낮추는 시점" },
  },
  "ai/one-cycle-scheduling": {
    parent: "ai/lr-scheduling",
    position: { input: "학습률 일정", label: "OneCycle", output: "한 번 오르내림" },
  },
  "ai/warmup-scheduling": {
    parent: "ai/lr-scheduling",
    position: { input: "학습률 일정", label: "Warmup", output: "완만한 시작" },
  },
  "ai/dropout-regularization": {
    parent: "ai/regularization-practice",
    position: { input: "벌어진 오차", label: "Dropout", output: "일부를 끈 학습" },
  },
  "ai/label-smoothing": {
    parent: "ai/regularization-practice",
    position: { input: "벌어진 오차", label: "정답 나누기", output: "덜 뾰족한 정답" },
  },
  "ai/weight-decay": {
    parent: "ai/regularization-practice",
    position: { input: "벌어진 오차", label: "Weight decay", output: "줄어든 가중치" },
  },
  "ai/image-augmentation-transforms": {
    parent: "ai/data-augmentation",
    position: { input: "사진과 box", label: "영상 좌표", output: "옮긴 정답" },
  },
  "ai/mixup-cutmix": {
    parent: "ai/data-augmentation",
    position: { input: "원본 두 장", label: "표본 조합", output: "섞은 정답" },
  },
  "ai/tabular-data-synthesis": {
    parent: "ai/data-augmentation",
    position: { input: "학습 행", label: "표 합성", output: "검사한 새 행" },
  },
  "ai/augmentation-evaluation": {
    parent: "ai/data-augmentation",
    position: { input: "후보 policy", label: "정책 평가", output: "배포 판정" },
  },
  "ai/imbalance-resampling": {
    parent: "ai/imbalanced-data",
    position: { input: "학습 표본", label: "표본 노출", output: "바뀐 노출" },
  },
  "ai/imbalance-loss-weighting": {
    parent: "ai/imbalanced-data",
    position: { input: "행별 loss", label: "학습 신호", output: "가중 학습값" },
  },
  "ai/cost-sensitive-thresholding": {
    parent: "ai/imbalanced-data",
    position: { input: "보정 확률", label: "행동 기준", output: "알림 여부" },
  },
  "ai/imbalanced-classification-evaluation": {
    parent: "ai/imbalanced-data",
    position: { input: "판정 결과", label: "결과 해석", output: "세 가지 보고" },
  },
  "ai/prediction-time-feature-availability": {
    parent: "ai/competition-workflow",
    position: { input: "원본 기록", label: "정보 마감", output: "허용 입력" },
  },
  "ai/paired-experiment-design": {
    parent: "ai/competition-baseline",
    position: { input: "두 실행 점수", label: "짝 비교", output: "채택 판정" },
  },
  "ai/competition-submission-control": {
    parent: "ai/competition-workflow",
    position: { input: "외부 평가 점수", label: "제출 관리", output: "동결한 후보" },
  },
  "ai/model-selection-bias": {
    parent: "ai/competition-workflow",
    position: { input: "후보 점수", label: "최고 점수 선택", output: "새 자료 평가" },
  },
  "ai/validation-feedback-audit": {
    parent: "ai/cross-validation",
    position: { input: "두 점수표", label: "점수 감사", output: "변경 이력" },
  },
  "ai/metric-selection-protocol": {
    parent: "ai/evaluation-metrics",
    position: { input: "정책 후보", label: "출시 선택", output: "승인 판정" },
  },
  "ai/grouped-validation": {
    parent: "ai/cross-validation",
    position: { input: "같은 사람의 여러 행", label: "대상 단위 분할", output: "겹침 없는 평가" },
  },
  "ai/walk-forward-validation": {
    parent: "ai/cross-validation",
    position: { input: "시각 있는 기록", label: "시간 순 분할", output: "당시 조건 점수" },
  },
  "ai/ranking-metrics": {
    parent: "ai/evaluation-metrics",
    position: { input: "검색 결과 목록", label: "목록 단위 채점", output: "집단별 평균" },
  },
  "ai/adaptive-hyperparameter-search": {
    parent: "ai/hyperparameter-tuning",
    position: { input: "시행 이력", label: "다음 후보 제안", output: "다음 설정" },
  },
  "ai/multi-fidelity-pruning": {
    parent: "ai/hyperparameter-tuning",
    position: { input: "후보 아홉", label: "자원 나눠 주기", output: "남은 후보" },
  },
  "ai/multi-objective-hpo": {
    parent: "ai/hyperparameter-tuning",
    position: { input: "잰 후보들", label: "한도와 지배", output: "고른 후보" },
  },
  "ai/ecod": {
    parent: "ai/gradient-boosting",
    position: { input: "거래 row", label: "이상치 순위", output: "검토 순서" },
  },
  "ai/catboost-ordered-learning": {
    parent: "ai/gradient-boosting",
    position: { input: "순서 매긴 행", label: "누출 없는 기울기", output: "대칭 트리" },
  },
  "ai/time-features": {
    parent: "ai/gradient-boosting",
    position: { input: "시각 있는 기록", label: "시간 특성", output: "예측 행" },
  },
  "ai/sequence-modeling-tabular": {
    parent: "ai/tabular-deep-learning",
    position: { input: "사건 기록", label: "행동 순서", output: "순서 표현" },
  },
  "ai/dinov3-self-supervised-backbone": {
    parent: "ai/vision-backbone-selection",
    position: { input: "라벨 없는 사진", label: "자기지도 백본", output: "얼린 패치 특징" },
  },
  "ai/multiview-fusion": {
    parent: "ai/image-classification-pipeline",
    position: { input: "나눠 온 사진", label: "여러 관측", output: "상품 판정 하나" },
  },
  "ai/video-understanding": {
    parent: "ai/vision-backbone-selection",
    position: { input: "영상 frame", label: "시간 관측", output: "관측 시간·빈도" },
  },
  "ai/video-clip-sampling": {
    parent: "ai/vision-backbone-selection",
    position: { input: "10초 영상", label: "clip 선택", output: "coverage·기록" },
  },
  "ai/video-convolution-architectures": {
    parent: "ai/vision-backbone-selection",
    position: { input: "30fps 영상", label: "영상 Conv", output: "시간 특징" },
  },
  "ai/video-transformers": {
    parent: "ai/vision-backbone-selection",
    position: { input: "30fps 영상", label: "영상 ViT", output: "token 열" },
  },
  "ai/deepfake-detection": {
    parent: "ai/image-classification-pipeline",
    position: { input: "원본 영상", label: "평가 분리", output: "주장 범위" },
  },
  "ai/deepfake-preprocessing-lineage": {
    parent: "ai/image-classification-pipeline",
    position: { input: "원본 시각", label: "얼굴 전처리", output: "입력 영수증" },
  },
  "ai/deepfake-frequency-evidence": {
    parent: "ai/vision-backbone-selection",
    position: { input: "얼굴 입력", label: "주파수 단서", output: "공동 오류" },
  },
  "ai/deepfake-video-decisions": {
    parent: "ai/image-probability-decisions",
    position: { input: "프레임 점수", label: "영상 판정", output: "영상 행동" },
  },
  "ai/deepfake-dataset-governance": {
    parent: "ai/image-classification-pipeline",
    position: { input: "파생 자료", label: "자료 범위", output: "주장 근거" },
  },
  "ai/simclr-infonce": {
    parent: "ai/contrastive-learning",
    position: { input: "view 6개", label: "NT-Xent 분류", output: "batch loss" },
  },
  "ai/triplet-metric-learning": {
    parent: "ai/contrastive-learning",
    position: { input: "사진 세 장", label: "margin 비교", output: "D₁ 선택" },
  },
  "ai/supervised-contrastive-learning": {
    parent: "ai/contrastive-learning",
    position: { input: "label 붙은 view", label: "positive 모음", output: "anchor loss" },
  },
  "ai/contrastive-evaluation": {
    parent: "ai/contrastive-learning",
    position: { input: "새 encoder", label: "평가와 출시", output: "출시 판정" },
  },
  "ai/continued-pretraining": {
    parent: "ai/domain-finetuning",
    position: { input: "전문 문서", label: "추가 학습", output: "남길 checkpoint" },
  },
  "ai/domain-task-finetuning": {
    parent: "ai/domain-finetuning",
    position: { input: "행동 예시", label: "과제 학습", output: "통과한 모델" },
  },
  "ai/domain-data-governance": {
    parent: "ai/domain-finetuning",
    position: { input: "전문 데이터", label: "데이터 경계", output: "주장 범위" },
  },
  "ai/lexical-retrieval-bm25-inverted-index": {
    parent: "ai/bi-encoder-retrieval",
    position: { input: "검색어", label: "단어 색인", output: "후보 순위" },
  },
  "ai/embedding-model-fine-tuning": {
    parent: "ai/bi-encoder-retrieval",
    position: { input: "정답 쌍", label: "임베딩 미세조정", output: "새 문서 색인" },
  },
  "ai/reranker-finetuning": {
    parent: "ai/bi-encoder-retrieval",
    position: { input: "후보 50개", label: "리랭커", output: "새 순서" },
  },
  "ai/embedding-serving-contract": {
    parent: "ai/vector-search-and-ann-indexes",
    position: { input: "색인과 질의", label: "서빙 계약", output: "같은 세대" },
  },
  "ai/image-embedding-pipeline": {
    parent: "ai/sentence-embeddings",
    position: { input: "사진 한 장", label: "이미지 벡터", output: "벡터 하나" },
  },
  "ai/image-text-contrastive-pretraining": {
    parent: "ai/contrastive-learning",
    position: { input: "사진·캡션", label: "두 인코더", output: "같은 공간" },
  },
  "ai/retrieval-embedding-distillation-pipeline": {
    parent: "ai/domain-finetuning",
    position: { input: "문서 풀", label: "증류 사례", output: "student" },
  },
  "ai/document-parsing-and-table-extraction": {
    parent: "ai/rag-ingestion-and-chunking",
    position: { input: "원본 문서", label: "구조 파싱", output: "구조 있는 글" },
  },
  "ai/query-transformation-and-adaptive-retrieval": {
    parent: "ai/retrieval-ranking-funnel",
    position: { input: "모호한 질문", label: "질의 변환", output: "검색 근거" },
  },
  "ai/knowledge-graph-construction": {
    parent: "ai/rag-ingestion-and-chunking",
    position: { input: "흩어진 문서", label: "그래프 구축", output: "검증 그래프" },
  },
  "ai/graphrag-community-and-multihop-search": {
    parent: "ai/retrieval-ranking-funnel",
    position: { input: "지식 그래프", label: "묶음 검색", output: "답변 문맥" },
  },
  "ai/context-provenance-freshness": {
    parent: "ai/rag-context-assembly-and-evaluation",
    position: { input: "검색한 조각", label: "출처·최신성", output: "믿을 정본" },
  },
  "ai/fine-tuning-tradeoffs-forgetting-and-merging": {
    parent: "ai/lora-training-and-release",
    position: { input: "바꿀 목표", label: "득실과 합치기", output: "남길 모델" },
  },
  "ai/continual-learning-foundations": {
    parent: "ai/lora-training-and-release",
    position: { input: "배포한 모델", label: "계속 배우기", output: "갱신 주기" },
  },
  "ai/prompt-engineering": {
    parent: "ai/llm-gateway-and-model-routing",
    position: { input: "모호한 요청", label: "요청 계약", output: "판정할 요청" },
  },
  "ai/prompt-few-shot": {
    parent: "ai/llm-gateway-and-model-routing",
    position: { input: "예시 몇 쌍", label: "예시 조건", output: "조건 붙은 요청" },
  },
  "ai/xml-prompting": {
    parent: "ai/llm-gateway-and-model-routing",
    position: { input: "지시와 자료", label: "태그로 경계", output: "검사할 출력" },
  },
  "ai/laya-system1-decision-model": {
    parent: "ai/llm-gateway-and-model-routing",
    position: { input: "청구 문의", label: "글 없이 판단", output: "확률 답" },
  },
  "ai/model-and-data-licensing": {
    parent: "ai/base-model-selection",
    position: { input: "후보 모델·자료", label: "이용 조건", output: "읽은 조항 카드" },
  },
  "ai/lora-variants-and-settings": {
    parent: "ai/finetuning-run-guide",
    position: { input: "돌린 설정", label: "LoRA 변형", output: "고른 손잡이" },
  },
  "ai/response-distillation-practice": {
    parent: "ai/encoder-classifier-finetuning",
    position: { input: "교사 답", label: "응답 증류", output: "학생 모델" },
  },
  "ai/owl-inference-shacl-validation-sparql": {
    parent: "ai/ontology-four-traditions",
    position: { input: "같은 업무 규칙", label: "추론과 검사", output: "규칙 둘 곳" },
  },
  "ai/ontology-schema-evolution-and-failures": {
    parent: "ai/ontology-identifiers-time-history",
    position: { input: "모델 변경", label: "스키마 변경", output: "안전한 적용 순서" },
  },
  "ai/quantization-aware-training": {
    parent: "ai/quantization",
    position: { input: "float 가중치", label: "재학습", output: "오차 견딘 가중치" },
  },
  "ai/quantization-formats-and-granularity": {
    parent: "ai/quantization",
    position: { input: "양자화 규약", label: "형식·단위", output: "scale 구성" },
  },
  "ai/smoothquant-activation-smoothing": {
    parent: "ai/ptq-calibration",
    position: { input: "채널 이상치", label: "SmoothQuant", output: "W8A8 모델" },
  },
  "ai/sub-4bit-quantization": {
    parent: "ai/block-scaled-fp4-formats",
    position: { input: "4.5비트 모델", label: "4비트 아래", output: "2비트·삼진" },
  },
  "ai/sequence-distillation": {
    parent: "ai/knowledge-distillation",
    position: { input: "teacher 문장", label: "문자열 증류", output: "학습 데이터" },
  },
  "ai/on-policy-distillation": {
    parent: "ai/knowledge-distillation",
    position: { input: "student 생성", label: "On-policy", output: "첨삭 신호" },
  },
  "ai/self-distillation": {
    parent: "ai/knowledge-distillation",
    position: { input: "이전 세대", label: "자기 증류", output: "다음 세대" },
  },
  "ai/unstructured-pruning": {
    parent: "ai/pruning",
    position: { input: "지울 연결", label: "개별 weight", output: "불규칙 mask" },
  },
  "ai/structured-pruning": {
    parent: "ai/pruning",
    position: { input: "지울 단위", label: "구조 가지치기", output: "작은 행렬" },
  },
  "ai/one-shot-llm-pruning": {
    parent: "ai/pruning",
    position: { input: "prompt 표본", label: "한 번에 고르기", output: "layer별 mask" },
  },
  "ai/pruning-recovery-deployment": {
    parent: "ai/pruning",
    position: { input: "정한 mask", label: "복구·배포", output: "승인한 파일" },
  },
};
