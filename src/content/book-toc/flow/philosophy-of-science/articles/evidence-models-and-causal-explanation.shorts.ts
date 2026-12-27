// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: philosophy-of-science/evidence-models-and-causal-explanation(1권 기초 › 설명과 이해 › 원인 찾기).
 * 장 그림 ph-explanation의 "원인 찾기" 칸(C1·R0, 중심 222,25)을 확대한다. 주인공은 "주장 한 줄"(C0·R0)이고 둘째 줄이 지금 따질 주장이다.
 * 숫자는 모두 글에 있는 값이며 설명을 위한 가정이다. 깃대 장면의 선은 수치가 아니라 설명의 방향만 나타낸다.
 */
const ZOOM = {
  path: ["1권 기초", "설명과 이해", "원인 찾기"],
  origin: { x: 222, y: 25 },
  sourceView: { x: 0, y: -37, w: 288, h: 272 },
} as const;

type Tone = ShortNode["tone"];
const box = (id: string, col: 0 | 1, row: 0 | 1 | 2 | 3, label: string, role: string, tone: Tone = "base"): ShortNode => ({
  id, label, role, x: C[col], y: R[row], tone,
});
const claim = (role: string) => box("claim", 0, 0, "주장 한 줄", role, "accent");
const link = (from: string, to: string, label?: string) => ({ from, to, ...(label ? { label } : {}) });
const together = (label: string) => ({ from: "sale", to: "crash", label, dashed: true, dir: "none" as const });
const ask = (to: string) => [{ from: "claim", to, kind: "request" as const }];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ph-causal",
  tag: "원인 찾기",
  question: "무엇을 바꾸면 달라질까?",
  scenes: [
    {
      label: "첫 판단",
      title: "함께 늘었다고 우산이 원인일까",
      subtitle: "1절 · 맞히는 일과 바꾸는 일",
      diagram: {
        nodes: [claim("우산 탓일까"), box("sale", 1, 1, "우산 판매", "비 오면 증가"), box("crash", 1, 2, "교통사고", "함께 늘 수 있음")],
        edges: [link("claim", "sale"), together("함께")],
        pulses: ask("sale"),
        highlight: ["sale", "crash"],
        zoom: ZOOM,
      },
      takeaway: "**우산 판매**로 사고를 맞혀도, 판매를 막아 줄지는 않는다.",
      narration: "비 오는 날에는 우산 판매와 교통사고가 함께 늘 수 있다. 판매량만 보고 사고가 많은 날을 맞힐 수는 있지만, 우산을 못 팔게 한다고 사고가 줄지는 않는다.",
      mentions: ["우산 판매", "교통사고"],
    },
    {
      label: "네 가지 일",
      title: "기록하고, 그려 보고, 맞히고, 바꿔 본다",
      subtitle: "2절 · 관측·모형·예측·개입",
      diagram: {
        nodes: [
          claim("바꾸면 줄까"), box("obs", 0, 1, "관측 기록", "같은 날짜", "store"), box("act", 0, 2, "개입 질문", "일부러 바꿈"),
          box("sale", 1, 1, "우산 판매", "예측에 쓸 신호"), box("crash", 1, 2, "교통사고", "맞힐 결과"),
        ],
        edges: [link("claim", "obs"), link("obs", "sale"), link("act", "crash"), together("함께")],
        pulses: ask("obs"),
        highlight: ["obs", "act"],
      },
      takeaway: "**관측 기록**에서 맞히는 일과 **개입 질문**은 따로다.",
      narration: "정해진 방법으로 얻은 관측 기록에서 중요한 관계를 남긴 것이 모형이다. 보지 않은 날을 맞히면 예측이고, 한 값을 일부러 바꾸면 다른 값이 어떻게 되는지 묻는 것이 개입 질문이다.",
      mentions: ["관측 기록", "개입 질문"],
    },
    {
      label: "100일",
      title: "판매가 많은 날과 적은 날의 사고를 센다",
      subtitle: "3절 · 100일 기록 (가정)",
      diagram: {
        nodes: [
          claim("함께 움직일까"), box("obs", 0, 1, "관측 기록", "100일 중 비 40", "store"),
          box("sale", 1, 1, "우산 판매", "많은 날 42일"), box("crash", 1, 2, "교통사고", "그중 18일"),
          box("few", 1, 3, "적게 팔린 날", "58일 중 7일"),
        ],
        edges: [link("claim", "obs"), link("obs", "sale"), together("함께")],
        pulses: ask("obs"),
        highlight: ["few"],
      },
      takeaway: "판매 많은 **42일 중 18일**, 적은 **58일 중 7일**에 사고가 났다.",
      narration: "100일 가운데 비가 온 날은 40일이다(가정). 우산이 많이 팔린 42일에는 사고가 18일, 적게 팔린 날에는 58일 중 7일 났으니 두 기록은 강하게 함께 움직인다.",
      mentions: ["58일 중 7일"],
    },
    {
      label: "숨은 비",
      title: "비가 우산 판매와 노면을 함께 바꿀 수 있다",
      subtitle: "4절 · 같은 상관, 다른 화살표",
      diagram: {
        nodes: [
          claim("비가 원인일까"), box("rain", 0, 1, "비", "공통 원인 후보", "accent"),
          box("sale", 1, 1, "우산 판매", "42일 중 비 36"), box("road", 0, 2, "시야·노면", "나빠지는 경로", "accent"),
          box("crash", 1, 2, "교통사고", "25일 중 비 20"),
        ],
        edges: [link("claim", "rain"), link("rain", "sale"), link("rain", "road"), link("road", "crash"), together("상관만")],
        pulses: ask("rain"),
        highlight: ["rain", "road"],
      },
      takeaway: "**우산 판매**에서 가는 화살표 없이도 상관이 생길 수 있다.",
      narration: "비가 우산 구매를 늘리고 시야·노면도 나쁘게 만든다면, 우산 판매와 사고 사이에 원인 관계가 없어도 함께 움직인다. 화살표 방향은 숫자 표만으로 정해지지 않는다.",
      mentions: ["우산 판매", "시야·노면"],
    },
    {
      label: "신호 깨짐",
      title: "판매 방식이 바뀌면 경보 신호가 깨질 수 있다",
      subtitle: "5절 · 설명이 더 필요한 때",
      diagram: {
        nodes: [
          claim("경보에 쓸까"), box("ship", 1, 0, "온라인 배송", "판매 시점 변화", "warn"),
          box("rain", 0, 1, "비", "경로의 시작"), box("sale", 1, 1, "우산 판매", "경보 신호", "warn"),
          box("road", 0, 2, "시야·노면", "남는 경로"), box("crash", 1, 2, "교통사고", "경보할 결과"),
        ],
        edges: [link("claim", "ship"), link("ship", "sale"), link("rain", "sale"), link("rain", "road"), link("road", "crash"), together("상관만")],
        pulses: ask("ship"),
        highlight: ["ship"],
      },
      takeaway: "**경보 신호**가 언제 무너질지는 경로를 알면 더 잘 짐작한다.",
      narration: "내일의 위험을 알리는 데는 우산 판매를 경보 신호로 써도 된다. 다만 온라인 배송으로 판매 시점이 바뀌면 신호가 깨질 수 있고, 비와 노면의 경로를 알면 그런 변화를 더 잘 내다본다.",
      mentions: ["온라인 배송", "경보 신호"],
    },
    {
      label: "이름",
      title: "증거, 모형, 상관, 인과 설명을 나눠 부른다",
      subtitle: "6절 · 주장의 네 층",
      diagram: {
        nodes: [
          claim("어느 층일까"), box("rain", 0, 1, "비", "원인 후보"), box("sale", 1, 1, "우산 판매", "상관 있는 값"),
          box("road", 0, 2, "시야·노면", "인과 경로"), box("crash", 1, 2, "교통사고", "설명할 결과"),
          box("data", 0, 3, "경험적 증거", "100일 기록", "store"), box("model", 1, 3, "과학적 모형", "화살표 그림", "store"),
        ],
        edges: [link("claim", "rain"), link("rain", "sale"), link("rain", "road"), link("road", "crash"), link("data", "road"), together("상관")],
        pulses: ask("rain"),
        highlight: ["data", "model"],
      },
      takeaway: "**경험적 증거**는 기록이고 **과학적 모형**은 덜어 낸 그림이다.",
      narration: "100일 기록은 주장을 지지하거나 약하게 만드는 경험적 증거다. 화살표 그림은 목적에 맞게 단순화한 과학적 모형이고, 함께 변하는 정도인 상관은 원인의 방향을 혼자 정하지 못한다.",
      mentions: ["경험적 증거", "과학적 모형"],
    },
    {
      label: "두 개입",
      title: "우산을 막는 일과 배수를 고치는 일은 다르다",
      subtitle: "7절 · 기대 감소 (가정)",
      diagram: {
        nodes: [
          claim("사고가 줄까"), box("rain", 0, 1, "비", "40일은 남음"), box("sale", 1, 1, "우산 판매", "0으로 막아도", "warn"),
          box("road", 0, 2, "시야·노면", "젖은 채 남음"), box("crash", 1, 2, "교통사고", "사고 난 25일"),
          box("drain", 0, 3, "배수 개선", "경로를 절반", "accent"), box("gain", 1, 3, "기대 감소", "약 5일", "accent"),
        ],
        edges: [link("claim", "rain"), link("rain", "sale"), link("rain", "road"), link("road", "crash"), link("drain", "road"), link("drain", "gain"), together("상관만")],
        pulses: ask("rain"),
        highlight: ["drain", "gain"],
      },
      takeaway: "**배수 개선**의 약 5일은 조건을 둔 **기대 감소**다.",
      narration: "비 오는 날 사고 난 20일의 절반이 미끄러운 노면을 거치고, 배수 개선이 그 경로를 절반 줄이며 운전량은 그대로라고 가정하면 기대 감소는 약 5일이다. 우산 판매만 막아서는 이런 근거가 없다.",
      mentions: ["배수 개선", "기대 감소"],
    },
    {
      label: "깃대",
      title: "계산은 거꾸로도 되지만 설명은 그렇지 않다",
      subtitle: "8절 · 법칙 모형의 비대칭",
      diagram: {
        nodes: [
          claim("법칙이면 설명?"), box("pole", 0, 1, "깃대 높이", "그림자를 만듦", "accent"), box("shadow", 1, 1, "그림자 길이", "높이도 계산"),
          box("sale", 0, 2, "우산 판매", "규칙에 넣음"), box("crash", 1, 2, "교통사고", "맞혀도 경로 빔"),
        ],
        edges: [link("claim", "pole"), link("pole", "shadow", "설명"), link("sale", "crash", "예측")],
        pulses: ask("pole"),
        highlight: ["pole", "shadow"],
      },
      takeaway: "**그림자 길이**로 높이를 계산해도 높이가 설명되지는 않는다.",
      narration: "태양 각도와 빛의 직진 법칙을 쓰면 깃대 높이에서 그림자 길이가 나오고, 거꾸로도 나온다. 그러나 설명은 깃대에서 그림자로만 간다. 우산 판매 규칙도 예측은 하지만 사고의 원인 경로는 비워 둔다.",
      mentions: ["깃대 높이", "그림자 길이", "우산 판매"],
    },
    {
      label: "다른 설명",
      title: "조작할 수 없어도 설명이 되는 경우가 있다",
      subtitle: "9절 · 개입과 모형의 목적",
      diagram: {
        nodes: [
          claim("조작만 설명?"), box("drain", 1, 1, "배수 개선", "바꿔서 확인", "accent"),
          box("sale", 0, 2, "우산 판매", "바꿔도 경로 밖"), box("crash", 1, 2, "교통사고", "비교할 결과"),
          box("orbit", 0, 3, "행성 궤도", "조작이 어려움", "muted"),
        ],
        edges: [link("claim", "drain"), link("drain", "crash", "개입")],
        pulses: ask("drain"),
        highlight: ["orbit"],
      },
      takeaway: "**행성 궤도**처럼 개입 없이 구조가 답인 설명도 있다.",
      narration: "개입주의는 배수 개선처럼 원인 후보를 바꿔 관계가 유지되는지 본다. 하지만 행성 궤도나 진화 역사, 수학적 대칭처럼 실제 개입이 어렵거나 구조적 제약이 답의 중심인 경우도 있다.",
      mentions: ["배수 개선", "행성 궤도"],
    },
    {
      label: "남는 것",
      title: "안 잰 값과 여러 수준의 설명이 남는다",
      subtitle: "10절 · 한계",
      diagram: {
        nodes: [
          claim("다 설명했나"), box("volume", 0, 1, "안 잰 운전량", "관계를 바꿈", "warn"), box("drain", 1, 1, "배수 개선", "한 가지 수단"),
          box("crash", 1, 2, "교통사고", "한 현상"), box("levels", 1, 3, "여러 수준", "마찰·판단·제도", "store"),
        ],
        edges: [link("claim", "volume"), link("volume", "crash"), link("drain", "crash"), link("levels", "crash")],
        pulses: ask("volume"),
        highlight: ["volume", "levels"],
      },
      takeaway: "**여러 수준**의 설명은 함께 참일 수 있다.",
      narration: "안 잰 운전량이나 행사 일정은 비와 사고의 관계를 바꿀 수 있다. 사고는 타이어 마찰, 운전자 판단, 도로 설계, 단속 제도로도 설명되니 질문과 바꿀 수 있는 수단에 맞춰 여러 수준에서 고른다.",
      mentions: ["안 잰 운전량", "여러 수준"],
    },
  ],
};
