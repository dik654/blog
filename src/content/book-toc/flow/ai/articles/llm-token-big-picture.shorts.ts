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
  question: "문장 한 줄은 어떤 길을 지나 토큰 하나가 되고, 서버는 그 길을 어떻게 쓸까?",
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
      narration: "설명용 문장 '오늘 날씨 어때?'가 서버에 도착하면 먼저 대기줄에 선다. 이 줄에서 시작해 번호와 벡터를 거쳐 토큰 하나가 되고, 한 번 돌 때마다 토큰이 하나씩 나오는 길을 따라간다.",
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
      title: "문장의 조각은 ID가 되고, ID는 표의 행을 꺼낸다",
      subtitle: "3절 · 글자는 정수 ID가 되고 ID는 표의 행 번호다",
      diagram: {
        nodes: [SENT("2행 × 4열"), QUEUE, TOK, EMB],
        edges: [E_SQ, E_QT, E_TE],
        pulses: [{ from: "tok", to: "emb", kind: "payload" }],
        marks: [{ x: 214, y: 62, text: "[42, 17]", anchor: "end" }],
        zoom: ZOOM,
        highlight: ["tok", "emb"],
      },
      takeaway: "문장 앞 두 조각이 **[42, 17]**이 되어 **임베딩 표**의 행을 꺼낸다",
      narration: "이 글이 따라가는 것은 문장의 앞 두 조각 '오늘'과 '날씨'다. 토크나이저가 정수 ID [42, 17]을 붙이고(번호는 가정), 임베딩 표에서 42번과 17번 행을 꺼내면 2행 × 4열짜리 숫자 묶음이 된다.",
      mentions: ["문장", "토크나이저", "[42, 17]", "임베딩 표", "2행 × 4열"],
    },
    {
      label: "층",
      title: "벡터는 층을 지나며 고쳐질 뿐 토큰이 되지 않는다",
      subtitle: "4절 · 32개 층",
      diagram: {
        nodes: [SENT("2행 × 4,096열"), QUEUE, TOK, EMB, LAYER("층 ×32", "어텐션 + FFN", "accent"), NEXT()],
        edges: [E_SQ, E_QT, E_TE, E_EL, E_LN],
        pulses: [{ from: "emb", to: "lay", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["lay", "next"],
      },
      takeaway: "벡터는 **층 ×32**에서 고쳐지고 **토큰 하나**는 마지막에 고른다",
      narration: "표에서 꺼낸 벡터는 층 ×32를 지나며 같은 자리의 숫자 4,096개를 고쳐 쓸 뿐 토큰이 되지 않는다. 토큰 하나는 32층을 다 지난 뒤 마지막 벡터로 단 한 번 고른다.",
      mentions: ["층 ×32", "토큰 하나", "4,096"],
    },
    {
      label: "어텐션",
      title: "층 안에서 앞 토큰의 줄을 채점해 V를 섞는다",
      subtitle: "5절 · 한 층 안에서 Q와 K로 채점하고 V를 섞는다",
      diagram: {
        nodes: [SENT("섞인 벡터"), QUEUE, TOK, EMB, LAYER("층 ×32", "어텐션 + FFN", "accent"), NEXT()],
        edges: [E_SQ, E_QT, E_TE, E_EL, E_LN],
        marks: [{ x: 66, y: 136, text: "점수 2 · 0", tone: "accent" }, { x: 214, y: 62, text: "비중 0.80 · 0.20", tone: "accent", anchor: "end" }],
        zoom: ZOOM,
        highlight: ["lay"],
      },
      takeaway: "Q로 K를 채점한 점수가 **0.80 : 0.20**의 비중으로 V를 섞는다",
      narration: "층 ×32 안에서 어텐션은 Q=[1,0]으로 앞 토큰의 K를 채점한다. 점수 2와 0이 비중 0.80과 0.20이 되고 그 비중대로 V를 섞는다. 앞 토큰이 더 있어도 표의 모든 줄을 같은 방식으로 다시 채점한다.",
      mentions: ["층 ×32", "점수 2", "0.80", "0.20"],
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
      narration: "A, B, C가 들어온 뒤 C를 처리할 때 C의 Q는 A와 B뿐 아니라 자기 자신의 줄까지 세 줄을 모두 채점해 비중 0.2, 0.5, 0.3을 얻는다(가정). 아직 오지 않은 D 이후는 가려서 보지 못한다.",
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
      title: "토큰 하나의 K·V는 128 KiB이고 요청 하나는 GiB 단위다",
      subtitle: "8절 · 토큰 하나의 K·V는 128 KiB",
      diagram: {
        nodes: [SENT("섞인 벡터"), QUEUE, TOK, EMB, LAYER("층 ×32", "어텐션 + FFN"), NEXT(), N("cache", "KV 캐시", "토큰당 128 KiB", C[0], R[3], "accent")],
        edges: [E_SQ, E_QT, E_TE, E_EL, E_LN, E_LC],
        marks: [{ x: 66, y: 210, text: "8,192토큰 → 1 GiB", tone: "store" }, { x: 214, y: 62, text: "최대 16 GiB", tone: "warn", anchor: "end" }],
        zoom: ZOOM,
        highlight: ["cache"],
      },
      takeaway: "Llama 3.1 8B는 토큰당 **128 KiB**, 8,192토큰이면 **1 GiB**다",
      narration: "층 32개, KV 헤드 8개, K와 V 둘, 칸 128개, 2바이트를 곱하면 토큰당 128 KiB다. 8,192토큰 요청 하나가 1 GiB이고 최대 문맥 131,072토큰이면 16 GiB를 차지한다.",
      mentions: ["128 KiB", "1 GiB", "16 GiB"],
    },
    {
      label: "배치",
      title: "문장은 다른 요청과 한 스텝에 묶여 계산된다",
      subtitle: "9절 · KV 총량이 같아도 배치가 서버 출력을 가른다",
      diagram: {
        nodes: [SENT("한 스텝에 묶임"), QUEUE, TOK, EMB, LAYER(), NEXT(), CACHE, STEP],
        edges: [E_SQ, E_QT, E_TE, E_EL, E_LN, E_LC, E_SS],
        marks: [{ x: 66, y: 136, text: "200 대 50 토큰/s", tone: "accent" }],
        zoom: ZOOM,
        highlight: ["step"],
      },
      takeaway: "같은 KV 총량에서도 **한 스텝**의 요청 수가 출력을 **네 배**로 만든다",
      narration: "문장은 혼자 계산되지 않고 다른 요청과 한 스텝에 묶인다. KV가 4 GiB로 같아도 8,192토큰 요청 네 개를 묶으면 20ms 스텝에 4토큰, 32,768토큰 요청 하나는 1토큰이라 200 대 50 토큰/s가 된다(20ms는 가정).",
      mentions: ["한 스텝", "200 대 50 토큰/s"],
    },
    {
      label: "MoE",
      title: "MoE는 층 안의 FFN 자리만 전문가 여럿으로 바꾼다",
      subtitle: "10절 · 저장과 연산을 떼어 놓는다",
      diagram: {
        nodes: [SENT("전문가 8개로"), QUEUE, TOK, EMB, LAYER("FFN 자리", "128개 중 8개", "accent"), NEXT(), CACHE, STEP],
        edges: [E_SQ, E_QT, E_TE, E_EL, E_LN, E_LC, E_SS],
        marks: [{ x: 66, y: 136, text: "저장 30.5B", tone: "store" }, { x: 214, y: 136, text: "활성 3.3B", tone: "accent", anchor: "end" }],
        zoom: ZOOM,
        highlight: ["lay"],
      },
      takeaway: "MoE는 **FFN 자리**만 바꿔 저장은 **30.5B**, 계산은 **3.3B**다",
      narration: "Qwen3-30B-A3B 같은 MoE는 층 안의 FFN 자리만 전문가 여럿으로 바꾼다. 전문가 128개를 모두 저장해 30.5B지만 토큰마다 8개만 실행해 3.3B만 계산하고, 토큰들이 서로 다른 전문가를 고르면 읽는 가중치가 늘어 속도가 달라진다.",
      mentions: ["FFN 자리", "30.5B", "3.3B"],
    },
    {
      label: "전문가 선택",
      title: "토큰마다 고른 전문가가 다르면 읽는 가중치가 늘어난다",
      subtitle: "11절 · 같은 연산 수에서도 전문가 선택이 속도를 바꾼다",
      diagram: {
        nodes: [SENT("전문가를 고름"), QUEUE, TOK, EMB, LAYER("FFN 자리", "전문가 선택", "accent"), NEXT(), CACHE, N("step", "한 스텝", "토큰 4개 도착", C[0], R[1])],
        edges: [E_SQ, E_QT, E_TE, E_EL, E_LN, E_LC, E_SS],
        marks: [{ x: 66, y: 136, text: "2세트 대 4세트", tone: "accent" }, { x: 214, y: 62, text: "연산은 4번", tone: "store", anchor: "end" }],
        zoom: ZOOM,
        highlight: ["lay", "step"],
      },
      takeaway: "연산은 **4번**으로 같아도 읽는 가중치는 **2세트 대 4세트**다",
      narration: "한 스텝의 토큰 네 개가 전문가 두 개에 몰리면 가중치 2세트를, 모두 다른 전문가를 고르면 4세트를 읽는다. 연산은 둘 다 4번이고, 전문가가 다른 GPU에 있으면 통신도 붙는다.",
      mentions: ["한 스텝", "2세트 대 4세트", "연산은 4번"],
    },
    {
      label: "한계",
      title: "지도는 길만 그렸고 숫자 계산에는 더 필요하다",
      subtitle: "12절 · 이 지도가 일부러 그리지 않은 것",
      diagram: {
        nodes: [SENT("토큰 하나로"), QUEUE, TOK, EMB, LAYER(), NEXT("accent"), CACHE, STEP],
        edges: [E_SQ, E_QT, E_TE, E_EL, E_LN, E_LC, E_SS],
        marks: [{ x: 66, y: 136, text: "샘플링 없음", tone: "warn" }, { x: 214, y: 136, text: "RoPE 없음", tone: "warn", anchor: "end" }],
        zoom: ZOOM,
        highlight: ["next"],
      },
      takeaway: "**RoPE**와 **샘플링**은 순서를 안 바꿔 뺐지만 계산에는 필요하다",
      narration: "이 지도는 문장이 토큰 하나가 되는 길만 그렸다. RoPE, 정규화, 헤드를 이어 붙이는 단계, 샘플링 규칙은 순서를 바꾸지 않아 뺐지만 실제 숫자를 계산할 때는 필요하다. 한 번 돌면 토큰 하나가 나온다는 것이 다음 글로 넘어가는 결론이다.",
      mentions: ["RoPE", "샘플링", "토큰 하나"],
    },
  ],
};
