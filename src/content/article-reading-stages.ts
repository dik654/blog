/**
 * 서랍(소분류) 안의 단계와 깊이 원장입니다.
 *
 * 평평한 읽기 순서(`SUBCATEGORY_ARTICLE_CURRICULA`)는 이 파일의 단계를 위에서
 * 아래로 이어 붙여 만듭니다. 그래서 순서를 바꾸려면 이 파일만 고칩니다.
 *
 * 규칙(검사는 `npm run audit:order`):
 * - 실무 먼저: 첫 단계는 실제로 하는 일(띄우기·측정·진단·용량 판단·장비 구성)입니다.
 *   내부 동작은 그 뒤에 "왜 그렇게 되는가"로 옵니다. 실무 글이 없는 서랍은
 *   `practiceEntry.status`를 "none"으로 두고 어떤 장면에서 들어오는지 링크로 적습니다.
 * - 깊이: 뼈대(backbone)는 서랍당 10편 이하이고 뼈대만 읽어도 흐름이 닫혀야 합니다.
 *   가지(branch)는 뼈대 뒤에 골라 읽고, 사례·참조(reference)는 특정 제품·모델·시험용입니다.
 * - 뼈대 글이 요구하는 서랍 안 선행 개념은 앞선 뼈대 글이 소유해야 합니다. 닫히지
 *   않는 연결은 `BACKBONE_OPEN_PREREQUISITES`에 이유와 함께 적어야 감사가 통과합니다.
 */

export type ArticleDepth = "backbone" | "branch" | "reference";

export type DrawerStageKind = "practice" | "why" | "cases";

export const ARTICLE_DEPTH_LABELS: Record<ArticleDepth, string> = {
  backbone: "뼈대",
  branch: "가지",
  reference: "사례·참조",
};

export const DRAWER_STAGE_KIND_LABELS: Record<DrawerStageKind, string> = {
  practice: "실무 장면",
  why: "왜 그렇게 되나",
  cases: "사례·참조",
};

export interface DrawerStageArticle {
  slug: string;
  depth: ArticleDepth;
  /** 뼈대로 고른 근거 한 줄. 뼈대 글에는 반드시 적습니다. */
  reason?: string;
  /** 실무 진입 글이 요구하는 개념만 얻으려고 실무 단계 앞에 둔 글입니다. */
  neededOnly?: boolean;
}

export interface DrawerStage {
  id: string;
  kind: DrawerStageKind;
  title: string;
  /** 이 단계가 답하는 질문 한 줄. 물음표로 끝납니다. */
  question: string;
  articles: readonly DrawerStageArticle[];
}

export interface DrawerEntryLink {
  /** route key의 앞 조각(예: ai, gpu). 공개 주소는 화면에서 만듭니다. */
  category: string;
  slug: string;
  label: string;
}

export interface DrawerPracticeEntry {
  /** 이 서랍 안에 실무 진입 글이 충분한지에 대한 편집 판단입니다. */
  status: "sufficient" | "partial" | "none";
  /** 어떤 실무 장면에서 이 서랍으로 들어오는지 한두 문장. */
  note: string;
  /** 그 장면을 다루는 다른 서랍의 글. status가 none이면 하나 이상 필요합니다. */
  links?: readonly DrawerEntryLink[];
}

export interface DrawerHierarchy {
  practiceEntry: DrawerPracticeEntry;
  stages: readonly DrawerStage[];
}

const backbone = (slug: string, reason: string): DrawerStageArticle => ({
  slug,
  depth: "backbone",
  reason,
});
const branch = (slug: string): DrawerStageArticle => ({ slug, depth: "branch" });
const reference = (slug: string): DrawerStageArticle => ({
  slug,
  depth: "reference",
});

export const SUBCATEGORY_READING_STAGES: Readonly<
  Record<string, DrawerHierarchy>
> = {
  "ai-llm-serving": {
    practiceEntry: {
      status: "sufficient",
      note: "모델 서버를 띄워 요청을 보내고, 지연을 재고, 메모리와 동시 요청 수를 계산하는 글이 첫 단계에 있습니다. 운영 글은 내부 동작 단계 뒤에 모았습니다.",
    },
    stages: [
      {
        id: "run-measure-size",
        kind: "practice",
        title: "띄우고, 재고, 판단한다",
        question:
          "서버를 띄워 요청을 보내면 무엇을 보게 되고, 느리거나 모자랄 때 어디를 보나?",
        articles: [
          {
            ...backbone(
              "kv-cache-fundamentals",
              "서버 글이 요구하는 개념 하나(생성 중에 남기는 K·V 기록)의 정본이라 맨 앞에 필요한 만큼만 둡니다.",
            ),
            neededOnly: true,
          },
          backbone(
            "vllm-serving",
            "띄운다: 실행 한 번마다 요청을 고르고 token 수·요청 수·KV 공간을 검사하는 서버 전체 동작입니다.",
          ),
          backbone(
            "serving-latency-metrics-and-slo",
            "잰다: 첫 토큰 시간과 토큰 간격을 분포와 percentile로 읽는 법입니다.",
          ),
          backbone(
            "model-vram-budgeting",
            "메모리가 모자랄 때 가중치·KV·작업 공간을 나눠 계산하는 출발점입니다.",
          ),
          backbone(
            "llm-serving-capacity",
            "KV pool 크기를 동시 요청 수로 바꾸고 시작 로그로 검산합니다.",
          ),
          backbone(
            "inference-optimization-layers",
            "병목을 찾는다: 한 요청의 시간표에서 줄인 칸과 남은 칸을 가릅니다.",
          ),
        ],
      },
      {
        id: "inside-one-step",
        kind: "why",
        title: "한 스텝 안에서 일어나는 일",
        question:
          "한 번 실행에 누구를 얼마나 태우길래 첫 토큰 시간과 처리량이 그렇게 나오나?",
        articles: [
          backbone(
            "llm-token-big-picture",
            "실무 장면의 숫자가 왜 그렇게 나오는지를 한 장으로 잇는 지도입니다.",
          ),
          backbone(
            "vllm-scheduler",
            "설정 손잡이(token budget, chunked prefill, 선점)가 한 스텝에서 하는 일입니다.",
          ),
          branch("continuous-batching-step-anatomy"),
          branch("prefill-decode-phase-dynamics"),
          branch("vllm-spec-decode"),
          branch("speculative-decoding-variants"),
          branch("speculation-length-adaptation"),
        ],
      },
      {
        id: "kv-memory",
        kind: "why",
        title: "KV 기록이 놓이는 자리",
        question: "KV 기록은 어디에 놓이고, 모자라면 누가 밀려나나?",
        articles: [
          backbone(
            "vllm-paged-attention",
            "용량 계산의 단위인 KV block이 실제로 놓이고 재사용되는 방식입니다.",
          ),
          branch("serving-memory-admission-and-preemption"),
          branch("prefix-caching-radix-attention"),
          branch("hybrid-kv-cache-allocation"),
          branch("kv-cache-tiering-offload-vs-recompute"),
          branch("sliding-window-kv-and-attention-sinks"),
          branch("kv-cache-quantization"),
          branch("multimodal-serving-pipeline"),
          branch("multi-adapter-serving"),
        ],
      },
      {
        id: "kernel-runtime",
        kind: "why",
        title: "제출 방식과 kernel",
        question: "같은 계산인데 왜 제출 방식과 kernel에 따라 시간이 달라지나?",
        articles: [
          branch("launch-overhead-and-cpu-gpu-synchronization"),
          branch("cuda-graph-capture"),
          branch("inference-runtime-anatomy"),
          branch("flash-attention-io-aware-kernel"),
          branch("attention-kernel-anatomy-and-backends"),
        ],
      },
      {
        id: "split-across-gpus",
        kind: "why",
        title: "여러 GPU로 나눈다",
        question:
          "모델이 한 장에 안 들어가거나 느릴 때 무엇을 나누고, 나누면 무엇이 오가나?",
        articles: [
          branch("tensor-and-pipeline-parallel-inference"),
          branch("expert-parallelism-moe-systems"),
          branch("parallelism-strategy-and-placement"),
          branch("mla-kv-replication-and-decode-context-parallel"),
          branch("serving-architecture-matrix"),
        ],
      },
      {
        id: "operate",
        kind: "practice",
        title: "운영한다: 부하 시험·비용·라우팅·장애",
        question:
          "약속한 지연을 지키며 몇 대로 얼마에 돌리고, 포화나 장애가 오면 어디서 멈추나?",
        articles: [
          backbone(
            "llm-serving-ops",
            "고치거나 키운다: SLO를 먼저 정하고 gateway·GPU fleet·관측으로 지킵니다.",
          ),
          branch("serving-benchmark-methodology"),
          branch("inference-cost-and-capacity-planning"),
          branch("disaggregated-prefill-decode-serving"),
          branch("region-agnostic-inference-routing"),
          branch("inference-failure-absorption"),
          branch("own-vs-rent-inference-capacity"),
          branch("batch-inference-lane-and-shared-pool"),
          branch("model-sleep-wake-and-load-time"),
          branch("agent-serving-slo-and-capacity"),
          branch("onprem-k8s-inference-platform"),
          branch("inference-stack-standard-levels"),
        ],
      },
      {
        id: "engines-and-models",
        kind: "cases",
        title: "다른 엔진과 특정 모델",
        question: "다른 엔진이나 특정 모델에서는 같은 결정이 어떻게 달라지나?",
        articles: [
          reference("sglang-runtime-anatomy"),
          reference("llama-cpp-local-inference"),
          reference("on-device-llm-constraints"),
          reference("tensorrt-llm-kv-cache-and-kernels"),
          reference("inference-engine-design-axes"),
          reference("qwen36-hybrid-architecture"),
          reference("qwen36-hybrid-runtime"),
          reference("qwen38-flash-next-architecture"),
          reference("qwen36-long-context-deployment"),
          reference("moe-decode-kernel-roofline"),
          reference("realtime-world-model-serving"),
        ],
      },
    ],
  },
  "ai-llm-theory": {
    practiceEntry: {
      status: "partial",
      note: "생성 설정과 미세조정의 기본은 첫 단계에 있습니다. 학습을 실제로 돌리고 배포하는 절차는 실전 서랍의 글이 맡습니다.",
      links: [
        { category: "ai", slug: "lora-finetuning", label: "LoRA 미세조정" },
        {
          category: "ai",
          slug: "lora-training-and-release",
          label: "LoRA 학습과 배포",
        },
        {
          category: "ai",
          slug: "model-vram-budgeting",
          label: "모델 VRAM 계산",
        },
      ],
    },
    stages: [
      {
        id: "configure-and-adapt",
        kind: "practice",
        title: "출력을 설정하고 모델을 내 데이터에 맞춘다",
        question:
          "temperature와 top-p를 바꾸면 무엇이 달라지고, 내 데이터로 맞추려면 무엇부터 정하나?",
        articles: [
          backbone(
            "llm-sampling-strategies",
            "매일 만지는 생성 설정이 분포를 어떻게 바꾸고 자르는지입니다.",
          ),
          backbone(
            "llm-training-stages",
            "사전학습부터 사후학습까지 어느 단계를 손댈지 고르는 지도입니다.",
          ),
          backbone(
            "supervised-fine-tuning",
            "내 데이터에 맞추는 기본 손실과 그 결과를 읽는 법입니다.",
          ),
          branch("llm-dataset-engineering-and-cleaning"),
          branch("synthetic-data-and-data-flywheel"),
        ],
      },
      {
        id: "feedback-to-signal",
        kind: "why",
        title: "평가를 학습 신호로 바꾸기",
        question: "사람이나 검증기의 평가는 어떻게 모델을 고치는 신호가 되나?",
        articles: [
          backbone(
            "rlhf",
            "피드백을 보상 모델로 압축해 온라인으로 갱신하는 기준 경로입니다.",
          ),
          branch("rl-foundations-for-llm-post-training"),
          branch("reward-design-for-verifiable-rl"),
          backbone(
            "dpo",
            "선호 쌍을 손실로 바로 쓰는 오프라인 기준 경로입니다.",
          ),
          branch("orpo"),
          branch("kto"),
          branch("constitutional-ai"),
        ],
      },
      {
        id: "constrained-output",
        kind: "why",
        title: "출력 형식을 강제하기",
        question:
          "JSON이나 코드 형식을 어기지 않게 하려면 다음 토큰을 어떻게 막나?",
        articles: [
          branch("grammar-constrained-generation"),
          branch("cfg-pushdown-automata"),
          branch("grammar-tokenizer-decoding"),
          branch("incremental-parsing-tree-sitter"),
          branch("structured-generation-serving"),
        ],
      },
      {
        id: "attention-variants",
        kind: "why",
        title: "어텐션·위치·잔차 변형",
        question:
          "모델 카드의 window·linear·MLA·긴 문맥 표기는 기본 어텐션에서 무엇을 바꾼 것인가?",
        articles: [
          backbone(
            "linear-attention-and-state-space-models",
            "문맥 길이와 무관한 고정 크기 state: 하이브리드 모델 카드를 읽는 전제입니다.",
          ),
          branch("fast-weight-memory-and-chunkwise-recurrence"),
          branch("sparse-windowed-attention-patterns"),
          branch("learned-sparse-attention"),
          branch("differential-attention"),
          branch("yarn-rope-extension"),
          branch("multi-head-latent-attention-mechanics"),
          branch("hyper-connections-residual-streams"),
        ],
      },
      {
        id: "experts-and-features",
        kind: "why",
        title: "전문가 나누기, 작은 모델, 생각 예산",
        question:
          "파라미터 수와 실제 계산량이 왜 다르고, 같은 문제를 작은 모델이나 생각 토큰으로 풀 때 비용은 어떻게 갈리나?",
        articles: [
          backbone(
            "mixture-of-experts",
            "총 파라미터와 토큰당 계산의 분리: VRAM과 병렬화 판단의 전제입니다.",
          ),
          branch("moe-routing-and-load-balancing"),
          branch("sparse-autoencoder"),
          branch("llm-efficiency-map"),
          backbone(
            "thinking-tokens-and-effort",
            "생각 토큰과 노력 설정이 응답 시간과 청구서를 어떻게 바꾸는지입니다.",
          ),
          branch("cost-per-solved-task"),
          branch("small-language-model-design"),
          branch("total-vs-active-parameters"),
          branch("looped-depth-and-recursive-models"),
          branch("capability-price-and-benchmark-saturation"),
        ],
      },
      {
        id: "model-architectures",
        kind: "cases",
        title: "특정 모델 구조",
        question: "공개된 모델 하나는 위 부품을 어떻게 조합했나?",
        articles: [
          reference("motif-3-architecture"),
          reference("kimi-k3-architecture"),
          reference("kimi-k3-sequence-mixer"),
          reference("kimi-k3-depth-routing"),
          reference("kimi-k3-latent-moe"),
        ],
      },
    ],
  },
  "ai-nlp": {
    practiceEntry: {
      status: "none",
      note: "이 서랍에는 실무 글이 없습니다. 토큰 수와 문맥 한도를 세다가, 또는 서빙 글의 Q·K·V와 층이 막혀서 들어오게 됩니다.",
      links: [
        {
          category: "ai",
          slug: "llm-token-big-picture",
          label: "토큰 하나가 나오기까지",
        },
        { category: "ai", slug: "vllm-serving", label: "vLLM 입문" },
        {
          category: "ai",
          slug: "kv-cache-fundamentals",
          label: "KV Cache 기초",
        },
      ],
    },
    stages: [
      {
        id: "text-to-numbers",
        kind: "why",
        title: "글자를 숫자로",
        question:
          "토큰 수와 문맥 한도를 셀 때 그 토큰은 어떻게 만들어지나?",
        articles: [
          backbone(
            "tokenizer",
            "모든 토큰 수 계산의 입력 계약입니다.",
          ),
          branch("distributional-semantics"),
        ],
      },
      {
        id: "recurrent-memory",
        kind: "why",
        title: "순서를 기억하는 순환 모델",
        question: "고정 크기 상태 하나로 긴 문장을 기억하면 무엇이 무너지나?",
        articles: [
          backbone("rnn", "고정 크기 state로 과거를 압축하는 기준 모델입니다."),
          branch("rnn-language-model"),
          backbone(
            "bptt",
            "긴 의존이 왜 학습되지 않는지를 gradient 경로로 보여 줍니다.",
          ),
          backbone("lstm", "gate로 기억을 보존하는 해법의 기준입니다."),
          branch("gru"),
        ],
      },
      {
        id: "attention-and-transformer",
        kind: "why",
        title: "번역 문제에서 어텐션과 Transformer로",
        question: "서빙 글이 말하는 Q·K·V와 층은 어떤 문제를 풀려고 나왔나?",
        articles: [
          backbone(
            "seq2seq",
            "문장 전체를 state 하나로 넘길 때 생기는 병목입니다.",
          ),
          backbone(
            "attention-theory",
            "Q로 K를 채점해 V를 섞는 가중합의 정의입니다.",
          ),
          backbone(
            "transformer-architecture",
            "서빙·이론 서랍 전체가 기준으로 삼는 블록입니다.",
          ),
        ],
      },
      {
        id: "bert-encoder",
        kind: "why",
        title: "양방향 encoder BERT",
        question: "임베딩과 분류에 쓰는 encoder는 생성 모델과 무엇이 다른가?",
        articles: [
          backbone("bert", "양쪽을 다 읽는 encoder 계열의 기준입니다."),
          branch("bert-input-packing"),
          branch("bert-mlm-corruption"),
          branch("bert-pretraining-objectives"),
          branch("bert-task-heads"),
        ],
      },
    ],
  },
  "gpu-fundamentals": {
    practiceEntry: {
      status: "partial",
      note: "kernel 하나를 띄워 시간을 재는 글은 있지만, 서빙 중인 GPU가 느리다는 증상에서 출발하는 진단 글은 없습니다. 아래 장면에서 이 서랍으로 들어오게 됩니다.",
      links: [
        {
          category: "ai",
          slug: "launch-overhead-and-cpu-gpu-synchronization",
          label: "CPU 제출과 GPU 대기",
        },
        {
          category: "ai",
          slug: "model-vram-budgeting",
          label: "모델 VRAM 계산",
        },
        {
          category: "ai",
          slug: "moe-decode-kernel-roofline",
          label: "decode 최적화 사례",
        },
      ],
    },
    stages: [
      {
        id: "launch-and-time",
        kind: "practice",
        title: "kernel을 띄우고 시간을 잰다",
        question:
          "kernel 하나를 띄우고 시간을 재면 무엇을 보게 되고, 느릴 때 profiler의 어디를 보나?",
        articles: [
          backbone(
            "cuda-basics",
            "띄운다: host가 kernel을 보내고 결과를 받는 전체 경로와 잴 시간의 경계입니다.",
          ),
          backbone(
            "cuda-perf-analysis",
            "잰다: 완료 경계를 고정하고 timeline과 profiler로 병목 가설을 좁힙니다.",
          ),
        ],
      },
      {
        id: "execution-units",
        kind: "why",
        title: "실행 단위와 배치",
        question: "내가 쓴 thread와 block은 칩 안에서 어떻게 묶여 실행되나?",
        articles: [
          backbone(
            "cuda-thread-hierarchy",
            "grid·block·warp와 번호 계산: 뒤 글 대부분의 선행입니다.",
          ),
          backbone(
            "cuda-shared-memory",
            "block 안에서 값을 나눠 쓰는 공간과 주소 모으기입니다.",
          ),
          backbone(
            "gpu-architecture",
            "block이 SM에 놓이고 warp가 기다림을 가리는 구조입니다.",
          ),
          branch("amd-gpu-execution-and-hip"),
        ],
      },
      {
        id: "memory-issue-sync",
        kind: "why",
        title: "메모리·명령 발행·동기화",
        question: "사용률이 높은데 왜 느리고, 기다림은 어디서 생기나?",
        articles: [
          backbone(
            "sm-warp-scheduling-and-issue",
            "배치된 warp 수와 지금 명령을 낼 수 있는 수가 다른 이유입니다.",
          ),
          backbone(
            "gpu-memory-hierarchy-and-roofline",
            "저장 계층과 네 가지 상한으로 병목을 분류합니다.",
          ),
          backbone(
            "hbm-stack-and-memory-requests",
            "코드의 메모리 요청이 실제 저장 칩까지 가는 길입니다.",
          ),
          backbone(
            "cuda-sync-streams",
            "겹쳐 실행하기와 기다림: 서빙의 제출·CUDA Graph 글이 요구합니다.",
          ),
          branch("cuda-register-pressure"),
          branch("gpu-arch-hopper"),
        ],
      },
      {
        id: "deep-diagnosis",
        kind: "practice",
        title: "profiler와 컴파일 결과를 깊이 읽는다",
        question: "stall reason과 생성된 명령을 보고 원인을 어떻게 좁히나?",
        articles: [
          branch("warp-stall-reasons-and-issue-utilization"),
          branch("cuda-compilation-and-isa-analysis"),
        ],
      },
      {
        id: "gemm-and-tools",
        kind: "why",
        title: "행렬곱과 kernel 작성 도구",
        question: "tile과 pipeline을 직접 짜거나 도구에 맡길 때 무엇을 정하나?",
        articles: [
          branch("cuda-matrix-multiply"),
          branch("cutlass-gemm-hierarchy-and-cute-layouts"),
          branch("cutlass-collectives-and-tile-schedulers"),
          branch("warp-specialization-and-async-pipelines"),
          branch("cuda-kernel-fusion"),
          branch("gpu-data-movement-optimization"),
          branch("triton-kernel-programming-and-compiler"),
        ],
      },
      {
        id: "long-lived-kernels",
        kind: "cases",
        title: "오래 사는 kernel과 응용",
        question:
          "kernel 경계를 지우면 무엇을 얻고 잃으며, 실제 계산에는 어떻게 쓰이나?",
        articles: [
          branch("cuda-persistent-kernels"),
          branch("megakernel-design-tradeoffs"),
          reference("cfd-finite-volume-gpu"),
        ],
      },
    ],
  },
  "hw-infra": {
    practiceEntry: {
      status: "partial",
      note: "장비 반입과 전력·냉각 확인은 첫 단계에 있습니다. 링크가 올라오지 않거나 collective가 느릴 때의 진단 글은 아직 없고, 구축과 운영 장면은 이웃 서랍이 맡습니다.",
      links: [
        {
          category: "gpu",
          slug: "ai-infrastructure-b300-128-blueprint",
          label: "128 GPU 설계",
        },
        {
          category: "gpu",
          slug: "dc-power-intake-path",
          label: "전원이 들어오는 경로",
        },
        {
          category: "ai",
          slug: "tensor-and-pipeline-parallel-inference",
          label: "병렬 추론의 통신",
        },
      ],
    },
    stages: [
      {
        id: "before-delivery",
        kind: "practice",
        title: "장비를 들이기 전에 확인한다",
        question: "이 서버를 실제 공간에 놓으려면 바닥·전기·열이 감당하나?",
        articles: [
          backbone(
            "datacenter-site-readiness",
            "바꾸기 어려운 현장 제약부터 확인하는 순서입니다.",
          ),
          backbone(
            "hw-power-cooling",
            "입력 전력과 열 제거를 같은 부하로 계산합니다.",
          ),
        ],
      },
      {
        id: "inside-server",
        kind: "why",
        title: "서버 안의 길",
        question:
          "같은 서버의 GPU끼리, GPU와 NIC 사이 데이터는 어떤 선로를 지나나?",
        articles: [
          backbone(
            "gpu-interconnects",
            "PCIe와 NVLink 경로에서 가장 좁고 함께 쓰는 구간을 찾습니다.",
          ),
          reference("consumer-gpu-moe-communication-gap"),
        ],
      },
      {
        id: "between-servers",
        kind: "why",
        title: "서버 사이의 길",
        question: "서버를 넘어갈 때 누가 복사하고, 느릴 때 무엇으로 재나?",
        articles: [
          backbone(
            "hw-network",
            "workload에서 시작해 실제 goodput과 fabric을 정합니다.",
          ),
          backbone(
            "rdma-roce",
            "host가 준비하고 NIC가 직접 옮기는 분업입니다.",
          ),
          backbone(
            "roce-congestion-host-vs-switch",
            "넘칠 때 스위치가 멈추게 할지 서버가 덜 보낼지를 가릅니다.",
          ),
          backbone(
            "gpu-collective-network",
            "느릴 때 재는 도구: rank·fabric과 NCCL 측정값 읽기입니다.",
          ),
          reference("rdma-congestion-signals"),
          reference("ai-fabric-ecmp-skew-and-placement"),
          reference("ethernet-ai-fabric-cases"),
          reference("b300-switchless-network"),
        ],
      },
    ],
  },
  "cloud-netops": {
    practiceEntry: {
      status: "sufficient",
      note: "스위치에 서버를 꽂고 주소를 넣는 장면에서 시작해, 방화벽·부하 분산 설정, 서버 입고, 여러 대 자동화, 감시와 고장 좁히기까지 모두 실제로 하는 일과 그때 보는 출력으로 씁니다. 큰 그림은 네트워크·서버 운영 지도에 있습니다.",
    },
    stages: [
      {
        id: "connect-address-route",
        kind: "practice",
        title: "꽂고, 나누고, 길을 정한다",
        question: "서버를 스위치에 꽂고 주소를 넣었는데 일부만 닿을 때 어느 층부터 확인하나?",
        articles: [
          backbone(
            "l2-switching-vlan-stp-lacp",
            "연결한다: 같은 망 안에서 프레임이 가는 길과 VLAN·루프·링크 묶음을 먼저 세웁니다.",
          ),
          backbone(
            "ip-addressing-arp-routing-basics",
            "나눈다·길을 정한다: 서브넷 계산과 ARP, 경로표에서 길 하나를 고르는 순서입니다.",
          ),
        ],
      },
      {
        id: "filter-balance",
        kind: "practice",
        title: "막고, 열고, 나눠 준다",
        question: "포트를 열었다는데 연결이 안 되거나 서버 여러 대를 주소 하나로 받을 때 무엇을 보나?",
        articles: [
          backbone(
            "firewall-policy-nat-ha",
            "막고 연다: 정책 순서·연결 기억·주소 변환·이중화를 실제 판정 순서로 읽습니다.",
          ),
          branch("l4-l7-load-balancing"),
          branch("software-l4-balancer-internals"),
        ],
      },
      {
        id: "servers-at-scale",
        kind: "practice",
        title: "서버를 올리고 여러 대를 다룬다",
        question: "새 서버를 서비스에 넣고 같은 작업을 수십 대에 돌릴 때 어디서 사고가 나나?",
        articles: [
          backbone(
            "server-bringup-raid-lvm",
            "서버를 올린다: 원격 관리·RAID·LVM·첫 보안 설정의 순서와 그 이유입니다.",
          ),
          branch("ops-automation-partial-failure"),
        ],
      },
      {
        id: "watch-isolate",
        kind: "practice",
        title: "지켜보고 고장을 좁힌다",
        question: "평소 무엇을 지켜보고, '안 된다'는 연락이 오면 어떤 순서로 원인을 좁히나?",
        articles: [
          backbone(
            "network-device-monitoring-snmp-syslog",
            "잰다: 장비 상태를 주기적으로 묻고 이벤트를 모아 선을 넘으면 부르는 법입니다.",
          ),
          backbone(
            "network-fault-isolation",
            "찾고 고친다: 범위부터 정하고 아래층에서 위층으로 한 칸씩 올라가는 순서입니다.",
          ),
          branch("dc-network-equipment-field-guide"),
          branch("optics-cabling-field-guide"),
        ],
      },
    ],
  },
  "hw-ai-cluster": {
    practiceEntry: {
      status: "sufficient",
      note: "제안 하나를 설계에서 검수까지 닫는 실무 글로 이루어진 서랍입니다.",
    },
    stages: [
      {
        id: "requirements-to-bom",
        kind: "practice",
        title: "요구사항을 장비 목록으로 바꾼다",
        question: "GPU 128장 제안을 받으면 무엇부터 고정하나?",
        articles: [
          backbone(
            "ai-infrastructure-b300-128-blueprint",
            "요구사항을 연산·네트워크·스토리지·시설 수량으로 바꾸는 설계 원장입니다.",
          ),
          backbone(
            "ai-cluster-software-compatibility",
            "OS부터 driver·라이브러리까지 버전 조합을 한 줄로 고정합니다.",
          ),
        ],
      },
      {
        id: "scheduler-storage-node",
        kind: "practice",
        title: "스케줄러·스토리지·노드를 고른다",
        question: "작업을 누구에게 맡기고 데이터는 어디에 두며 노드는 어떻게 짜나?",
        articles: [
          backbone(
            "kubernetes-vs-slurm-gpu-scheduling",
            "batch와 service의 요구로 스케줄러를 고릅니다.",
          ),
          backbone(
            "ai-cluster-storage-io",
            "I/O 한 번의 경로에서 용량과 복구까지 정합니다.",
          ),
          branch("gpu-fragmentation-bin-packing-and-scale-in"),
          branch("multi-cluster-gpu-queues"),
          reference("pcie-blackwell-moe-node-build"),
        ],
      },
      {
        id: "node-failures",
        kind: "practice",
        title: "운영 중 GPU가 죽을 때",
        question: "노드 하나가 느려지거나 죽으면 어떻게 분류하고, 학습은 얼마나 잃고 얼마 만에 이어 가나?",
        articles: [
          backbone(
            "gpu-node-failure-triage-and-ettr",
            "고장을 분류하고 격리한 뒤 유효 학습 시간 비율로 손실을 읽습니다.",
          ),
        ],
      },
      {
        id: "facility-and-acceptance",
        kind: "practice",
        title: "시설에 올리고 검수한다",
        question: "랙 전력·냉각은 감당하고, 납품은 무엇으로 끝났다고 판정하나?",
        articles: [
          backbone(
            "b300-rack-power-cooling",
            "노드 전력을 랙 경로에 배치하고 같은 열을 끝까지 뺍니다.",
          ),
          backbone(
            "ai-infrastructure-commissioning-acceptance",
            "요구사항에서 시험·예외·인수인계까지를 검수 장부로 닫습니다.",
          ),
          reference("nvidia-nca-aiio-study-guide"),
        ],
      },
    ],
  },
};

export interface BackboneOpenPrerequisite {
  subcategory: string;
  /** 선행 개념을 요구하는 뼈대 글 */
  article: string;
  /** 요구하는 개념 id */
  concept: string;
  /** 그 개념을 소유한 같은 서랍의 글(뼈대가 아니거나 뒤에 있음) */
  owner: string;
  /** 왜 지금은 닫지 못했는지. 글 본문을 고칠 때의 할 일이기도 합니다. */
  reason: string;
}

/**
 * 뼈대만 읽는 독자가 가지·사례 글의 개념을 요구받는 자리입니다. 감사는 이 목록에
 * 없는 열린 연결과, 더는 열려 있지 않은데 남은 항목을 모두 실패로 봅니다.
 */
export const BACKBONE_OPEN_PREREQUISITES: readonly BackboneOpenPrerequisite[] = [
  {
    subcategory: "ai-llm-serving",
    article: "llm-serving-capacity",
    concept: "hybrid-kv-cache-allocation",
    owner: "hybrid-kv-cache-allocation",
    reason:
      "용량 글이 hybrid allocator의 논리·물리 KV 차이를 전제로 둡니다. 소유 글을 뼈대로 올리면 메모리 내부 단계가 실무 단계 앞으로 와야 해서 가지로 두고 관련 글 링크로 남깁니다.",
  },
  {
    subcategory: "ai-nlp",
    article: "seq2seq",
    concept: "recurrent-deployment-contract",
    owner: "gru",
    reason:
      "state 폭·지연·메모리를 같은 예산에서 비교하는 계약을 GRU 글이 소유합니다. GRU는 LSTM의 변형이라 가지로 두었습니다.",
  },
  {
    subcategory: "hw-infra",
    article: "datacenter-site-readiness",
    concept: "consumer-gpu-interconnect-regression",
    owner: "consumer-gpu-moe-communication-gap",
    reason:
      "소비자 카드와 서버 카드의 설계 전제 차이를 특정 카드 사례 글이 소유합니다. 사례 글을 실무 단계 앞에 둘 수 없어 관련 글 링크로 남깁니다.",
  },
];

/** 단계를 위에서 아래로 이어 붙인 평평한 읽기 순서입니다. */
export function flattenDrawerStages(hierarchy: DrawerHierarchy): string[] {
  return hierarchy.stages.flatMap((stage) =>
    stage.articles.map((article) => article.slug),
  );
}

export function deriveStageCurricula(): Record<string, readonly string[]> {
  return Object.fromEntries(
    Object.entries(SUBCATEGORY_READING_STAGES).map(([subcategory, hierarchy]) => [
      subcategory,
      flattenDrawerStages(hierarchy),
    ]),
  );
}

export function getDrawerHierarchy(
  subcategorySlug: string,
): DrawerHierarchy | undefined {
  return SUBCATEGORY_READING_STAGES[subcategorySlug];
}
