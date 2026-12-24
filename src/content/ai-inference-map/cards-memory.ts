import type { MapCard } from "./types.ts";

/**
 * 칸: GPU 메모리. 가중치와 KV 캐시가 자리를 나눠 쓰고, decode 속도가 읽기에 묶이는 자리입니다.
 * 근거: /cs/ai/llm-token-big-picture(6~10절), /cs/ai/kv-cache-fundamentals, /cs/ai/vllm-paged-attention,
 *       /cs/ai/model-vram-budgeting, /cs/gpu/hbm-stack-and-memory-requests, NVIDIA Hopper 조정 안내서.
 */
export const MEMORY_CARDS: readonly MapCard[] = [
  {
    id: "gpu-memory-contents",
    layer: "memory",
    part: "contents",
    kind: "실무",
    concept: "GPU 메모리 구성",
    question: "모델은 올라갔는데 동시 요청 수를 못 올리거나 OOM이 나면 무엇부터 셀까?",
    aliases: ["GPU 메모리에는 무엇이 들어갈까?", "VRAM은 어디에 쓰일까?", "모델이 GPU에 들어가는지 어떻게 셀까?", "HBM에는 무엇이 저장돼?", "가중치 파일이 GPU 메모리에 딱 들어간다. 그 비트로 서빙해도 되나?", "컨텍스트 길이를 크게 열어 두면 손해가 있나?", "최대 길이에 가까운 요청은 한 번에 몇 건까지 함께 처리되나?"],
    prereq: ["layer-output", "kv-size"],
    deeper: [
      { label: "모델 VRAM 계산", href: "/cs/ai/model-vram-budgeting" },
      { label: "HBM 적층 구조에서 메모리 요청까지", href: "/cs/gpu/hbm-stack-and-memory-requests" },
      { label: "KV cache 양자화", href: "/cs/ai/kv-cache-quantization" },
      { label: "Weight-only 양자화", href: "/cs/ai/weight-only-quantization" },
    ],
    tiers: {
      basic: {
        text: "GPU 메모리를 가중치, KV 캐시 자리, 계산 중 값과 여유로 나눠 셉니다. 동시 요청 수는 KV 캐시 자리를 요청 하나의 KV 크기로 나눈 값이라, 가중치가 크거나 요청이 길수록 줄어듭니다. 그다음 무엇을 줄일지(가중치 양자화, KV 8비트, 메모리 상한 비율) 고릅니다.",
      },
      zoom: {
        text: "서빙 중인 GPU 한 장의 메모리를 확대하면 세 덩어리로 나뉩니다. 동시에 받을 수 있는 요청 수는 KV 캐시 자리를 요청 하나의 크기로 나눈 값입니다.",
        figure: {
          kind: "nest",
          caption: "GPU 한 장의 메모리",
          path: ["GPU 메모리", "HBM 안"],
          title: "HBM",
          parts: [
            { label: "가중치", note: "모델 파일 크기만큼, 고정", tone: "base" },
            { label: "KV 캐시 자리", note: "요청 수 × 토큰 수에 비례", tone: "store" },
            { label: "계산 중 값·여유", note: "커널 작업 공간, 예상 밖 사용", tone: "muted" },
          ],
        },
      },
    },
  },
  {
    id: "previous-tokens",
    layer: "memory",
    part: "contents",
    kind: "원리",
    concept: "앞 토큰 전체 보기",
    question: "새 토큰은 왜 이전 토큰을 여러 개 다 볼까?",
    aliases: ["이전 토큰이 왜 여러 개야?", "causal mask는 무엇을 가릴까?", "뒤에 올 토큰도 볼 수 있어?"],
    prereq: ["attention-ffn"],
    deeper: [
      { label: "Transformer 아키텍처 · 어텐션 가림", href: "/cs/ai/transformer-architecture#attention-boundary" },
      { label: "토큰 하나가 나오기까지 · 6절", href: "/cs/ai/llm-token-big-picture#previous-tokens" },
    ],
    owners: ["attention-visibility"],
    shorts: { spec: "prev-tokens", href: "/cs/ai/llm-token-big-picture#previous-tokens" },
    tiers: {
      basic: {
        text: "문맥이 앞 토큰 전체에 흩어져 있어서입니다. C를 처리할 때 C의 Q는 A·B뿐 아니라 자기 자신의 K와도 비교해 비중을 나누고 V를 섞습니다. 아직 오지 않은 D 이후는 보지 못하게 가립니다(causal mask).",
      },
      deep: {
        text: "표의 한 줄(한 토큰의 K와 V)은 두 번 쓰입니다. K로 채점을 받고 V로 출력에 섞입니다. 비중은 Q에 따라 매번 달라지지만 각 줄의 K와 V는 그 토큰이 들어올 때 한 번 정해지면 바뀌지 않습니다. KV 캐시가 이 성질 위에 서 있습니다.",
        figure: {
          kind: "compare",
          caption: "C를 처리할 때 보이는 줄",
          columns: [
            { title: "채점하는 줄", tone: "accent", items: ["A의 K·V", "B의 K·V", "C 자신의 K·V"] },
            { title: "가리는 줄", tone: "muted", items: ["D 이후 (아직 없음)"] },
          ],
        },
      },
    },
  },
  {
    id: "kv-cache",
    layer: "memory",
    part: "contents",
    kind: "원리",
    concept: "KV 캐시",
    question: "KV 캐시에는 언제 무엇이 쌓일까?",
    aliases: ["KV 캐시는 무엇을 저장할까?", "Q는 왜 저장하지 않아?", "KV 캐시가 없으면 무엇을 다시 계산해?"],
    prereq: ["previous-tokens"],
    deeper: [
      { label: "KV Cache 기초", href: "/cs/ai/kv-cache-fundamentals#kv-shape" },
      { label: "토큰 하나가 나오기까지 · 7절", href: "/cs/ai/llm-token-big-picture#kv-cache" },
    ],
    owners: ["kv-cache-decode-state"],
    shorts: { spec: "kv-cache", href: "/cs/ai/llm-token-big-picture#kv-cache" },
    tiers: {
      basic: {
        text: "토큰이 들어올 때 층마다 만든 K와 V를 쌓습니다. 다음 토큰은 앞 토큰 전체를 다시 계산하지 않고 저장된 K·V를 읽어, 방금 들어온 토큰 한 줄만 새로 계산합니다. Q는 그 스텝의 채점에만 쓰여 저장하지 않습니다.",
      },
      easy: {
        text: "회의록과 같습니다. 새 발언이 나올 때마다 처음부터 회의를 다시 하지 않고, 적어 둔 기록(K·V)을 읽은 뒤 새 발언 한 줄만 덧붙입니다. 질문(Q)은 지금 무엇을 찾는지라서 다음 발언 때는 새로 만듭니다.",
      },
      deep: {
        text: "decode 스텝마다 오가는 것은 두 가지입니다. '읽어 달라'는 요청은 몇 바이트지만, 실제로 옮겨지는 K·V 값은 그 요청의 문맥 전체입니다. 그래서 문맥이 길수록 토큰마다 읽을 양이 늘고 decode가 계산보다 메모리 읽기에 묶입니다.",
        figure: {
          kind: "flow",
          caption: "D를 만들 때 오가는 것",
          steps: [
            { label: "D의 Q", note: "이번 스텝에만 씀", tone: "accent" },
            { label: "A·B·C의 K·V", note: "캐시에서 읽음 (큼)", tone: "store" },
            { label: "D의 K·V", note: "캐시 끝에 추가", tone: "store" },
          ],
          links: ["읽기 요청 (작음)", "새 줄 저장"],
        },
      },
    },
  },
  {
    id: "kv-size",
    layer: "memory",
    part: "size",
    kind: "실무",
    concept: "토큰당 KV 크기",
    question: "KV 캐시는 토큰 하나에 얼마나 커질까?",
    aliases: ["KV 캐시 크기 계산법은?", "KV 헤드와 Q 헤드 중 무엇을 곱해?", "8천 토큰 요청은 KV를 얼마나 써?", "MoE에서 전문가를 늘리면 KV 캐시도 커질까?", "전문가 수와 KV 캐시는 관계가 있어?", "컨텍스트 상한을 줄이면 왜 동시 처리가 살아나나?", "긴 컨텍스트 창을 열면 무엇이 비용이 되나?"],
    prereq: ["kv-cache"],
    deeper: [
      { label: "KV Cache 기초 · 크기 공식", href: "/cs/ai/kv-cache-fundamentals#kv-shape-formula" },
      { label: "토큰 하나가 나오기까지 · 8절", href: "/cs/ai/llm-token-big-picture#kv-size" },
      { label: "토큰 하나가 나오기까지 · 10절 (MoE)", href: "/cs/ai/llm-token-big-picture#moe" },
    ],
    owners: ["per-token-kv-byte"],
    shorts: { spec: "kv-size", href: "/cs/ai/llm-token-big-picture#kv-size" },
    tiers: {
      basic: {
        text: "층 수 × KV 헤드 수 × 2(K와 V) × 헤드 칸 수 × 숫자당 바이트입니다. Llama 3.1 8B는 32 × 8 × 2 × 128 × 2바이트 = 128 KiB이고, 8,192토큰 요청 하나에 1 GiB를 씁니다.",
        figure: {
          kind: "flow",
          caption: "Llama 3.1 8B, BF16",
          steps: [
            { label: "256바이트", note: "헤드 하나: 128칸 × 2바이트" },
            { label: "4,096바이트", note: "× K·V 2 × KV 헤드 8" },
            { label: "128 KiB", note: "× 32층 = 토큰 하나", tone: "store" },
            { label: "1 GiB", note: "× 8,192토큰", tone: "accent" },
          ],
          links: ["× 2 × 8", "× 32", "× 8,192"],
        },
      },
      easy: {
        text: "가장 흔한 실수는 Q 헤드 수 32를 곱하는 것입니다. 그러면 512 KiB로 네 배 부풀려 셉니다. 설정 파일의 num_key_value_heads(8)를 써야 합니다.",
      },
      deep: {
        text: "MoE도 계산법이 같습니다. 전문가는 FFN 자리에 있고 KV는 어텐션에서 나오므로, 전문가를 늘리면 가중치만 커지고 토큰당 KV는 그대로입니다. Qwen3-30B-A3B(48층, KV 헤드 4개, 칸 128개)를 넣으면 96 KiB입니다. 이 값을 KV 자리에 나누면 동시 요청 수가, 문맥 길이에 곱하면 토큰마다 읽을 양이 나옵니다.",
        figure: {
          kind: "compare",
          caption: "MoE에서 전문가를 늘릴 때",
          columns: [
            { title: "커지는 것", tone: "warn", items: ["FFN 가중치 메모리"] },
            { title: "그대로인 것", tone: "store", items: ["어텐션 계산", "토큰당 KV 크기"] },
          ],
        },
      },
    },
  },
  {
    id: "paged-kv",
    layer: "memory",
    part: "size",
    kind: "원리",
    concept: "PagedAttention 블록",
    question: "PagedAttention은 무엇을 페이지로 나눌까?",
    aliases: ["KV 블록은 왜 고정 크기야?", "block table은 무엇을 적어?", "KV 메모리 조각화는 어떻게 줄여?"],
    prereq: ["kv-size"],
    deeper: [{ label: "vLLM PagedAttention", href: "/cs/ai/vllm-paged-attention#overview" }],
    owners: ["paged-kv-block-allocation", "kv-block-address-translation"],
    tiers: {
      basic: {
        text: "KV 캐시를 고정 크기 블록(예: 토큰 16개)으로 나누고, 요청마다 블록 번호 순서표(block table)를 둡니다. 35토큰 요청이면 16+16+3으로 블록 3개를 쓰고, 번호가 7·2·9처럼 흩어져도 됩니다. 빈칸 낭비는 마지막 블록의 13칸뿐입니다.",
        figure: {
          kind: "flow",
          caption: "요청 A의 순서표 [7, 2, 9]",
          steps: [
            { label: "7번 블록", note: "토큰 1~16", tone: "store" },
            { label: "2번 블록", note: "토큰 17~32", tone: "store" },
            { label: "9번 블록", note: "토큰 33~35, 13칸 빔", tone: "muted" },
          ],
          links: ["순서표 다음 칸", "순서표 다음 칸"],
        },
      },
    },
  },
  {
    id: "cpu-gpu-l2",
    layer: "memory",
    part: "size",
    kind: "원리",
    concept: "CPU L2와 GPU L2",
    question: "CPU의 L2와 GPU의 L2는 같은 것일까?",
    aliases: ["CPU L2와 GPU L2는 같아?", "GPU 캐시 계층은 어떻게 생겼어?", "KV 캐시는 L2에 들어가?"],
    prereq: ["gpu-memory-contents"],
    deeper: [
      { label: "GPU memory hierarchy와 roofline", href: "/cs/gpu/gpu-memory-hierarchy-and-roofline" },
      { label: "HBM 적층 구조에서 메모리 요청까지", href: "/cs/gpu/hbm-stack-and-memory-requests" },
    ],
    tiers: {
      basic: {
        text: "이름은 같은 '두 번째 캐시'지만 공유 범위가 다릅니다. 많은 CPU는 코어마다 L2를 따로 두고 여러 코어가 L3를 나눠 씁니다. NVIDIA GPU는 L1이 SM(계산 묶음)마다 있고, L2는 여러 SM의 요청을 함께 받아 HBM 앞에서 걸러 줍니다.",
        figure: {
          kind: "compare",
          caption: "캐시가 놓인 자리",
          columns: [
            { title: "CPU (흔한 구성)", tone: "base", items: ["코어마다 L1·L2", "코어들이 L3 공유", "그 뒤 DRAM"] },
            { title: "NVIDIA GPU", tone: "accent", items: ["SM마다 L1", "SM들이 L2 공유", "그 뒤 HBM"] },
          ],
        },
      },
      deep: {
        text: "L2에서 찾으면 HBM 읽기가 줄지만, 8,192토큰 요청 하나의 KV만 1 GiB라 L2(크기는 GPU 세대마다 다르고 HBM보다 훨씬 작음)에 다 담기지 않습니다. 그래서 긴 문맥의 decode 속도는 결국 HBM에서 KV와 가중치를 읽는 속도가 정합니다.",
        source: { label: "NVIDIA Hopper 조정 안내서 · L2 캐시", href: "https://docs.nvidia.com/cuda/hopper-tuning-guide/index.html" },
      },
    },
  },
  {
    id: "kv-offload",
    layer: "memory",
    part: "tier",
    kind: "실무",
    concept: "KV 캐시 내려 두기",
    question: "GPU 메모리가 꽉 차면 쌓아 둔 기록은 버리나요?",
    aliases: ["KV 캐시를 CPU 메모리나 디스크에 내려 둘 수 있나?", "밀려난 앞부분은 다시 계산해야 하나?", "KV 캐시 계층을 더하면 적중률이 얼마나 오르나?"],
    prereq: ["kv-cache", "kv-size", "prefix-cache"],
    deeper: [
      { label: "KV 캐시 계층: 내려 둘 곳", href: "/cs/ai/kv-cache-tiering-offload-vs-recompute#tiers" },
      { label: "계층을 더하면 적중률이 오릅니다", href: "/cs/ai/kv-cache-tiering-offload-vs-recompute#hit-rate" },
    ],
    tiers: {
      basic: {
        text: "버리면 같은 앞부분이 다시 올 때 처음부터 prefill해야 하므로, GPU 밖 계층(CPU 메모리, 로컬 디스크, 다른 서버)에 내려 두고 재사용합니다. 계층은 가까울수록 빠르고 좁으며, 멀수록 느리고 넓습니다.",
      },
      easy: {
        text: "8,192 token 앞부분의 KV는 token당 128 KiB라 1 GiB이고 다시 계산하면 328 ms입니다. 1 GiB짜리 앞부분 300종이 초당 10번 오면 GPU 40 GiB만으로는 적중률이 13.3%라 prefill이 매초 2.84초치 쌓이고, CPU 메모리 256 GiB를 더하면 98.7%라 0.04초치로 줄어듭니다.",
      },
      deep: {
        text: "1 GiB를 GPU까지 옮기는 시간은 CPU 메모리 약 43 ms, 로컬 NVMe 약 179 ms, 100 Gbps 망 약 107 ms, 10 Gbps 망 약 1,074 ms입니다(가정한 대역폭). 적중률은 용량 ÷ 작업 집합으로 어림하고 실제 요청은 쏠려 이 값은 하한에 가깝습니다. 내려 둔 사본을 가져올지는 다음 카드가 정합니다.",
      },
    },
  },
  {
    id: "transfer-vs-recompute",
    layer: "memory",
    part: "tier",
    kind: "원리",
    concept: "가져올까 다시 계산할까",
    question: "내려 둔 KV는 가져오는 게 빠른가요, 다시 계산하는 게 빠른가요?",
    aliases: ["KV 전송과 재계산의 손익 분기는?", "어떤 계층의 사본까지 가져올 가치가 있나?", "조각이 작으면 전송이 왜 느려지나?"],
    prereq: ["kv-offload", "prefill-decode"],
    deeper: [
      { label: "옮길까 다시 계산할까는 대역폭 하나로 갈립니다", href: "/cs/ai/kv-cache-tiering-offload-vs-recompute#break-even" },
      { label: "조각이 작으면 실효 대역폭이 내려갑니다", href: "/cs/ai/kv-cache-tiering-offload-vs-recompute#piece-size" },
    ],
    tiers: {
      basic: {
        text: "옮기는 시간도 다시 계산하는 시간도 token 수에 비례해 같다고 놓으면 길이가 사라지고 대역폭 하나가 기준이 됩니다. 기준은 token당 KV byte × prefill token/s이고, 이보다 빠른 길의 사본은 가져오고 느리면 다시 계산합니다.",
      },
      easy: {
        text: "token당 KV가 128 KiB이고 GPU가 초당 25,000 token을 prefill한다면 기준은 약 3.3 GB/s입니다. CPU 메모리(25 GB/s)·100 Gbps 망(10)·NVMe(6)는 가져오는 쪽이 짧고, 10 Gbps 망(1)은 328 ms 계산이 더 짧습니다.",
      },
      deep: {
        text: "GPU가 두 배 빨라지면 기준도 두 배가 되어 가져오기에 불리해집니다. 선로가 빨라도 조각이 작으면 실효 대역폭이 떨어져, 32 KiB 조각마다 호출 준비 10 µs가 들면 약 2.9 GB/s로 기준 아래입니다. 이 비교는 사본이 이미 계층에 있을 때만 의미가 있고, 사본을 내려 두는 쓰기 시간은 따로 듭니다.",
      },
    },
  },
];
