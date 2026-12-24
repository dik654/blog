import type { MapCard } from "./types.ts";

/**
 * 칸: 서빙 서버(vLLM). 모델을 돌리는 프로그램이 시작할 때와 요청을 받을 때 하는 일입니다.
 * 근거: /cs/ai/vllm-serving, /cs/ai/inference-runtime-anatomy, /cs/ai/vllm-paged-attention.
 */
export const SERVER_CARDS: readonly MapCard[] = [
  {
    id: "memory-preallocation",
    layer: "server",
    kind: "실무",
    concept: "GPU 메모리 미리 잡기",
    question: "서버를 켜자마자 GPU 메모리가 거의 다 차는 이유는?",
    aliases: ["gpu_memory_utilization은 무엇을 정할까?", "vLLM이 메모리를 왜 다 잡아?", "요청이 없는데 VRAM이 왜 꽉 차?"],
    prereq: ["serving-engine", "kv-cache"],
    deeper: [
      { label: "Inference runtime 해부", href: "/cs/ai/inference-runtime-anatomy" },
      { label: "모델 VRAM 계산", href: "/cs/ai/model-vram-budgeting" },
    ],
    tiers: {
      basic: {
        text: "vLLM은 시작할 때 GPU 메모리 중 쓸 상한 비율(--gpu-memory-utilization)을 정하고, 그 안에서 가중치와 계산 중 최대 사용량을 뺀 나머지를 KV 캐시 자리로 미리 잡습니다. 그래서 요청이 하나도 없어도 메모리가 차 보입니다.",
        figure: {
          kind: "nest",
          caption: "상한 안을 나누는 순서",
          path: ["서빙 서버", "시작 단계"],
          title: "GPU 메모리 × 상한 비율",
          parts: [
            { label: "가중치", note: "모델이 정하는 고정 크기" },
            { label: "계산 중 최대 사용량", note: "시작할 때 시험 실행으로 잼", tone: "muted" },
            { label: "KV 캐시 자리", note: "남는 만큼 전부", tone: "store" },
          ],
        },
      },
      deep: {
        text: "비율을 올리면 KV 자리가 늘어 토큰을 더 담지만, 예상 밖의 메모리 사용을 받아 줄 여유는 줄어듭니다. 시작 단계의 시험 실행(profile run)은 가짜 배치 한 번의 측정값이라, 실제 요청이 다른 커널 경로를 타 더 많은 작업 공간을 쓰거나 다른 프로세스가 뒤늦게 메모리를 잡으면 남겨 둔 여유를 넘을 수 있습니다.",
      },
    },
  },
  {
    id: "serving-engine",
    layer: "server",
    kind: "원리",
    concept: "서빙 엔진",
    question: "vLLM은 모델일까, 모델을 돌리는 프로그램일까?",
    aliases: ["vLLM이 뭐야?", "서빙 엔진은 무슨 일을 할까?", "모델 파일과 서빙 엔진은 어떻게 달라?"],
    prereq: ["autoregressive"],
    deeper: [
      { label: "vLLM 입문", href: "/cs/ai/vllm-serving" },
      { label: "추론 엔진 비교: 다섯 결정", href: "/cs/ai/inference-engine-design-axes" },
    ],
    tiers: {
      basic: {
        text: "모델을 돌리는 프로그램입니다. 가중치를 GPU에 올리고, 요청을 받아 줄을 세우고, 스텝마다 어떤 요청을 함께 계산할지 정하고, KV 캐시 자리를 관리합니다. 같은 모델 파일을 다른 엔진으로 돌릴 수도 있습니다.",
      },
      zoom: {
        text: "엔진 안을 확대하면 네 부분이 보입니다. 요청은 API 서버로 들어와 스케줄러의 줄에 서고, 스케줄러가 고른 요청만 KV 블록을 받아 모델 실행기에서 GPU 계산을 합니다.",
        figure: {
          kind: "nest",
          caption: "서빙 엔진 한 개의 내부",
          path: ["지도", "서빙 서버", "엔진 내부"],
          title: "vLLM 프로세스",
          parts: [
            { label: "API 서버", note: "요청을 받고 토큰으로 바꿈" },
            { label: "스케줄러", note: "이번 스텝에 계산할 요청 고르기", tone: "accent" },
            { label: "KV 캐시 관리", note: "요청마다 블록 배정", tone: "store" },
            { label: "모델 실행기", note: "GPU에서 층 계산" },
          ],
        },
      },
    },
  },
  {
    id: "prefix-cache",
    layer: "server",
    kind: "원리",
    concept: "프리픽스 캐시",
    question: "같은 앞부분 프롬프트를 또 계산할까?",
    aliases: ["시스템 프롬프트가 같으면 다시 계산해?", "prefix caching은 무엇을 재사용할까?", "프롬프트 캐시는 언제 맞아?", "에이전트의 긴 시스템 프롬프트가 매 호출마다 같다면 서빙 쪽에서 무엇을 켜 두어야 하나?", "프리픽스 캐시가 꺼진 것처럼 보일 때 무엇을 확인하나?"],
    prereq: ["paged-kv"],
    deeper: [
      { label: "프리픽스 캐시: 찾고 공유하는 과정", href: "/cs/ai/prefix-caching-radix-attention" },
      { label: "vLLM PagedAttention · Prefix Cache", href: "/cs/ai/vllm-paged-attention" },
    ],
    tiers: {
      basic: {
        text: "앞부분이 정확히 같으면 다시 계산하지 않습니다. 꽉 찬 KV 블록마다 앞 블록과 이 블록의 토큰으로 키를 만들어 두고, 새 요청의 키가 같으면 저장된 블록을 그대로 가리켜 그만큼 prefill을 건너뜁니다.",
      },
      deep: {
        text: "키에 앞 블록이 들어가므로 앞부분이 한 토큰이라도 다르면 그 뒤 블록은 모두 못 씁니다. 꽉 차지 않은 마지막 블록도 키를 만들지 않습니다. 그래서 바뀌는 내용(날짜, 사용자 이름)을 프롬프트 앞쪽에 두면 캐시가 거의 맞지 않습니다.",
        figure: {
          kind: "flow",
          caption: "블록 키가 앞 블록을 물고 이어집니다",
          steps: [
            { label: "블록 1 키", note: "토큰 1~16", tone: "store" },
            { label: "블록 2 키", note: "블록 1 키 + 토큰 17~32", tone: "store" },
            { label: "마지막 블록", note: "덜 찼으면 키 없음", tone: "muted" },
          ],
          links: ["앞 키를 넣어 해시", "앞 키를 넣어 해시"],
        },
      },
    },
  },
  {
    id: "quant-speed",
    layer: "server",
    kind: "실무",
    concept: "양자화와 속도",
    question: "서로 다른 엔진에서 잰 양자화 형식별 속도를 그대로 비교해도 되나?",
    aliases: ["양자화하면 얼마나 빨라지나?", "양자화의 주된 목적은 무엇인가?", "가중치만 양자화했는데 왜 속도가 기대만큼 빨라지지 않나?"],
    prereq: ["gpu-memory-contents"],
    deeper: [
      { label: "Quantized Model Deployment: Weight Bytes · VRAM · Kernel", href: "/cs/ai/quantized-model-deployment" },
      { label: "Weight-only quantization", href: "/cs/ai/weight-only-quantization" },
      { label: "KV cache quantization", href: "/cs/ai/kv-cache-quantization" },
    ],
    tiers: {
      basic: {
        text: "안 됩니다. 비트를 줄인 모델이 빨라지는지는 그 형식을 처리하는 커널이 그 엔진·그 GPU에 있는지에 달려 있습니다. 엔진이 다르면 커널과 스케줄러가 함께 바뀌어 형식 차이와 엔진 차이가 섞이므로, 한 엔진에서 형식만 바꿔 잽니다.",
      },
      easy: {
        text: "양자화라는 말은 대상이 여럿입니다. 모델 가중치, KV 캐시, 검색용 벡터와 임베딩을 각각 줄일 수 있고 줄어드는 자원과 깨지는 품질도 다릅니다. 숫자를 비교하기 전에 무엇을 줄였는지부터 맞춥니다.",
      },
      deep: {
        text: "가중치만 줄이는 양자화는 decode에서 읽는 바이트를 줄여 메모리에 묶인 구간을 빠르게 합니다. 계산은 다시 높은 정밀도로 풀어서 하므로 prefill처럼 계산에 묶인 구간은 덜 빨라집니다. 그래서 주된 이득이 속도보다 같은 GPU에 더 큰 모델이나 더 많은 KV 캐시를 올리는 데 있는 경우가 많습니다.",
      },
    },
  },
  {
    id: "model-swap-cost",
    layer: "server",
    kind: "실무",
    concept: "모델 내렸다 올리는 시간",
    question: "모델을 내렸다 올리면 왜 몇십 초가 걸리나요?",
    aliases: ["모델을 GPU에서 내리고 다시 올리는 시간은 어디서 나오나?", "vLLM 재우기(sleep)는 무엇을 줄이나?", "모델이 여럿일 때 어느 서버에 올려야 빠른가?"],
    prereq: ["serving-engine"],
    deeper: [
      { label: "올리는 길은 네 구간이고 가장 느린 구간이 시간을 정합니다", href: "/cs/ai/model-sleep-wake-and-load-time#path" },
      { label: "재우기는 서버를 끄지 않고 GPU 메모리만 비웁니다", href: "/cs/ai/model-sleep-wake-and-load-time#sleep" },
      { label: "어느 서버에 올릴지", href: "/cs/ai/model-sleep-wake-and-load-time#scheduler" },
    ],
    tiers: {
      basic: {
        text: "가중치는 원격 저장소에서 로컬 디스크, 호스트 메모리, GPU 메모리로 옮겨지고, 구간을 겹쳐 돌려도 가장 느린 구간이 전체 시간을 정합니다. 같은 가중치가 어디서 올라오느냐에 따라 시간이 달라지고, 재우기(sleep)는 프로세스를 둔 채 GPU 메모리만 비워 이 길을 줄입니다.",
      },
      easy: {
        text: "8B 모델 FP16 가중치는 16 GB이고, 대역폭을 가정하면 CPU 메모리(25 GB/s)에서는 0.64초, 로컬 디스크(6 GB/s)에서는 2.67초, 원격(1 GB/s)에서는 16초입니다. 70B(140 GB)를 같은 디스크에서 올리면 약 23초라 몇십 초가 걸립니다.",
      },
      deep: {
        text: "vLLM 재우기 레벨 1은 가중치를 CPU 메모리로 내리고 KV 캐시는 버려 같은 모델을 깨울 때 쓰고, 레벨 2는 둘 다 버려 CPU 메모리가 빠듯할 때 씁니다(깨운 뒤 가중치를 직접 올려야 함). 깨우는 시간 0.64초와 2.67초는 문서 값이 아니라 가정한 대역폭의 계산입니다. 서버가 여럿이면 대기 시간에 크기 ÷ 가장 느린 계층 대역폭을 더해 가장 빨리 시작하는 곳으로 보냅니다.",
      },
    },
  },
  {
    id: "spec-length",
    layer: "server",
    kind: "원리",
    concept: "추측 길이 조절",
    question: "추측 디코딩의 후보 개수 K는 왜 요청마다 달라야 하나요?",
    aliases: ["추측 디코딩 후보 길이를 고정하면 무슨 손해가 있나?", "WVIR은 무엇이야?", "배치에서 요청마다 추측 길이가 다르면 어떻게 하나?"],
    prereq: ["prefill-decode"],
    deeper: [
      { label: "고정한 K 하나는 한쪽을 손해 봅니다", href: "/cs/ai/speculation-length-adaptation#fixed-k-ledger" },
      { label: "검증 뒤에 얻는 신호", href: "/cs/ai/speculation-length-adaptation#signal" },
      { label: "요청마다 최근의 출렁임으로 K를 깎습니다", href: "/cs/ai/speculation-length-adaptation#per-request" },
      { label: "배치 공통 상한", href: "/cs/ai/speculation-length-adaptation#batch-cap" },
    ],
    tiers: {
      basic: {
        text: "후보 개수 K를 서버 하나의 설정으로 고정하면 후보가 잘 맞는 요청은 모자라고 안 맞는 요청은 낭비합니다. 검증이 끝난 뒤 얻는 초안·대상 분포의 차이(KL 발산)가 최근 얼마나 출렁이는지로 요청마다 K를 정하고, 배치에서는 가장 긴 요청이 나머지를 붙잡지 않게 상한을 둡니다.",
      },
      easy: {
        text: "후보가 맞을 확률이 코드 요청 0.9, 잡담 0.5이고 후보 하나 0.1·검증 1.2(기준 모델 1)라고 가정하면, K=8은 코드 3.06배이지만 잡담은 약 1.00배라 이득이 사라집니다. K=2는 코드 1.94배, 잡담 1.25배입니다. 한 숫자가 둘 다 맞출 수 없습니다.",
      },
      deep: {
        text: "요청별 K = (1 − SF × WVIR) × (K_max − K_min) + K_min이고, WVIR은 최근 10회 대비 30회 가중 분산의 비, SF는 e^(2μ) − 1입니다. K_max 8, K_min 2 가정에서 WVIR 1.0·μ 0.1은 약 6.7, WVIR 1.5·μ 0.3은 SF×WVIR이 1을 넘어 2입니다. K가 6.7·4.5·2·2인 배치에 평균 4를 상한으로 두면 회차가 1.9에서 1.6으로 줄고 시간당 확정 토큰은 6.78 대 6.85로 거의 같습니다.",
      },
    },
  },
];
