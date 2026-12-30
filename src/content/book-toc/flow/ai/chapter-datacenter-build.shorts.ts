import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 장 층(2권 4부 15장 AI 데이터센터를 짓는다) 흐름. 4부 그림의 셋째 칸(C0·R1) 확대다: zoom.origin이 그 상자 가운데(66, 99)이고 경로가 "2권 추론 › 운영 › 센터 짓기"다.
 * 장면 i ↔ 본문 절(맨 앞 도입 장면은 target null): 15.1 gpu/dc-ai-build-korea-map, 15.2 gpu/dc-site-tier-telecom-entry, 15.3 gpu/dc-floor-load-structure,
 * 15.4 gpu/dc-liquid-cooling-building-retrofit, 15.5 gpu/dc-water-use-cooling, 15.6 gpu/dc-rack-hvdc-power, 15.7 gpu/dc-construction-commissioning.
 * 주인공은 ‘AI 랙 한 대’(요청이 돌 장비)이고, 글 칸은 시계 방향으로 굽는 한 길(C1·R0 → C1·R1 → C0·R1 → C0·R2 → C1·R2 → C1·R3 → C0·R3)에 놓는다.
 * 숫자는 모두 해당 글에 있는 값이다. 랙 1.5톤, 100kW의 온도차 10K, 열 1MW, 랙 1MW, 변압기 납기 24개월은 글의 가정이다.
 */
const ZOOM = { path: ["2권 추론", "운영", "센터 짓기"], origin: { x: 66, y: 99 } } as const;
type Tone = ShortNode["tone"];
const SLOTS = [
  { id: "rack", label: "AI 랙 한 대", x: C[0], y: R[0], role: "들어설 건물 필요", done: "들어설 건물 필요" },
  { id: "map", label: "한국 지도", x: C[1], y: R[0], role: "밖의 관문", done: "45/90MW" },
  { id: "site", label: "터와 등급", x: C[1], y: R[1], role: "입지·Tier", done: "UPS 4→10대" },
  { id: "floor", label: "바닥 하중", x: C[0], y: R[1], role: "몇 톤까지", done: "20.4kPa" },
  { id: "liquid", label: "액체 냉각", x: C[0], y: R[2], role: "배관과 층고", done: "분당 144L" },
  { id: "water", label: "냉각 물", x: C[1], y: R[2], role: "증발과 배수", done: "1,488L 증발" },
  { id: "power", label: "직류 전력", x: C[1], y: R[3], role: "전압과 전류", done: "800V 1,250A" },
  { id: "build", label: "공사 일정", x: C[0], y: R[3], role: "발주와 시운전", done: "34개월" },
];

/** active번째 칸을 켠다(0이면 도입). 계산의 가정이나 단위가 달라지는 앞 예의 수치는 남기지 않는다. */
function scene(active: number, rackRole: string) {
  const nodes = SLOTS.map(({ done, role, ...slot }, i): ShortNode => {
    const tone: Tone = i === active ? "accent" : i < active ? "base" : "muted";
    return { ...slot, role: i === 0 ? rackRole : i === active ? done : role, tone };
  });
  const edges = SLOTS.slice(1, active + 1).map((slot, i) => ({ from: SLOTS[i].id, to: slot.id }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: last ? [{ ...last, kind: "request" as const }] : [], zoom: ZOOM, highlight: [SLOTS[active].id] };
}

export const DATACENTER_BUILD_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-dc-build",
  tag: "15장 센터 짓기",
  question: "AI 랙은 건물에 뭘 바랄까?",
  scenes: [
    {
      label: "랙 한 대",
      title: "요청이 돌 AI 랙 한 대를 받을 건물이 필요하다",
      subtitle: "입지에서 가동까지",
      diagram: scene(0, "들어설 건물 필요"),
      takeaway: "**AI 랙 한 대**가 건물에 요구하는 것을 하나씩 센다",
      narration: "요청을 처리할 GPU는 AI 랙 한 대에 담겨 건물로 들어온다. 랙 한 대를 기준으로 건물 밖의 관문에서 터, 바닥, 냉각, 전력, 공사 일정까지 차례로 따져 본다.",
      mentions: ["AI 랙 한 대", "바닥", "냉각", "공사 일정"],
    },
    {
      label: "지도",
      title: "90MW로 지은 건물에 전기는 45MW만 계약됐다",
      subtitle: "15.1절 · 건물 밖에서 정해지는 것",
      diagram: scene(1, "전기부터 확인"),
      takeaway: "**한국 지도**에서는 건물 밖의 심사가 일정을 쥔다",
      narration: "보도에 따르면 경기 안양의 한 센터는 수전 용량을 90MW로 지었지만 계약한 전기는 45MW였다. 건물을 서둘러 지어도 전기와 허가가 열리지 않으면 랙을 다 켤 수 없다.",
      mentions: ["한국 지도", "45", "90MW"],
    },
    {
      label: "터",
      title: "1,000kW를 받치는 UPS가 4대에서 10대가 된다",
      subtitle: "15.2절 · 입지, Tier, 통신 인입",
      diagram: scene(2, "터와 등급 결정"),
      takeaway: "**터와 등급**이 전기 일정과 설비 대수를 정한다",
      narration: "전기를 언제 받을 수 있는 땅인지가 터를 먼저 가른다. 목표 등급을 올리면 250kW짜리 UPS로 1,000kW를 받칠 때(가정) 대수가 4대에서 10대까지 늘고, 통신선은 관로를 둘로 나눠 넣는다.",
      mentions: ["터와 등급", "UPS", "4", "10대"],
    },
    {
      label: "바닥",
      title: "1.5톤 랙의 발자국에는 20.4kPa가 실린다",
      subtitle: "15.3절 · 설계 활하중과 이중마루",
      diagram: scene(3, "무게 약 1.5톤"),
      takeaway: "**바닥 하중**은 랙을 몇 자리에 세울지 정한다",
      narration: "약 1.5톤인 랙(가정)의 무게를 발자국 0.72m²로 나누면 20.4kPa다. 도면의 허용치가 5kPa라면 랙 한 대에 바닥 약 3m²가 필요해서, 바닥 하중이 방의 밀도를 먼저 정한다.",
      mentions: ["바닥 하중", "1.5톤", "20.4kPa"],
    },
    {
      label: "냉각",
      title: "100kW의 열은 물 분당 144L가 실어 나른다",
      subtitle: "15.4절 · 수냉이 건물에 바라는 것",
      diagram: scene(4, "열 100kW"),
      takeaway: "**액체 냉각**은 배관이 지날 길과 천장을 요구한다",
      narration: "랙의 열 100kW를 온도차 10K(가정)로 빼려면 공기는 시간당 약 3만 m³가 필요하지만 물은 분당 144L면 된다. 그 대신 액체 냉각은 배관 경로와 바닥, 층고, 계약서의 허락을 건물에 요구한다.",
      mentions: ["액체 냉각", "100kW", "분당 144L"],
    },
    {
      label: "물",
      title: "냉각탑에서 열 1MW를 내보내면 한 시간에 물 약 1,488L가 증발한다",
      subtitle: "15.5절 · 증발, 농축 배수, 건식",
      diagram: scene(5, "열 1MW 버림"),
      takeaway: "**냉각 물**은 열을 마지막에 어디로 버리느냐가 정한다",
      narration: "앞에서 구한 분당 144L는 배관을 도는 물의 양이다. 이번에는 냉각탑에서 열 1MW를 증발로 내보낸다고 가정한다. 한 시간 동안 증발하는 물은 약 1,488L다. 건식 냉각기를 쓰면 냉각 물은 아끼는 대신 전력과 더운 날의 보조 설비를 내놓아야 한다.",
      mentions: ["냉각 물", "1MW", "1,488L"],
    },
    {
      label: "전력",
      title: "1MW 랙의 전류는 800V에서 1,250A로 준다",
      subtitle: "15.6절 · 50V 버스바의 한계",
      diagram: scene(6, "랙 1MW로 가면"),
      takeaway: "**직류 전력**은 전압을 올려 전류와 발열을 줄인다",
      narration: "이번 1MW는 랙에 공급할 전력이다. 이 전력을 가정하면 50V 버스바에는 20,000A가 흐르지만 800V에서는 1,250A다. 직류 전력의 전압을 올리면 변환 장치를 랙 옆으로 빼는 구성이 따라온다.",
      mentions: ["직류 전력", "1MW", "800V", "1,250A"],
    },
    {
      label: "일정",
      title: "변압기 납기 24개월이면 가동은 34개월째다",
      subtitle: "15.7절 · 발주, 시운전 다섯 단계",
      diagram: scene(7, "켜지는 날 결정"),
      takeaway: "**공사 일정**은 가장 늦게 오는 장비가 끌고 간다",
      narration: "건물이 20개월에 끝나도 변압기가 24개월 걸리면(모두 가정) 시운전까지 더해 34개월째에 가동한다. 그래서 공사 일정은 발주를 당기고, 다섯 단계 시운전 기록으로 건물을 넘긴다.",
      mentions: ["공사 일정", "34개월"],
    },
  ],
};
