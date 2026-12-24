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
];
