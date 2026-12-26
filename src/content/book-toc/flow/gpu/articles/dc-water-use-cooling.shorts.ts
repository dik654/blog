// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 wue, 장면 5 dry, 장면 6 closed-loop, 장면 7 tradeoff, 장면 8 korea
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: gpu/dc-water-use-cooling(15장 15.5). 장 층(chapter:datacenter-build)의 "냉각 물" 칸(C1·R2)을 확대한 그림이다.
 * 주인공 "AI 랙 한 대"는 장 그림과 같은 자리(C0·R0)에 있고, 랙에서 나온 열이 어디로 버려지는지를 절 순서로 따라간다.
 * 숫자는 모두 글에 있는 값이다: 20톤(overview, IT 10MW 가정), 1,488L·1,984L(small-case, C = 4 가정), 1.98L/kWh(wue).
 */
const ZOOM = { path: ["2권 추론", "운영", "센터 짓기", "냉각 물"], origin: { x: 222, y: 173 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const RACK = (role: string): ShortNode => N("rack", "AI 랙 한 대", role, C[0], R[0], "accent");

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-dc-water",
  tag: "15장 냉각 물",
  question: "랙의 열, 물을 얼마나 쓸까?",
  scenes: [
    {
      label: "계량기",
      title: "냉각탑 보충수 계량기가 시간당 20톤을 가리킬 수 있다",
      subtitle: "1절 · IT 10MW 홀(가정)",
      diagram: {
        nodes: [RACK("열을 낸다"), N("water", "냉각 물", "증발로 버림", C[1], R[0], "accent"), N("meter", "계량기", "시간당 20톤", C[1], R[1], "store")],
        edges: [{ from: "rack", to: "water" }, { from: "water", to: "meter" }],
        pulses: [{ from: "rack", to: "water", kind: "request" }],
        zoom: ZOOM,
        highlight: ["water", "meter"],
      },
      takeaway: "열을 증발로 버리면 **계량기**가 눈에 띄게 돈다",
      narration: "AI 랙 한 대가 낸 열은 건물 밖으로 나가야 한다. IT 부하 10MW 홀이 한여름 낮에 열을 전부 증발로 버리고 농축 배수가 4라고 두면(가정), 계량기는 시간당 20톤 가까이를 가리킬 수 있다.",
      mentions: ["AI 랙 한 대", "계량기", "20톤"],
    },
    {
      label: "세 갈래",
      title: "보충수는 증발과 블로다운과 비산의 합이다",
      subtitle: "2절 · 냉각탑에서 물이 빠지는 길",
      diagram: {
        nodes: [RACK("열을 낸다"), N("tower", "냉각탑", "증발식", C[1], R[0], "accent"), N("evap", "증발", "열을 가져감", C[1], R[1], "accent"), N("blow", "블로다운", "일부러 버림", C[0], R[1], "warn")],
        edges: [{ from: "rack", to: "tower" }, { from: "tower", to: "evap" }, { from: "tower", to: "blow" }],
        pulses: [{ from: "tower", to: "evap", kind: "request" }],
        marks: [{ x: 144, y: 150, text: "비산은 작게 보고 뺀다", tone: "muted" }],
        zoom: ZOOM,
        highlight: ["evap", "blow"],
      },
      takeaway: "설계로 조절하는 몫은 **블로다운**이다",
      narration: "냉각탑은 물 일부를 날려 열을 버린다. 증발은 열을 버리는 일 자체라 줄이지 못하고, 광물이 진해지지 않게 버리는 블로다운이 설계로 조절하는 몫이다.",
      mentions: ["냉각탑", "증발", "블로다운"],
    },
    {
      label: "손 계산",
      title: "열 1MW를 한 시간 버리면 1,488L가 증발한다",
      subtitle: "3절 · 농축 배수 4(가정)",
      diagram: {
        nodes: [RACK("열 1MW"), N("evap", "증발", "1,488L", C[1], R[0]), N("blow", "블로다운", "496L", C[1], R[1], "warn"), N("make", "보충수", "1,984L", C[0], R[1], "accent")],
        edges: [{ from: "rack", to: "evap" }, { from: "evap", to: "blow" }, { from: "blow", to: "make" }],
        pulses: [{ from: "blow", to: "make", kind: "request" }],
        marks: [{ x: 144, y: 150, text: "보충수 = 증발 + 블로다운", tone: "muted" }],
        zoom: ZOOM,
        highlight: ["make"],
      },
      takeaway: "새로 넣는 **보충수**는 증발보다 많은 1,984L다",
      narration: "랙 열을 1MW로 두고 한 시간 증발로 버리면 증발이 1,488L다. 농축 배수 4(가정)에서는 블로다운 496L를 더해 보충수가 1,984L가 된다.",
      mentions: ["1MW", "증발", "블로다운", "보충수", "1,984L"],
    },
    {
      label: "WUE",
      title: "보충수를 IT 에너지로 나누면 약 1.98L/kWh다",
      subtitle: "4절 · 물 사용 효율",
      diagram: {
        nodes: [RACK("IT 1,000kWh"), N("make", "보충수", "1,984L", C[1], R[0]), N("wue", "WUE", "1.98L/kWh", C[1], R[1], "accent")],
        edges: [{ from: "rack", to: "make" }, { from: "make", to: "wue" }],
        pulses: [{ from: "make", to: "wue", kind: "request" }],
        marks: [{ x: 70, y: 100, text: "발전소 물은 빠짐", tone: "muted" }],
        zoom: ZOOM,
        highlight: ["wue"],
      },
      takeaway: "**WUE**는 물을 IT 에너지로 나눈 한 숫자다",
      narration: "보충수 1,984L를 IT 1,000kWh로 나누면 WUE는 약 1.98L/kWh다. 열을 전부 물로 버리는 큰 쪽의 값이고, 발전소 물은 빠져 있다.",
      mentions: ["WUE", "보충수", "발전소 물"],
    },
    {
      label: "건식",
      title: "건식 냉각기는 물 대신 전기를 쓴다",
      subtitle: "5절 · 바람으로 식히기",
      diagram: {
        nodes: [RACK("열을 낸다"), N("dry", "건식 냉각기", "물 증발 없음", C[1], R[0], "accent"), N("fan", "팬 전력", "PUE 상승", C[1], R[1], "warn")],
        edges: [{ from: "rack", to: "dry" }, { from: "dry", to: "fan" }],
        pulses: [{ from: "rack", to: "dry", kind: "request" }],
        marks: [{ x: 70, y: 100, text: "한계는 바깥 기온", tone: "muted" }],
        zoom: ZOOM,
        highlight: ["dry", "fan"],
      },
      takeaway: "**건식 냉각기**는 물을 아끼고 전력을 더 쓴다",
      narration: "건식 냉각기는 관 속 물을 바깥 공기로 식혀 물이 줄지 않는다. 대신 바깥 기온 아래로는 못 식히고 팬 전력이 늘어 PUE가 오른다.",
      mentions: ["건식 냉각기", "팬 전력", "PUE"],
    },
    {
      label: "닫힌 물",
      title: "수냉에서도 물 사용은 마지막 장치에서 갈린다",
      subtitle: "6절 · 서버 물과 건물 물",
      diagram: {
        nodes: [RACK("칩에서 열"), N("loop", "닫힌 물", "줄지 않음", C[1], R[0]), N("tower", "냉각탑", "물이 사라짐", C[1], R[1], "warn"), N("dry", "건식 냉각기", "안 사라짐", C[0], R[1], "accent")],
        edges: [{ from: "rack", to: "loop" }, { from: "loop", to: "tower" }, { from: "loop", to: "dry" }],
        pulses: [{ from: "loop", to: "dry", kind: "request" }],
        zoom: ZOOM,
        highlight: ["loop"],
      },
      takeaway: "서버 쪽 **닫힌 물**은 줄지 않는다",
      narration: "칩 직접 수냉의 서버 쪽 물은 닫힌 물이라 줄지 않는다. 열을 마지막에 버리는 장치가 냉각탑이면 물이 사라지고, 건식 냉각기면 사라지지 않는다.",
      mentions: ["닫힌 물", "냉각탑", "건식 냉각기"],
    },
    {
      label: "대가",
      title: "가장 더운 날에는 보조 설비가 필요하다",
      subtitle: "7절 · 물을 아끼는 값",
      diagram: {
        nodes: [RACK("열을 낸다"), N("dry", "건식 냉각기", "대부분의 날", C[1], R[0]), N("hot", "더운 날", "보조 필요", C[1], R[1], "warn"), N("cost", "전력과 물", "지역 따라", C[0], R[1], "accent")],
        edges: [{ from: "rack", to: "dry" }, { from: "dry", to: "hot" }, { from: "hot", to: "cost" }],
        pulses: [{ from: "hot", to: "cost", kind: "request" }],
        zoom: ZOOM,
        highlight: ["hot", "cost"],
      },
      takeaway: "**더운 날**의 보조가 값의 한 몫이다",
      narration: "연중 대부분은 건식 냉각기로 충분해도 더운 날에는 보조가 필요하다. 전력을 더 낼지 물을 더 쓸지는 물값과 전기값과 수자원 사정이 함께 정한다.",
      mentions: ["건식 냉각기", "더운 날", "전력", "물"],
    },
    {
      label: "한국",
      title: "국내 물 사용량은 사업자에게 직접 물어야 안다",
      subtitle: "8절 · 공개 자료의 빈칸",
      diagram: {
        nodes: [RACK("들일 센터"), N("way", "버리는 방식", "증발인가 건식", C[1], R[0], "accent"), N("meter", "보충수 계량", "농축 배수도", C[1], R[1]), N("src", "물의 출처", "상수·하천", C[0], R[1])],
        edges: [{ from: "rack", to: "way" }, { from: "way", to: "meter" }, { from: "meter", to: "src" }],
        pulses: [{ from: "rack", to: "way", kind: "request" }],
        marks: [{ x: 144, y: 150, text: "정부 물 통계는 없다는 보도", tone: "muted" }],
        zoom: ZOOM,
        highlight: ["way"],
      },
      takeaway: "센터에는 **버리는 방식**부터 묻는다",
      narration: "보도에 따르면 국내 데이터센터의 물 사용 효율은 정부 조사 결과가 없다. 버리는 방식과 보충수 계량값, 물의 출처를 사업자에게 묻는다.",
      mentions: ["버리는 방식", "보충수 계량", "물의 출처"],
    },
  ],
};
