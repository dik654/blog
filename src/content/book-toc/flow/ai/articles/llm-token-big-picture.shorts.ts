// 장면 1 overview, 장면 2 stopwatch, 장면 3 token-ids, 장면 4 layers, 장면 5 inside-layer, 장면 6 previous-tokens, 장면 7 kv-cache, 장면 8 kv-size, 장면 9 batch, 장면 10 moe, 장면 11 moe-batch, 장면 12 limits
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/llm-token-big-picture(1권 1부 1장 1.1절). 장 층(chapter:token-to-next-token)의 "큰 그림" 칸(C1·R0)을 확대한 그림이다.
 * 질문 하나: 문장 한 줄은 어떤 길을 지나 토큰 하나가 되고, 그 길을 서버는 어떻게 쓸까?
 * 구체물: 문장(속이 빈 분홍 원, 위 층과 같은 C0·R0 자리). 설명용 문장 "오늘 날씨 어때?"가 대기줄 → 토크나이저 → 임베딩 표 → 층 ×32 → 토큰 하나로 가고,
 * 그 길에 KV 캐시·한 스텝(배치)·MoE가 붙는다. 칸마다 문장의 역할 문구만 바뀐다(글자 그대로 → 2행 × 4열 → 2행 × 4,096열 → 섞인 벡터 → 토큰 하나).
 * 장면 i ↔ 본문 절: 맨 위 주석 12줄이 정본이다(장면 하나 = 절 하나, 묶음 없음). 글 머리용 spec이라 9장면을 넘는다.
 * 숫자는 모두 글에 있는 값이다: 200ms, [42, 17], 2행 × 4열, 4,096, 점수 2·0과 비중 0.80·0.20(Q=[1,0], 설명용), 128 KiB, 8,192토큰 1 GiB, 200 대 50 토큰/s(20ms 스텝 가정), 30.5B·3.3B.
 * 장 계약의 문자열 "오늘 날씨 어때?" 가운데 글이 실제로 추적하는 것은 앞 두 조각 "오늘 날씨"의 ID [42, 17](가정)뿐이다.
 */
const ZOOM = { path: ["1권 이론", "토큰 하나", "큰 그림"], origin: { x: 222, y: 25 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const SENT = (role: string): ShortNode => N("sent", "문장", role, C[0], R[0], "accent");
const QUEUE = N("q", "대기줄", "차례 기다림", C[1], R[0]);
const TOK = N("tok", "토크나이저", "조각 → 번호", C[1], R[1]);
const EMB = N("emb", "임베딩 표", "ID = 행 번호", C[1], R[2]);
const LAYER = (label = "층 ×32", role = "어텐션 + FFN", tone: ShortNode["tone"] = "base"): ShortNode => N("lay", label, role, C[1], R[3], tone);
const NEXT = (tone: ShortNode["tone"] = "base"): ShortNode => N("next", "토큰 하나", "한 번만 고름", C[0], R[2], tone);
const CACHE = N("cache", "KV 캐시", "토큰당 128 KiB", C[0], R[3], "store");
const STEP = N("step", "한 스텝", "요청 4개를 묶음", C[0], R[1]);

const E_SQ = { from: "sent", to: "q" } as const;
const E_QT = { from: "q", to: "tok" } as const;
const E_TE = { from: "tok", to: "emb" } as const;
const E_EL = { from: "emb", to: "lay" } as const;
const E_LN = { from: "lay", to: "next" } as const;
const E_LC = { from: "lay", to: "cache" } as const;
const E_SS = { from: "sent", to: "step" } as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-token-big",
  tag: "1.1 큰 그림",
  question: "서버는 입력 문장을 어떻게 읽고 다음 토큰 하나를 고를까?",
  scenes: [
    {
      label: "대기줄",
      title: "문장 한 줄이 서버에 도착해 먼저 줄을 선다",
      subtitle: "1절 · 질문 하나가 첫 글자로 돌아오기까지",
      diagram: {
        nodes: [SENT("오늘 날씨 어때?"), QUEUE],
        edges: [E_SQ],
        pulses: [{ from: "sent", to: "q", kind: "request" }],
        marks: [{ x: 66, y: 84, text: "클라이언트 쪽" }, { x: 222, y: 84, text: "서버 쪽" }],
        zoom: ZOOM,
        highlight: ["q"],
      },
      takeaway: "**문장**은 글자 그대로 들어와 **대기줄**에 선다",
      narration: "이 그림에서는 ‘오늘 날씨 어때?’라는 문장이 서버에 도착해 먼저 대기줄에 선다고 가정한다. 차례가 오면 문장을 여러 조각으로 나누고 각 조각의 번호로 벡터를 찾는다. 모델은 이 벡터들을 바탕으로 다음에 이어 쓸 조각을 하나 고른다.",
      mentions: ["문장", "대기줄"],
    },
    {
      label: "스톱워치",
      title: "첫 글자까지의 시간은 보낸 순간부터 잰다",
      subtitle: "2절 · 클라이언트 스톱워치",
      diagram: {
        nodes: [SENT("보낸 순간"), QUEUE],
        edges: [E_SQ],
        marks: [{ x: 66, y: 84, text: "TTFT 시작", tone: "accent" }, { x: 222, y: 84, text: "+200ms 대기", tone: "warn" }],
        zoom: ZOOM,
        highlight: ["q"],
      },
      takeaway: "**TTFT**는 보낸 순간부터 재서 **대기줄**도 포함한다",
      narration: "첫 글자까지의 시간 TTFT는 문장을 보낸 순간부터 잰다. 대기줄에서 200ms를 더 서면 모델을 바꾸지 않아도 TTFT가 정확히 200ms 늘어난다.",
      mentions: ["TTFT", "대기줄", "200ms"],
    },
    {
      label: "번호·행",
      title: "‘오늘’과 ‘날씨’의 번호로 표에서 두 행을 찾는다",
      subtitle: "3절 · 그림에서는 한 행을 네 칸으로 줄였다",
      diagram: {
        nodes: [SENT("오늘 · 날씨"), QUEUE, TOK, { ...EMB, role: "예시 2행 × 4열" }],
        edges: [E_SQ, E_QT, E_TE],
        pulses: [{ from: "tok", to: "emb", kind: "payload" }],
        marks: [{ x: 214, y: 62, text: "[42, 17]", anchor: "end" }],
        zoom: ZOOM,
        highlight: ["tok", "emb"],
      },
      takeaway: "문장 앞 두 조각이 **[42, 17]**이 되어 **임베딩 표**의 행을 꺼낸다",
      narration: "토크나이저가 문장 앞의 ‘오늘’과 ‘날씨’에 번호(ID) [42, 17]을 붙였다고 하자. 임베딩 표에서 42번 행과 17번 행을 차례로 꺼낸다. 그림에서는 한 행에 숫자를 네 개만 적어서 2행 × 4열이 된다.",
      mentions: ["문장", "토크나이저", "[42, 17]", "임베딩 표", "2행 × 4열"],
    },
    {
      label: "층",
      title: "벡터는 층을 지나며 고쳐질 뿐 토큰이 되지 않는다",
      subtitle: "4절 · Llama 3.1 8B에서는 한 행에 숫자가 4,096개다",
      diagram: {
        nodes: [SENT("2행 × 4,096열"), QUEUE, TOK, EMB, LAYER("층 ×32", "어텐션 + FFN", "accent"), NEXT()],
        edges: [E_SQ, E_QT, E_TE, E_EL, E_LN],
        pulses: [{ from: "emb", to: "lay", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["lay", "next"],
      },
      takeaway: "벡터는 **층 ×32**에서 고쳐지고 **토큰 하나**는 마지막에 고른다",
      narration: "Llama 3.1 8B에서 두 행을 꺼내면 2행 × 4,096열이다. 각 층에서 어텐션은 토큰들의 정보를 섞고 FFN은 그 결과를 토큰마다 따로 다듬는다. 32개 층을 지나도 행과 열의 수는 그대로다. 모든 층을 거친 맨 끝 벡터로 다음 토큰 후보마다 점수를 매긴다. 이 점수를 확률로 바꿔 토큰 하나를 고른다.",
      mentions: ["층 ×32", "토큰 하나", "4,096"],
    },
    {
      label: "어텐션",
      title: "Q로 K를 채점해 두 줄의 V를 섞는다",
      subtitle: "5절 · 점수 2와 0을 각각 √2로 나눈 뒤 softmax를 적용한다",
      diagram: {
        nodes: [SENT("섞인 벡터"), QUEUE, TOK, EMB, LAYER("층 ×32", "어텐션 + FFN", "accent"), NEXT()],
        edges: [E_SQ, E_QT, E_TE, E_EL, E_LN],
        marks: [{ x: 66, y: 136, text: "점수 2 · 0", tone: "accent" }, { x: 214, y: 62, text: "비중 0.80 · 0.20", tone: "accent", anchor: "end" }],
        zoom: ZOOM,
        highlight: ["lay"],
      },
      takeaway: "두 점수를 비중으로 바꿔 V를 약 **0.80 : 0.20**으로 섞는다",
      narration: "앞 장면의 32개 층 중 한 층을 열어 토큰끼리 정보를 섞는 비중을 구해 보자. 계산에는 [42, 17]과 별개인 작은 예를 쓴다. Q=[1,0]으로 두 줄의 K를 채점하면 점수 2와 0이 나온다. 두 점수를 각각 √2로 나눈 뒤 softmax로 비중을 구하면 약 0.80과 0.20이다. 이 비중대로 두 줄의 V를 섞는다.",
      mentions: ["점수 2", "0.80", "0.20"],
    },
    {
      label: "표 채점",
      title: "이전 토큰을 본다는 것은 표의 모든 줄을 다시 채점하는 일이다",
      subtitle: "6절 · 이전 토큰을 본다는 말의 뜻",
      diagram: {
        nodes: [SENT("C의 Q"), QUEUE, TOK, EMB, LAYER("층 ×32", "어텐션 + FFN", "accent"), NEXT()],
        edges: [E_SQ, E_QT, E_TE, E_EL, E_LN],
        marks: [{ x: 66, y: 136, text: "A·B·C 세 줄", tone: "accent" }, { x: 214, y: 62, text: "비중 0.2·0.5·0.3", tone: "accent", anchor: "end" }],
        zoom: ZOOM,
        highlight: ["lay"],
      },
      takeaway: "C의 Q가 **A·B·C 세 줄**을 모두 다시 채점한다",
      narration: "이번에는 토큰 A, B, C가 차례로 들어온 다른 예를 보자. C를 처리할 때 C의 Q는 A와 B뿐 아니라 자기 자신의 줄까지 세 줄을 모두 채점해 비중 0.2, 0.5, 0.3을 얻는다(가정). 아직 오지 않은 D 이후는 가려서 보지 못한다.",
      mentions: ["C의 Q", "A·B·C 세 줄", "0.2"],
    },
    {
      label: "KV 캐시",
      title: "K와 V만 쌓아 두면 앞 토큰을 다시 계산하지 않는다",
      subtitle: "7절 · KV 캐시와 토큰당 크기",
      diagram: {
        nodes: [SENT("섞인 벡터"), QUEUE, TOK, EMB, LAYER("층 ×32", "어텐션 + FFN"), NEXT(), CACHE],
        edges: [E_SQ, E_QT, E_TE, E_EL, E_LN, E_LC],
        pulses: [{ from: "lay", to: "cache", kind: "payload" }],
        marks: [{ x: 66, y: 210, text: "Q는 버림", tone: "warn" }],
        zoom: ZOOM,
        highlight: ["cache"],
      },
      takeaway: "**K·V**만 **KV 캐시**에 쌓이고 Q는 버려진다",
      narration: "각 줄의 K와 V는 한 번 정해지면 바뀌지 않아 KV 캐시에 쌓아 두고, 새 토큰은 그 줄을 읽은 뒤 자기 한 줄만 덧붙인다. Q는 그 스텝의 채점에만 쓰이므로 저장하지 않고 버린다.",
      mentions: ["K·V", "KV 캐시"],
    },
    {
      label: "캐시 크기",
      title: "토큰 수가 16배가 되면 KV 캐시도 16배로 커진다",
      subtitle: "8절 · Llama 3.1 8B에서 요청 하나에 필요한 메모리",
      diagram: {
        nodes: [
          SENT("토큰 수를 센다"), N("cache", "KV 캐시", "토큰당 128 KiB", C[1], R[0], "store"),
          N("short", "8,192토큰", "요청 한 개", C[0], R[1]), N("small", "1 GiB", "128 KiB × 8,192", C[1], R[1], "store"),
          N("long", "131,072토큰", "최대 문맥", C[0], R[2]), N("large", "16 GiB", "1 GiB × 16", C[1], R[2], "store"),
        ],
        edges: [{ from: "sent", to: "cache" }, { from: "short", to: "small" }, { from: "long", to: "large" }],
        pulses: [{ from: "short", to: "small", kind: "payload" }, { from: "long", to: "large", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["small", "large"],
      },
      takeaway: "**KV 캐시**는 8,192토큰에 **1 GiB**, 131,072토큰에 **16 GiB**가 필요하다",
      narration: "Llama 3.1 8B에서는 층 32개, KV 헤드 8개, K와 V 두 종류, 각 128칸, 칸당 2바이트를 곱하면 토큰당 128 KiB다. 문장의 토큰 수를 여기에 곱한다. 8,192토큰이면 1 GiB이고, 최대 문맥인 131,072토큰이면 16 GiB다.",
      mentions: ["문장", "KV 캐시", "128 KiB", "8,192토큰", "1 GiB", "131,072토큰", "16 GiB"],
    },
    {
      label: "배치",
      title: "KV 캐시가 똑같이 4 GiB인데 왜 초당 출력은 네 배일까?",
      subtitle: "9절 · 두 배치 모두 한 스텝에 20ms가 걸린다고 가정한다",
      diagram: {
        nodes: [
          N("four", "요청 네 개", "각 8,192토큰", C[0], R[0], "accent"), N("one", "요청 한 개", "32,768토큰", C[1], R[0], "accent"),
          N("cache4", "KV 캐시", "1 GiB × 4", C[0], R[1], "store"), N("cache1", "KV 캐시", "4 GiB × 1", C[1], R[1], "store"),
          N("step4", "한 스텝", "20ms에 4토큰", C[0], R[2]), N("step1", "한 스텝", "20ms에 1토큰", C[1], R[2]),
          N("rate4", "초당 200토큰", "4 ÷ 0.02초", C[0], R[3]), N("rate1", "초당 50토큰", "1 ÷ 0.02초", C[1], R[3]),
        ],
        edges: [
          { from: "four", to: "cache4" }, { from: "one", to: "cache1" },
          { from: "cache4", to: "step4" }, { from: "cache1", to: "step1" },
          { from: "step4", to: "rate4" }, { from: "step1", to: "rate1" },
        ],
        pulses: [{ from: "step4", to: "rate4", kind: "payload" }, { from: "step1", to: "rate1", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["rate4", "rate1"],
      },
      takeaway: "한 스텝에 요청마다 한 토큰씩 내면 서버 출력은 **초당 200토큰**과 **초당 50토큰**으로 갈린다",
      narration: "8,192토큰짜리 요청 네 개와 32,768토큰짜리 요청 한 개는 모두 KV 캐시를 4 GiB씩 쓴다. 한 스텝에 20ms가 걸린다고 가정하자. 네 요청을 묶으면 0.02초에 4토큰을 내서 초당 200토큰이고, 요청이 하나면 0.02초에 1토큰을 내서 초당 50토큰이다.",
      mentions: ["요청 네 개", "요청 한 개", "KV 캐시", "4 GiB", "한 스텝", "20ms", "초당 200토큰", "초당 50토큰"],
    },
    {
      label: "MoE",
      title: "MoE는 층 안의 FFN 자리만 전문가 여럿으로 바꾼다",
      subtitle: "10절 · Qwen3-30B-A3B는 토큰마다 전문가 8개를 쓴다",
      diagram: {
        nodes: [SENT("토큰마다 8개"), QUEUE, TOK, EMB, LAYER("FFN 자리", "128개 중 8개", "accent"), NEXT(), { ...CACHE, role: "앞 토큰의 K와 V" }, { ...STEP, role: "전문가 선택" }],
        edges: [E_SQ, E_QT, E_TE, E_EL, E_LN, E_LC, E_SS],
        marks: [{ x: 66, y: 136, text: "저장 30.5B", tone: "store" }, { x: 214, y: 136, text: "활성 3.3B", tone: "accent", anchor: "end" }],
        zoom: ZOOM,
        highlight: ["lay"],
      },
      takeaway: "전체 매개변수 **30.5B** 중 토큰마다 **3.3B**를 쓴다",
      narration: "Qwen3-30B-A3B는 층 안의 FFN 자리에 전문가 128개를 둔다. 전문가 하나는 작은 FFN이다. 전체 매개변수 30.5B를 저장해 두고 토큰마다 전문가 8개를 골라 3.3B를 계산에 쓴다. 한꺼번에 처리할 토큰들이 서로 다른 전문가를 고르면 어떻게 될까?",
      mentions: ["FFN 자리", "30.5B", "3.3B"],
    },
    {
      label: "전문가 선택",
      title: "토큰마다 고른 전문가가 다르면 읽는 가중치가 늘어난다",
      subtitle: "11절 · 이번에는 토큰마다 전문가 하나만 쓴다고 하자",
      diagram: {
        nodes: [SENT("전문가를 고름"), QUEUE, TOK, EMB, LAYER("FFN 자리", "토큰마다 1개", "accent"), NEXT(), { ...CACHE, role: "앞 토큰의 K와 V" }, N("step", "한 스텝", "토큰 4개 도착", C[0], R[1])],
        edges: [E_SQ, E_QT, E_TE, E_EL, E_LN, E_LC, E_SS],
        marks: [{ x: 66, y: 136, text: "2세트 대 4세트", tone: "accent" }, { x: 214, y: 62, text: "연산은 4번", tone: "store", anchor: "end" }],
        zoom: ZOOM,
        highlight: ["lay", "step"],
      },
      takeaway: "연산은 **4번**으로 같아도 읽는 가중치는 **2세트 대 4세트**다",
      narration: "이번 예에서는 한 스텝에 토큰 네 개가 들어오고 각 토큰은 전문가 하나만 쓴다. 연산은 4번이다. 두 전문가에게 두 토큰씩 가면 가중치 2세트를 읽고, 모두 다른 전문가에게 가면 4세트를 읽는다. 전문가가 다른 GPU에 있으면 통신도 필요하다.",
      mentions: ["한 스텝", "2세트 대 4세트", "연산은 4번"],
    },
    {
      label: "한계",
      title: "문장을 넣고 한 바퀴 돌면 다음 토큰 하나가 나온다",
      subtitle: "12절 · 그림에서 생략한 계산",
      diagram: {
        nodes: [SENT("다음 토큰 예측"), QUEUE, TOK, EMB, LAYER(), NEXT("accent"), CACHE, STEP],
        edges: [E_SQ, E_QT, E_TE, E_EL, E_LN, E_LC, E_SS],
        marks: [{ x: 66, y: 136, text: "샘플링 생략", tone: "warn" }, { x: 214, y: 136, text: "RoPE 생략", tone: "warn", anchor: "end" }],
        zoom: ZOOM,
        highlight: ["next"],
      },
      takeaway: "그림에서는 **RoPE**와 **샘플링**의 세부 계산을 생략했다",
      narration: "이 예에서 다음 토큰 하나를 고를 때는 RoPE와 정규화, 헤드의 출력을 이어 붙이는 과정과 샘플링 규칙도 필요하다. 다음 글에서는 처음으로 돌아가 토크나이저가 문장을 토큰 번호로 바꾸는 과정을 살펴본다.",
      mentions: ["RoPE", "샘플링", "토큰 하나"],
    },
  ],
};
