import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";

/**
 * 본문 대응: overview(1분 요약) → stopwatch(TTFT·TPOT) → token-ids(토큰화·임베딩 조회).
 * 숫자는 llm-token-big-picture.tsx 머리 주석의 공유 숫자와 같다.
 * 감사: node scripts/audit-short-explainer.mjs (설명에 나온 이름이 그 장면 그림에 있는지)
 */

// ── 1분 요약: 상자 자리 ──────────────────────────────────────────
const USER: ShortNode = { id: "user", label: "사용자", role: "질문을 보냄", x: 4, y: 14, w: 78 };
const QUEUE: ShortNode = { id: "queue", label: "대기줄", role: "차례 기다림", x: 94, y: 14, w: 78 };
const TOKENIZE: ShortNode = { id: "tok", label: "토큰화", role: "글자 → 정수 ID", x: 184, y: 14, w: 78 };
const EMBED: ShortNode = { id: "emb", label: "임베딩 표", role: "ID = 행 번호", x: 274, y: 14, w: 82 };
const LAYERS: ShortNode = { id: "layers", label: "층 ×32", role: "어텐션+FFN", x: 274, y: 92, w: 82 };
const HEAD: ShortNode = { id: "head", label: "LM head", role: "어휘 수만큼 점수", x: 184, y: 92, w: 78 };
const FIRST: ShortNode = { id: "first", label: "첫 토큰", role: "점수에서 하나", x: 94, y: 92, w: 78 };
const CACHE: ShortNode = { id: "cache", label: "KV 캐시", role: "토큰별 K·V", x: 274, y: 164, w: 82, tone: "store" };

export const SUMMARY_SHORT: ShortExplainerSpec = {
  id: "llm-token-summary",
  tag: "LLM 추론 · 1분 요약",
  question: "질문 하나를 보내면 첫 글자가 나오기까지 무슨 일이 일어날까?",
  scenes: [
    {
      label: "보내기",
      title: "보내는 순간 스톱워치가 켜집니다",
      subtitle: "서버는 요청을 받자마자 계산하지 않고 먼저 줄을 세웁니다",
      diagram: {
        nodes: [USER, QUEUE],
        edges: [{ from: "user", to: "queue" }],
        pulses: [{ from: "user", to: "queue", kind: "request", label: "질문" }],
        marks: [{ x: 43, y: 74, text: "TTFT 시작", tone: "accent" }],
        highlight: ["queue"],
      },
      takeaway: "첫 글자까지의 시간 **TTFT**는 보내는 순간부터 잽니다",
      footnote: "TTFT: Time To First Token, 첫 토큰까지 걸린 시간",
      narration: "사용자가 질문을 보내면 서버의 대기줄에 먼저 섭니다. 첫 글자를 받을 때까지의 시간, TTFT는 이 순간부터 흐릅니다.",
      mentions: ["사용자", "대기줄", "TTFT"],
    },
    {
      label: "토큰화",
      title: "글자를 정수로 바꿉니다",
      subtitle: "모델은 글자가 아니라 정수 목록을 받습니다",
      diagram: {
        nodes: [USER, QUEUE, TOKENIZE],
        edges: [{ from: "user", to: "queue" }, { from: "queue", to: "tok" }],
        pulses: [{ from: "queue", to: "tok", kind: "payload", label: "[42, 17]" }],
        marks: [{ x: 43, y: 74, text: "TTFT 시작", tone: "accent" }],
        highlight: ["tok"],
      },
      takeaway: "토큰화가 글자를 **[42, 17]** 같은 정수 ID로 바꿉니다",
      narration: "차례가 오면 토큰화가 문장을 조각으로 자르고, 조각마다 정해진 정수 ID를 붙입니다. 이 예에서는 42와 17 두 개입니다.",
      mentions: ["토큰화", "[42, 17]", "정수 ID"],
    },
    {
      label: "임베딩",
      title: "ID로 표의 행을 꺼냅니다",
      subtitle: "정수 하나가 숫자 수천 개짜리 벡터가 됩니다",
      diagram: {
        nodes: [USER, QUEUE, TOKENIZE, EMBED],
        edges: [{ from: "user", to: "queue" }, { from: "queue", to: "tok" }, { from: "tok", to: "emb" }],
        pulses: [{ from: "tok", to: "emb", kind: "payload" }],
        marks: [{ x: 43, y: 74, text: "TTFT 시작", tone: "accent" }],
        highlight: ["emb"],
      },
      takeaway: "ID는 임베딩 표의 **행 번호**입니다",
      narration: "임베딩 표에서 42번 행과 17번 행을 꺼냅니다. 꺼낸 행 하나가 그 토큰의 벡터입니다.",
      mentions: ["임베딩 표", "행 번호"],
    },
    {
      label: "32개 층",
      title: "벡터가 층을 차례로 지납니다",
      subtitle: "층마다 같은 토큰의 벡터를 조금씩 고쳐 씁니다",
      diagram: {
        nodes: [USER, QUEUE, TOKENIZE, EMBED, LAYERS],
        edges: [{ from: "user", to: "queue" }, { from: "queue", to: "tok" }, { from: "tok", to: "emb" }, { from: "emb", to: "layers", label: "벡터" }],
        pulses: [{ from: "emb", to: "layers", kind: "payload" }],
        marks: [{ x: 43, y: 74, text: "TTFT 시작", tone: "accent" }],
        highlight: ["layers"],
      },
      takeaway: "벡터가 **층 ×32**를 하나씩 지나며 고쳐집니다",
      narration: "Llama 3.1 8B라면 층 ×32를 지납니다. 층 하나는 어텐션과 FFN 한 묶음이고, 지날 때마다 벡터가 고쳐집니다.",
      mentions: ["층 ×32", "어텐션", "FFN"],
    },
    {
      label: "K·V 저장",
      title: "층마다 K·V를 적어 둡니다",
      subtitle: "다음 토큰이 다시 읽을 값입니다",
      diagram: {
        nodes: [USER, QUEUE, TOKENIZE, EMBED, LAYERS, CACHE],
        edges: [
          { from: "user", to: "queue" }, { from: "queue", to: "tok" }, { from: "tok", to: "emb" },
          { from: "emb", to: "layers", label: "벡터" }, { from: "layers", to: "cache" },
        ],
        pulses: [{ from: "layers", to: "cache", kind: "payload", label: "K·V 쓰기" }],
        marks: [{ x: 43, y: 74, text: "TTFT 시작", tone: "accent" }],
        highlight: ["cache"],
      },
      takeaway: "층마다 토큰의 **K·V**를 KV 캐시에 적어 둡니다",
      narration: "질문 전체를 한 번에 처리하는 이 단계를 prefill이라 부릅니다. 이때 층마다 각 토큰의 K·V를 KV 캐시에 적어 둡니다.",
      mentions: ["K·V", "KV 캐시"],
    },
    {
      label: "점수",
      title: "마지막 벡터를 점수로 바꿉니다",
      subtitle: "어휘에 있는 토큰마다 점수 하나",
      diagram: {
        nodes: [USER, QUEUE, TOKENIZE, EMBED, LAYERS, CACHE, HEAD],
        edges: [
          { from: "user", to: "queue" }, { from: "queue", to: "tok" }, { from: "tok", to: "emb" },
          { from: "emb", to: "layers", label: "벡터" }, { from: "layers", to: "cache" }, { from: "layers", to: "head" },
        ],
        pulses: [{ from: "layers", to: "head", kind: "payload" }],
        marks: [{ x: 43, y: 74, text: "TTFT 시작", tone: "accent" }, { x: 223, y: 150, text: "128,256개 점수" }],
        highlight: ["head"],
      },
      takeaway: "LM head가 **어휘 수만큼 점수**를 냅니다",
      narration: "32층을 나온 마지막 벡터를 LM head가 받아, 어휘에 있는 128,256개 토큰마다 점수를 매깁니다.",
      mentions: ["LM head", "어휘 수만큼 점수", "128,256개"],
    },
    {
      label: "첫 토큰",
      title: "점수에서 하나를 골라 보냅니다",
      subtitle: "여기서 스톱워치가 멈춥니다",
      diagram: {
        nodes: [USER, QUEUE, TOKENIZE, EMBED, LAYERS, CACHE, HEAD, FIRST],
        edges: [
          { from: "user", to: "queue" }, { from: "queue", to: "tok" }, { from: "tok", to: "emb" },
          { from: "emb", to: "layers", label: "벡터" }, { from: "layers", to: "cache" }, { from: "layers", to: "head" },
          { from: "head", to: "first" }, { from: "first", to: "user" },
        ],
        pulses: [{ from: "first", to: "user", kind: "payload" }],
        marks: [{ x: 43, y: 74, text: "TTFT 시작", tone: "accent" }, { x: 133, y: 150, text: "TTFT 끝", tone: "accent" }],
        highlight: ["first"],
      },
      takeaway: "**첫 토큰**이 사용자에게 닿으면 TTFT가 끝납니다",
      narration: "점수에서 토큰 하나를 고르면 그것이 첫 토큰입니다. 이 토큰이 사용자에게 닿는 순간 TTFT 측정이 끝납니다.",
      mentions: ["첫 토큰", "사용자", "TTFT"],
    },
    {
      label: "다음 토큰",
      title: "다음 토큰부터는 캐시를 읽습니다",
      subtitle: "새로 계산하는 건 방금 고른 토큰 한 줄뿐",
      diagram: {
        nodes: [USER, QUEUE, TOKENIZE, EMBED, LAYERS, CACHE, HEAD, FIRST],
        edges: [
          { from: "user", to: "queue" }, { from: "queue", to: "tok" }, { from: "tok", to: "emb" },
          { from: "emb", to: "layers", label: "벡터" }, { from: "layers", to: "cache" }, { from: "layers", to: "head" },
          { from: "head", to: "first" }, { from: "first", to: "user" },
        ],
        pulses: [
          { from: "layers", to: "cache", kind: "request" },
          { from: "cache", to: "layers", kind: "payload", delay: 0.9 },
        ],
        marks: [{ x: 133, y: 150, text: "다시 입력 → TPOT", tone: "accent" }, { x: 262, y: 194, text: "읽기", anchor: "end" }],
        highlight: ["cache"],
      },
      takeaway: "다음부터는 **KV 캐시를 읽고** 한 토큰만 새로 계산합니다",
      footnote: "TPOT: Time Per Output Token, 첫 토큰 뒤 토큰 하나당 걸린 시간",
      narration: "방금 고른 첫 토큰을 다시 입력으로 넣습니다. 이번에는 앞 토큰들의 K·V를 KV 캐시에서 읽기만 하므로, 토큰 하나당 시간인 TPOT는 TTFT보다 훨씬 짧습니다.",
      mentions: ["첫 토큰", "KV 캐시", "TPOT", "읽기"],
    },
  ],
};

// ── a. TTFT는 클라이언트 스톱워치 ─────────────────────────────────
const CLIENT: ShortNode = { id: "client", label: "클라이언트", role: "스톱워치를 든 쪽", x: 4, y: 12, w: 96 };
const SERVER: ShortNode = { id: "server", label: "서버", role: "추론 엔진", x: 260, y: 12, w: 96 };
const S_QUEUE: ShortNode = { id: "q", label: "대기 큐", role: "차례 대기", x: 4, y: 96, w: 82 };
const S_TOKEN: ShortNode = { id: "t", label: "토큰화", role: "글자→ID", x: 94, y: 96, w: 82 };
const S_PREFILL: ShortNode = { id: "p", label: "prefill", role: "질문 전체 계산", x: 184, y: 96, w: 82 };
const S_SEND: ShortNode = { id: "s", label: "첫 토큰 전송", role: "네트워크", x: 274, y: 96, w: 82 };
const S_NEXT: ShortNode = { id: "n", label: "다음 토큰", role: "한 토큰씩", x: 274, y: 164, w: 82 };

const PIPE = [
  { from: "q", to: "t" },
  { from: "t", to: "p" },
  { from: "p", to: "s" },
] as const;

export const STOPWATCH_SHORT: ShortExplainerSpec = {
  id: "llm-token-stopwatch",
  tag: "a · TTFT와 TPOT",
  question: "첫 토큰까지의 시간에는 무엇이 들어갈까?",
  scenes: [
    {
      label: "스톱워치",
      title: "TTFT는 클라이언트가 잽니다",
      subtitle: "서버 안 계산 시간만이 아닙니다",
      diagram: {
        nodes: [CLIENT, SERVER],
        edges: [{ from: "client", to: "server" }],
        pulses: [{ from: "client", to: "server", kind: "request", label: "요청" }],
        marks: [{ x: 180, y: 76, text: "TTFT = 보낸 시각 → 첫 토큰 받은 시각", tone: "accent" }],
        highlight: ["client"],
      },
      takeaway: "**TTFT**는 클라이언트 쪽 스톱워치입니다",
      narration: "클라이언트가 요청을 보낸 시각에 스톱워치를 켜고, 서버가 보낸 첫 토큰을 받은 시각에 끕니다. 그 사이의 모든 일이 TTFT에 들어갑니다.",
      mentions: ["클라이언트", "서버", "TTFT"],
    },
    {
      label: "대기 큐",
      title: "먼저 줄을 섭니다",
      subtitle: "앞 요청이 많으면 계산은 시작도 못 합니다",
      diagram: {
        nodes: [CLIENT, SERVER, S_QUEUE],
        edges: [{ from: "client", to: "server" }, { from: "server", to: "q" }],
        marks: [{ x: 45, y: 152, text: "+200ms 대기", tone: "warn" }],
        highlight: ["q"],
      },
      takeaway: "대기 큐에서 **200ms** 더 기다리면 TTFT도 **200ms** 늘어납니다",
      narration: "서버가 바쁘면 요청은 대기 큐에서 차례를 기다립니다. 모델이 빨라도 큐에서 200ms를 더 기다리면 TTFT는 정확히 200ms 늘어납니다.",
      mentions: ["대기 큐", "200ms"],
    },
    {
      label: "토큰화·prefill",
      title: "자르고, 질문 전체를 계산합니다",
      subtitle: "질문이 길수록 prefill이 길어집니다",
      diagram: {
        nodes: [CLIENT, SERVER, S_QUEUE, S_TOKEN, S_PREFILL],
        edges: [{ from: "client", to: "server" }, { from: "server", to: "q" }, PIPE[0], PIPE[1]],
        pulses: [{ from: "t", to: "p", kind: "payload" }],
        marks: [{ x: 45, y: 152, text: "+200ms 대기", tone: "warn" }],
        highlight: ["t", "p"],
      },
      takeaway: "토큰화와 **prefill**도 모두 TTFT 안에 있습니다",
      narration: "차례가 오면 토큰화로 정수 ID를 만들고, prefill에서 질문의 모든 토큰을 한 번에 계산해 첫 토큰을 고릅니다.",
      mentions: ["토큰화", "prefill"],
    },
    {
      label: "전송",
      title: "첫 토큰이 네트워크를 건넙니다",
      subtitle: "여기서 스톱워치가 멈춥니다",
      diagram: {
        nodes: [CLIENT, SERVER, S_QUEUE, S_TOKEN, S_PREFILL, S_SEND],
        edges: [{ from: "client", to: "server" }, { from: "server", to: "q" }, ...PIPE, { from: "s", to: "client" }],
        pulses: [{ from: "s", to: "client", kind: "payload", label: "첫 토큰" }],
        marks: [{ x: 45, y: 152, text: "+200ms 대기", tone: "warn" }],
        highlight: ["s"],
      },
      takeaway: "TTFT = **대기 + 토큰화 + prefill + 전송**",
      narration: "첫 토큰 전송까지 끝나야 클라이언트 스톱워치가 멈춥니다. 그래서 TTFT는 대기 큐, 토큰화, prefill, 전송을 모두 더한 값입니다.",
      mentions: ["첫 토큰 전송", "클라이언트", "대기 큐", "토큰화", "prefill"],
    },
    {
      label: "TPOT",
      title: "그다음부터는 토큰 하나씩",
      subtitle: "TPOT는 토큰 사이 평균 간격입니다",
      diagram: {
        nodes: [CLIENT, SERVER, S_QUEUE, S_TOKEN, S_PREFILL, S_SEND, S_NEXT],
        edges: [{ from: "client", to: "server" }, { from: "server", to: "q" }, ...PIPE, { from: "s", to: "client" }, { from: "s", to: "n" }],
        pulses: [{ from: "s", to: "n", kind: "payload" }],
        marks: [{ x: 45, y: 152, text: "+200ms 대기", tone: "warn" }, { x: 268, y: 190, text: "TPOT = 토큰당", tone: "accent", anchor: "end" }],
        highlight: ["n"],
      },
      takeaway: "TPOT는 첫 토큰 뒤 **토큰 하나당** 걸린 시간입니다",
      narration: "첫 토큰 뒤로 다음 토큰이 하나씩 나옵니다. 토큰 사이 간격의 평균이 TPOT이고, 긴 답의 체감 속도를 정합니다.",
      mentions: ["다음 토큰", "TPOT"],
    },
  ],
};

// ── b·c. 토큰화와 임베딩 조회 ─────────────────────────────────────
const TEXT: ShortNode = { id: "text", label: "입력 문장", role: "글자 그대로", x: 4, y: 14, w: 90 };
const TOKENIZER: ShortNode = { id: "tokenizer", label: "토크나이저", role: "조각 → 번호", x: 132, y: 14, w: 90 };
const IDS: ShortNode = { id: "ids", label: "[42, 17]", role: "정수 ID 두 개", x: 262, y: 14, w: 94 };
const ROW17: ShortNode = { id: "r17", label: "행 17 │ 0.2 −0.1 0.7 0.0", x: 4, y: 124, w: 150, h: 22 };
const ROW42: ShortNode = { id: "r42", label: "행 42 │ 0.5 0.3 −0.4 0.1", x: 4, y: 152, w: 150, h: 22 };
const OUT: ShortNode = { id: "out", label: "2행 × 4열", role: "[42, 17]의 벡터", x: 236, y: 122, w: 120, h: 44, tone: "accent" };

export const TOKEN_SHORT: ShortExplainerSpec = {
  id: "llm-token-embedding",
  tag: "b·c · 토큰화와 임베딩",
  question: "글자는 어떻게 모델이 계산할 수 있는 숫자가 될까?",
  scenes: [
    {
      label: "입력 문장",
      title: "모델은 글자를 그대로 못 받습니다",
      subtitle: "먼저 정해진 조각으로 자릅니다",
      diagram: {
        nodes: [TEXT, TOKENIZER],
        edges: [{ from: "text", to: "tokenizer" }],
        pulses: [{ from: "text", to: "tokenizer", kind: "payload" }],
        highlight: ["tokenizer"],
      },
      takeaway: "입력 문장은 **토크나이저**가 먼저 받습니다",
      narration: "입력 문장은 토크나이저로 갑니다. 토크나이저는 미리 정한 조각 목록에 맞춰 문장을 자릅니다.",
      mentions: ["입력 문장", "토크나이저"],
    },
    {
      label: "정수 ID",
      title: "조각마다 번호가 붙습니다",
      subtitle: "이 예에서는 조각 두 개",
      diagram: {
        nodes: [TEXT, TOKENIZER, IDS],
        edges: [{ from: "text", to: "tokenizer" }, { from: "tokenizer", to: "ids" }],
        pulses: [{ from: "tokenizer", to: "ids", kind: "payload" }],
        highlight: ["ids"],
      },
      takeaway: "문장이 **[42, 17]**, 정수 ID 두 개가 됩니다",
      footnote: "42와 17은 설명용 번호입니다(가정). 실제 번호는 토크나이저마다 다릅니다.",
      narration: "토크나이저는 조각마다 어휘 목록의 번호를 붙입니다. 이 예에서는 정수 ID 42와 17, 곧 [42, 17]입니다.",
      mentions: ["[42, 17]", "정수 ID"],
    },
    {
      label: "임베딩 표",
      title: "번호는 표의 행 번호입니다",
      subtitle: "표 = 어휘 수 행 × 은닉 차원 열",
      diagram: {
        nodes: [TEXT, TOKENIZER, IDS, ROW17, ROW42],
        edges: [{ from: "text", to: "tokenizer" }, { from: "tokenizer", to: "ids" }],
        marks: [{ x: 79, y: 96, text: "임베딩 표 (설명용 4열)", tone: "accent" }, { x: 79, y: 114, text: "행 0 … 어휘 수만큼" }],
        highlight: ["r17", "r42"],
      },
      takeaway: "ID는 **임베딩 표의 행 번호**입니다",
      footnote: "표의 숫자는 설명용 값입니다(가정). 실제 표는 학습으로 정해집니다.",
      narration: "임베딩 표는 어휘 수만큼 행이 있고, 열은 은닉 차원 수입니다. 설명을 위해 4열로 줄였습니다. 42는 행 42, 17은 행 17을 뜻합니다.",
      mentions: ["임베딩 표", "행 42", "행 17"],
    },
    {
      label: "행 꺼내기",
      title: "두 행을 꺼내 쌓습니다",
      subtitle: "곱셈이 아니라 조회입니다",
      diagram: {
        nodes: [TEXT, TOKENIZER, IDS, ROW17, ROW42, OUT],
        edges: [{ from: "text", to: "tokenizer" }, { from: "tokenizer", to: "ids" }, { from: "r42", to: "out" }, { from: "r17", to: "out" }],
        pulses: [
          { from: "ids", to: "out", kind: "request", label: "행 42, 17" },
          { from: "r42", to: "out", kind: "payload", delay: 0.6 },
          { from: "r17", to: "out", kind: "payload", delay: 1.0 },
        ],
        marks: [{ x: 79, y: 96, text: "임베딩 표 (설명용 4열)", tone: "accent" }, { x: 79, y: 114, text: "행 0 … 어휘 수만큼" }],
        highlight: ["out"],
      },
      takeaway: "[42, 17] → **2행 × 4열** 숫자 묶음",
      narration: "행 42와 행 17을 꺼내 순서대로 쌓으면 2행 × 4열 숫자 묶음이 됩니다. 토큰 하나가 행 하나, 숫자 4개짜리 벡터입니다.",
      mentions: ["행 42", "행 17", "2행 × 4열"],
    },
    {
      label: "실제 크기",
      title: "실제 표는 훨씬 큽니다",
      subtitle: "같은 ID는 언제나 같은 행",
      diagram: {
        nodes: [TEXT, TOKENIZER, IDS, ROW17, ROW42, OUT],
        edges: [{ from: "text", to: "tokenizer" }, { from: "tokenizer", to: "ids" }, { from: "r42", to: "out" }, { from: "r17", to: "out" }],
        marks: [
          { x: 79, y: 96, text: "임베딩 표 (설명용 4열)", tone: "accent" }, { x: 79, y: 114, text: "행 0 … 어휘 수만큼" },
          { x: 356, y: 188, text: "Llama 3.1 8B: 128,256행 × 4,096열", anchor: "end" },
          { x: 356, y: 202, text: "어휘 5만이면 50,000행 × 4,096열", anchor: "end" },
        ],
        highlight: ["r42"],
      },
      takeaway: "Llama 3.1 8B 표는 **128,256행 × 4,096열**입니다",
      narration: "Llama 3.1 8B의 공식 설정은 어휘 128,256개, 은닉 차원 4,096입니다. 어휘가 5만 개인 모델이라면 50,000행 × 4,096열이고, 행 42는 어느 문장에서 나오든 같은 벡터입니다.",
      mentions: ["Llama 3.1 8B", "128,256행 × 4,096열", "50,000행 × 4,096열", "행 42"],
    },
  ],
};
