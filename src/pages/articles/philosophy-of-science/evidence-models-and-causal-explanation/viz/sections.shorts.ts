import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 그림. 주인공 "주장 한 줄"(C0·R0)의 둘째 줄이 그 절에서 따지는 주장이다. 숫자는 본문의 가정값이다. */
type Tone = ShortNode["tone"];
const box = (id: string, col: 0 | 1, row: 0 | 1 | 2 | 3, label: string, role: string, tone: Tone = "base"): ShortNode => ({
  id, label, role, x: C[col], y: R[row], tone,
});
const claim = (role: string) => box("claim", 0, 0, "주장 한 줄", role, "accent");
const link = (from: string, to: string, label?: string) => ({ from, to, ...(label ? { label } : {}) });
const ask = (to: string) => [{ from: "claim", to, kind: "request" as const }];

/** 본문 대응: #overview */
const sale = box("sale", 1, 1, "우산 판매", "많으면 사고도");
const crash = box("crash", 1, 2, "교통사고", "함께 늘어남");
export const OPENING_SPEC: ShortExplainerSpec = {
  id: "ph-causal-open",
  tag: "맞히기와 바꾸기",
  question: "맞히면 원인일까?",
  scenes: [
    {
      label: "함께",
      title: "두 값이 함께 늘 수 있다",
      subtitle: "비 오는 날 (가정)",
      diagram: { nodes: [claim("우산 탓일까"), sale, crash], edges: [link("claim", "sale"), link("sale", "crash", "함께")], pulses: ask("sale"), highlight: ["sale", "crash"] },
      takeaway: "**우산 판매**와 **교통사고**는 함께 늘 수 있다.",
      narration: "비 오는 날에는 우산 판매와 교통사고가 함께 늘 수 있다.",
      mentions: ["우산 판매", "교통사고"],
    },
    {
      label: "맞히기",
      title: "판매량만으로 바쁜 날을 맞힌다",
      subtitle: "함께 움직인다는 기록",
      diagram: {
        nodes: [claim("맞힐 수 있다"), sale, crash, box("guess", 0, 2, "예측", "사고 많은 날", "store")],
        edges: [link("claim", "sale"), link("sale", "guess"), link("sale", "crash", "함께")],
        pulses: ask("sale"),
        highlight: ["guess"],
      },
      takeaway: "**우산 판매**는 **예측**에 쓸 수 있다.",
      narration: "우산 판매량만으로도 사고가 많은 날을 맞힐 수 있다. 이것이 예측이다.",
      mentions: ["우산 판매", "예측"],
    },
    {
      label: "바꾸기",
      title: "판매를 막아도 사고는 줄지 않는다",
      subtitle: "무엇을 바꾸면 달라지는가",
      diagram: {
        nodes: [claim("막으면 줄까"), sale, crash, box("guess", 0, 2, "예측", "맞힘은 그대로", "muted"), box("ban", 1, 0, "판매 금지", "효과 근거 없음", "warn")],
        edges: [link("claim", "ban"), link("ban", "sale"), link("sale", "guess"), link("sale", "crash", "함께")],
        pulses: ask("ban"),
        highlight: ["ban"],
      },
      takeaway: "**판매 금지**가 사고를 줄인다는 말은 다른 주장이다.",
      narration: "하지만 판매 금지로 사고가 줄지는 않는다. 함께 움직인다는 기록과 바꾸면 결과가 달라진다는 주장은 다르다.",
      mentions: ["판매 금지"],
    },
  ],
};

/** 본문 대응: #need */
const rain = box("rain", 0, 1, "비", "경로의 시작");
const signal = box("sale", 1, 1, "우산 판매", "경보 신호");
const risk = box("crash", 1, 2, "사고 위험", "내일 알림");
export const NEED_SPEC: ShortExplainerSpec = {
  id: "ph-causal-need",
  tag: "설명의 쓸모",
  question: "신호는 언제 깨질까?",
  scenes: [
    {
      label: "경보",
      title: "판매 신호로 내일의 위험을 알린다",
      subtitle: "예측이 목적일 때",
      diagram: { nodes: [claim("경보에 쓸까"), signal, risk], edges: [link("claim", "sale"), link("sale", "crash")], pulses: ask("sale"), highlight: ["sale"] },
      takeaway: "**우산 판매**도 **경보 신호**가 될 수 있다.",
      narration: "내일의 사고 위험을 알려 주는 서비스라면 우산 판매를 경보 신호로 쓸 수 있다.",
      mentions: ["우산 판매", "경보 신호"],
    },
    {
      label: "배송",
      title: "온라인 배송이 판매 시점을 옮긴다",
      subtitle: "환경이 바뀔 때",
      diagram: {
        nodes: [claim("계속 맞을까"), box("ship", 1, 0, "온라인 배송", "판매 시점 변화", "warn"), signal, risk],
        edges: [link("claim", "ship"), link("ship", "sale"), link("sale", "crash", "깨질 수")],
        pulses: ask("ship"),
        highlight: ["ship"],
      },
      takeaway: "**온라인 배송**이 늘면 신호가 깨질 수 있다.",
      narration: "온라인 배송으로 판매 시점이 바뀌면 지금까지의 신호는 깨질 수 있다.",
      mentions: ["온라인 배송"],
    },
    {
      label: "경로",
      title: "비와 노면의 경로를 알면 내다본다",
      subtitle: "설명이 하는 일",
      diagram: {
        nodes: [claim("왜 무너질까"), box("ship", 1, 0, "온라인 배송", "판매만 바뀜", "muted"), signal, risk, rain, box("road", 0, 2, "젖은 노면", "위험을 높임", "accent")],
        edges: [link("claim", "rain"), link("ship", "sale"), link("rain", "sale"), link("rain", "road"), link("road", "crash")],
        pulses: ask("rain"),
        highlight: ["rain", "road"],
      },
      takeaway: "**젖은 노면**의 경로는 어디서 예측이 무너질지 알려 준다.",
      narration: "비가 젖은 노면을 거쳐 위험을 높인다는 경로를 알면, 어떤 변화에서 예측이 무너질지 더 잘 내다본다.",
      mentions: ["젖은 노면"],
    },
  ],
};

/** 본문 대응: #names */
const record = box("data", 0, 1, "경험적 증거", "100일 기록", "store");
const map = box("model", 0, 2, "과학적 모형", "덜어 낸 그림");
const corr = box("corr", 1, 1, "상관", "함께 변함");
export const NAMES_SPEC: ShortExplainerSpec = {
  id: "ph-causal-names",
  tag: "네 가지 이름",
  question: "어느 층의 말일까?",
  scenes: [
    {
      label: "증거",
      title: "먼저 관찰하고 잰 기록이 있다",
      subtitle: "주장을 받치는 것",
      diagram: { nodes: [claim("기록이 있다"), record], edges: [link("claim", "data")], pulses: ask("data"), highlight: ["data"] },
      takeaway: "**경험적 증거**는 주장을 지지하거나 약하게 만든다.",
      narration: "비·판매·사고를 적은 100일 기록이 경험적 증거다. 어떻게 모았는지 떼어 놓고는 스스로 말하지 않는다.",
      mentions: ["경험적 증거"],
    },
    {
      label: "모형·상관",
      title: "기록에서 관계를 덜어 그린다",
      subtitle: "그림과 숫자의 차이",
      diagram: { nodes: [claim("함께 변한다"), record, map, corr], edges: [link("claim", "data"), link("data", "model"), link("data", "corr")], pulses: ask("data"), highlight: ["model", "corr"] },
      takeaway: "**상관**은 함께 변하는 정도일 뿐 방향은 아니다.",
      narration: "과학적 모형은 목적에 맞게 관계를 단순화한 표현이고, 상관은 두 값이 함께 변하는 정도다. 상관만으로는 방향과 공통 원인을 못 정한다.",
      mentions: ["과학적 모형", "상관"],
    },
    {
      label: "인과 설명",
      title: "바뀌는 경로를 보이면 인과 설명이다",
      subtitle: "원인에서 결과까지",
      diagram: {
        nodes: [claim("어떻게 바뀌나"), record, map, corr, box("why", 1, 2, "인과 설명", "비→마찰→사고", "accent")],
        edges: [link("claim", "data"), link("data", "model"), link("data", "corr"), link("model", "why")],
        pulses: ask("data"),
        highlight: ["why"],
      },
      takeaway: "**인과 설명**은 원인이 결과를 바꾸는 경로를 보인다.",
      narration: "비가 시야와 마찰을 바꿔 사고 위험을 높인다는 것이 인과 설명이다. 그렇다고 개입할 수 있는 원인만이 과학적 설명인 것은 아니다.",
      mentions: ["인과 설명"],
    },
  ],
};

/** 본문 대응: #mechanism */
const many = box("many", 1, 0, "많이 팔린 날", "18/42≈43%");
const less = box("less", 1, 1, "적게 팔린 날", "7/58≈12%");
export const ACT_SPEC: ShortExplainerSpec = {
  id: "ph-causal-act",
  tag: "두 가지 개입",
  question: "어느 쪽이 줄일까?",
  scenes: [
    {
      label: "두 비율",
      title: "판매에 따라 사고 비율이 갈린다",
      subtitle: "경보에는 쓸모 있는 차이 (가정)",
      diagram: { nodes: [claim("43%면 막을까"), many, less], edges: [link("claim", "many")], pulses: ask("many"), highlight: ["many", "less"] },
      takeaway: "**18/42≈43%**와 **7/58≈12%**는 경보에 쓸 차이다.",
      narration: "우산이 많이 팔린 날의 사고 비율은 18/42≈43%, 적게 팔린 날은 7/58≈12%다. 판매를 막았을 때의 효과를 말해 주는 차이는 아니다.",
      mentions: ["18/42≈43%", "7/58≈12%"],
    },
    {
      label: "판매 0",
      title: "판매를 없애도 비와 노면은 남는다",
      subtitle: "첫째 개입",
      diagram: {
        nodes: [claim("막으면 줄까"), many, less, box("ban", 0, 1, "판매 금지", "42일 모두 0", "warn"), box("wet", 0, 2, "비와 노면", "40일 그대로", "accent")],
        edges: [link("claim", "ban")],
        pulses: ask("ban"),
        highlight: ["ban", "wet"],
      },
      takeaway: "**판매 금지** 뒤에도 비 오는 **40일**은 그대로다.",
      narration: "판매 금지로 42일의 판매를 모두 0으로 만들어도 비 오는 40일과 젖은 노면은 남는다. 사고 난 25일이 같은 비율로 줄 근거가 없다.",
      mentions: ["판매 금지", "40일"],
    },
    {
      label: "배수",
      title: "노면 경로를 건드리면 약 5일을 기대한다",
      subtitle: "둘째 개입 (가정)",
      diagram: {
        nodes: [
          claim("배수면 줄까"), many, less, box("drain", 0, 1, "배수 개선", "경로를 절반", "accent"),
          box("wet", 0, 2, "비와 노면", "20일 중 10일"), box("gain", 1, 2, "기대 감소", "약 5일", "accent"),
        ],
        edges: [link("claim", "drain"), link("drain", "wet"), link("wet", "gain")],
        pulses: ask("drain"),
        highlight: ["gain"],
      },
      takeaway: "**약 5일**은 운전량이 그대로일 때의 값이다.",
      narration: "비 오는 날 사고 20일의 절반이 노면 경로이고 배수 개선이 그 절반을 줄인다면 기대 감소는 약 5일이다. 운전량이 안 바뀐다는 가정도 필요하다.",
      mentions: ["배수 개선", "약 5일"],
    },
  ],
};

/** 본문 대응: #comparison */
const drain = box("drain", 0, 1, "배수 개선", "바꿔 본다", "accent");
const kept = box("kept", 1, 1, "비→노면→사고", "유지되는가");
export const COMPARE_SPEC: ShortExplainerSpec = {
  id: "ph-causal-compare",
  tag: "설명의 여러 모양",
  question: "조작해야만 설명일까?",
  scenes: [
    {
      label: "개입",
      title: "원인 후보를 바꿔 결과를 본다",
      subtitle: "개입주의의 질문",
      diagram: { nodes: [claim("바꾸면 다를까"), drain, box("kept", 1, 1, "사고", "달라지는가")], edges: [link("claim", "drain"), link("drain", "kept")], pulses: ask("drain"), highlight: ["drain"] },
      takeaway: "**배수 개선**과 판매량 바꾸기를 구별할 수 있다.",
      narration: "개입주의 설명은 배수 개선처럼 원인 후보를 바꾸면 결과가 어떻게 달라지는지 묻는다.",
      mentions: ["배수 개선"],
    },
    {
      label: "안정성",
      title: "여러 개입에서도 관계가 남는지 본다",
      subtitle: "옮겨 쓸 수 있는가",
      diagram: { nodes: [claim("옮겨도 맞을까"), drain, kept, box("place", 1, 2, "판매 장소", "바뀌어 봄", "muted")], edges: [link("claim", "drain"), link("drain", "kept"), link("place", "kept")], pulses: ask("drain"), highlight: ["place"] },
      takeaway: "**판매 장소**가 바뀌어도 관계가 남는지 묻는다.",
      narration: "판매 장소가 바뀌어도 비→노면→사고 관계가 유지되는지 물으면, 단순한 판매 신호보다 옮겨 쓸 수 있는 설명인지 검사할 수 있다.",
      mentions: ["판매 장소", "비→노면→사고"],
    },
    {
      label: "비조작",
      title: "개입할 수 없는 설명도 있다",
      subtitle: "목적에 따라 다른 단순화",
      diagram: {
        nodes: [claim("조작만 설명?"), drain, kept, box("orbit", 0, 2, "행성 궤도", "개입이 어려움"), box("sym", 0, 3, "수학적 대칭", "구조가 답")],
        edges: [link("claim", "drain"), link("drain", "kept")],
        pulses: ask("drain"),
        highlight: ["orbit", "sym"],
      },
      takeaway: "**행성 궤도**나 **수학적 대칭**은 조작 없이 설명하기도 한다.",
      narration: "행성 궤도, 진화 역사, 수학적 대칭, 통계역학처럼 개입이 불가능하거나 구조적 제약이 답의 중심인 경우도 있다.",
      mentions: ["행성 궤도", "수학적 대칭"],
    },
  ],
};

/** 본문 대응: #limits */
const seen = box("seen", 1, 1, "비와 사고", "관측한 관계");
const volume = box("volume", 0, 1, "안 잰 운전량", "행사 일정도", "warn");
export const LIMITS_SPEC: ShortExplainerSpec = {
  id: "ph-causal-limits",
  tag: "남는 것",
  question: "실험하면 끝일까?",
  scenes: [
    {
      label: "안 잰 값",
      title: "재지 않은 값이 관계를 바꿀 수 있다",
      subtitle: "관측 자료의 한계",
      diagram: { nodes: [claim("비 때문일까"), volume, seen], edges: [link("claim", "volume"), link("volume", "seen")], pulses: ask("volume"), highlight: ["volume"] },
      takeaway: "**안 잰 운전량**이 비와 사고의 관계를 바꿀 수 있다.",
      narration: "관측 자료에서는 안 잰 운전량이나 행사 일정이 비와 사고의 관계를 바꿀 수 있다.",
      mentions: ["안 잰 운전량", "비와 사고"],
    },
    {
      label: "실험",
      title: "무작위 실험에도 남는 문제가 있다",
      subtitle: "무엇을 나누고 쟀는가",
      diagram: {
        nodes: [claim("실험했으니?"), volume, seen, box("rct", 0, 2, "무작위 실험", "순응 실패"), box("else", 1, 2, "다른 지역", "일반화 문제")],
        edges: [link("claim", "volume"), link("volume", "seen"), link("rct", "else")],
        pulses: ask("volume"),
        highlight: ["rct", "else"],
      },
      takeaway: "**무작위 실험**도 순응과 일반화를 남긴다.",
      narration: "무작위 실험도 순응 실패와 다른 지역 일반화 문제를 남긴다. 무엇을 나눴고 어떤 결과를 얼마나 오래 쟀는지가 중요하다.",
      mentions: ["무작위 실험", "다른 지역"],
    },
    {
      label: "여러 수준",
      title: "한 사고에 여러 설명이 함께 선다",
      subtitle: "질문에 맞춰 고른다",
      diagram: {
        nodes: [
          claim("답은 하나일까"), volume, seen, box("rct", 0, 2, "타이어 마찰", "물리"), box("else", 1, 2, "운전자 판단", "심리"),
          box("road", 0, 3, "도로 설계", "바꿀 수단"), box("law", 1, 3, "단속 제도", "제도"),
        ],
        edges: [link("claim", "volume")],
        pulses: ask("volume"),
        highlight: ["road", "law"],
      },
      takeaway: "**도로 설계**가 참이어도 다른 설명은 사라지지 않는다.",
      narration: "사고는 타이어 마찰, 운전자 판단, 도로 설계, 단속 제도로 설명된다. 질문과 바꿀 수 있는 수단에 맞춰 수준을 고른다.",
      mentions: ["타이어 마찰", "운전자 판단", "도로 설계", "단속 제도"],
    },
  ],
};
