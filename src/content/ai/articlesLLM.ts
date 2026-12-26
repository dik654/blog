import type { Article } from "../types";
import { vllmServingArticles } from "./articlesVLLM";

export const llmBaseArticles: Article[] = [
  // ── LLM Theory: 학습, 정렬, 해석가능성 ──
  {
    slug: "llm-training-stages",
    title: "LLM 학습 단계: Pretraining에서 Agentic Training까지",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "overview", title: "Capability와 behavior의 층위" },
      {
        id: "pretraining",
        title: "Pretraining·continued training",
        subsections: [{ id: "mid-training", title: "Mid-training: pretrain과 SFT 사이" }],
      },
      { id: "post-training", title: "SFT·RLVR·OPD와 용어 경계" },
      { id: "agentic-training", title: "Trajectory·environment·verifier" },
      { id: "limits", title: "Soft limit·hard limit의 증거 경계" },
    ],
    component: () => import("@/pages/articles/ai/llm-training-stages"),
  },
  {
    slug: "supervised-fine-tuning",
    title: "SFT: demonstration을 response-token 학습으로 바꾸기",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "overview", title: "Pretraining과 preference 사이" },
      { id: "data-contract", title: "Demonstration과 provenance" },
      { id: "response-loss", title: "Response-only loss mask" },
      { id: "teacher-forcing", title: "Teacher forcing과 prefix gap" },
      { id: "packing", title: "Packing과 sample boundary" },
      { id: "evaluation", title: "Loss와 행동 평가 분리" },
    ],
    component: () => import("@/pages/articles/ai/supervised-fine-tuning"),
  },
  {
    slug: "rlhf",
    title: "RLHF: feedback에서 reward model·PPO까지",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "overview", title: "핵심 아이디어와 최소 용어" },
      { id: "reward-model", title: "두 답의 비교를 점수로 바꾸기" },
      { id: "ppo", title: "새 응답을 만들며 학습하는 PPO-RLHF" },
    ],
    component: () => import("@/pages/articles/ai/rlhf"),
  },
  {
    slug: "dpo",
    title: "DPO: chosen·rejected pair를 direct policy loss로",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "overview", title: "Pair에서 direct update까지" },
      { id: "pair-contract", title: "Prompt·chosen·rejected·reference" },
      { id: "dpo", title: "Log-ratio margin과 DPO loss" },
      { id: "evaluation", title: "Support·shortcut·배포 평가" },
    ],
    component: () => import("@/pages/articles/ai/dpo"),
  },
  {
    slug: "constitutional-ai",
    title: "Constitutional AI: 원칙→critique→revision→RLAIF",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "overview", title: "판단 기준의 provenance" },
      { id: "constitution", title: "원칙의 형태와 충돌" },
      { id: "constitutional-ai", title: "Critique·revision·AI feedback" },
      { id: "evaluation", title: "Judge와 human oversight" },
    ],
    component: () => import("@/pages/articles/ai/constitutional-ai"),
  },
  {
    slug: "orpo",
    title: "ORPO: chosen SFT와 odds separation을 한 stage에",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "overview", title: "Imitation과 separation" },
      { id: "pair-contract", title: "Reference-free와 pair-free 구분" },
      { id: "orpo", title: "Odds-ratio preference objective" },
      { id: "evaluation", title: "절감량과 품질 회귀" },
    ],
    component: () => import("@/pages/articles/ai/orpo"),
  },
  {
    slug: "kto",
    title: "KTO: 짝 없는 binary feedback으로 preference 학습",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "overview", title: "Binary label에서 utility까지" },
      { id: "binary-feedback", title: "Exposure·label·class balance" },
      { id: "kto", title: "KL reference point와 KTO loss" },
      { id: "evaluation", title: "Logging bias와 독립 평가" },
    ],
    component: () => import("@/pages/articles/ai/kto"),
  },
  {
    slug: "yarn-rope-extension",
    title: "RoPE에서 YaRN까지: 긴 문맥 확장의 원리와 검증",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "overview", title: "길이를 늘리는 것과 잘 쓰는 것" },
      { id: "rope-foundation", title: "RoPE의 회전과 주파수" },
      { id: "long-context-scope", title: "Long-context modeling의 위치·메모리·평가 3분할" },
      { id: "extension-attempts", title: "PI와 NTK-aware scaling" },
      { id: "yarn-method", title: "YaRN의 두 구성 요소" },
      {
        id: "implementation",
        title: "설정과 검증: vLLM · Transformers · llama.cpp",
      },
    ],
    component: () => import("@/pages/articles/ai/yarn-rope-extension"),
  },
  {
    slug: "grammar-constrained-generation",
    title: "문법은 다음 기호를 어떻게 고를까?",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "overview", title: "1. 다섯 기호로 배열 한 줄 만들기" },
      { id: "string-language", title: "2. 어느 문자열이 배열 규칙에 맞을까?" },
      { id: "derivation", title: "3. 시작 기호 S에서 [0]까지" },
      { id: "grammar-constrained-decoding", title: "4. [0 뒤에 올 기호를 미리 거른다" },
      { id: "structured-decoding-taxonomy", title: "5. 배열 안에 다시 배열을 넣어도 될까?" },
      { id: "xgrammar", title: "6. XGrammar는 어떤 검사를 미리 해 둘까?" },
      { id: "next", title: "7. 다음 문자에서 다음 토큰으로" },
    ],
    component: () =>
      import("@/pages/articles/ai/grammar-constrained-generation"),
  },
  {
    slug: "cfg-pushdown-automata",
    title: "CFG와 PDA: recursive nesting을 stack으로 기억하기",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "finite-memory", title: "Finite-state memory 한계" },
      { id: "cfg-recursion", title: "Context-free recursion" },
      { id: "pda-stack", title: "Pushdown stack" },
      { id: "implementation-boundary", title: "이론과 parser 구현 경계" },
    ],
    component: () => import("@/pages/articles/ai/cfg-pushdown-automata"),
  },
  {
    slug: "incremental-parsing-tree-sitter",
    title: "Tree-sitter: source edit와 incremental syntax tree",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "source-tree", title: "Source와 concrete syntax tree" },
      { id: "incremental-update", title: "Edit와 subtree reuse" },
      { id: "error-recovery", title: "불완전 source의 error recovery" },
      { id: "decoder-boundary", title: "Decoder matcher와의 경계" },
    ],
    component: () =>
      import("@/pages/articles/ai/incremental-parsing-tree-sitter"),
  },
  {
    slug: "grammar-tokenizer-decoding",
    title: "토큰 전체를 검사하는 마스크",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "overview", title: "문자 하나를 허용하면 토큰도 통과할까?" },
      { id: "tokenizer-compilation", title: "토큰에 든 네 바이트를 차례로 검사한다" },
      { id: "token-mask", title: "금지한 토큰의 확률이 0이 되는 이유" },
      { id: "matcher-boundary", title: "고른 토큰에 따라 다음 마스크가 달라진다" },
    ],
    component: () => import("@/pages/articles/ai/grammar-tokenizer-decoding"),
  },
  {
    slug: "structured-generation-serving",
    title: "요청마다 형식과 권한을 확인하는 법",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "overview", title: "1. 날씨 요청과 결제 요청을 함께 처리하려면" },
      { id: "dynamic-schema-cache", title: "2. 같은 17번 토큰이 다른 글자를 가리킨다면?" },
      { id: "sequence-state", title: "3. 같은 표를 읽어도 진행 위치는 따로 기억한다" },
      { id: "semantic-policy", title: "4. 형식이 맞는 결제 요청도 거절할 수 있다" },
    ],
    component: () =>
      import("@/pages/articles/ai/structured-generation-serving"),
  },
  {
    slug: "mixture-of-experts",
    title: "Mixture-of-Experts: router·Top-k·load·system cost를 함께 읽기",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "overview", title: "Dense FFN에서 conditional expert로" },
      { id: "routing", title: "Router · Top-k · weighted mixture" },
      { id: "load-balancing", title: "Load balancing · capacity · overflow" },
      { id: "system-cost", title: "Total·active parameter와 통신 비용" },
      { id: "evolution", title: "Shared·fine-grained·latent expert" },
    ],
    component: () => import("@/pages/articles/ai/mixture-of-experts"),
  },
  {
    slug: "llm-efficiency-map",
    title: "작게·빠르게·똑똑하게: 이득이 나오는 네 곳",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "overview", title: "1. 새 모델이 더 작고 빠르다는데, 무엇이 얼마나 줄었다는 걸까" },
      { id: "three-numbers", title: "2. 줄어드는 양은 셋이고, 서로 다른 수단이 줄입니다" },
      { id: "four-places", title: "3. 이득이 나오는 네 곳과, 각각을 자세히 다룬 글" },
      { id: "hand-calc", title: "4. 같은 점수를 내는 두 구성을 손으로 비교하기" },
      { id: "combine", title: "5. 곱해지는 조합과 상쇄되는 조합" },
      { id: "filter", title: "6. 한동안 유행했지만 조건이 붙은 주장들" },
      { id: "sources", title: "7. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "8. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/llm-efficiency-map"),
  },
  {
    slug: "small-language-model-design",
    title: "수억~수십억 파라미터 모델은 무엇을 다르게 하나",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "overview", title: "1. 1B 모델의 3분의 1이 단어표라면" },
      { id: "budget", title: "2. 설정 파일 숫자로 모델 크기를 다시 세어 보면" },
      { id: "depth-width", title: "3. 깊게 쌓을까, 넓게 만들까" },
      { id: "vocab", title: "4. 어휘가 클수록 단어표가 몸집을 불립니다" },
      { id: "per-layer", title: "5. 유효 2.3B가 저장 5.1B가 되는 계산" },
      { id: "kv", title: "6. 가중치는 줄었는데 맥락의 저장량은 그대로입니다" },
      { id: "tokens", title: "7. 파라미터 하나에 토큰을 몇 개 먹였나" },
      { id: "density", title: "8. 같은 점수에 필요한 크기는 정말 줄었나" },
      { id: "sources", title: "9. 직접 열어 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "10. 숫자를 바꿔 미리 맞혀 보기" },
    ],
    component: () => import("@/pages/articles/ai/small-language-model-design"),
  },
  {
    slug: "total-vs-active-parameters",
    title: "총량은 키우고 활성량은 묶는다: 전문가 풀, 가속기 밖 표, 입력·출력 비대칭",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "overview", title: "1. 671B 모델이 37B 모델만큼 빠르다는 말" },
      { id: "hand", title: "2. 64개 중 8개를 쓰면 메모리와 계산은 어떻게 갈릴까" },
      { id: "real", title: "3. 실제 설정 파일로 671B와 37B를 다시 세어 보면" },
      { id: "trend", title: "4. 전문가는 더 드물어졌는데 총량 비율은 왜 그대로일까" },
      { id: "outside", title: "5. 행렬 곱이 없는 표는 가속기 밖에 둘 수 있다" },
      { id: "asym", title: "6. 입력을 읽을 때와 답을 쓸 때 켜지는 양이 다르다" },
      { id: "scores", title: "7. 점수는 어느 숫자를 따라가고, 비용은 어디로 돌아올까" },
      { id: "sources", title: "8. 직접 열어 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "9. 숫자를 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/total-vs-active-parameters"),
  },
  {
    slug: "thinking-tokens-and-effort",
    title: "답하기 전에 쓰는 글: 생각 토큰과 노력 단계",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "overview", title: "1. 같은 모델인데 질문마다 생각의 길이가 다릅니다" },
      { id: "billing", title: "2. 풀이는 출력 단가로 청구되고, 보이지 않아도 청구됩니다" },
      { id: "hand-calc", title: "3. 쉬운 질문이 90퍼센트면 건너뛰는 것만으로 얼마가 갈릴까" },
      { id: "effort-knob", title: "4. 손잡이는 상한이 아니라 성향이다" },
      { id: "providers", title: "5. 세 공급자의 손잡이와 과금 문장 (2026-12-25 확인)" },
      { id: "loop-cache", title: "6. 도구 루프와 캐시에서는 어떻게 되나" },
      { id: "when-not", title: "7. 길게 생각한다고 늘 맞지는 않는다" },
      { id: "sources", title: "8. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "9. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/thinking-tokens-and-effort"),
  },
  {
    slug: "cost-per-solved-task",
    title: "과제 하나의 값: 작은 모델로 길게 대 큰 모델로 짧게",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "overview", title: "1. 단가가 12.5배 싼 모델은 정말 12.5배 쌀까" },
      { id: "formula", title: "2. 비교 단위를 토큰에서 성공한 과제 하나로 바꾼다" },
      { id: "hand-calc", title: "3. 손으로 따라가는 비교: 큰 모델 짧게, 작은 모델 길게" },
      { id: "success", title: "4. 풀지 못한 시도도 값을 냅니다: 성공률로 나누기" },
      { id: "latency", title: "5. 값이 싼 쪽이 더 오래 기다리게 한다" },
      { id: "tail", title: "6. 평균이 아니라 꼬리를 본다" },
      { id: "many-tries", title: "7. 작은 모델을 여러 번 돌리면 되지 않을까" },
      { id: "price-trend", title: "8. 가격이 떨어진다는 말은 무엇의 가격일까" },
      { id: "sources", title: "9. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "10. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/cost-per-solved-task"),
  },
  {
    slug: "capability-price-and-benchmark-saturation",
    title: "같은 점수는 얼마나 싸졌나, 그 점수는 믿을 만한가",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "overview", title: "1. 내년 예산을 13분의 1로 잡아도 될까" },
      { id: "quarterly", title: "2. 분기 47퍼센트는 연 몇 배일까" },
      { id: "same-model", title: "3. 같은 모델끼리 비교하면 얼마나 내려갔나" },
      { id: "task-ledger", title: "4. 단가가 5배 내려도 과제당은 2.7배" },
      { id: "small-beats-large", title: "5. 1B 모델이 405B를 넘었다는 보고는 어떤 조건이었나" },
      { id: "saturation", title: "6. 점수 자체가 낡을 때: 공개된 문항과 채점 결함" },
      { id: "horizon", title: "7. 문항 점수 대신 과제의 길이로 재면" },
      { id: "budget", title: "8. 그래서 내년 비용은 얼마로 잡나" },
      { id: "sources", title: "9. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "10. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/capability-price-and-benchmark-saturation"),
  },
  {
    slug: "looped-depth-and-recursive-models",
    title: "같은 층을 다시 지나간다: 루프 구조와 재귀 추론 모델",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "overview", title: "1. 설정 파일에는 78층, 그런데 입력은 106번 지나간다" },
      { id: "structure", title: "2. 앞 묶음, 되풀이 묶음, 뒤 묶음" },
      { id: "ledger", title: "3. 손으로 따라가는 장부: 메모리는 78, 연산은 106" },
      { id: "count", title: "4. 몇 바퀴 돌지는 누가 정하나" },
      { id: "hrm", title: "5. 뇌를 닮은 계층이라는 설명은 어디까지 맞았나" },
      { id: "sources", title: "6. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "7. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/looped-depth-and-recursive-models"),
  },
  {
    slug: "motif-3-architecture",
    title: "Motif 3 구조: GDLA·mHC·PolyNorm과 MOPD",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "overview", title: "314B MoE의 구성 장부" },
      { id: "gdla", title: "MLA와 GDA가 만나는 GDLA" },
      { id: "mhc", title: "Modified mHC residual mixing" },
      { id: "polynorm", title: "Expert-Specific PolyNorm" },
      { id: "post-training", title: "7개 teacher와 MOPD" },
      { id: "evidence", title: "Ablation·benchmark 근거 경계" },
    ],
    component: () => import("@/pages/articles/ai/motif-3-architecture"),
  },
  {
    slug: "kimi-k3-architecture",
    title: "Kimi K3 전체 구조: sequence·depth·width를 나눠 읽기",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "overview", title: "세 축을 먼저 분리하기" },
      { id: "axes", title: "세 독립 수업으로 이동" },
      { id: "configuration", title: "93층 구성 장부" },
      { id: "serving", title: "서빙 메모리와 장비 수" },
      { id: "evidence", title: "근거 강도 구분" },
    ],
    component: () => import("@/pages/articles/ai/kimi-k3-architecture"),
  },
  {
    slug: "kimi-k3-sequence-mixer",
    title: "Kimi K3 sequence mixer: KDA state에서 Gated MLA까지",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "overview", title: "KDA state와 delta update" },
      { id: "decay", title: "Decay의 수치 경계" },
      { id: "hybrid", title: "KDA와 MLA 조합" },
      { id: "position", title: "NoPE와 순서 신호" },
    ],
    component: () => import("@/pages/articles/ai/kimi-k3-sequence-mixer"),
  },
  {
    slug: "kimi-k3-depth-routing",
    title: "Kimi K3 depth routing: Residual에서 Block AttnRes까지",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "overview", title: "Residual 통로" },
      { id: "depth-attention", title: "Depth source 선택" },
      { id: "block-bound", title: "Block state bound" },
      { id: "evidence", title: "표현력·비용 경계" },
    ],
    component: () => import("@/pages/articles/ai/kimi-k3-depth-routing"),
  },
  {
    slug: "kimi-k3-latent-moe",
    title: "Kimi K3 Stable LatentMoE: width·activation·load",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "overview", title: "Routed width 분해" },
      { id: "activation", title: "SiTU-GLU soft cap" },
      { id: "balancing", title: "Quantile Balancing" },
      { id: "release", title: "세 안정화 경계 조합" },
    ],
    component: () => import("@/pages/articles/ai/kimi-k3-latent-moe"),
  },
  {
    slug: "sparse-autoencoder",
    title: "Sparse autoencoder: activation을 feature dictionary로 읽기",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "overview", title: "SAE의 관측·해석 계약" },
      {
        id: "residual-stream",
        title: "Measurement target과 hook point",
      },
      { id: "polysemanticity", title: "Superposition 가설" },
      { id: "sae-architecture", title: "Dictionary objective와 평가" },
      { id: "feature-steering", title: "해석과 causal test" },
      { id: "limitations", title: "Claim의 한계" },
    ],
    component: () => import("@/pages/articles/ai/sparse-autoencoder"),
  },

  // ── LLM Applied: 추론 모델 학습 ──
  {
    slug: "open-r1",
    title: "Open-R1: reasoning data·SFT·GRPO를 재현하는 법",
    subcategory: "ai-llm-applied",
    sections: [
      { id: "overview", title: "세 가지 재현 경로" },
      { id: "sft-process", title: "SFT token supervision" },
      { id: "grpo-process", title: "GRPO의 on-policy loop" },
      { id: "reward-system", title: "Verifier와 reward 경계" },
      { id: "data-pipeline", title: "Synthetic data lineage" },
      { id: "evaluation", title: "Sampling · uncertainty · cost" },
    ],
    component: () => import("@/pages/articles/ai/open-r1"),
  },

  // ── LLM Serving: 추론 최적화, 서빙 인프라 ──
  {
    slug: "moe-decode-kernel-roofline",
    title: "대형 MoE의 batch-1 decode 병목: roofline·kernel·runtime·MTP",
    subcategory: "ai-llm-serving",
    sections: [
      { id: "overview", title: "FLOPS보다 bytes와 forward 횟수" },
      { id: "roofline", title: "가중치 traffic으로 하한 계산하기" },
      { id: "kernel", title: "Split-K·TMEM·PQ-GEMM" },
      { id: "runtime", title: "작은 kernel과 CPU 동기화 제거" },
      { id: "mtp", title: "MTP: 한 forward에서 여러 token 확정" },
      { id: "measurement", title: "측정 수치를 읽는 법" },
    ],
    component: () => import("@/pages/articles/ai/moe-decode-kernel-roofline"),
  },
  {
    slug: "llm-serving-ops",
    title: "LLM 서빙 운영: Gateway · GPU Fleet · 관측과 자동화",
    subcategory: "ai-llm-serving",
    sections: [
      { id: "overview", title: "Workload·SLO에서 운영 제어면으로" },
      { id: "litellm-gateway", title: "Capability · deadline · retry" },
      {
        id: "k8s-gpu-fleet",
        title: "Requested Pod에서 Ready GPU capacity까지",
        subsections: [
          { id: "paper-little-law", title: "Little's law 원 논문의 전제" },
        ],
      },
      { id: "serving-deployment", title: "Probe · canary · drain · HPA" },
      { id: "observability-aiops", title: "SLI · error budget · closed-loop" },
    ],
    component: () => import("@/pages/articles/ai/llm-serving-ops"),
  },
  {
    slug: "onprem-k8s-inference-platform",
    title: "온프레미스 Kubernetes에서 모델 서버를 배치하고 요청을 나누는 순서",
    subcategory: "ai-llm-serving",
    sections: [
      { id: "overview", title: "직접 운영하면 먼저 일의 새 담당자를 정해야 합니다" },
      { id: "control-plane", title: "게이트웨이가 하던 일마다 새 담당자를 정합니다" },
      { id: "service-abstraction-gap", title: "기본 Service는 어느 모델 서버가 바쁜지 모릅니다" },
      {
        id: "group-replica",
        title: "큰 모델에서는 복제본 하나가 여러 Pod 묶음입니다",
        subsections: [{ id: "rollout-ratio", title: "갱신 중에 남는 용량을 미리 계산해 둡니다" }],
      },
      { id: "fixed-pool", title: "총량이 고정이면 오토스케일은 늘리기가 아니라 뺏기입니다" },
      { id: "platform-gate", title: "직접 돌리기로 결정하기 전에 네 가지를 답할 수 있어야 합니다" },
    ],
    component: () => import("@/pages/articles/ai/onprem-k8s-inference-platform"),
  },
  {
    slug: "region-agnostic-inference-routing",
    title: "리전과 모델 버전을 숨기려면 여섯 번 고르게 됩니다",
    subcategory: "ai-llm-serving",
    sections: [
      {
        id: "overview",
        title: "사용자가 고르지 않은 것은 사라진 것이 아니라 옮겨 간 것입니다",
      },
      {
        id: "two-paths",
        title: "부품 1. 요청이 지나가는 길과 결정을 내리는 길을 가릅니다",
      },
      {
        id: "six-choices",
        title: "부품 2. 여섯 단계가 각각 다른 것을 정합니다",
      },
      {
        id: "order-matters",
        title: "부품 3. 무엇을 먼저 보느냐가 결과를 바꿉니다",
      },
      {
        id: "commit-point",
        title: "부품 4. 첫 출력 청크가 되돌릴 수 없는 선을 긋습니다",
      },
      {
        id: "boundary",
        title: "고르는 일까지가 이 글이고, 무엇을 띄울지는 다른 글입니다",
      },
    ],
    component: () =>
      import("@/pages/articles/ai/region-agnostic-inference-routing"),
  },
  {
    slug: "inference-failure-absorption",
    title: "같은 장애라도 요청이 어디까지 갔느냐에 따라 결과가 갈립니다",
    subcategory: "ai-llm-serving",
    sections: [
      {
        id: "overview",
        title: "장애는 예외가 아니라 빈도가 정해진 입력입니다",
      },
      {
        id: "time-constants",
        title: "부품 1. 계층마다 흡수에 걸리는 시간이 자릿수로 다릅니다",
      },
      {
        id: "fleet-size",
        title: "부품 2. 대수를 늘리면 장애는 잦아지고 감당은 쉬워집니다",
      },
      {
        id: "saturation",
        title: "부품 3. 포화를 장애처럼 다루면 남은 것까지 무너집니다",
      },
      {
        id: "state-authority",
        title: "부품 4. 상태마다 버틸 수 있는 방식이 다릅니다",
      },
      {
        id: "boundary",
        title: "흡수까지가 이 글이고, 줄이는 일은 다른 글입니다",
      },
    ],
    component: () =>
      import("@/pages/articles/ai/inference-failure-absorption"),
  },
  {
    slug: "model-sleep-wake-and-load-time",
    title: "안 쓰는 모델을 내렸다가 빨리 올리기: 재우기·깨우기와 로딩 시간",
    subcategory: "ai-llm-serving",
    sections: [
      { id: "overview", title: "1. 모델은 여럿인데 GPU가 모자라면 덜 쓰는 모델부터 내린다" },
      { id: "path", title: "2. 올리는 길은 원격 저장소, 디스크, CPU 메모리, GPU 네 구간이고 가장 느린 구간이 시간을 정한다" },
      { id: "format", title: "3. 읽는 방식이 나쁘면 선로 속도를 못 쓴다: 순차로 읽는 파일 형식과 고정 메모리" },
      { id: "sleep", title: "4. 재우기는 서버를 끄지 않고 GPU 메모리만 비운다: 레벨 1과 레벨 2" },
      { id: "wake-time", title: "5. 깨우는 시간은 평균이 아니라 꼬리에 얹힌다" },
      { id: "migrate", title: "6. 돌던 요청을 옮길 때는 KV 대신 토큰만 보내 다시 계산한다" },
      { id: "scheduler", title: "7. 어느 서버에 올릴까: 시작이 가장 빠른 곳을 어림해서 고른다" },
      { id: "limits", title: "8. 한계: 호스트 메모리, 큰 모델, 그리고 제어 경로의 제약" },
      { id: "sources", title: "9. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "10. 조건을 바꾸면 결과가 어떻게 될지 예측해 보자" },
    ],
    component: () => import("@/pages/articles/ai/model-sleep-wake-and-load-time"),
  },
  {
    slug: "own-vs-rent-inference-capacity",
    title: "무엇이 싼지 묻기 전에 분모를 맞춰야 합니다",
    subcategory: "ai-llm-serving",
    sections: [
      {
        id: "overview",
        title: "같은 표를 다른 자로 읽으면 결론이 뒤집힙니다",
      },
      {
        id: "two-rentals",
        title: "부품 1. 임대 두 종류 가운데 하나만 가동률에 나뉩니다",
      },
      {
        id: "denominator",
        title: "부품 2. 분모에서 팔 수 없는 용량을 먼저 빼야 합니다",
      },
      {
        id: "unit-mismatch",
        title: "부품 3. 토큰당 원가와 API 가격은 같은 자가 아닙니다",
      },
      {
        id: "what-moves-it",
        title: "부품 4. 결론을 움직이는 것은 전기요금이 아닙니다",
      },
      {
        id: "boundary",
        title: "자를 맞추는 것까지가 이 글이고, 결정은 로그를 봐야 합니다",
      },
    ],
    component: () =>
      import("@/pages/articles/ai/own-vs-rent-inference-capacity"),
  },
  {
    slug: "inference-stack-standard-levels",
    title: "표준이라는 말에 세 수준이 섞여 있습니다",
    subcategory: "ai-llm-serving",
    sections: [
      {
        id: "overview",
        title: "표준을 쓴다고 해서 옮길 수 있는 것은 아닙니다",
      },
      {
        id: "three-levels",
        title: "부품 1. 세 수준을 가르지 않으면 이식성을 말할 수 없습니다",
      },
      {
        id: "engine-vs-stack",
        title: "부품 2. 스택을 고르는 것과 엔진을 고르는 것은 다른 결정입니다",
      },
      {
        id: "hit-rate",
        title: "부품 3. 이 층이 실제로 바꾸는 것은 다시 계산할 양입니다",
      },
      {
        id: "version-pinning",
        title: "부품 4. 검증된 단위는 개별 버전이 아니라 조합입니다",
      },
      {
        id: "boundary",
        title: "한 클러스터 안까지가 표준이고, 그 바깥은 아직 아닙니다",
      },
    ],
    component: () =>
      import("@/pages/articles/ai/inference-stack-standard-levels"),
  },
];

export const llmArticles: Article[] = [
  ...llmBaseArticles,
  ...vllmServingArticles,
  {
    slug: "llm-sampling-strategies",
    title: "Sampling 전략은 temperature로 분포를 바꾸고 top-k·top-p로 자른다",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "problem", title: "결정적 tie-break 과 확률 재정규화 축의 선택" },
      { id: "temperature", title: "Temperature 로 분포의 뾰족함을 조절" },
      { id: "top-k", title: "Top-k truncation 의 고정 개수 자르기", subsections: [{ id: "paper-top-k-sampling", title: "Fan 외 top-k sampling 논문의 문제와 기여" }] },
      { id: "top-p", title: "Top-p(nucleus) truncation 의 가변 개수 자르기", subsections: [{ id: "paper-nucleus-sampling", title: "Holtzman 외 nucleus sampling 논문의 문제와 기여" }] },
      { id: "test-time-compute", title: "Test-time compute: 추론 연산으로 품질 사기", subsections: [{ id: "paper-test-time-compute-scaling", title: "Snell 외 test-time compute scaling 논문의 문제와 기여" }] },
    ],
    component: () => import("@/pages/articles/ai/llm-sampling-strategies"),
  },
  {
    slug: "multi-head-latent-attention-mechanics",
    title: "MLA 는 latent 로 압축한 KV 를 흡수한 weight 로 곧장 소비합니다",
    subcategory: "ai-llm-theory",
    sections: [
      {
        id: "problem",
        title: "MLA 는 decode 에서 key·value 를 복원하지 않고 압축된 latent 를 그대로 쓴다",
        subsections: [{ id: "paper-deepseek-v2", title: "DeepSeek-V2 논문의 MLA 제안" }],
      },
      { id: "kv-projection", title: "Down/up-projection 과 low-rank KV bottleneck" },
      { id: "decoupled-rope", title: "RoPE 를 압축 경로 밖으로 빼는 decoupled RoPE" },
      { id: "content-position", title: "Content 와 위치로 갈라지는 attention score" },
      {
        id: "weight-absorption",
        title: "결합법칙으로 up-projection 을 옮겨 접는 weight absorption",
        subsections: [
          { id: "paper-deepseek-v3", title: "DeepSeek-V3 의 MLA 채택 확인" },
          { id: "paper-vllm-mla", title: "vLLM MLA 구현의 naive·absorbed 경로" },
        ],
      },
      { id: "boundary", title: "메모리 절감과 계산 증가의 교환, 그리고 한계" },
    ],
    component: () => import("@/pages/articles/ai/multi-head-latent-attention-mechanics"),
  },
  {
    slug: "fast-weight-memory-and-chunkwise-recurrence",
    title: "Fast weight memory 는 delta rule 로 쓰고 chunkwise scan 으로 병렬화합니다",
    subcategory: "ai-llm-theory",
    sections: [
  {
    "id": "overview",
    "title": "1 · 작은 행렬 하나에 기억을 쓰면 서로 섞일 수 있다"
  },
  {
    "id": "black-box",
    "title": "2 · 현재 기억과 새 주소·값을 받아 기억을 고친다"
  },
  {
    "id": "case",
    "title": "3 · 첫 주소를 읽으면 (2, 1.8)이 나온다"
  },
  {
    "id": "picture",
    "title": "4 · 현재 읽기와 목표의 차이만 다시 쓴다"
  },
  {
    "id": "need",
    "title": "5 · 새 값을 그냥 더하면 옛 값이 남는다"
  },
  {
    "id": "names",
    "title": "6 · Fast weight는 매 문맥에서 바뀌는 기억 행렬이다"
  },
  {
    "id": "mechanism",
    "title": "7 · 의존성을 작은 삼각 연립방정식으로 묶는다"
  },
  {
    "id": "source",
    "title": "8 · 공식 kernel에서 기존 읽기를 빼고 새 목표를 쓴다"
  },
  {
    "id": "comparison",
    "title": "9 · GDN2는 지울 성분과 쓸 성분을 다른 축에서 조절한다"
  },
  {
    "id": "limits",
    "title": "10 · 같은 key의 수정과 전체 기억 보존은 다른 조건이다"
  }
  ],
    component: () => import("@/pages/articles/ai/fast-weight-memory-and-chunkwise-recurrence"),
  },
  {
    slug: "linear-attention-and-state-space-models",
    title: "Linear attention과 SSM은 고정 크기 state로 attention의 KV 성장을 없앱니다",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "problem", title: "Sequence mixer: attention·linear attention·SSM의 공통 자리" },
      {
        id: "kernel-trick",
        title: "Kernel feature map과 φ(K)ᵀV 재결합",
        subsections: [{ id: "paper-linear-attention", title: "Transformers are RNNs 논문의 문제와 기여" }],
      },
      { id: "recurrent-state", title: "고정 크기 recurrent state와 linear-time 계산" },
      {
        id: "ssm",
        title: "State space model과 Mamba의 selective mechanism",
        subsections: [
          { id: "paper-s4", title: "S4 논문의 문제와 기여" },
          { id: "paper-mamba", title: "Mamba 논문의 문제와 기여" },
          { id: "paper-mamba2-ssd", title: "Mamba-2/SSD 논문의 문제와 기여" },
        ],
      },
      { id: "tradeoff", title: "Retrieval–compression tradeoff와 고정 state의 용량" },
      {
        id: "hybrid",
        title: "Hybrid sequence architecture와 attention layer 비율",
        subsections: [{ id: "paper-jamba", title: "Jamba 논문의 문제와 기여" }],
      },
    ],
    component: () => import("@/pages/articles/ai/linear-attention-and-state-space-models"),
  },
  {
    slug: "differential-attention",
    title: "Differential attention: 두 attention map 의 차로 noise 를 지웁니다",
    subcategory: "ai-llm-theory",
    sections: [
      {
        id: "problem",
        title: "표준 attention 이 무관한 context 에 점수를 흘리는 문제",
        subsections: [{ id: "paper-differential-transformer", title: "Differential Transformer 논문의 문제와 기여" }],
      },
      { id: "paired-maps", title: "독립적인 두 attention map: signal 과 noise" },
      { id: "mechanism", title: "λ 로 스케일한 차 A1−λA2 와 head 산수" },
      { id: "properties", title: "Attention selectivity·robustness 수치" },
      { id: "boundary", title: "MLA 와의 병목 차이·연산 비용·다음 읽기" },
    ],
    component: () => import("@/pages/articles/ai/differential-attention"),
  },
  {
    slug: "hyper-connections-residual-streams",
    title: "Hyper-connection: 여러 residual stream이 신호를 나눠 옮긴다",
    subcategory: "ai-llm-theory",
    sections: [
      {
        id: "problem",
        title: "단일 residual stream 이 신호 전달의 유일한 통로인 문제",
        subsections: [
          { id: "paper-hyper-connections", title: "Hyper-Connections 논문의 문제와 기여" },
          { id: "paper-pre-ln", title: "Pre-LN 논문의 gradient 증명" },
        ],
      },
      { id: "streams", title: "n개로 복제한 hyper hidden matrix 와 확장률" },
      { id: "mixing", title: "한 layer 의 read·write·mix 세 행렬" },
      {
        id: "stability",
        title: "Doubly-stochastic 제약과 mHC 의 Sinkhorn 투영",
        subsections: [{ id: "paper-mhc", title: "mHC 논문의 문제와 기여" }],
      },
      {
        id: "boundary",
        title: "신호 전파 배경과 비용·다음 읽기",
        subsections: [{ id: "paper-resnet-identity", title: "ResNet identity mapping 논문" }],
      },
    ],
    component: () => import("@/pages/articles/ai/hyper-connections-residual-streams"),
  },
  {
    slug: "sparse-windowed-attention-patterns",
    title: "Attention 은 어디를 볼지 window·sparse·hybrid 로 정해 비용을 줄입니다",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "problem", title: "Mask 가 어느 (query, key) 쌍을 아예 계산하지 않을지 정한다" },
      {
        id: "window",
        title: "Sliding-window attention 과 rolling buffer cache",
        subsections: [{ id: "paper-mistral", title: "Mistral 7B 논문의 SWA 와 rolling buffer" }],
      },
      {
        id: "sparse-global",
        title: "Global token 과 sparse attention(Longformer·BigBird)",
        subsections: [
          { id: "paper-longformer", title: "Longformer 논문의 local+global 조합" },
          { id: "paper-bigbird", title: "BigBird 논문의 표현력 증명" },
        ],
      },
      {
        id: "hybrid",
        title: "Layer 단위로 나누는 hybrid attention(Gemma)",
        subsections: [
          { id: "paper-gemma2", title: "Gemma 2 논문의 1:1 local/global" },
          { id: "paper-gemma3", title: "Gemma 3 논문의 5:1 비율과 KV 절감" },
        ],
      },
      {
        id: "boundary",
        title: "고정 패턴과 Native Sparse Attention 의 학습된 선택",
        subsections: [{ id: "paper-nsa", title: "Native Sparse Attention 논문의 학습된 block 선택" }],
      },
    ],
    component: () => import("@/pages/articles/ai/sparse-windowed-attention-patterns"),
  },
  {
    slug: "learned-sparse-attention",
    title: "어디를 볼지 배우는 어텐션: 고르고, 고른 것만 읽는다",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "overview", title: "1. 100만 토큰짜리 코드베이스에서 글자 하나를 이어 쓸 때" },
      { id: "fixed-vs-learned", title: "2. 규칙으로 정한 희소와 배운 희소는 무엇이 다른가" },
      { id: "scoring", title: "3. 과거 8칸 중 2칸을 손으로 고르기" },
      { id: "indexer-small", title: "4. 점수기는 왜 작고 거칠어도 될까" },
      { id: "training", title: "5. 점수기를 어떻게 가르칠까: 본 어텐션을 따라 하게 한다" },
      { id: "cost", title: "6. 읽는 양을 바이트로 세면 0.2%가 아니라 4배 남짓입니다" },
      { id: "compress", title: "7. 먼저 묶고 나중에 고른다: 4칸을 1개로, 128칸을 1개로" },
      { id: "share", title: "8. 인덱서도 아낀다: 이웃한 층의 선택은 비슷하다" },
      { id: "claims", title: "9. 공급자가 내놓은 숫자는 어떤 조건에서 나왔나" },
      { id: "limits", title: "10. 어디서 깨지나" },
      { id: "sources", title: "11. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "12. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/learned-sparse-attention"),
  },
  {
    slug: "moe-routing-and-load-balancing",
    title: "Load balancing loss는 router의 하드 배정을 미분 가능한 확률과 곱해 쏠림을 벌점으로 바꿉니다",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "problem", title: "Top-k router가 스스로 무너지는 되먹임" },
      { id: "loss", title: "Load balancing loss: f_i·P_i 벌점" },
      { id: "bias", title: "Auxiliary-loss-free balancing: bias 갱신" },
      { id: "collapse", title: "Expert collapse와 token dropping" },
      { id: "sparsity", title: "Sparsity ratio: active/total 비율" },
      {
        id: "evidence",
        title: "근거: GShard·Switch·ST-MoE·Mixtral·DeepSeek-V3",
        subsections: [
          { id: "paper-gshard", title: "GShard" },
          { id: "paper-switch", title: "Switch Transformers" },
          { id: "paper-st-moe", title: "ST-MoE" },
          { id: "paper-mixtral", title: "Mixtral of Experts" },
          { id: "paper-deepseek-v3", title: "DeepSeek-V3" },
        ],
      },
    ],
    component: () => import("@/pages/articles/ai/moe-routing-and-load-balancing"),
  },
  {
    slug: "synthetic-data-and-data-flywheel",
    title: "합성 데이터와 data flywheel: self-instruct·verifier filtering·trajectory mining",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "problem", title: "왜 데이터를 모델 스스로 만들어야 하는가" },
      { id: "generation-sources", title: "Teacher-generated, self-generated, Self-Instruct, Evol-Instruct" },
      { id: "verifier-filtering", title: "Best-of-N 생성과 verifier/model filtering, quality thresholding" },
      { id: "difficulty-curriculum", title: "Difficulty estimation, difficulty filtering, curriculum sampling" },
      { id: "trajectory-mining", title: "Failure mining, hard-example mining, success/failure trajectory mining" },
      { id: "flywheel-loop", title: "Data flywheel, feedback data, data feedback loop" },
      {
        id: "sources",
        title: "근거 문서",
        subsections: [
          { id: "paper-self-instruct", title: "Self-Instruct" },
          { id: "paper-evol-instruct", title: "WizardLM/Evol-Instruct" },
          { id: "paper-rft", title: "RFT" },
          { id: "paper-codex-passk", title: "Codex pass@k" },
          { id: "paper-nvidia-flywheel", title: "NVIDIA Data Flywheel" },
          { id: "paper-arena-learning", title: "Arena Learning" },
        ],
      },
    ],
    component: () => import("@/pages/articles/ai/synthetic-data-and-data-flywheel"),
  },
  {
    slug: "llm-monitoring-observability-and-drift",
    title: "LLM 운영 관측: trace·token/latency 분해·drift monitoring",
    subcategory: "ai-llm-applied",
    sections: [
      { id: "problem", title: "관측 대상 축과 drift 축을 분리하기" },
      { id: "monitoring-layers", title: "Production·model·system·input·output monitoring" },
      { id: "drift-taxonomy", title: "Data drift·concept drift·performance drift" },
      { id: "trace-tree", title: "Distributed tracing·trace span·LLM trace tree" },
      { id: "token-latency-breakdown", title: "Token usage·throughput·latency breakdown" },
      { id: "gpu-queue-monitoring", title: "GPU utilization/memory·queue depth/time" },
      { id: "error-sampling-debugging", title: "Trace sampling·error classification·production debugging" },
    ],
    component: () => import("@/pages/articles/ai/llm-monitoring-observability-and-drift"),
  },
  {
    slug: "llm-application-caching",
    title: "LLM 애플리케이션 캐시: exact-match·semantic·retrieval·staleness",
    subcategory: "ai-llm-applied",
    sections: [
      { id: "problem", title: "무엇을 캐싱하느냐로 다섯 갈래로 나뉘는 application cache" },
      { id: "cache-taxonomy", title: "Exact-match·semantic·retrieval·embedding·tool result cache" },
      { id: "semantic-threshold", title: "Semantic cache similarity threshold" },
      { id: "cache-key-ttl-staleness", title: "Cache key·invalidation·TTL·staleness" },
      { id: "hit-miss-rate", title: "Cache hit·miss·hit rate" },
      { id: "warming-eviction", title: "Cache warming·LRU eviction" },
    ],
    component: () => import("@/pages/articles/ai/llm-application-caching"),
  },
  {
    slug: "llm-gateway-and-model-routing",
    title: "LLM gateway: unified API·routing 정책·cascade·fallback",
    subcategory: "ai-llm-applied",
    sections: [
      { id: "problem", title: "Gateway는 API를, router는 model을 정리한다" },
      { id: "gateway-unified-api", title: "LLM gateway·model endpoint·unified model API" },
      { id: "routing-policy-taxonomy", title: "Load/latency/cost/capability/policy-based routing" },
      { id: "model-cascade", title: "Model cascade·confidence-based escalation" },
      { id: "fallback-model", title: "Fallback model·provider fallback" },
    ],
    component: () => import("@/pages/articles/ai/llm-gateway-and-model-routing"),
  },
  {
    slug: "laya-system1-decision-model",
    title: "Laya: 글 대신 확률을 내는 결정 모델",
    subcategory: "ai-llm-applied",
    sections: [
      { id: "overview", title: "전체 경로" },
      { id: "black-box", title: "질문과 답" },
      { id: "small-case", title: "문의 하나, 질문 세 개" },
      { id: "sequence", title: "입력 시퀀스" },
      { id: "why-markers", title: "Marker 방식" },
      { id: "names", title: "이름과 범위" },
      { id: "trace", title: "한 요청의 내부", subsections: [{ id: "candidate-probability", title: "토큰과 업무 후보의 확률" }] },
      { id: "model-source", title: "모델 구조" },
      { id: "rlcd", title: "학습 보상" },
      { id: "calibration", title: "확률 보정" },
      { id: "router", title: "Checkpoint 선택" },
      { id: "benchmarks", title: "성능 경계", subsections: [{ id: "reranking-evidence", title: "리랭킹 연구 비교" }] },
      { id: "boundary", title: "쓰임과 한계" },
      { id: "review", title: "확인 질문" },
    ],
    component: () => import("@/pages/articles/ai/laya-system1-decision-model"),
  },
  {
    slug: "rate-limiting-and-reliability-patterns",
    title: "Rate limiting·backpressure·circuit breaker·failover",
    subcategory: "ai-llm-applied",
    sections: [
      { id: "problem", title: "실패 종류마다 다른 방어 장치를 겹쳐 쓴다" },
      { id: "retry-backoff", title: "Request retry·exponential backoff·jitter" },
      { id: "circuit-breaker-health-check", title: "Circuit breaker(closed/open/half-open)·health check" },
      { id: "rate-limiting-algorithms", title: "Request/token/concurrency limit·token bucket·leaky bucket" },
      { id: "load-shedding-and-admission", title: "Load shedding·admission policy" },
      { id: "graceful-degradation-and-failover", title: "HA·fault tolerance·failover·graceful degradation·reliability" },
    ],
    component: () => import("@/pages/articles/ai/rate-limiting-and-reliability-patterns"),
  },
  {
    slug: "llm-dataset-engineering-and-cleaning",
    title: "데이터셋 엔지니어링은 필터링·dedup·mixture로 학습 데이터 품질을 만듭니다",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "problem", title: "LLM 데이터셋은 왜 원본 그대로 쓰지 못하는가" },
      { id: "pipeline", title: "Dataset engineering, data generation pipeline, data source, data curation" },
      { id: "quality", title: "Data quality, filtering, cleaning, normalization, canonicalization" },
      { id: "dedup-contamination", title: "Deduplication(exact/near-duplicate/semantic)과 contamination detection" },
      { id: "annotation", title: "Human/model annotation, weak supervision, pseudo-labeling" },
      { id: "mixture", title: "Data mixture, curriculum, diversity, coverage, balance" },
      {
        id: "sources",
        title: "근거 논문",
        subsections: [
          { id: "paper-the-pile", title: "The Pile" },
          { id: "paper-refinedweb", title: "RefinedWeb" },
          { id: "paper-dolma", title: "Dolma" },
          { id: "paper-broder-minhash", title: "Broder · MinHash" },
          { id: "paper-contamination-survey", title: "Contamination Detection Survey" },
          { id: "paper-doremi", title: "DoReMi" },
          { id: "paper-lima", title: "LIMA" },
          { id: "paper-curriculum-learning", title: "Curriculum Learning" },
          { id: "paper-snorkel", title: "Snorkel" },
          { id: "paper-pseudo-label", title: "Pseudo-Label" },
          { id: "paper-chatgpt-annotator", title: "ChatGPT vs Crowd-Workers" },
        ],
      },
    ],
    component: () => import("@/pages/articles/ai/llm-dataset-engineering-and-cleaning"),
  },
  {
    slug: "rl-foundations-for-llm-post-training",
    title: "Policy Gradient는 Return의 Credit을 Action 확률 변화로 바꿉니다",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "problem", title: "Return·on/off-policy·policy gradient·credit assignment 네 부품" },
      { id: "return", title: "Return: 감가율 적용 누적 reward" },
      { id: "on-vs-off-policy", title: "On-policy와 off-policy의 표본 효율 차이" },
      {
        id: "policy-gradient",
        title: "Policy gradient theorem과 REINFORCE",
        subsections: [{ id: "paper-policy-gradient", title: "Sutton et al. 1999 논문의 문제와 기여" }],
      },
      {
        id: "credit-assignment",
        title: "Credit assignment와 long-horizon 한계",
        subsections: [{ id: "paper-rl-textbook", title: "Sutton & Barto 교과서의 정식화" }],
      },
    ],
    component: () => import("@/pages/articles/ai/rl-foundations-for-llm-post-training"),
  },
  {
    slug: "reward-design-for-verifiable-rl",
    title: "Reward는 검증 가능성과 밀도로 설계되며 잘못 설계하면 hacking을 부릅니다",
    subcategory: "ai-llm-theory",
    sections: [
  {
    "id": "overview",
    "title": "1 · 채점기가 통과시킨 답과 실제 정답을 나눠 센다"
  },
  {
    "id": "black-box",
    "title": "2 · 문제·응답·환경 증거를 받아 점수를 만든다"
  },
  {
    "id": "case",
    "title": "3 · 통과 50개 중 정답은 38개다"
  },
  {
    "id": "picture",
    "title": "4 · 보상 오류도 최적화 경로를 따라 확대될 수 있다"
  },
  {
    "id": "need",
    "title": "5 · 마지막 0점만으로 어느 행동이 틀렸는지 알기 어렵다"
  },
  {
    "id": "names",
    "title": "6 · 언제 점수를 주는지와 무엇을 채점하는지는 다른 축이다"
  },
  {
    "id": "mechanism",
    "title": "7 · 그룹의 점수가 모두 같으면 상대 신호가 사라진다"
  },
  {
    "id": "source",
    "title": "8 · 공식 코드도 정답 검사와 형식 검사를 따로 둔다"
  },
  {
    "id": "comparison",
    "title": "9 · 과정 oracle과 learned judge는 다른 증거를 준다"
  },
  {
    "id": "limits",
    "title": "10 · 좋은 점수가 실제 성공을 뜻하는지 계속 검증한다"
  }
  ],
    component: () => import("@/pages/articles/ai/reward-design-for-verifiable-rl"),
  },
];
