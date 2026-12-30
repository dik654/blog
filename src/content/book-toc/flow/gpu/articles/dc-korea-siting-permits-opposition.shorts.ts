// 장면 1 overview, 장면 2 permit-chain, 장면 3 emf-numbers, 장면 4 heat-noise-line, 장면 5 cases, 장면 6 small-sites, 장면 7 decentralization, 장면 8 checklist
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: gpu/dc-korea-siting-permits-opposition. 장 층(chapter:datacenter-korea)의 "인허가·주민" 칸(C0·R1)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(8개, 순서 그대로): 위 주석의 목록과 같다. 무대 틀: 센터 부지(분홍 원)는 C0·R0에 있고 허가받은 터의 착공신고가 C1·R0에서 이어진다.
 * 숫자는 모두 글에 있는 값이고 3mG는 (가정)이다. 첫 장면은 장 층의 "착공신고 반려" 상태에서 시작한다.
 */
const ZOOM = { path: ["2권 추론", "운영", "한국 계약"], origin: { x: 66, y: 173 } } as const;
type Tone = ShortNode["tone"];
const n = (id: string, label: string, role: string, x: number, y: number, tone?: Tone): ShortNode => ({ id, label, role, x, y, tone });
type Edge = readonly [string, string];
type Mark = readonly [x: number, y: number, text: string, tone?: Tone];

/** 주인공 "센터 부지"는 C0·R0에 늘 있고 마지막 선 위로 분홍 원 점이 흐른다. */
function scene(
  label: string,
  title: string,
  subtitle: string,
  reqRole: string,
  rest: readonly ShortNode[],
  edges: readonly Edge[],
  fresh: readonly string[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
  marks: readonly Mark[] = [],
) {
  const last = edges[edges.length - 1];
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes: [n("req", "센터 부지", reqRole, C[0], R[0]), ...rest],
      edges: edges.map(([from, to]) => ({ from, to })),
      pulses: last ? [{ from: last[0], to: last[1], kind: "request" as const }] : [],
      marks: marks.map(([x, y, text, tone]) => ({ x, y, text, tone: tone ?? ("muted" as const), anchor: "middle" as const })),
      zoom: ZOOM,
      highlight: fresh,
    },
    takeaway,
    narration,
    mentions,
  };
}

const WORK = n("work", "착공신고", "반려", C[1], R[0], "accent");
const CITY = n("city", "시청", "보완 요구", C[1], R[1]);
const PERMIT = n("permit", "건축허가", "이미 받음", C[0], R[1]);
const LIMIT = n("limit", "제한 권한", "시·도지사까지", C[0], R[2]);
const RES = n("res", "주민", "전자파 걱정", C[0], R[1], "warn");
const SIM = n("sim", "인입로 값", "13.82mG", C[1], R[1]);
const NOISE = n("noise", "열·소음", "냉각 설비", C[1], R[1], "warn");
const LINE = n("line", "지중선로", "학교 100m 앞", C[0], R[2], "warn");
const KG = n("kg", "김포·고양", "심판 뒤 풀림", C[0], R[1]);
const DS = n("ds", "독산동", "소송 진행", C[1], R[1], "warn");
const SMALL = n("small", "4.98MW 센터", "아파트 90m", C[0], R[1], "warn");
const GATE = n("gate", "10MW 선", "평가 대상선", C[1], R[1]);
const CAP = n("cap", "수도권", "신청 82.1%", C[0], R[1]);
const LOC = n("loc", "비수도권", "공급 48.9%", C[1], R[1]);
const ASK = n("ask", "미리 물을 것", "거리·측정·설명회", C[0], R[1]);
const RISK = n("risk", "일정 위험", "행정심판·소송", C[1], R[1], "warn");
const LAND = n("land", "입지 후보", "다음 칸으로", C[1], R[2]);

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-dc-siting",
  tag: "인허가·주민",
  question: "허가받고도 왜 멈출까?",
  scenes: [
    scene(
      "개요",
      "허가를 받은 터의 착공신고가 돌아왔다",
      "1절 · 김포·고양, 2024년",
      "착공을 기다림",
      [WORK, CITY],
      [["city", "work"]],
      ["work", "city"],
      "**착공신고** 반려: 허가를 받아도 공사가 멈춘다",
      "센터 부지에 건물을 지을 허가를 받아도 착공신고에서 막힐 수 있다. 2024년 김포와 고양의 시청은 보완이 미흡하다며 신고를 반려했다.",
      ["센터 부지", "착공신고", "반려", "시청"],
    ),
    scene(
      "허가·신고",
      "허가와 신고는 보는 것이 다르다",
      "2절 · 건축법 제11·18·21조",
      "착공을 기다림",
      [WORK, CITY, PERMIT, LIMIT],
      [["permit", "work"], ["limit", "city"]],
      ["permit", "limit"],
      "착공을 막는 **제한 권한**은 시청장에게 없다",
      "건축허가는 이미 받았고 착공신고가 남았다. 법의 제한 권한은 국토교통부장관과 시·도지사까지여서 시청이 쓸 손잡이가 좁다.",
      ["건축허가", "착공신고", "제한 권한", "시청"],
    ),
    scene(
      "전자파",
      "같은 값을 두 잣대로 읽는다",
      "3절 · 13.82mG와 833mG",
      "전기를 기다림",
      [WORK, RES, SIM],
      [["res", "sim"], ["sim", "work"]],
      ["res", "sim"],
      "**13.82mG**는 기준의 1.7%, 3mG엔 4.6배다",
      "주민이 걱정하는 전자파는 사업자 시뮬레이션의 인입로 값 13.82mG로 읽힌다. 보도 기준 833mG의 1.7%지만 (가정) 3mG 문턱에는 4.6배다.",
      ["주민", "인입로 값", "13.82mG", "1.7%", "4.6배"],
      [[144, 200, "833mG → 1.7%", "accent"], [144, 230, "(가정) 3mG → 4.6배", "warn"]],
    ),
    scene(
      "열·선로",
      "걱정은 전자파만이 아니다",
      "4절 · 열, 소음, 지중선로",
      "전기를 기다림",
      [WORK, RES, NOISE, LINE],
      [["noise", "res"], ["line", "res"]],
      ["noise", "line"],
      "**지중선로**와 **열·소음**도 걱정거리다",
      "주민의 걱정에는 열과 냉각 설비의 소음, 집 앞 땅 밑의 지중선로가 함께 있다. 김포에서는 학교 100m 앞의 선이 쟁점이었다.",
      ["주민", "열·소음", "지중선로", "학교 100m 앞"],
    ),
    scene(
      "사례",
      "막힌 모습은 사례마다 다르다",
      "5절 · 날짜순 사례",
      "착공을 기다림",
      [WORK, KG, DS],
      [["kg", "work"], ["ds", "work"]],
      ["kg", "ds"],
      "**김포·고양**은 풀렸고 **독산동**은 소송 중",
      "김포·고양은 반려가 심판에서 뒤집혀 두어 달 늦춰졌다. 독산동은 시행사와 구청, 인근 사람들의 다툼이 이어지며 지연 원인도 하나가 아니다.",
      ["김포·고양", "독산동"],
    ),
    scene(
      "소형",
      "주택가의 작은 센터가 쟁점이 됐다",
      "6절 · 수전 4.98MW",
      "주택가와 거리",
      [WORK, SMALL, GATE],
      [["gate", "small"], ["small", "work"]],
      ["small", "gate"],
      "**4.98MW**는 10MW 선의 절반 아래다",
      "보도된 4.98MW 센터는 아파트 90m 거리다. 10MW 선보다 작아 전력계통영향평가를 거치지 않는데 용량을 일부러 맞췄는지는 알 수 없다.",
      ["4.98MW 센터", "10MW 선", "아파트 90m"],
    ),
    scene(
      "지방",
      "지방으로 옮기는 길을 따져 본다",
      "7절 · 양쪽 근거",
      "어디에 둘까",
      [WORK, CAP, LOC],
      [["cap", "loc"], ["loc", "work"]],
      ["cap", "loc"],
      "**비수도권**은 전기 여유가 크지만 반대도 있다",
      "2023년 추정으로 제때 공급 가능 비율은 수도권 6.7%, 비수도권 48.9%다. 다만 신청의 82.1%가 수도권이었고 지방 무안에서는 설명회가 무산됐다.",
      ["수도권", "비수도권", "48.9%", "82.1%"],
    ),
    scene(
      "점검",
      "묻고 나서 일정과 입지를 정한다",
      "8절 · 다섯 가지 확인",
      "일정을 정함",
      [WORK, ASK, RISK, LAND],
      [["ask", "risk"], ["risk", "land"]],
      ["ask", "risk", "land"],
      "**일정 위험**을 걸러 **입지 후보**를 남긴다",
      "터를 고를 때 거리·측정 위치·설명회·수전 용량·분쟁을 물으면 일정 위험이 보인다. 남은 입지 후보가 전기 요금 계산으로 넘어간다.",
      ["일정 위험", "입지 후보", "설명회"],
    ),
  ],
};
