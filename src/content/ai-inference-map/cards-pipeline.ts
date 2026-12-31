import type { MapCard } from "./types.ts";

/**
 * 옆 갈래 칸: 응용 파이프라인(검색·음성). LLM 앞뒤에 붙는 검색·재정렬·음성 단계가 한 요청의 시간과 정답률을 어떻게 나누는지 봅니다.
 * 근거: /cs/ai/rag-pipeline, /cs/ai/retrieval-ranking-funnel, /cs/ai/embedding-evaluation,
 *       /cs/ai/vector-search-and-ann-indexes, /cs/ai/serving-latency-metrics-and-slo.
 * 음성 대화 전용 글은 아직 없어 지연 구간 카드 한 장만 두고, LLM 구간은 측정 글로 잇습니다.
 */
export const PIPELINE_CARDS: readonly MapCard[] = [
  {
    id: "rag-latency",
    layer: "pipeline",
    kind: "실무",
    concept: "RAG 지연 나누기",
    question: "RAG 응답이 느리다. 벡터 DB를 키워야 하나, GPU를 늘려야 하나?",
    aliases: ["RAG 한 요청의 시간은 어디에 드는가?"],
    prereq: ["prefill-decode"],
    deeper: [
      { label: "RAG 파이프라인", href: "/cs/ai/rag-pipeline" },
      { label: "검색과 재정렬: 후보를 넓게 찾고 근거를 좁히는 과정", href: "/cs/ai/retrieval-ranking-funnel" },
    ],
    tiers: {
      basic: {
        text: "먼저 한 요청의 시간을 질의 임베딩, 검색, 재정렬, 생성(첫 토큰과 출력)으로 나눠 잽니다. 검색 결과를 많이 붙이면 입력이 길어져 생성의 prefill이 늘고, 답이 길면 decode가 늡니다. 가장 긴 구간을 줄이는 쪽에 자원을 씁니다.",
        figure: {
          kind: "flow",
          caption: "RAG 한 요청을 구간으로 나누기",
          steps: [
            { label: "질의 임베딩", note: "짧은 입력 한 번" },
            { label: "벡터 검색", note: "인덱스와 후보 수에 따라" },
            { label: "재정렬", note: "후보 수에 비례", tone: "store" },
            { label: "생성", note: "붙인 문서 길이 → prefill, 답 길이 → decode", tone: "warn" },
          ],
        },
      },
    },
  },
  {
    id: "reranker-ceiling",
    layer: "pipeline",
    kind: "실무",
    concept: "재정렬기의 상한",
    question: "재정렬기를 붙였는데 최종 정답률은 조금만 올랐다. 재정렬기가 쓸모없는 건가?",
    aliases: ["재정렬기는 왜 정확하고 왜 느린가?", "큰 재정렬기가 항상 이득인가?", "맨 위 정답률과 상위 k개 안 정답률 중 RAG에서는 무엇을 보나?"],
    prereq: ["rag-latency"],
    deeper: [
      { label: "검색과 재정렬: 후보를 넓게 찾고 근거를 좁히는 과정", href: "/cs/ai/retrieval-ranking-funnel#top-k-depth" },
      { label: "RAG 문맥 조립과 평가", href: "/cs/ai/rag-context-assembly-and-evaluation" },
    ],
    tiers: {
      basic: {
        text: "재정렬기는 검색이 가져온 후보 안의 순서만 바꿉니다. 정답 문서가 후보에 없으면 아무리 잘 줄 세워도 못 찾으므로, 먼저 후보 깊이(top-k)에서의 재현율을 따로 잽니다. 단계마다 지표를 나눠야 어느 단계가 상한인지 보입니다.",
      },
      deep: {
        text: "재정렬기는 질문과 문서를 함께 넣어 쌍마다 계산하므로 정확하지만 후보 수에 비례해 느립니다. 그래서 넓게 찾고 좁은 후보만 재정렬하며, 더 큰 재정렬기는 늘어난 시간만큼 순위가 실제로 오르는지 같은 평가 집합에서 확인합니다.",
      },
    },
  },
  {
    id: "embedding-choice",
    layer: "pipeline",
    kind: "실무",
    concept: "임베딩 모델 고르기",
    question: "공개 벤치마크 점수가 높은 임베딩 모델을 그대로 믿어도 되나?",
    aliases: ["임베딩 모델은 클수록 검색이 잘 되나?", "임베딩 모델을 낮은 정밀도로 줄이면 검색 품질이 떨어지나?", "검색 평가용 문서 집합을 직접 만든다면 어떻게 어렵게 만드나?"],
    prereq: ["reranker-ceiling"],
    deeper: [
      { label: "Embedding Evaluation: 정답 집합에서 품질–비용 Frontier까지", href: "/cs/ai/embedding-evaluation" },
      { label: "Embedding fine-tuning", href: "/cs/ai/embedding-model-fine-tuning" },
    ],
    tiers: {
      basic: {
        text: "공개 점수는 여러 과제와 언어의 평균이라 내 문서·내 질문과 다를 수 있습니다. 실제 질문과 정답 문서로 작은 평가 집합을 만들어 후보 모델을 같은 지표로 비교하고, 크기와 지연까지 함께 놓고 고릅니다.",
      },
      deep: {
        text: "평가 집합이 쉬우면 모델 차이가 안 보입니다. 서로 비슷하지만 정답이 아닌 문서를 일부러 섞어 두어야 실제로 헷갈리는 경우에서 모델이 갈립니다. 같은 집합으로 크기·정밀도를 바꾼 후보도 함께 재면 품질과 비용의 경계가 보입니다.",
      },
    },
  },
  {
    id: "vector-quant",
    layer: "pipeline",
    kind: "원리",
    concept: "벡터 양자화와 재채점",
    question: "벡터 DB에서 벡터 양자화를 켜면 무엇이 빨라지고 무엇을 내주나?",
    aliases: ["양자화 후 recall이라는 숫자는 무엇에 대한 비율인가?"],
    prereq: ["embedding-choice"],
    deeper: [{ label: "벡터 검색: 전수 비교에서 IVF·PQ까지", href: "/cs/ai/vector-search-and-ann-indexes#pq" }],
    tiers: {
      basic: {
        text: "벡터를 적은 비트로 줄이면 메모리에 더 많이 올리고 거리 계산이 빨라지지만, 거리가 근사가 되어 순위가 일부 바뀝니다. 그래서 줄인 벡터로 후보를 넉넉히 뽑은 뒤 원래 벡터로 다시 점수를 매겨 순위를 되돌립니다.",
      },
      deep: {
        text: "이때 재현율은 보통 정답 문서가 아니라 전수 비교로 찾은 최근접 이웃을 기준으로 한 비율입니다. 근사 검색이 전수 비교를 얼마나 따라가는지는 알려 주지만, 그 이웃이 질문의 정답인지는 따로 재야 합니다.",
      },
    },
  },
  {
    id: "voice-latency",
    layer: "pipeline",
    kind: "원리",
    concept: "음성 대화의 첫 소리",
    question: "음성 대화에서 말이 끝난 뒤 첫 소리까지의 지연은 어떤 구간의 합인가?",
    aliases: ["음성 대화에서 말 끝 → 첫 소리 지연을 단계별로 어떻게 나눠 재나?", "음성 합성을 한 번에 끝내는 방식과 조각 단위 스트리밍은 체감 지연이 왜 다른가?", "말이 끝났는지는 무엇으로 판단하나?"],
    prereq: ["ttft-tpot"],
    deeper: [{ label: "TTFT·TPOT·ITL과 SLO", href: "/cs/ai/serving-latency-metrics-and-slo" }],
    tiers: {
      basic: {
        text: "말이 끝났다고 판단하는 시간, 음성 인식이 문장을 확정하는 시간, LLM의 첫 토큰 시간, 음성 합성이 첫 소리 조각을 내는 시간의 합입니다. 합성을 문장 조각 단위로 스트리밍하면 답 전체를 기다리지 않아 첫 소리가 당겨집니다.",
        figure: {
          kind: "flow",
          caption: "말 끝에서 첫 소리까지",
          steps: [
            { label: "턴 종료 판단", note: "침묵을 얼마나 기다리나" },
            { label: "음성 인식 확정", note: "마지막 조각 처리" },
            { label: "LLM 첫 토큰", note: "TTFT", tone: "accent" },
            { label: "음성 합성 첫 조각", note: "첫 문장만 먼저", tone: "store" },
          ],
        },
      },
    },
  },
  {
    id: "realtime-world-model",
    layer: "pipeline",
    kind: "원리",
    concept: "영상 월드 모델 서빙",
    question: "키를 누르면 바로 화면이 나오는 영상 모델 서버는 LLM 서버와 무엇이 다른가요?",
    aliases: ["늦은 프레임은 왜 느린 토큰과 다른가?", "영상 월드 모델은 GPU 한 장에 몇 명을 얹나?", "영상 스트림의 캐시는 왜 굴러가야 하나?"],
    prereq: ["kv-cache"],
    deeper: [
      { label: "프레임 하나의 일의 양", href: "/cs/ai/realtime-world-model-serving#workload" },
      { label: "묶음 처리와 반응 지연", href: "/cs/ai/realtime-world-model-serving#chunk" },
      { label: "캐시에는 끝난 프레임만 들어갑니다", href: "/cs/ai/realtime-world-model-serving#cache" },
      { label: "사용자 한 명이 GPU를 계속 쥡니다", href: "/cs/ai/realtime-world-model-serving#session" },
    ],
    tiers: {
      basic: {
        text: "채팅에서 늦은 토큰은 느린 것이지만 영상에서 늦은 프레임은 끊김이라 마감 지표입니다. 잡음 제거 스텝마다 순전파 한 번으로 한 프레임의 모든 토큰을 함께 처리합니다. 사용자마다 캐시가 따로여서 GPU를 세션 내내 붙들기 쉽습니다.",
      },
      easy: {
        text: "초당 20장이면 한 프레임에 쓸 시간이 50ms입니다. 프레임당 256 토큰, 잡음 제거 4번, 1.6B 모델이면 한 프레임이 마감의 약 3분의 1을 쓰고 GPU 한 장에 2스트림이지만, 140억 모델이면 스트림 하나에 GPU 3장 이상이 듭니다(설명용 가정).",
      },
      deep: {
        text: "캐시에는 끝난 프레임만 올라가고 지금 프레임은 스텝마다 다시 계산합니다. 192프레임(9.6초) 맥락이 4.5 GiB라 한 시간은 TiB 단위여서, 가장 오래된 프레임을 지우며 굴리는 캐시를 씁니다. 버린 장면은 카메라가 돌아오면 다른 모양이 될 수 있습니다. 4장 묶음으로 내면 처리량은 오르지만 최악의 반응이 약 58ms에서 233ms로 늦어집니다.",
      },
    },
  },
];
