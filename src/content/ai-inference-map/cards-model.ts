import type { MapCard } from "./types.ts";

/**
 * 칸: 모델 계산. 토큰 벡터가 층을 지나며 고쳐 쓰이는 자리입니다.
 * 근거: /cs/ai/llm-token-big-picture(4~5절, 10~11절), /cs/ai/transformer-architecture,
 *       Qwen3 공식 모델 카드, Llama 3.1 8B config.json, Vaswani et al. 2017.
 */
export const MODEL_CARDS: readonly MapCard[] = [
  {
    id: "prefill-decode",
    layer: "model",
    kind: "실무",
    concept: "prefill과 decode",
    question: "프롬프트를 두 배로 늘리면 TTFT와 TPOT 중 무엇이 먼저 늘까?",
    aliases: ["prefill과 decode는 무엇이 다를까?", "첫 토큰은 왜 늦고 그 뒤는 빨라?", "decode는 계산이 병목이야 메모리가 병목이야?", "decode가 느린 진짜 이유는?", "입력을 두 배로 늘리면 첫 토큰까지 시간은 어떻게 변하나?"],
    prereq: ["autoregressive", "layer-output"],
    deeper: [
      { label: "vLLM 입문 · Prefill과 Decode", href: "/cs/ai/vllm-serving#prefill-decode" },
      { label: "Prefill과 decode의 간섭", href: "/cs/ai/prefill-decode-phase-dynamics" },
      { label: "GPU memory hierarchy와 roofline", href: "/cs/gpu/gpu-memory-hierarchy-and-roofline" },
    ],
    owners: ["prefill-decode-execution-phase"],
    tiers: {
      basic: {
        text: "TTFT가 먼저, 크게 늘어납니다. 질문 전체를 한 번에 계산하는 prefill이 첫 토큰 전에 있기 때문입니다. TPOT도 조금씩 늘어나는데, decode는 토큰마다 그 요청의 KV 캐시 전체를 읽어서 문맥이 길수록 읽을 양이 늘기 때문입니다. 두 단계는 서로 다른 자원에 묶입니다.",
        figure: {
          kind: "compare",
          caption: "같은 모델, 다른 병목",
          columns: [
            { title: "prefill", tone: "accent", items: ["질문 토큰을 한꺼번에", "연산이 많음", "TTFT를 정함"] },
            { title: "decode", tone: "store", items: ["스텝마다 토큰 1개", "가중치·KV 읽기가 많음", "TPOT를 정함"] },
          ],
        },
      },
      deep: {
        text: "prefill은 질문 토큰 수천 개를 한 번에 행렬 곱으로 처리해 연산 장치가 바쁘고, decode는 토큰 하나를 만들려고 가중치 전체와 KV 캐시를 읽어 메모리 대역폭이 먼저 찹니다. 그래서 GPU를 바꿔도 두 시간이 같은 비율로 줄지 않습니다.",
      },
    },
  },
  {
    id: "layer-output",
    layer: "model",
    kind: "원리",
    concept: "층의 출력",
    question: "층마다 나오는 건 토큰일까, 벡터일까?",
    aliases: ["층을 지나면 무엇이 나와?", "토큰은 언제 고를까?", "중간 층마다 단어가 나와?"],
    prereq: ["hidden-size"],
    deeper: [
      { label: "토큰 하나가 나오기까지 · 4절", href: "/cs/ai/llm-token-big-picture#layers" },
      { label: "Transformer 아키텍처", href: "/cs/ai/transformer-architecture" },
    ],
    shorts: { spec: "layers", href: "/cs/ai/llm-token-big-picture#layers" },
    tiers: {
      basic: {
        text: "벡터입니다. 층은 같은 자리의 벡터를 고쳐 쓴 결과를 내보내고, 크기도 들어올 때와 같습니다(Llama 3.1 8B는 4,096개). 토큰을 고르는 일은 32층을 다 지난 뒤 마지막 벡터로 단 한 번 합니다.",
        figure: {
          kind: "flow",
          caption: "토큰은 맨 끝에서 한 번",
          steps: [
            { label: "벡터 4,096개", note: "1층 입력" },
            { label: "벡터 4,096개", note: "32층 출력, 크기 그대로", tone: "store" },
            { label: "다음 토큰 1개", note: "마지막 벡터로 고름", tone: "accent" },
          ],
          links: ["층마다 고쳐 쓰기 ×32", "확률 계산 후 고르기"],
        },
      },
      easy: {
        text: "원고 한 장을 32명이 차례로 고쳐 쓰고, 마지막 사람만 다음 단어를 정한다고 보면 됩니다. 중간 사람은 단어를 내놓지 않고 같은 크기의 원고를 넘깁니다.",
      },
    },
  },
  {
    id: "attention-ffn",
    layer: "model",
    kind: "원리",
    concept: "어텐션과 FFN",
    question: "층 안의 어텐션과 FFN은 각각 무엇을 할까?",
    aliases: ["층 안에는 무엇이 있어?", "잔차 연결은 왜 있어?", "FFN은 토큰끼리 섞어?", "FFN의 4×8은 왜 그 숫자?", "FFN 중간 크기는 왜 넓어?", "d_ff는 무엇이야?", "intermediate_size는 뭐야?"],
    prereq: ["layer-output"],
    deeper: [
      { label: "어텐션 이론 · Self-attention", href: "/cs/ai/attention-theory#self-attention" },
      { label: "토큰 하나가 나오기까지 · 4절", href: "/cs/ai/llm-token-big-picture#layers" },
      { label: "Gated FFN · SwiGLU", href: "/cs/ai/gated-activations#gated-ffn" },
    ],
    owners: ["self-attention", "gated-ffn"],
    shorts: { spec: "layers", href: "/cs/ai/llm-token-big-picture#layers" },
    tiers: {
      basic: {
        text: "어텐션은 다른 토큰의 정보를 가져와 섞고, FFN은 그 결과를 토큰마다 따로 가공합니다. 칸마다 원래 값을 더해 두는 잔차 연결 덕분에 32번을 고쳐 써도 앞 정보가 지워지지 않습니다.",
      },
      deep: {
        text: "FFN 그림의 4×8에서 4는 벡터 칸 수(d_model), 8은 FFN이 잠깐 넓히는 중간 크기(d_ff)입니다. 넓혔다가 4칸으로 되돌려 잔차와 모양을 맞추고, 곱셈은 4×8 + 8×4 = 64번입니다. 원 논문은 512와 2,048, Llama 3.1 8B는 4,096과 14,336이며 게이트 행렬이 하나 더 있어 행렬 곱이 세 번입니다.",
        source: { label: "Vaswani et al., Attention Is All You Need (arXiv:1706.03762)", href: "https://arxiv.org/abs/1706.03762" },
        figure: {
          kind: "flow",
          caption: "FFN: 넓혔다가 되돌리기 (설명용 크기)",
          steps: [
            { label: "4칸", note: "d_model" },
            { label: "8칸", note: "d_ff, 중간 크기", tone: "accent" },
            { label: "4칸", note: "다시 d_model" },
          ],
          links: ["4×8 곱셈 32번", "8×4 곱셈 32번"],
        },
      },
      zoom: {
        text: "층 하나를 확대하면 두 칸이 차례로 있고, 칸마다 들어온 값을 결과에 더합니다. 정규화와 위치 정보는 이 그림에서 생략했습니다.",
        figure: {
          kind: "nest",
          caption: "층 하나의 내부",
          path: ["모델 계산", "1개 층"],
          title: "Transformer 블록",
          parts: [
            { label: "어텐션", note: "앞 토큰들의 정보를 섞음", tone: "accent" },
            { label: "+ 들어온 값", note: "잔차 연결", tone: "muted" },
            { label: "FFN", note: "토큰마다 따로 가공", tone: "accent" },
            { label: "+ 들어온 값", note: "잔차 연결", tone: "muted" },
          ],
        },
      },
    },
  },
  {
    id: "attention-scaling",
    layer: "model",
    kind: "원리",
    concept: "√d_k 나누기와 softmax",
    question: "어텐션 점수는 왜 √d_k로 나누고 e 거듭제곱을 할까?",
    aliases: ["왜 √d_k로 나누고 e 거듭제곱?", "softmax는 왜 e를 써?", "어텐션 점수를 왜 나눠?"],
    prereq: ["attention-ffn"],
    deeper: [
      { label: "어텐션 이론 · Scaled dot-product", href: "/cs/ai/attention-theory#multiplicative" },
      { label: "Softmax", href: "/cs/ai/softmax#overview" },
      { label: "토큰 하나가 나오기까지 · 5절", href: "/cs/ai/llm-token-big-picture#inside-layer" },
    ],
    owners: ["scaled-dot-product-attention", "softmax-normalization"],
    shorts: { spec: "attention", href: "/cs/ai/llm-token-big-picture#inside-layer" },
    tiers: {
      basic: {
        text: "e 거듭제곱은 음수나 0인 점수도 양수로 바꿔, 합으로 나눴을 때 0과 1 사이·합 1인 비중이 되게 합니다. √d_k로 나누는 것은 벡터 칸 수가 늘어도 점수의 퍼짐을 비슷하게 유지하려는 것입니다.",
      },
      easy: {
        text: "Q=[1,0], K_A=[2,0], K_B=[0,2]로 직접 해 보면 점수 2와 0, √2로 나눠 1.41과 0, e를 씌워 4.11과 1, 합 5.11로 나눠 0.80과 0.20입니다. 출력은 V_A 80%, V_B 20%로 섞입니다(벡터 값은 설명용 가정).",
        figure: {
          kind: "flow",
          caption: "점수가 비중이 되는 네 단계",
          steps: [
            { label: "2, 0", note: "Q·K 점수" },
            { label: "1.41, 0", note: "÷ √2" },
            { label: "4.11, 1", note: "e 거듭제곱" },
            { label: "0.80, 0.20", note: "÷ 합 5.11", tone: "accent" },
          ],
          links: ["크기 맞추기", "양수로", "합 1로"],
        },
      },
      deep: {
        text: "나누지 않으면 칸 수가 128일 때 곱해 더한 점수가 수십 단위로 벌어지고, e를 거치면 거의 모든 비중이 한 토큰에 몰립니다. 그러면 학습 중 기울기가 거의 사라집니다. 실제 모델은 헤드 32개가 이 계산을 따로 하고 결과를 이어 붙입니다.",
      },
    },
  },
  {
    id: "negative-weights",
    layer: "model",
    kind: "원리",
    concept: "가중치와 어텐션 비중",
    question: "모델 가중치가 음수일 수 있어?",
    aliases: ["가중치는 0과 1 사이야?", "어텐션 비중과 가중치는 같은 거야?", "W_Q 값은 음수도 돼?"],
    prereq: ["attention-scaling"],
    deeper: [{ label: "토큰 하나가 나오기까지 · 5절", href: "/cs/ai/llm-token-big-picture#inside-layer" }],
    tiers: {
      basic: {
        text: "됩니다. W_Q·W_K·W_V 같은 모델 가중치는 학습으로 정해진 고정값이라 음수도 됩니다. 늘 0과 1 사이이고 합이 1인 것은 요청마다 새로 계산하는 어텐션 비중(0.80, 0.20 같은 값)입니다.",
      },
      easy: {
        text: "두 '무게'는 사는 곳과 수명이 다릅니다. 하나는 파일에 저장돼 모든 요청이 같이 쓰고, 다른 하나는 계산 중에만 잠깐 생깁니다.",
        figure: {
          kind: "compare",
          caption: "이름은 비슷해도 다른 두 값",
          columns: [
            { title: "모델 가중치", tone: "store", items: ["학습으로 정한 고정값", "음수·0·양수 모두 가능", "모델 파일에 저장"] },
            { title: "어텐션 비중", tone: "accent", items: ["요청·위치마다 새로 계산", "0과 1 사이, 합 1", "저장하지 않음"] },
          ],
        },
      },
    },
  },
  {
    id: "moe-router",
    layer: "model",
    kind: "원리",
    concept: "MoE 전문가와 라우터",
    question: "MoE의 전문가는 모델의 무엇을 대신할까?",
    aliases: ["MoE는 모델을 여러 개로 나눈 거야?", "router는 무엇을 고를까?", "전문가는 몇 개가 실행돼?", "총 가중치가 비슷하면 성능도 비슷해?", "활성 파라미터는 무엇이야?", "30B MoE는 3B 메모리에 올라가?"],
    prereq: ["attention-ffn"],
    deeper: [
      { label: "Mixture-of-Experts", href: "/cs/ai/mixture-of-experts#overview" },
      { label: "Load balancing loss", href: "/cs/ai/moe-routing-and-load-balancing" },
      { label: "Mixture-of-Experts · 시스템 비용", href: "/cs/ai/mixture-of-experts#system-cost" },
      { label: "토큰 하나가 나오기까지 · 10절", href: "/cs/ai/llm-token-big-picture#moe" },
    ],
    owners: ["conditional-expert-ffn", "token-router-topk", "moe-total-active-parameter-ledger"],
    shorts: { spec: "moe", href: "/cs/ai/llm-token-big-picture#moe" },
    tiers: {
      basic: {
        text: "층 안의 FFN 자리 하나를 대신합니다. 작은 FFN 여러 개(전문가)를 두고, 라우터가 토큰마다 전문가 k개를 골라 그 결과만 섞습니다. 어텐션과 KV 캐시는 dense 모델과 똑같이 계산하고 저장합니다.",
      },
      deep: {
        text: "총 가중치가 비슷해도 저장과 계산은 따로 셉니다. Qwen3-32B(dense, 32.8B)와 Qwen3-30B-A3B(MoE, 30.5B)는 BF16 가중치가 약 66GB 대 61GB로 비슷하지만, 토큰 하나의 계산은 32.8B 대 활성 3.3B입니다. 답의 품질은 이 숫자로 말할 수 없고 평가로 따로 잽니다.",
        source: { label: "Qwen3-32B 공식 모델 카드", href: "https://huggingface.co/Qwen/Qwen3-32B" },
        figure: {
          kind: "compare",
          caption: "메모리는 전체, 계산은 활성 기준",
          columns: [
            { title: "Qwen3-32B", tone: "base", items: ["가중치 약 66GB", "토큰당 32.8B 계산"] },
            { title: "Qwen3-30B-A3B", tone: "accent", items: ["가중치 약 61GB", "토큰당 3.3B 계산"] },
          ],
        },
      },
      zoom: {
        text: "MoE 층의 FFN 칸을 확대하면 라우터와 전문가 묶음이 보입니다. Qwen3-30B-A3B는 전문가 128개를 모두 메모리에 두고 토큰마다 8개만 실행합니다.",
        source: { label: "Qwen3-30B-A3B 공식 모델 카드", href: "https://huggingface.co/Qwen/Qwen3-30B-A3B" },
        figure: {
          kind: "nest",
          caption: "FFN 자리를 확대한 MoE",
          path: ["모델 계산", "1개 층", "FFN 자리"],
          title: "MoE FFN",
          parts: [
            { label: "라우터", note: "토큰마다 전문가 k개 선택", tone: "accent" },
            { label: "전문가 128개", note: "모두 메모리에 저장", tone: "store" },
            { label: "선택된 8개 실행", note: "결과를 비중대로 섞음" },
          ],
        },
      },
    },
  },
];
