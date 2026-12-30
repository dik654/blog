import type { Article } from "../types";
import { vllmServingArticles } from "./articlesVLLM";

export const llmBaseArticles: Article[] = [
  // ── LLM Theory: 학습, 정렬, 해석가능성 ──
  {
    slug: "llm-training-stages",
    title: "LLM 학습 단계: Pretraining에서 Agentic Training까지",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "problem", title: "코드 작성 능력과 응답 방식을 바꾸는 학습과 실행 환경" },
      {
        id: "pretraining",
        title: "사전 학습을 시작하고 이어 가는 방법",
        subsections: [
          { id: "mid-training", title: "사전 학습과 SFT 사이의 중간 학습" },
        ],
      },
      { id: "post-training", title: "SFT·RLVR·OPD와 용어 경계" },
      { id: "agentic-training", title: "에이전트의 행동 기록과 검증" },
      { id: "limits", title: "조건을 바꿔도 남는 한계" },
    ],
    component: () => import("@/pages/articles/ai/llm-training-stages"),
  },
  {
    slug: "supervised-fine-tuning",
    title: "SFT: demonstration을 response-token 학습으로 바꾸기",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "overview", title: "사전 학습과 선호 학습 사이의 SFT" },
      { id: "data-contract", title: "모범 응답의 형식과 출처" },
      { id: "response-loss", title: "응답 토큰만 채점하는 마스크" },
      { id: "teacher-forcing", title: "학습과 추론에서 앞서 읽는 토큰의 차이" },
      { id: "packing", title: "여러 예시를 묶을 때 지켜야 할 경계" },
      { id: "evaluation", title: "손실과 실제 응답 평가" },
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
      { id: "overview", title: "응답 비교에서 정책 갱신까지" },
      { id: "pair-contract", title: "질문과 두 응답, 기준 정책" },
      { id: "dpo", title: "로그 확률비의 차이와 DPO 손실" },
      { id: "evaluation", title: "학습 자료의 범위와 배포 후 평가" },
    ],
    component: () => import("@/pages/articles/ai/dpo"),
  },
  {
    slug: "constitutional-ai",
    title: "Constitutional AI: 원칙→critique→revision→RLAIF",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "overview", title: "판단 기준의 출처" },
      { id: "constitution", title: "원칙의 형태와 충돌" },
      { id: "constitutional-ai", title: "비평과 수정, AI의 피드백" },
      { id: "evaluation", title: "판정 모델과 사람의 감독" },
    ],
    component: () => import("@/pages/articles/ai/constitutional-ai"),
  },
  {
    slug: "orpo",
    title: "ORPO: chosen SFT와 odds separation을 한 stage에",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "overview", title: "응답 모방과 선호 학습" },
      { id: "pair-contract", title: "기준 모델과 응답 쌍의 역할" },
      { id: "orpo", title: "오즈비로 나타낸 선호 학습 목표" },
      { id: "evaluation", title: "절감량과 품질 회귀" },
    ],
    component: () => import("@/pages/articles/ai/orpo"),
  },
  {
    slug: "kto",
    title: "KTO: 짝 없는 binary feedback으로 preference를 학습한다",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "overview", title: "두 가지 평가를 효용으로 바꾸기" },
      { id: "binary-feedback", title: "노출과 라벨, 두 평가의 비율" },
      { id: "kto", title: "KL 기준점과 KTO 손실" },
      { id: "evaluation", title: "기록의 편향과 독립 평가" },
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
      { id: "long-context-scope", title: "긴 문맥의 위치와 메모리, 평가" },
      { id: "extension-attempts", title: "위치 보간과 NTK 기반 조정" },
      { id: "yarn-method", title: "YaRN의 두 구성 요소" },
      { id: "implementation", title: "설정과 검증: vLLM · Transformers · llama.cpp" },
      { id: "paper-reading-notes", title: "RoPE·PI·YaRN 논문이 다룬 문맥 길이 문제" },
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
      { id: "overview", title: "괄호의 깊이로 본 유한 상태의 기억 범위" },
      { id: "regular-cfg-hierarchy", title: "정규 언어와 문맥 자유 언어의 포함 관계" },
      { id: "cfg-recursion", title: "문맥 자유 문법의 재귀 규칙" },
      { id: "pda-stack", title: "열린 구조를 기억하는 스택" },
      { id: "lr-glr-parsing", title: "LR 파서와 GLR 파서가 스택을 쓰는 방식" },
      { id: "implementation-boundary", title: "이론 모형과 실제 파서" },
    ],
    component: () => import("@/pages/articles/ai/cfg-pushdown-automata"),
  },
  {
    slug: "incremental-parsing-tree-sitter",
    title: "Tree-sitter: source edit와 incremental syntax tree",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "overview", title: "Tree-sitter로 본 소스 코드와 구체 구문 트리" },
      { id: "lexer-fsm-foundation", title: "어휘 분석기가 DFA와 NFA로 토큰을 구분하는 과정" },
      { id: "parse-tree-cst-ast", title: "구문 트리에서 CST와 AST가 남기는 정보의 차이" },
      { id: "incremental-update", title: "편집과 하위 트리 재사용" },
      { id: "error-recovery", title: "불완전한 소스 코드의 오류 복구" },
      { id: "decoder-boundary", title: "파서와 디코더의 검사기" },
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
      { id: "overview", title: "모든 토큰이 쓰는 FFN과 조건별 전문가" },
      { id: "routing", title: "라우터 점수와 상위 k개 선택, 가중합" },
      { id: "load-balancing", title: "부하 분산과 처리 용량, 초과분" },
      { id: "system-cost", title: "전체·활성 매개변수와 통신 비용" },
      { id: "evolution", title: "공유 전문가와 세분화, 잠재 공간의 전문가" },
    ],
    component: () => import("@/pages/articles/ai/mixture-of-experts"),
  },
  {
    slug: "llm-efficiency-map",
    title: "작게·빠르게·똑똑하게: 이득이 나오는 네 곳",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "overview", title: "1. 새 모델이 더 작고 빠르다는데, 무엇이 얼마나 줄었다는 걸까" },
      { id: "three-numbers", title: "2. 줄어드는 양은 셋, 줄이는 수단은 제각각" },
      { id: "four-places", title: "3. 이득이 나오는 네 곳과, 각각을 자세히 다룬 글" },
      { id: "hand-calc", title: "4. 같은 점수를 내는 두 구성을 손으로 비교하기" },
      { id: "combine", title: "5. 곱해지는 조합과 상쇄되는 조합" },
      { id: "filter", title: "6. 한동안 유행했지만 조건이 붙은 주장들" },
      { id: "sources", title: "7. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "8. 조건을 바꾸면 결과가 어떻게 달라질까" },
    ],
    component: () => import("@/pages/articles/ai/llm-efficiency-map"),
  },
  {
    slug: "small-language-model-design",
    title: "수억~수십억 파라미터 모델은 무엇을 다르게 하나",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "overview", title: "1. 1B 모델에서 단어표가 약 30%를 차지한다" },
      { id: "budget", title: "2. 설정 파일 숫자로 모델 크기를 다시 세어 보면" },
      { id: "depth-width", title: "3. 깊게 쌓을까, 넓게 만들까" },
      { id: "vocab", title: "4. 어휘가 클수록 단어표가 몸집을 불린다" },
      { id: "per-layer", title: "5. 유효 2.3B가 저장 5.1B가 되는 계산" },
      { id: "kv", title: "6. 가중치는 줄었는데 맥락의 저장량은 그대로다" },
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
      { id: "prediction-questions", title: "9. 숫자를 바꾸면 어떤 결과가 나올까" },
    ],
    component: () => import("@/pages/articles/ai/total-vs-active-parameters"),
  },
  {
    slug: "thinking-tokens-and-effort",
    title: "답하기 전에 쓰는 글: 생각 토큰과 노력 단계",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "overview", title: "1. 같은 모델인데 질문마다 생각의 길이가 다르다" },
      { id: "billing", title: "2. 풀이는 출력 단가로 청구되고, 보이지 않아도 청구된다" },
      { id: "hand-calc", title: "3. 쉬운 질문이 90퍼센트면 건너뛰는 것만으로 얼마가 갈릴까" },
      { id: "effort-knob", title: "4. 손잡이는 상한이 아니라 성향이다" },
      { id: "providers", title: "5. 세 공급자의 손잡이와 과금 문장 (2026-12-25 확인)" },
      { id: "loop-cache", title: "6. 도구 루프와 캐시에서는 어떻게 되나" },
      { id: "when-not", title: "7. 길게 생각한다고 늘 맞지는 않는다" },
      { id: "sources", title: "8. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "9. 조건을 바꾸면 결과를 예측해 보자" },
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
      { id: "success", title: "4. 풀지 못한 시도도 값을 낸다: 성공률로 나누기" },
      { id: "latency", title: "5. 값이 싼 쪽이 더 오래 기다리게 한다" },
      { id: "tail", title: "6. 평균이 아니라 꼬리를 본다" },
      { id: "many-tries", title: "7. 작은 모델을 여러 번 돌리면 되지 않을까" },
      { id: "price-trend", title: "8. 가격이 떨어진다는 말은 무엇의 가격일까" },
      { id: "sources", title: "9. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "10. 조건을 바꾸면 결과를 예측해 보자" },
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
      { id: "prediction-questions", title: "10. 조건을 바꾸면 어떤 결과가 나올까" },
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
      { id: "prediction-questions", title: "7. 조건을 바꾸면 어떤 결과가 나올까" },
    ],
    component: () => import("@/pages/articles/ai/looped-depth-and-recursive-models"),
  },
  {
    slug: "motif-3-architecture",
    title: "Motif 3 구조: GDLA·mHC·PolyNorm과 MOPD",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "overview", title: "314B MoE의 구성" },
      { id: "gdla", title: "MLA와 GDA가 만나는 GDLA" },
      { id: "mhc", title: "변형한 mHC가 잔차 경로를 섞는 방법" },
      { id: "polynorm", title: "전문가마다 달라지는 PolyNorm" },
      { id: "post-training", title: "교사 모델 7개와 MOPD" },
      { id: "evidence", title: "요소 제거 실험과 벤치마크의 범위" },
    ],
    component: () => import("@/pages/articles/ai/motif-3-architecture"),
  },
  {
    slug: "kimi-k3-architecture",
    title: "Kimi K3 전체 구조: sequence·depth·width를 나눠 읽기",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "overview", title: "세 축을 먼저 분리하기" },
      { id: "axes", title: "세 가지 방법을 설명한 글" },
      { id: "configuration", title: "본체를 이루는 93개 층" },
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
      { id: "overview", title: "KDA 상태와 델타 갱신" },
      { id: "decay", title: "감쇠 계수의 범위" },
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
      { id: "overview", title: "잔차 경로" },
      { id: "depth-attention", title: "이전 층의 출력 선택" },
      { id: "block-bound", title: "블록별 상태 수의 상한" },
      { id: "evidence", title: "표현력·비용 경계" },
    ],
    component: () => import("@/pages/articles/ai/kimi-k3-depth-routing"),
  },
  {
    slug: "kimi-k3-latent-moe",
    title: "Kimi K3 Stable LatentMoE: width·activation·load",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "overview", title: "전문가의 입력 차원" },
      { id: "activation", title: "SiTU-GLU의 완만한 상한" },
      { id: "balancing", title: "분위수로 배정량 조정하기" },
      { id: "release", title: "세 가지 안정화 조건" },
    ],
    component: () => import("@/pages/articles/ai/kimi-k3-latent-moe"),
  },
  {
    slug: "sparse-autoencoder",
    title: "Sparse autoencoder: activation을 feature dictionary로 읽기",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "overview", title: "SAE로 관찰하고 해석할 대상" },
      { id: "residual-stream", title: "측정 대상과 값을 읽는 지점" },
      { id: "polysemanticity", title: "중첩 가설" },
      { id: "sae-architecture", title: "특징 사전의 학습 목표와 평가" },
      { id: "feature-steering", title: "특징의 해석과 인과관계 검증" },
      { id: "limitations", title: "SAE로 설명할 수 있는 범위" },
      { id: "paper-reading-notes", title: "중첩 가설과 SAE 품질, 모델의 행동 변화를 검증하는 법" },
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
      { id: "sft-process", title: "풀이 토큰으로 학습하는 SFT" },
      { id: "grpo-process", title: "현재 정책으로 응답을 만들고 학습하는 GRPO" },
      { id: "reward-system", title: "검증기와 보상의 범위" },
      { id: "data-pipeline", title: "합성 자료의 출처와 생성 과정" },
      { id: "evaluation", title: "표본 추출과 불확실성, 비용" },
    ],
    component: () => import("@/pages/articles/ai/open-r1"),
  },

  // ── LLM Serving: 추론 최적화, 서빙 인프라 ──
  {
    slug: "moe-decode-kernel-roofline",
    title: "대형 MoE의 batch-1 decode 병목: roofline·kernel·runtime·MTP",
    subcategory: "ai-llm-serving",
    sections: [
      { id: "overview", title: "전송 바이트 수와 순전파 횟수" },
      { id: "roofline", title: "가중치 전송량으로 시간의 하한 구하기" },
      { id: "kernel", title: "Split-K·TMEM·PQ-GEMM" },
      { id: "runtime", title: "짧은 커널 호출과 CPU 동기화 줄이기" },
      { id: "mtp", title: "순전파 한 번에 여러 토큰 확정하기" },
      { id: "measurement", title: "측정 수치를 읽는 법" },
    ],
    component: () => import("@/pages/articles/ai/moe-decode-kernel-roofline"),
  },
  {
    slug: "llm-serving-ops",
    title: "LLM 서빙 운영: Gateway · GPU Fleet · 관측과 자동화",
    subcategory: "ai-llm-serving",
    sections: [
      { id: "overview", title: "요청 특성과 서비스 수준 목표에 맞춘 운영" },
      { id: "litellm-gateway", title: "지원 기능과 마감 시간, 재시도" },
      {
        id: "k8s-gpu-fleet",
        title: "요청한 파드 수와 준비된 GPU 용량",
        subsections: [
          { id: "paper-little-law", title: "Little's law 원 논문의 전제" },
        ],
      },
      { id: "serving-deployment", title: "상태 점검과 소규모 배포, 요청 정리와 HPA" },
      { id: "observability-aiops", title: "서비스 수준 지표와 오류 예산, 결과 확인" },
    ],
    component: () => import("@/pages/articles/ai/llm-serving-ops"),
  },
  {
    slug: "onprem-k8s-inference-platform",
    title: "온프레미스 Kubernetes에서 모델 서버를 배치하고 요청을 나누는 순서",
    subcategory: "ai-llm-serving",
    sections: [
      { id: "overview", title: "직접 운영하면 일의 새 담당자부터 정해야 한다" },
      { id: "control-plane", title: "게이트웨이가 하던 일마다 새 담당자부터 정한다" },
      { id: "service-abstraction-gap", title: "쿠버네티스의 기본 Service는 어느 모델 서버가 바쁜지 모른다" },
      { id: "two-level-scheduling", title: "요청마다 고르는 서버와 토큰마다 고르는 작업" },
      {
        id: "group-replica",
        title: "큰 모델에서는 파드(Pod) 여러 개가 복제본 하나를 이룬다",
        subsections: [
          { id: "rollout-ratio", title: "갱신 중에 남는 용량은 미리 계산해 둔다" },
        ],
      },
      { id: "fixed-pool", title: "총량이 고정이면 오토스케일은 늘리기가 아니라 뺏기다" },
      { id: "platform-gate", title: "직접 돌리기로 결정하기 전에 답할 네 가지" },
    ],
    component: () => import("@/pages/articles/ai/onprem-k8s-inference-platform"),
  },
  {
    slug: "region-agnostic-inference-routing",
    title: "리전과 모델 버전을 숨기려면 여섯 번 골라야 한다",
    subcategory: "ai-llm-serving",
    sections: [
      {
        id: "overview",
        title: "사용자가 고르지 않은 선택은 사라진 것이 아니라 옮겨 갔을 뿐이다",
      },
      {
        id: "two-paths",
        title: "부품 1. 요청이 지나가는 길과 결정을 내리는 길",
      },
      {
        id: "six-choices",
        title: "부품 2. 여섯 단계가 정하는 것은 저마다 다르다",
      },
      {
        id: "order-matters",
        title: "부품 3. 무엇을 먼저 보느냐가 결과를 바꾼다",
      },
      {
        id: "commit-point",
        title: "부품 4. 첫 출력 청크가 긋는 되돌릴 수 없는 선",
      },
      {
        id: "boundary",
        title: "고르는 일은 여기까지, 무엇을 띄울지는 다른 글에서",
      },
    ],
    component: () =>
      import("@/pages/articles/ai/region-agnostic-inference-routing"),
  },
  {
    slug: "inference-failure-absorption",
    title: "같은 장애라도 요청이 어디까지 갔느냐에 따라 결과가 갈린다",
    subcategory: "ai-llm-serving",
    sections: [
      { id: "overview", title: "GPU 한 장이 죽으면 세 요청의 운명이 갈린다" },
      { id: "time-constants", title: "부품 1. 계층마다 흡수 시간의 자릿수가 다르다" },
      { id: "fleet-size", title: "부품 2. 대수를 늘리면 장애는 잦고 감당은 쉽다" },
      { id: "saturation", title: "부품 3. 포화를 장애로 다루면 남은 것까지 무너진다" },
      { id: "state-authority", title: "부품 4. 상태마다 버티는 방식이 다르다" },
      { id: "boundary", title: "흡수는 여기까지, 줄이는 일은 다른 글에서" },
      { id: "unverified", title: "아직 측정하지 않은 GPU 장애 흡수 시간" },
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
    title: "무엇이 싼지 묻기 전에 분모부터 맞춰야 한다",
    subcategory: "ai-llm-serving",
    sections: [
      {
        id: "overview",
        title: "같은 표도 다른 자로 읽으면 결론이 뒤집힌다",
      },
      {
        id: "two-rentals",
        title: "부품 1. 임대 두 종류 가운데 하나만 가동률에 나뉜다",
      },
      {
        id: "denominator",
        title: "부품 2. 분모에서 팔 수 없는 용량부터 빼야 한다",
      },
      {
        id: "unit-mismatch",
        title: "부품 3. 토큰당 원가와 API 가격은 같은 자가 아니다",
      },
      {
        id: "what-moves-it",
        title: "부품 4. 결론을 움직이는 것은 전기요금이 아니다",
      },
      {
        id: "boundary",
        title: "자를 맞추는 것까지가 이 글, 결정은 로그를 본 뒤에",
      },
    ],
    component: () =>
      import("@/pages/articles/ai/own-vs-rent-inference-capacity"),
  },
  {
    slug: "inference-stack-standard-levels",
    title: "표준이라는 말에 세 수준이 섞여 있다",
    subcategory: "ai-llm-serving",
    sections: [
      {
        id: "overview",
        title: "표준을 쓴다고 해서 옮길 수 있는 것은 아니다",
      },
      {
        id: "three-levels",
        title: "부품 1. 세 수준을 가르지 않으면 이식성을 말할 수 없다",
      },
      {
        id: "engine-vs-stack",
        title: "부품 2. 스택 고르기와 엔진 고르기는 다른 결정이다",
      },
      {
        id: "hit-rate",
        title: "부품 3. 이 층이 실제로 바꾸는 것은 다시 계산할 양이다",
      },
      {
        id: "version-pinning",
        title: "부품 4. 검증된 단위는 개별 버전이 아니라 조합이다",
      },
      {
        id: "boundary",
        title: "표준은 한 클러스터 안까지, 그 바깥은 아직",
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
      { id: "problem", title: "다섯 후보 중 top-k가 두 개, top-p가 세 개를 남긴 이유" },
      { id: "temperature", title: "온도에 따른 확률 분포의 변화" },
      { id: "top-k", title: "Top-k로 후보 수 고정하기", subsections: [{ id: "paper-top-k-sampling", title: "Fan 외 top-k sampling 논문의 문제와 기여" }] },
      { id: "top-p", title: "Top-p로 누적 확률에 맞춰 고르기", subsections: [{ id: "paper-nucleus-sampling", title: "Holtzman 외 nucleus sampling 논문의 문제와 기여" }] },
      { id: "test-time-compute", title: "추론 연산량과 답의 품질", subsections: [{ id: "paper-test-time-compute-scaling", title: "Snell 외 test-time compute scaling 논문의 문제와 기여" }] },
    ],
    component: () => import("@/pages/articles/ai/llm-sampling-strategies"),
  },
  {
    slug: "multi-head-latent-attention-mechanics",
    title: "MLA 는 latent 로 압축한 KV 를 흡수한 weight 로 곧장 소비한다",
    subcategory: "ai-llm-theory",
    sections: [
      {
        id: "problem",
        title: "잠재 벡터로 계산하는 MLA",
        subsections: [{ id: "paper-deepseek-v2", title: "DeepSeek-V2 논문의 MLA 제안" }],
      },
      { id: "kv-projection", title: "투영과 저차원 KV 압축" },
      { id: "decoupled-rope", title: "RoPE와 압축 경로의 분리" },
      { id: "content-position", title: "내용과 위치로 나뉜 어텐션 점수" },
      {
        id: "weight-absorption",
        title: "결합법칙으로 차원을 늘리는 투영 행렬을 다른 가중치에 합친다",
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
    title: "Fast weight memory 는 delta rule 로 쓰고 chunkwise scan 으로 병렬화한다",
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
    "title": "6 · 빠른 가중치(Fast weight)는 문맥마다 바뀌는 기억 행렬이다"
  },
  {
    "id": "mechanism",
    "title": "7 · 의존성을 작은 삼각 연립방정식으로 묶는다"
  },
  {
    "id": "source",
    "title": "8 · 공식 커널은 기존에 읽은 값을 빼고 새 목표를 쓴다"
  },
  {
    "id": "comparison",
    "title": "9 · GDN2는 지울 성분과 쓸 성분을 다른 축에서 조절한다"
  },
  {
    "id": "limits",
    "title": "10 · 같은 키의 값을 고치면서 다른 기억도 보존하려면?"
  }
  ],
    component: () => import("@/pages/articles/ai/fast-weight-memory-and-chunkwise-recurrence"),
  },
  {
    slug: "linear-attention-and-state-space-models",
    title: "Linear attention과 SSM은 고정 크기 state로 attention의 KV 성장을 없앤다",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "problem", title: "어텐션과 선형 어텐션, SSM의 공통 역할" },
      {
        id: "kernel-trick",
        title: "커널 특징 사상과 φ(K)ᵀV의 계산 순서",
        subsections: [{ id: "paper-linear-attention", title: "Transformers are RNNs 논문의 문제와 기여" }],
      },
      { id: "recurrent-state", title: "순환 상태와 선형 시간 계산" },
      {
        id: "ssm",
        title: "상태 공간 모델과 Mamba의 선택 방식",
        subsections: [
          { id: "paper-s4", title: "S4 논문의 문제와 기여" },
          { id: "paper-mamba", title: "Mamba 논문의 문제와 기여" },
          { id: "paper-mamba2-ssd", title: "Mamba-2/SSD 논문의 문제와 기여" },
        ],
      },
      { id: "tradeoff", title: "고정된 용량에서 기록 압축과 정보 검색" },
      {
        id: "hybrid",
        title: "혼합 구조에서 어텐션 층이 차지하는 비율",
        subsections: [{ id: "paper-jamba", title: "Jamba 논문의 문제와 기여" }],
      },
    ],
    component: () => import("@/pages/articles/ai/linear-attention-and-state-space-models"),
  },
  {
    slug: "differential-attention",
    title: "Differential attention: 두 attention map 의 차로 noise 를 지운다",
    subcategory: "ai-llm-theory",
    sections: [
      {
        id: "problem",
        title: "무관한 문맥에 퍼지는 어텐션 점수",
        subsections: [{ id: "paper-differential-transformer", title: "Differential Transformer 논문의 문제와 기여" }],
      },
      { id: "paired-maps", title: "신호와 잡음을 나타내는 두 분포" },
      { id: "mechanism", title: "두 분포의 차 A1−λA2와 헤드 수 계산" },
      { id: "properties", title: "어텐션의 선택성과 견고성 측정" },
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
        title: "잔차 경로가 하나일 때",
        subsections: [
          { id: "paper-hyper-connections", title: "Hyper-Connections 논문의 문제와 기여" },
          { id: "paper-pre-ln", title: "Pre-LN 논문의 gradient 증명" },
        ],
      },
      { id: "streams", title: "은닉 벡터 n개와 확장률" },
      { id: "mixing", title: "신호를 읽고 쓰고 섞는 세 행렬" },
      {
        id: "stability",
        title: "이중 확률 행렬과 mHC의 싱크혼 투영",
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
    title: "Attention은 어디를 볼지 window·sparse·hybrid로 미리 정해 비용을 줄인다",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "problem", title: "질의와 키의 쌍을 가리는 마스크" },
      {
        id: "window",
        title: "슬라이딩 윈도 어텐션과 순환 버퍼 캐시",
        subsections: [{ id: "paper-mistral", title: "Mistral 7B 논문의 SWA 와 rolling buffer" }],
      },
      {
        id: "sparse-global",
        title: "Longformer와 BigBird의 전역 토큰과 희소 어텐션",
        subsections: [
          { id: "paper-longformer", title: "Longformer 논문의 local+global 조합" },
          { id: "paper-bigbird", title: "BigBird 논문의 표현력 증명" },
        ],
      },
      {
        id: "hybrid",
        title: "Gemma가 층별로 어텐션을 섞는 방법",
        subsections: [
          { id: "paper-gemma2", title: "Gemma 2 논문의 1:1 local/global" },
          { id: "paper-gemma3", title: "Gemma 3 논문의 5:1 비율과 KV 절감" },
        ],
      },
      {
        id: "boundary",
        title: "고정 패턴과 학습한 선택 규칙",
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
      { id: "cost", title: "6. 읽는 양을 바이트로 세면 0.2%가 아니라 4배 남짓" },
      { id: "compress", title: "7. 먼저 묶고 나중에 고른다: 4칸을 1개로, 128칸을 1개로" },
      { id: "share", title: "8. 인덱서도 아낀다: 이웃한 층의 선택은 비슷하다" },
      { id: "claims", title: "9. 공급자가 내놓은 숫자는 어떤 조건에서 나왔나" },
      { id: "limits", title: "10. 어디서 깨지나" },
      { id: "sources", title: "11. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "12. 조건을 바꾸면 결과가 어떻게 될까" },
    ],
    component: () => import("@/pages/articles/ai/learned-sparse-attention"),
  },
  {
    slug: "moe-routing-and-load-balancing",
    title: "Load balancing loss는 쏠림을 어떻게 벌점으로 바꿀까",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "problem", title: "라우터의 선택이 한쪽으로 쏠리는 과정" },
      { id: "loss", title: "배정 비율과 평균 확률의 곱 f_i·P_i" },
      { id: "bias", title: "보조 손실 없이 편향으로 부하 조정하기" },
      { id: "collapse", title: "전문가 붕괴와 토큰 탈락" },
      { id: "sparsity", title: "전체 대비 활성 매개변수 비율" },
      {
        id: "evidence",
        title: "방법별 근거 논문 다섯 편",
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
      { id: "generation-sources", title: "교사 모델과 자체 생성, Self-Instruct와 Evol-Instruct" },
      { id: "verifier-filtering", title: "Best-of-N과 후보를 거르는 기준" },
      { id: "difficulty-curriculum", title: "난이도 추정과 학습 순서" },
      { id: "trajectory-mining", title: "실패 사례와 성공 과정 수집" },
      { id: "flywheel-loop", title: "학습 자료를 갱신하는 순환 과정" },
      {
        id: "paper-scope",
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
      { id: "problem", title: "유사도 0.97인 질문에 저장한 답을 다시 쓰는 이유" },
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
      { id: "token-reservation", title: "최대 토큰 수를 예약하고 실제 사용량으로 정산하기" },
      { id: "load-shedding-and-admission", title: "Load shedding·admission policy" },
      { id: "graceful-degradation-and-failover", title: "HA·fault tolerance·failover·graceful degradation·reliability" },
    ],
    component: () => import("@/pages/articles/ai/rate-limiting-and-reliability-patterns"),
  },
  {
    slug: "llm-dataset-engineering-and-cleaning",
    title: "데이터셋 엔지니어링은 필터링·dedup·mixture로 학습 데이터 품질을 만든다",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "problem", title: "LLM 데이터셋은 왜 원본 그대로 쓰지 못하는가" },
      { id: "pipeline", title: "자료의 출처와 수집 과정" },
      { id: "quality", title: "문서 품질과 표기 통일" },
      { id: "dedup-contamination", title: "중복 제거와 평가 문항 유입 검사" },
      { id: "annotation", title: "사람과 모델이 라벨을 붙이는 방법" },
      { id: "mixture", title: "자료의 구성 비율과 학습 순서" },
      {
        id: "paper-scope",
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
    title: "Policy Gradient는 Return의 Credit을 Action 확률 변화로 바꾼다",
    subcategory: "ai-llm-theory",
    sections: [
      { id: "problem", title: "누적 보상과 정책 기울기, 행동별 기여도" },
      { id: "return", title: "할인율을 적용한 누적 보상" },
      { id: "on-vs-off-policy", title: "온폴리시와 오프폴리시의 표본 효율" },
      {
        id: "policy-gradient",
        title: "정책 기울기 정리와 REINFORCE",
        subsections: [{ id: "paper-policy-gradient", title: "Sutton et al. 1999 논문의 문제와 기여" }],
      },
      {
        id: "credit-assignment",
        title: "긴 행동 기록에서 기여도를 가리는 어려움",
        subsections: [{ id: "paper-rl-textbook", title: "Sutton & Barto 교과서의 정식화" }],
      },
    ],
    component: () => import("@/pages/articles/ai/rl-foundations-for-llm-post-training"),
  },
  {
    slug: "reward-design-for-verifiable-rl",
    title: "Reward는 검증 가능성과 밀도로 설계되며 잘못 설계하면 hacking을 부른다",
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
    "title": "9 · 중간 단계를 확인하는 규칙과 학습한 판정 모델은 무엇을 알려 줄까?"
  },
  {
    "id": "limits",
    "title": "10 · 좋은 점수가 실제 성공을 뜻하는지 계속 검증한다"
  }
  ],
    component: () => import("@/pages/articles/ai/reward-design-for-verifiable-rl"),
  },
];
