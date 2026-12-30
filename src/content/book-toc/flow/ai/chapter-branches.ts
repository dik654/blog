import type { ShortNode, ShortScene } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 장 흐름 그림의 곁가지 칸(AI 책의 더 읽기·사례 글).
 * 본편 칸과 장면 수는 그대로 두고, 모든 장면에 흐린 가지 칸을 점선으로 더한다.
 * 한 칸에는 글을 둘까지 적는다(이름·역할 두 줄). 가지를 붙일 자리가 없는 장은 `move`로 본편 칸의 자리만 옮긴다
 * (자리를 옮기면 그 장 글 큰 그림의 zoom.origin도 새 상자 가운데로 맞춘다).
 */
interface Branch {
  id: string;
  /** 글 slug → 가지 칸에 적는 짧은 이름. 둘이면 이름 줄과 역할 줄에 나눠 적는다. */
  articles: readonly (readonly [slug: string, name: string])[];
  x: number;
  y: number;
  h?: number;
  /** 갈라지는 본편 칸의 상자 id */
  from: readonly string[];
  /** 같은 칸에 가지 칸이 더 있을 때 앞 가지 칸에 잇는다(화살표 없음). */
  after?: string;
  /** 선 없이 자리만 둔다(선을 그을 틈이 없는 칸). */
  loose?: boolean;
}

interface Chapter {
  move?: Readonly<Record<string, Partial<Pick<ShortNode, "x" | "y" | "h">>>>;
  /** 무대 가운데 자유 글씨를 가지 칸과 겹치지 않게 옮긴다(원래 y → 새 x·y). */
  marks?: Readonly<Record<number, { x: number; y: number }>>;
  branches: readonly Branch[];
}

const at = (col: 0 | 1, row: 0 | 1 | 2 | 3) => ({ x: C[col], y: R[row] });
/** 7장은 본편 칸 여덟 개가 무대를 다 채워, 낮은 상자 네 줄 아래에 가지 한 줄을 둔다. */
const LOW = (col: 0 | 1, row: 0 | 1 | 2 | 3) => ({ x: C[col], y: 2 + row * 58, h: 40 });
/** 2권 13장은 본편 칸 일곱 개가 네 줄을 다 쓰므로 줄 사이를 좁히고, 아래에 이름만 적는 낮은 가지 상자를 둔다. */
const TIGHT = (col: 0 | 1, row: 0 | 1 | 2 | 3) => ({ x: C[col], y: 2 + row * 64 });

export const CHAPTER_BRANCHES = {
  "training-pipeline": {
    move: { row: { h: 40 }, a1: { h: 40 }, a2: { y: 62, h: 40 }, a3: { y: 62, h: 40 }, a4: { y: 122, h: 40 }, a5: { y: 122, h: 40 } },
    branches: [
      { id: "b1", articles: [["warmup-scheduling", "Warmup"], ["lr-decay-policies", "감소 정책"]], x: C[1], y: 184, h: 40, from: [], loose: true },
      { id: "b2", articles: [["cosine-restart-scheduling", "Cosine 주기"], ["one-cycle-scheduling", "OneCycle"]], x: C[1], y: 228, h: 40, from: [], loose: true },
      { id: "b3", articles: [["dropout-regularization", "Dropout"], ["label-smoothing", "정답 나누기"]], x: C[0], y: 184, h: 40, from: ["a4"] },
      { id: "b4", articles: [["weight-decay", "Weight decay"]], x: C[0], y: 228, h: 40, from: [], loose: true },
    ],
  },
  "token-to-next-token": {
    branches: [{ id: "b1", articles: [["text-unicode-encoding", "유니코드 세기"]], ...at(1, 2), from: ["s2"] }],
  },
  "word-vectors": {
    branches: [
      { id: "b1", articles: [["word2vec-negative-sampling", "네거티브 샘플"], ["word2vec-prediction-objectives", "예측 목표"]], x: C[0], y: 52, from: ["table"] },
      { id: "b2", articles: [["subword-static-embeddings", "조각 임베딩"]], x: C[0], y: 102, from: ["row"] },
    ],
  },
  "linear-algebra": {
    branches: [{ id: "b1", articles: [["math-numerical-precision-stability", "수치 정밀도"], ["math-high-dimensional-geometry", "고차원 기하"]], ...at(0, 1), from: ["bundle", "vec"] }],
  },
  "neural-networks": {
    move: {
      bundle: LOW(0, 0), perceptron: LOW(0, 1), network: LOW(0, 2), activation: LOW(0, 3),
      softmax: LOW(1, 3), entropy: LOW(1, 2), autodiff: LOW(1, 1), backprop: LOW(1, 0),
    },
    branches: [{ id: "b1", articles: [["rectifier-activations", "ReLU·스파이크"], ["spiking-neural-networks", ""]], x: C[0], y: 234, h: 34, from: ["activation"] }],
  },
  "optimization": {
    move: { start: at(0, 1), sgd: at(0, 0), momentum: at(1, 2), adam: at(0, 2), bytes: at(0, 3) },
    branches: [
      { id: "b1", articles: [["math-gradient-descent-convergence", "수렴 조건"], ["math-optimization-convexity", "볼록성"]], ...at(1, 0), from: ["sgd"] },
      { id: "b2", articles: [["math-optimization-objectives", "목적과 제약"]], ...at(1, 1), from: [], after: "b1" },
      { id: "b3", articles: [["matrix-orthogonal-optimizers", "직교 옵티마이저"]], ...at(1, 3), from: ["adam"] },
    ],
  },
  "encoder-bert": {
    move: { mlm: at(1, 2) },
    branches: [
      { id: "b1", articles: [["bert-task-heads", "태스크 헤드"]], ...at(0, 1), from: ["bert"] },
      { id: "b2", articles: [["bert-pretraining-objectives", "사전학습 목표"]], ...at(0, 2), from: ["mlm"] },
    ],
  },
  "training-stages": {
    branches: [
      { id: "b1", articles: [["llm-dataset-engineering-and-cleaning", "데이터 정제"], ["qwen-korean-consistency", "한국어 일관성"]], ...at(0, 1), from: ["stages"] },
      { id: "b2", articles: [["smoothie-qwen-weight-editing", "가중치 편집"]], ...at(0, 2), from: [], after: "b1" },
      { id: "b3", articles: [["qwen-korean-reasoning-posttraining", "추론 재학습"], ["synthetic-data-and-data-flywheel", "합성 데이터"]], ...at(1, 2), from: ["sft"] },
    ],
  },
  "alignment": {
    branches: [
      { id: "b1", articles: [["constitutional-ai", "헌법 AI"], ["open-r1", "Open-R1"]], ...at(0, 1), from: ["pair", "rlhf"] },
      { id: "b2", articles: [["reward-design-for-verifiable-rl", "보상 설계"], ["rl-foundations-for-llm-post-training", "RL 기초"]], ...at(0, 2), from: [], after: "b1" },
      { id: "b3", articles: [["kto", "KTO"], ["orpo", "ORPO"]], ...at(1, 2), from: ["dpo"] },
    ],
  },
  "constrained-output": {
    move: { policy: at(1, 2) },
    branches: [{ id: "b1", articles: [["cfg-pushdown-automata", "CFG·PDA"], ["incremental-parsing-tree-sitter", "증분 파싱"]], ...at(0, 1), from: ["grammar"] }],
  },
  "long-context": {
    move: { mix: at(1, 1), win: at(1, 3) },
    branches: [
      { id: "b1", articles: [["differential-attention", "차분 어텐션"], ["multi-head-latent-attention-mechanics", "잠재 KV"]], ...at(0, 1), from: ["rec"] },
      { id: "b2", articles: [["fast-weight-memory-and-chunkwise-recurrence", "빠른 가중치"]], ...at(0, 2), from: ["mix"] },
      { id: "b3", articles: [["learned-sparse-attention", "학습 희소"]], ...at(0, 3), from: ["win"] },
    ],
  },
  "mixture-of-experts": {
    move: { ledger: at(1, 2) },
    branches: [{ id: "b1", articles: [["moe-routing-and-load-balancing", "라우팅 균형"]], ...at(0, 1), from: ["moe"] }],
  },
  "efficiency-and-thinking": {
    move: { cost: at(1, 2) },
    branches: [
      { id: "b1", articles: [["total-vs-active-parameters", "총·활성 수"]], ...at(0, 1), from: ["map"] },
      { id: "b2", articles: [["looped-depth-and-recursive-models", "반복 깊이"]], ...at(0, 2), from: ["think"] },
      { id: "b3", articles: [["capability-price-and-benchmark-saturation", "가격과 포화"]], ...at(0, 3), from: ["cost"] },
    ],
  },
  "model-architectures": {
    branches: [
      { id: "b1", articles: [["kimi-k3-depth-routing", "층 건너기"], ["kimi-k3-latent-moe", "전문가 폭"]], ...at(0, 1), from: ["kimi"] },
      { id: "b2", articles: [["kimi-k3-sequence-mixer", "과거 읽기"]], ...at(0, 2), from: [], after: "b1" },
    ],
  },
  "recurrent-models": {
    move: { lstm: at(1, 2), translate: at(1, 3) },
    branches: [
      { id: "b1", articles: [["rnn-language-model", "RNN 언어모델"]], ...at(0, 1), from: ["state"] },
      { id: "b2", articles: [["gru", "GRU"]], ...at(0, 2), from: ["lstm"] },
    ],
  },
  "autoencoders": {
    move: { denoise: at(1, 2), sparse: at(1, 3) },
    branches: [{ id: "b1", articles: [["reconstruction-anomaly-detection", "이상 탐지"]], ...at(0, 1), from: ["ae"] }],
  },
  "generative-basics": {
    move: { latent: at(1, 2), vae: at(1, 3) },
    branches: [
      { id: "b1", articles: [["adversarial-density-ratios", "밀도비"], ["normalizing-flows", "정규화 흐름"]], ...at(0, 1), from: ["theory"] },
      { id: "b2", articles: [["score-based-generative-models", "점수 기반"]], ...at(0, 2), from: [], after: "b1" },
    ],
  },
  "gan": {
    branches: [{ id: "b1", articles: [["gan-conditional-evaluation", "조건부 평가"], ["gan-wasserstein-critics", "WGAN critic"]], ...at(1, 2), from: ["dynamics"] }],
  },
  "diffusion": {
    move: { latent: at(1, 2), denoiser: at(1, 3), stack: at(0, 3) },
    branches: [
      { id: "b1", articles: [["diffusion-language-models", "확산 언어"]], ...at(0, 1), from: ["corrupt"] },
      { id: "b2", articles: [["visual-representation-tokenizers", "시각 토크나이저"]], ...at(0, 2), from: ["latent"] },
    ],
  },
  "image-model-adaptation": {
    move: { icl: at(1, 2) },
    branches: [
      { id: "b1", articles: [["generative-measurement-controls", "측정 통제"], ["image-lora-dataset-and-captions", "학습 자료"]], ...at(0, 1), from: ["scope"] },
      { id: "b2", articles: [["generative-identity-diversity", "인물 다양성"], ["masked-edit-verb-routing", "마스크 편집"]], ...at(0, 2), from: ["icl"] },
      { id: "b3", articles: [["negative-result-3d-face-control", "3D 얼굴"], ["reference-identity-pose-separation", "참조 자세"]], ...at(0, 3), from: [], after: "b2" },
      { id: "b4", articles: [["removal-is-not-inpainting", "지우기"], ["roi-resolution-identity-budget", "얼굴 해상도"]], ...at(1, 3), from: ["icl"] },
    ],
  },
  "vision": {
    move: { res: at(1, 2), task: at(1, 3), vlm: at(0, 3) },
    branches: [
      { id: "b1", articles: [["cnn-translation-equivariance", "평행 이동"], ["depthwise-separable-convolution", "분리 합성곱"]], ...at(0, 1), from: ["cnn"] },
      { id: "b2", articles: [["sam3-promptable-concept-segmentation", "SAM 3"], ["multimodal-retrieval-and-visual-grounding", "검색·위치"]], ...at(0, 2), from: ["task", "vlm"] },
    ],
  },
  "robot-action": {
    branches: [
      { id: "b1", articles: [["vision-language-navigation", "길찾기"]], ...at(0, 1), from: ["gap"] },
      { id: "b2", articles: [["imitation-learning-and-policy-generalization", "모방 학습"]], ...at(1, 2), from: ["action"] },
    ],
  },
  "inside-one-step": {
    move: { other: at(0, 3) },
    branches: [
      { id: "b1", articles: [["vllm-spec-decode", "추측 검증"], ["speculative-decoding-variants", "후보 만들기"]], ...at(1, 2), from: ["phase"] },
      { id: "b2", articles: [["speculation-length-adaptation", "추측 길이"]], ...at(1, 3), from: [], after: "b1" },
    ],
  },
  "kv-memory": {
    move: { block: at(1, 1), admit: at(0, 1), prefix: at(0, 2), tier: at(0, 3) },
    branches: [
      { id: "b1", articles: [["sliding-window-kv-and-attention-sinks", "창 밖 KV"], ["kv-cache-quantization", "KV 양자화"]], ...at(1, 0), from: ["block"] },
      { id: "b2", articles: [["hybrid-kv-cache-allocation", "층별 KV"], ["multi-adapter-serving", "여러 어댑터"]], ...at(1, 2), from: ["block",  "admit"] },
      { id: "b3", articles: [["multimodal-serving-pipeline", "사진 입력"]], ...at(1, 3), from: ["prefix"] },
    ],
  },
  "kernel-runtime": {
    branches: [
      { id: "b1", articles: [["cuda-graph-capture", "CUDA Graph"], ["attention-kernel-anatomy-and-backends", "커널 해부"]], ...at(1, 2), from: ["submit",  "kernel"] },
    ],
  },
  "split-across-gpus": {
    branches: [
      { id: "b1", articles: [["expert-parallelism-moe-systems", "전문가 병렬"], ["mla-kv-replication-and-decode-context-parallel", "MLA 기록"]], ...at(1, 2), from: ["place"] },
      { id: "b2", articles: [["serving-architecture-matrix", "구조별 장비"]], ...at(1, 3), from: [], after: "b1" },
    ],
  },
  "inside-server": {
    branches: [
      { id: "b1", articles: [["consumer-gpu-moe-communication-gap", "소비자 GPU"]], ...at(0, 2), from: [], loose: true },
    ],
  },
  "between-servers": {
    branches: [
      { id: "b1", articles: [["rdma-congestion-signals", "혼잡 신호"], ["ai-fabric-ecmp-skew-and-placement", "링크 쏠림"]], ...at(1, 3), from: ["c3"] },
      { id: "b2", articles: [["b300-switchless-network", "B300 직결망"]], ...at(0, 3), from: ["c4"] },
      { id: "b3", articles: [["ethernet-ai-fabric-cases", "업체 사례"]], ...at(0, 1), from: ["c1"] },
    ],
  },
  "scheduler-storage-node": {
    branches: [
      { id: "b1", articles: [["gpu-fragmentation-bin-packing-and-scale-in", "GPU 조각"], ["multi-cluster-gpu-queues", "여러 큐"]], ...at(0, 1), from: ["a1"] },
      { id: "b2", articles: [["pcie-blackwell-moe-node-build", "8장 노드"]], ...at(0, 2), from: [], after: "b1" },
    ],
  },
  "facility-and-acceptance": {
    branches: [
      { id: "b1", articles: [["nvidia-nca-aiio-study-guide", "NCA-AIIO"]], ...at(1, 2), from: ["a2"] },
    ],
  },
  "operate-serving": {
    move: { c2: TIGHT(1, 1), c3: TIGHT(0, 1), c4: TIGHT(0, 2), c5: TIGHT(1, 2), c6: TIGHT(1, 3) },
    branches: [
      { id: "b1", articles: [["onprem-k8s-inference-platform", "자체 K8s"], ["agent-serving-slo-and-capacity", "에이전트 SLO"]], ...TIGHT(0, 3), from: [], loose: true },
      { id: "b2", articles: [["region-agnostic-inference-routing", "리전·스택 표준"], ["inference-stack-standard-levels", ""]], x: C[0], y: 242, h: 28, from: [], loose: true },
      { id: "b3", articles: [["disaggregated-prefill-decode-serving", "PD 분리·임대"], ["own-vs-rent-inference-capacity", ""]], x: C[1], y: 242, h: 28, from: [], loose: true },
    ],
  },
  "datacenter-korea": {
    move: { pick: at(0, 1), town: at(0, 2), cost: at(0, 3) },
    branches: [
      { id: "b1", articles: [["dc-korea-project-status-2026", "사업 현황"], ["dc-overseas-grid-rules", "해외 규칙"]], ...at(1, 1), from: ["grid"] },
    ],
  },
  "engines-and-models": {
    marks: { 100: { x: 108, y: 61 }, 130: { x: 108, y: 79 } },
    branches: [
      { id: "b1", articles: [["sglang-runtime-anatomy", "SGLang"], ["tensorrt-llm-kv-cache-and-kernels", "TensorRT"]], x: C[1], y: 96, from: ["c1"] },
      { id: "b2", articles: [["llama-cpp-local-inference", "llama.cpp"], ["on-device-llm-constraints", "폰 실행"]], x: C[1], y: 160, from: [], after: "b1" },
      { id: "b3", articles: [["qwen36-hybrid-architecture", "Qwen3.6 구조"], ["qwen36-hybrid-runtime", "두 기억 실행"]], x: C[1], y: 224, from: [], after: "b2" },
      { id: "b4", articles: [["qwen36-long-context-deployment", "긴 문맥"], ["qwen38-flash-next-architecture", "Qwen3.8"]], x: C[0], y: 160, from: [], after: "b2" },
      { id: "b5", articles: [["moe-decode-kernel-roofline", "decode 커널"], ["realtime-world-model-serving", "월드 모델"]], x: C[0], y: 224, from: [], after: "b3" },
    ],
  },
  "agent-loop": {
    move: { end: at(0, 1), next: at(0, 2) },
    branches: [
      { id: "b1", articles: [["claude-code", "Claude Code"], ["openclaw-assistant", "OpenClaw"]], ...at(1, 1), from: ["loop"] },
      { id: "b2", articles: [["llm-harness", "하네스"], ["claw-overview", "Claw 구조"]], ...at(1, 2), from: [], after: "b1" },
      { id: "b3", articles: [["claw-config", "Claw 설정"], ["claw-cli", "Claw CLI"]], ...at(1, 3), from: [], after: "b2" },
    ],
  },
  "tool-contract": {
    move: { pass: at(0, 1), next: at(0, 2) },
    branches: [
      { id: "b1", articles: [["prompt-structured-output", "출력 검증"], ["claw-tool-system", "Claw 도구"]], ...at(1, 1), from: ["contract"] },
      { id: "b2", articles: [["claw-file-ops", "파일 도구"]], ...at(1, 2), from: [], after: "b1" },
    ],
  },
  "reasoning-with-tools": {
    move: { pick: at(0, 1), next: at(0, 2) },
    branches: [
      { id: "b1", articles: [["prompt-reasoning", "풀이 점검"]], ...at(1, 1), from: ["search"] },
    ],
  },
  "context-window": {
    move: { out: at(0, 1), next: at(0, 2) },
    branches: [
      { id: "b1", articles: [["claw-compaction", "Claw 압축"]], ...at(1, 1), from: ["main"] },
    ],
  },
  "cache-and-cost": {
    move: { out: at(0, 1), next: at(0, 2) },
    branches: [
      { id: "b1", articles: [["context-window-optimization", "창 검사"], ["claw-api-client", "API client"]], ...at(1, 1), from: ["main",  "out"] },
    ],
  },
  "many-tools": {
    move: { out: at(0, 1), next: at(0, 2) },
    branches: [
      { id: "b1", articles: [["code-mode-runtime-contracts", "실행 계약"]], ...at(1, 1), from: ["main"] },
    ],
  },
  "memory": {
    move: { out: at(0, 1), next: at(0, 2) },
    branches: [
      { id: "b1", articles: [["claude-code-instructions-memory", "지시 파일"], ["agent-devlog-patterns", "작업 기록"]], ...at(1, 1), from: ["main"] },
      { id: "b2", articles: [["engineering-lessons-ledger", "교훈 장부"], ["architecture-decision-records", "ADR"]], ...at(1, 2), from: [], after: "b1" },
      { id: "b3", articles: [["agent-changelog-evidence", "변경 기록"]], ...at(1, 3), from: [], after: "b2" },
    ],
  },
  "mcp": {
    move: { out: at(0, 1), next: at(0, 2) },
    branches: [
      { id: "b1", articles: [["mcp-primitives", "기능 종류"], ["mcp-transports", "운반 길"]], ...at(1, 1), from: ["main"] },
      { id: "b2", articles: [["mcp-server-operations", "서버 운영"], ["claw-mcp", "Claw MCP"]], ...at(1, 2), from: [], after: "b1" },
    ],
  },
  "skills": {
    move: { out: at(0, 1), next: at(0, 2) },
    branches: [
      { id: "b1", articles: [["agent-extension-boundaries", "책임 경계"], ["claude-code-hooks", "Hook"]], ...at(1, 1), from: ["main"] },
      { id: "b2", articles: [["claw-hooks", "Claw Hook"], ["claw-plugin", "Claw plugin"]], ...at(1, 2), from: [], after: "b1" },
    ],
  },
  "delegation": {
    move: { out: at(0, 1), next: at(0, 2) },
    branches: [
      { id: "b1", articles: [["multi-agent-implementation", "worker 구현"], ["claude-code-subagents", "agent·fork"]], ...at(1, 1), from: ["main"] },
      { id: "b2", articles: [["claw-subagent-orchestration", "Claw 위임"], ["claw-task-team", "작업 명세"]], ...at(1, 2), from: [], after: "b1" },
    ],
  },
  "approval-sandbox": {
    move: { out: at(0, 1), next: at(0, 2) },
    branches: [
      { id: "b1", articles: [["claude-code-permissions", "권한 규칙"], ["claw-permissions", "Claw 권한"]], ...at(1, 1), from: ["main"] },
      { id: "b2", articles: [["claw-bash", "Bash 검사"], ["claw-worker-boot", "worker 부팅"]], ...at(1, 2), from: [], after: "b1" },
      { id: "b3", articles: [["agent-sandbox-security", "컨테이너"], ["sandbox-runtime-isolation", "격리 런타임"]], ...at(1, 3), from: [], after: "b2" },
      { id: "b4", articles: [["sandbox-gpu-isolation", "GPU 격리"], ["sandbox-deployment-controls", "배포 통제"]], ...at(0, 3), from: [], after: "b3" },
    ],
  },
  "prompt-injection": {
    move: { out: at(0, 1), next: at(0, 2) },
    branches: [
      { id: "b1", articles: [["context-instruction-boundaries", "지시 경계"], ["llm-guardrails-and-output-validation", "가드레일"]], ...at(1, 1), from: ["main",  "out"] },
    ],
  },
  "long-running": {
    move: { out: at(0, 1), next: at(0, 2) },
    branches: [
      { id: "b1", articles: [["agent-plan-replanning", "재계획"], ["claw-policy-engine", "정책 엔진"]], ...at(1, 1), from: ["main"] },
      { id: "b2", articles: [["agent-runtime-selection", "런타임 선택"], ["agent-frameworks", "중단 재개"]], ...at(1, 2), from: ["out"] },
      { id: "b3", articles: [["claude-code-checkpointing", "되감기"], ["claw-session", "세션 기록"]], ...at(1, 3), from: [], after: "b2" },
    ],
  },
  "agent-evals": {
    move: { out: at(0, 1), next: at(0, 2) },
    branches: [
      { id: "b1", articles: [["llm-evaluation-criteria-and-methods", "평가 지표"], ["evaluation-datasets-and-pipelines", "평가 표본"]], ...at(1, 1), from: ["main"] },
      { id: "b2", articles: [["llm-as-a-judge", "LLM 판정자"], ["claw-telemetry", "실행 기록"]], ...at(1, 2), from: [], after: "b1" },
    ],
  },
  "failure-modes": {
    move: { out: at(0, 1), next: at(0, 2) },
    branches: [
      { id: "b1", articles: [["harness-failure-ablation", "원인 가르기"], ["cross-review-error-classes", "교차 검증"]], ...at(1, 1), from: ["main"] },
      { id: "b2", articles: [["claw-recovery", "자동 복구"]], ...at(1, 2), from: [], after: "b1" },
    ],
  },
  "data-features": {
    branches: [
      { id: "b1", articles: [["image-augmentation-transforms", "좌표·조합 변환"], ["tabular-data-synthesis", "표 합성·평가"], ["mixup-cutmix", ""], ["augmentation-evaluation", ""]], ...at(1, 2), from: ["a3"] },
      { id: "b3", articles: [["imbalance-resampling", "다시 뽑기"], ["imbalance-loss-weighting", "손실 가중"]], ...at(0, 3), from: ["a4"] },
      { id: "b4", articles: [["cost-sensitive-thresholding", "비용 문턱"], ["imbalanced-classification-evaluation", "불균형 평가"]], ...at(1, 3), from: [], after: "b3" },
    ],
  },
  "experiment-baseline": {
    branches: [
      { id: "b1", articles: [["competition-submission-control", "제출 관리"], ["model-selection-bias", "선택 편향"]], ...at(1, 2), from: ["a2"] },
      { id: "b2", articles: [["prediction-time-feature-availability", "예측 시점 값"]], ...at(1, 3), from: [], after: "b1" },
      { id: "b3", articles: [["paired-experiment-design", "짝지은 실험"]], ...at(0, 2), from: ["a3"] },
    ],
  },
  "validation-design": {
    move: { a2: at(0, 1), a3: at(0, 2) },
    branches: [
      { id: "b1", articles: [["grouped-validation", "그룹 검증"], ["walk-forward-validation", "시간 순 검증"]], ...at(1, 1), from: ["a1"] },
      { id: "b2", articles: [["validation-feedback-audit", "되먹임 감사"]], ...at(1, 2), from: [], after: "b1" },
    ],
  },
  "metrics": {
    move: { a2: at(0, 1), a3: at(0, 2) },
    branches: [
      { id: "b1", articles: [["ranking-metrics", "순위 지표"], ["metric-selection-protocol", "지표 고르기"]], ...at(1, 1), from: ["a1"] },
    ],
  },
  "search-ensemble": {
    move: { a2: at(0, 1), a3: at(0, 2) },
    branches: [
      { id: "b1", articles: [["adaptive-hyperparameter-search", "적응 탐색"], ["multi-fidelity-pruning", "조기 탈락"]], ...at(1, 1), from: ["a1"] },
      { id: "b2", articles: [["multi-objective-hpo", "다목적 탐색"]], ...at(1, 2), from: [], after: "b1" },
    ],
  },
  "tabular": {
    move: { a2: at(0, 1), a3: at(0, 2), a4: at(0, 3) },
    branches: [
      { id: "b1", articles: [["catboost-ordered-learning", "CatBoost"], ["ecod", "ECOD"]], ...at(1, 1), from: ["a1"] },
      { id: "b2", articles: [["time-features", "시간 피처"]], ...at(1, 2), from: [], after: "b1" },
      { id: "b3", articles: [["sequence-modeling-tabular", "이벤트 순서열"]], ...at(1, 3), from: ["a4"] },
    ],
  },
  "practical-cv": {
    move: { req: { x: C[0], y: 2, h: 40 }, a1: { x: C[1], y: 2, h: 40 }, a2: { x: C[0], y: 60, h: 40 }, a3: { x: C[0], y: 118, h: 40 }, a4: { x: C[1], y: 118, h: 40 }, a5: { x: C[0], y: 176, h: 40 }, a6: { x: C[1], y: 230, h: 40 } },
    branches: [
      { id: "b1", articles: [["deepfake-detection", "딥페이크 3편"], ["multiview-fusion", "다시점"], ["deepfake-preprocessing-lineage", ""], ["deepfake-dataset-governance", ""]], x: C[1], y: 60, h: 40, from: ["a1"] },
      { id: "b2", articles: [["deepfake-video-decisions", "영상 판정"]], x: C[1], y: 176, h: 40, from: ["a4"] },
      { id: "b3", articles: [["video-understanding", "영상 모델 4편"], ["dinov3-self-supervised-backbone", "DINOv3·주파수"], ["video-clip-sampling", ""], ["video-convolution-architectures", ""], ["video-transformers", ""], ["deepfake-frequency-evidence", ""]], x: C[0], y: 230, h: 40, from: ["a6"] },
    ],
  },
  "embedding-retrieval": {
    move: { req: { x: C[0], y: 2, h: 40 }, a1: { x: C[1], y: 2, h: 40 }, a2: { x: C[0], y: 60, h: 40 }, a3: { x: C[0], y: 118, h: 40 }, a4: { x: C[1], y: 172, h: 40 }, a5: { x: C[0], y: 172, h: 40 }, a6: { x: C[1], y: 230, h: 40 } },
    branches: [
      { id: "b1", articles: [["image-embedding-pipeline", "이미지 임베딩"], ["simclr-infonce", "대조 학습 5편"], ["triplet-metric-learning", ""], ["supervised-contrastive-learning", ""], ["contrastive-evaluation", ""], ["image-text-contrastive-pretraining", ""]], x: C[1], y: 60, h: 40, from: ["a1", "a2"] },
      { id: "b2", articles: [["continued-pretraining", "도메인 4편"], ["domain-task-finetuning", "자료·추가 학습"], ["domain-data-governance", ""], ["retrieval-embedding-distillation-pipeline", ""]], x: C[1], y: 118, h: 40, from: ["a3"] },
      { id: "b3", articles: [["lexical-retrieval-bm25-inverted-index", "BM25·재정렬"], ["embedding-serving-contract", "서빙 계약"], ["embedding-model-fine-tuning", ""], ["reranker-finetuning", ""]], x: C[0], y: 230, h: 40, from: ["a4", "a5"] },
    ],
  },
  "rag": {
    branches: [
      { id: "b1", articles: [["document-parsing-and-table-extraction", "문서·지식 그래프"], ["query-transformation-and-adaptive-retrieval", "질의·GraphRAG"], ["knowledge-graph-construction", ""], ["graphrag-community-and-multihop-search", ""]], ...at(1, 2), from: ["a2", "a3"] },
      { id: "b3", articles: [["context-provenance-freshness", "출처·최신성"]], ...at(0, 3), from: ["a4"] },
    ],
  },
  "lora": {
    branches: [
      { id: "b1", articles: [["fine-tuning-tradeoffs-forgetting-and-merging", "망각·병합"], ["continual-learning-foundations", "계속 학습"]], ...at(1, 2), from: ["a2"] },
    ],
  },
  "llm-app-operations": {
    move: { a2: at(0, 1), a3: at(0, 2), a4: at(0, 3) },
    branches: [
      { id: "b1", articles: [["prompt-engineering", "프롬프트"], ["prompt-few-shot", "예시·XML"], ["xml-prompting", ""]], ...at(1, 1), from: ["a1"] },
      { id: "b2", articles: [["laya-system1-decision-model", "작은 판단 모델"]], ...at(1, 2), from: [], after: "b1" },
    ],
  },
  "adapt-decide": {
    branches: [
      { id: "b1", articles: [["model-and-data-licensing", "이용 조건"]], ...at(1, 2), from: ["s2"] },
    ],
  },
  "adapt-train": {
    branches: [
      { id: "b1", articles: [["lora-variants-and-settings", "LoRA 변형"]], ...at(0, 1), from: ["s1"] },
    ],
  },
  "adapt-small": {
    move: { s2: at(0, 1), s3: at(0, 2) },
    branches: [
      { id: "b1", articles: [["response-distillation-practice", "응답 증류"]], ...at(1, 1), from: ["s1"] },
    ],
  },
  "ontology-traditions": {
    branches: [
      { id: "b1", articles: [["owl-inference-shacl-validation-sparql", "OWL·SHACL"]], ...at(0, 1), from: ["s1"] },
    ],
  },
  "ontology-design": {
    branches: [
      { id: "b1", articles: [["ontology-schema-evolution-and-failures", "스키마 변경"]], ...at(1, 2), from: ["s2"] },
    ],
  },
  "compression": {
    marks: { 62: { x: 60, y: 109 } },
    move: { a1: { x: C[0], y: 2, h: 40 }, a2: { x: C[1], y: 2, h: 40 }, a3: { x: C[1], y: 60, h: 40 }, a4: { x: C[1], y: 118, h: 40 }, a5: { x: C[0], y: 118, h: 40 }, a6: { x: C[1], y: 172, h: 40 }, a7: { x: C[0], y: 230, h: 40 }, a8: { x: C[1], y: 230, h: 40 } },
    branches: [
      { id: "b1", articles: [["quantization-aware-training", "QAT·평활"], ["smoothquant-activation-smoothing", "형식·4비트 이하"], ["quantization-formats-and-granularity", ""], ["sub-4bit-quantization", ""]], x: C[0], y: 60, h: 40, from: ["a1", "a2", "a4"] },
      { id: "b2", articles: [["unstructured-pruning", "가지치기 4편"], ["sequence-distillation", "증류 3편"], ["structured-pruning", ""], ["one-shot-llm-pruning", ""], ["pruning-recovery-deployment", ""], ["on-policy-distillation", ""], ["self-distillation", ""]], x: C[0], y: 172, h: 40, from: ["a6", "a7"] },
    ],
  },
} as const satisfies Readonly<Record<string, Chapter>>;

/** 장 흐름의 장면 하나에 그 장의 가지 칸을 더한다. `scenes: [...].map(withBranches("gan"))`처럼 쓴다. */
export function withBranches(chapterId: keyof typeof CHAPTER_BRANCHES) {
  const { move = {}, marks, branches }: Chapter = CHAPTER_BRANCHES[chapterId];
  return (scene: ShortScene): ShortScene => {
    const nodes = scene.diagram.nodes.map((node) => ({ ...node, ...move[node.id] }));
    const edges = [...(scene.diagram.edges ?? [])];
    for (const { id, articles, x, y, h, from, after, loose } of branches) {
      const [first, second] = articles.map(([, name]) => name);
      const drawn = from.filter((parent) => nodes.some((node) => node.id === parent));
      if (!loose && (after ? !nodes.some((node) => node.id === after) : drawn.length === 0)) continue;
      nodes.push({ id, label: first, role: h && h < 40 ? undefined : second || "곁가지", x, y, h, tone: "muted" });
      for (const parent of drawn) edges.push({ from: parent, to: id, dashed: true });
      if (after) edges.push({ from: after, to: id, dashed: true, dir: "none" });
    }
    const moved = scene.diagram.marks?.map((mark) => ({ ...mark, ...marks?.[mark.y] }));
    return { ...scene, diagram: { ...scene.diagram, nodes, edges, marks: moved } };
  };
}
