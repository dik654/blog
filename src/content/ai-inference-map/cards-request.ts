import type { MapCard } from "./types.ts";

/**
 * 칸: 사용자 요청. 문장이 토큰 번호와 벡터가 되고, 답이 한 토큰씩 돌아오는 자리입니다.
 * 근거: /cs/ai/llm-token-big-picture(2~3절), Llama 3.1 8B config.json 공개 사본.
 */
export const REQUEST_CARDS: readonly MapCard[] = [
  {
    id: "token-count",
    layer: "request",
    kind: "실무",
    concept: "모델마다 다른 토큰 수",
    question: "같은 문서를 보냈는데 모델마다 토큰 수가 다르게 찍히는 이유는?",
    aliases: ["모델을 바꾸니 문맥 한도에 걸리는 지점이 달라졌어", "토큰 수는 글자 수와 같아?", "토크나이저 효율은 어떻게 비교해?"],
    prereq: ["token-ids"],
    deeper: [
      { label: "토크나이저 · 비교", href: "/cs/ai/tokenizer#comparison" },
      { label: "Context window: Token budget", href: "/cs/ai/context-window-optimization" },
    ],
    owners: ["tokenizer-efficiency"],
    tiers: {
      basic: {
        text: "모델마다 토크나이저와 어휘가 달라 같은 문장도 다른 개수로 잘리기 때문입니다. 문맥 한도와 KV 캐시 크기는 글자가 아니라 이 토큰 수로 세므로, 모델을 바꾸면 같은 문서가 한도에 걸리는 지점도 달라집니다.",
      },
      deep: {
        text: "토크나이저끼리 비교할 때는 문서 하나의 토큰 수 대신 원문 바이트 수로 나눈 값(바이트당 토큰 수)을 씁니다. 별도 단어 분리 없이 한글·코드·URL을 같은 분모로 비교할 수 있고, 값이 작을수록 같은 글을 적은 토큰으로 담습니다. special token을 셀지도 미리 고정합니다.",
        figure: {
          kind: "flow",
          caption: "토큰 수를 비교하는 순서",
          steps: [
            { label: "같은 원문", note: "바이트 수를 먼저 셈" },
            { label: "토크나이저별 토큰 수", note: "special token 포함 여부 고정", tone: "accent" },
            { label: "바이트당 토큰 수", note: "작을수록 압축이 좋음", tone: "store" },
          ],
          links: ["각 토크나이저로 자르기", "÷ 바이트 수"],
        },
      },
    },
  },
  {
    id: "token-ids",
    layer: "request",
    kind: "원리",
    concept: "토큰 ID",
    question: "모델은 글자를 읽을까, 숫자를 읽을까?",
    aliases: ["모델 입력은 글자야 숫자야?", "토크나이저는 무엇을 바꿀까?", "임베딩 조회는 계산일까?"],
    prereq: [],
    deeper: [
      { label: "토크나이저: 텍스트를 토큰으로", href: "/cs/ai/tokenizer" },
      { label: "토큰 하나가 나오기까지 · 3절", href: "/cs/ai/llm-token-big-picture#token-ids" },
      { label: "Transformer 아키텍처 · 입력", href: "/cs/ai/transformer-architecture#input-contract" },
    ],
    owners: ["token-embedding", "tokenizer-checkpoint-compatibility"],
    shorts: { spec: "tokens", href: "/cs/ai/llm-token-big-picture#token-ids" },
    tiers: {
      basic: {
        text: "숫자를 읽습니다. 토크나이저가 문장을 토큰으로 자르고 토큰마다 정수 ID를 붙입니다. 모델은 그 ID로 임베딩 표의 한 행을 꺼내 벡터로 바꾼 뒤부터 계산합니다.",
        figure: {
          kind: "flow",
          caption: "문장이 벡터가 되기까지",
          steps: [
            { label: "문장", note: "사용자가 보낸 글자" },
            { label: "토큰 ID [42, 17]", note: "번호는 설명용 가정", tone: "accent" },
            { label: "벡터 2개", note: "표의 42번 행과 17번 행", tone: "store" },
          ],
          links: ["토크나이저", "임베딩 표 조회"],
        },
      },
      easy: {
        text: "사전 쪽수를 떠올리면 됩니다. 42라는 번호에 뜻이 있는 것이 아니라, 42번 행에 학습으로 정해진 숫자가 들어 있을 뿐입니다. 같은 ID는 어느 문장에서 나오든 같은 행을 꺼내고, 문맥에 따른 차이는 뒤의 층이 만듭니다.",
      },
      deep: {
        text: "Llama 3.1 8B의 표는 어휘 128,256행 × 4,096열입니다. 토크나이저와 표는 한 쌍이라, 다른 모델의 토크나이저로 자르면 같은 문장도 다른 번호가 나오고 이 모델의 표에서 엉뚱한 행을 꺼냅니다. 그래서 모델을 받을 때 토크나이저 파일을 함께 받습니다.",
        source: { label: "Llama 3.1 8B config.json (공개 사본)", href: "https://huggingface.co/unsloth/Llama-3.1-8B/blob/main/config.json" },
      },
    },
  },
  {
    id: "hidden-size",
    layer: "request",
    kind: "원리",
    concept: "벡터 차원(hidden size)",
    question: "토큰 벡터는 왜 4차원, 혹은 4,096차원일까?",
    aliases: ["왜 4차원이야?", "차원이 뭐야?", "hidden_size는 무엇을 뜻할까?", "벡터 칸 수는 누가 정해?"],
    prereq: ["token-ids"],
    deeper: [
      { label: "신경망 · 은닉 표현", href: "/cs/ai/neural-network#black-box" },
      { label: "토큰 하나가 나오기까지 · 3절", href: "/cs/ai/llm-token-big-picture#token-ids" },
    ],
    owners: ["hidden-representation"],
    tiers: {
      basic: {
        text: "차원은 벡터에 든 숫자(성분)의 개수입니다. 설명 그림의 4차원은 그리기 쉽게 줄인 값이고, 실제 크기는 모델 설정 파일의 hidden_size가 정합니다. Llama 3.1 8B는 4,096입니다.",
      },
      easy: {
        text: "사람 한 명을 키·몸무게·나이·시력 네 숫자로 적으면 4차원 벡터입니다. 칸 하나하나가 성분이고, 칸 수가 차원입니다. 모델의 칸은 사람이 이름 붙인 항목이 아니라 학습으로 정해진 숫자라는 점만 다릅니다.",
        figure: {
          kind: "compare",
          caption: "칸 수가 곧 차원",
          columns: [
            { title: "설명용 4차원", tone: "accent", items: ["[0.2, -1.3, 0.7, 0.0]", "칸 4개"] },
            { title: "Llama 3.1 8B", tone: "store", items: ["숫자 4,096개", "hidden_size = 4096"] },
          ],
        },
      },
      deep: {
        text: "hidden_size는 임베딩 표의 열 수이자 모든 층이 주고받는 벡터 크기입니다. 층의 출력을 입력에 더하는 잔차 연결이 있어서 층마다 크기가 같아야 합니다. 층 가중치 행렬의 한 변이 이 값이라, 키우면 가중치 수와 연산량이 함께 커집니다.",
        source: { label: "Llama 3.1 8B config.json (공개 사본)", href: "https://huggingface.co/unsloth/Llama-3.1-8B/blob/main/config.json" },
      },
    },
  },
  {
    id: "autoregressive",
    layer: "request",
    kind: "원리",
    concept: "한 토큰씩 생성",
    question: "답은 한 번에 나올까, 한 토큰씩 나올까?",
    aliases: ["왜 글자가 하나씩 뜨지?", "생성은 몇 번 반복될까?", "다음 토큰은 어떻게 이어 붙어?"],
    prereq: ["token-ids"],
    deeper: [
      { label: "토큰 하나가 나오기까지", href: "/cs/ai/llm-token-big-picture" },
      { label: "vLLM 입문", href: "/cs/ai/vllm-serving" },
    ],
    shorts: { spec: "llm-summary", href: "/cs/ai/llm-token-big-picture#overview" },
    tiers: {
      basic: {
        text: "한 토큰씩 나옵니다. 층을 다 지난 마지막 벡터로 다음 토큰 하나를 고르고, 그 토큰을 입력 끝에 붙여 다시 계산합니다. 질문 전체를 처음 한 번에 처리하는 단계를 prefill, 그 뒤 한 토큰씩 늘리는 단계를 decode라고 부릅니다.",
        figure: {
          kind: "flow",
          caption: "한 바퀴에 토큰 하나",
          steps: [
            { label: "질문 토큰 전체", note: "prefill: 한 번에 계산" },
            { label: "다음 토큰 1개", note: "마지막 벡터로 고름", tone: "accent" },
            { label: "입력 끝에 붙이기", note: "decode: 다시 한 바퀴" },
          ],
          links: ["모든 층 통과", "반복"],
        },
      },
      easy: {
        text: "끝말잇기와 비슷합니다. 한 단어를 말해야 그 단어를 보고 다음 단어를 정할 수 있으니, 100토큰짜리 답은 모델을 100번 돌려야 나옵니다. 화면에 글자가 하나씩 뜨는 것은 연출이 아니라 실제 계산 순서입니다.",
      },
    },
  },
  {
    id: "request-id",
    layer: "request",
    kind: "실무",
    concept: "요청 추적 번호",
    question: "요청 추적 번호는 어디서 만들고 어디까지 들고 가나?",
    aliases: ["요청 추적 번호를 고객이 보낸 값으로 쓰면 안 되는 이유는?", "요청 번호는 어디서 만들고 어디까지 들고 가나?", "고객 식별값은 요청 경로의 어디서 만들어져야 하나?"],
    prereq: ["token-count"],
    deeper: [{ label: "LLM 서빙 운영: Gateway · GPU Fleet · 관측", href: "/cs/ai/llm-serving-ops#observability-aiops" }],
    tiers: {
      basic: {
        text: "가장 바깥 입구가 새로 발급하고 뒤쪽 층은 바꾸지 않고 넘깁니다. 클라이언트가 보낸 값을 기준 키로 쓰면 위조나 충돌이 가능하므로 받은 값은 참고용으로만 남깁니다. 같은 번호로 게이트웨이·선택기·엔진 로그를 이으면 한 요청이 어디서 무엇이 바뀌었는지 따라갈 수 있습니다.",
      },
    },
  },
  {
    id: "stream-commit",
    layer: "request",
    kind: "원리",
    concept: "스트림의 되돌릴 수 없는 지점",
    question: "스트리밍 응답은 어디까지 다른 서버로 다시 보낼 수 있나?",
    aliases: ["스트리밍 응답은 어디까지 재시도할 수 있나?", "첫 토큰이 나간 뒤 서버가 죽으면 다른 지역이 이어 쓸 수 있나?", "끊긴 스트림을 다른 서버에서 이어 쓰게 할 수 있나?"],
    prereq: ["autoregressive"],
    deeper: [
      { label: "리전과 모델 버전을 숨기려면 여섯 번 고르게 됩니다", href: "/cs/ai/region-agnostic-inference-routing#commit-point" },
      { label: "같은 장애라도 요청이 어디까지 갔느냐에 따라 결과가 갈립니다", href: "/cs/ai/inference-failure-absorption#boundary" },
    ],
    tiers: {
      basic: {
        text: "첫 출력 조각이 나가기 전까지입니다. 그 뒤에는 200 상태 코드가 이미 나가 상태 코드로 실패를 알릴 수도 없고, 사용자는 앞부분을 이미 봤습니다. 이후 장애는 스트림 안의 오류 이벤트로 알리고, 다시 받을지는 클라이언트가 정합니다.",
      },
      deep: {
        text: "받은 부분을 assistant 메시지로 붙여 이어 쓰라고 다시 요청할 수는 있습니다. 다만 받은 부분이 입력으로 한 번 더 계산되고, 샘플링이 달라 원래 흐름과 같은 문장으로 이어진다는 보장은 없습니다. 그래서 이어 쓰기는 장애 복구 장치가 아니라 클라이언트가 고르는 선택지로 둡니다.",
      },
    },
  },
];
