// 장면 1 overview, 장면 2 hikes, 장면 3 regional, 장면 4 ppa-24h, 장면 5 direct-buy, 장면 6 special-zone, 장면 7 selfgen, 장면 8 nonrenewable, 장면 9 supply-plan
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: gpu/dc-korea-power-price-ppa-selfgen. 장 층(chapter:datacenter-korea)의 "전기 요금" 칸(C0·R2)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(9개, 순서 그대로): 위 주석의 목록과 같다. 무대 틀: 요청 하나(분홍 원)는 C0·R0에 있고 (가정) 40MW 센터의 연 전기료가 C1·R0에서 바뀐다.
 * 숫자는 모두 글에 있는 값이며 40MW·평균 32MW·153.2원·태양광 이용률 15%·역률 0.95는 설명용 가정, 12차 전기본 수치는 2026-08-20 보도 기준이다.
 */
const ZOOM = { path: ["2권 추론", "운영", "한국 계약"], origin: { x: 66, y: 247 } } as const;
type Tone = ShortNode["tone"];
const n = (id: string, label: string, role: string, x: number, y: number, tone?: Tone): ShortNode => ({ id, label, role, x, y, tone });
type Edge = readonly [string, string];
type Mark = readonly [x: number, y: number, text: string, tone?: Tone];

/** 주인공 "요청 하나"는 C0·R0에 늘 있고 마지막 선 위로 분홍 원 점이 흐른다. */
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
      nodes: [n("req", "요청 하나", reqRole, C[0], R[0]), ...rest],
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

const BILL = n("bill", "연 요금", "약 532억 원", C[1], R[0], "accent");
const CTR = n("ctr", "40MW 센터", "평균 32MW", C[0], R[1]);
const HIKE = n("hike", "인상 누계", "+71.0원", C[1], R[1], "warn");
const ZONE = n("zone", "지역요금제", "최대 −16.4원", C[0], R[1]);
const CUT = n("cut", "연 인하", "약 46억 원", C[1], R[1]);
const SUN = n("sun", "태양광", "낮에만", C[0], R[1]);
const SHARE = n("share", "채운 몫", "18.75%", C[1], R[1]);
const MKT = n("mkt", "전력시장", "3만kVA 이상", C[0], R[1]);
const PF = n("pf", "수전설비", "42,105kVA", C[1], R[1]);
const SPEC = n("spec", "분산특구", "직접 거래", C[0], R[1]);
const GEN = n("gen", "특구 발전", "40MW 이하", C[1], R[1]);
const SELF = n("self", "자가 발전", "남는 전기 제한", C[0], R[1]);
const SEC = n("sec", "구역전기", "35MW 이하", C[1], R[1]);
const LNG = n("lng", "LNG·원전", "직접거래 논쟁", C[0], R[1], "warn");
const COST = n("cost", "비용 부담", "누가 지나", C[1], R[1]);
const PLAN = n("plan", "12차 전기본", "2040년 전망", C[0], R[1]);
const DCP = n("dcp", "센터 수요", "14.2GW", C[1], R[1]);
const OUT = n("out", "조달 방법", "다음 결정", C[1], R[2]);

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-dc-price",
  tag: "전기 요금",
  question: "40MW 전기를 얼마에 살까?",
  scenes: [
    scene(
      "개요",
      "(가정) 40MW 센터는 연 약 532억 원을 낸다",
      "1절 · 평균 32MW",
      "연 전기료가 붙음",
      [BILL, CTR],
      [["ctr", "bill"]],
      ["ctr", "bill"],
      "**연 요금**은 가정에서 **약 532억 원**이다",
      "요청 하나를 돌리는 40MW 센터가 평균 32MW를 쓰면 연 280.32GWh가 나가고, 연 요금은 약 532억 원이다.",
      ["요청 하나", "40MW 센터", "연 요금", "532억 원"],
    ),
    scene(
      "인상",
      "두 해 반 사이에 일곱 번 올랐다",
      "2절 · 2022.4~2024.10",
      "요금이 올라감",
      [BILL, CTR, HIKE],
      [["ctr", "bill"], ["hike", "bill"]],
      ["hike"],
      "**인상 누계**는 22.9kV에서 +71.0원이다",
      "22.9kV로 받는 40MW 센터의 인상 누계는 kWh당 71.0원이고 280.32GWh에 곱하면 연 약 199억 원이 늘었다.",
      ["40MW 센터", "인상 누계", "71.0원"],
      [[144, 200, "280.32GWh × 71.0 ≈ 199억", "accent"]],
    ),
    scene(
      "지역제",
      "지역요금제는 비수도권만 내린다",
      "3절 · 2027-04-01 예정",
      "요금이 내려감",
      [BILL, ZONE, CUT],
      [["zone", "cut"], ["cut", "bill"]],
      ["zone", "cut"],
      "**연 인하**는 최대로 받아도 약 46억 원이다",
      "2027년 4월 시행 예정인 지역요금제의 최대 인하 16.4원을 받으면 연 인하는 약 46억 원으로 늘어난 199억 원의 23%다.",
      ["지역요금제", "연 인하", "16.4원", "46억 원"],
      [[144, 200, "46 ÷ 199 = 23%", "accent"]],
    ),
    scene(
      "태양광",
      "태양광 직접 PPA는 밤을 못 채운다",
      "4절 · (가정) 이용률 15%",
      "밤에도 처리",
      [BILL, SUN, SHARE],
      [["sun", "share"], ["share", "bill"]],
      ["sun", "share"],
      "40MW **태양광**은 연 18.75%를 채운다",
      "같은 40MW 태양광을 직접 PPA로 붙이면 채운 몫은 18.75%다. 연 합계를 맞추려면 약 213MW가 필요하고 밤에는 0이다.",
      ["태양광", "채운 몫", "18.75%"],
      [[144, 200, "연 합계엔 약 213MW", "warn"]],
    ),
    scene(
      "도매",
      "시장에서 직접 사는 길은 문턱이 있다",
      "5절 · 수전설비 3만kVA",
      "조달 길을 찾음",
      [BILL, MKT, PF],
      [["pf", "mkt"], ["mkt", "bill"]],
      ["mkt", "pf"],
      "**3만kVA** 이상이면 직접 살 수 있다",
      "수전설비가 3만kVA 이상이면 전력시장에서 직접 살 수 있다. (가정) 역률 0.95의 40MW 수전설비는 42,105kVA다.",
      ["전력시장", "수전설비", "3만kVA", "42,105kVA"],
    ),
    scene(
      "특구",
      "분산특구 안에서만 바로 판다",
      "6절 · 분산에너지법 제43조",
      "조달 길을 찾음",
      [BILL, SPEC, GEN],
      [["gen", "spec"], ["spec", "bill"]],
      ["spec", "gen"],
      "**분산특구**에서는 시장을 거치지 않는다",
      "분산특구 안의 특구 발전은 시장을 거치지 않고 안의 사용자에게 직접 판다. 지정 지역에서 데이터센터 공급이 시작됐다는 자료는 찾지 못했다.",
      ["분산특구", "특구 발전", "직접"],
    ),
    scene(
      "자가",
      "발전소를 곁에 둬도 문은 좁다",
      "7절 · 겸업 금지와 시장 거래",
      "조달 길을 찾음",
      [BILL, SELF, SEC],
      [["self", "sec"], ["sec", "bill"]],
      ["self", "sec"],
      "**자가 발전**은 남는 전기 판매가 막힌다",
      "자가 발전의 남는 전기는 예외를 빼면 시장에 못 팔고, 구역전기는 35MW 이하라 평균 32MW 센터를 혼자 대기에 빠듯하다.",
      ["자가 발전", "구역전기", "35MW 이하"],
    ),
    scene(
      "논쟁",
      "LNG·원전 직접거래는 열지 말지 다툰다",
      "8절 · 양쪽의 근거",
      "비용을 따짐",
      [BILL, LNG, COST],
      [["lng", "cost"], ["cost", "bill"]],
      ["lng", "cost"],
      "**비용 부담**을 어디에 둘지가 갈림길이다",
      "LNG·원전 직접거래를 열자는 쪽은 부하 모양을, 신중한 쪽은 비용 부담을 본다. 한 기고문의 주장은 검증한 값이 아니다.",
      ["LNG·원전", "비용 부담"],
    ),
    scene(
      "전기본",
      "센터 수요는 일부만 계획에 들었다",
      "9절 · 12차 전기본",
      "조달 방법을 정함",
      [BILL, PLAN, DCP, OUT],
      [["plan", "dcp"], ["dcp", "out"]],
      ["plan", "dcp", "out"],
      "**센터 수요**가 계획에 다 들지는 않는다",
      "12차 전기본 재전망에서 2040년 센터 수요는 14.2GW지만 투자 계획 20.8GW 중 1단계 10.8GW만 반영됐다. 이 사실을 보고 조달 방법을 고른다.",
      ["12차 전기본", "센터 수요", "14.2GW", "조달 방법"],
    ),
  ],
};
