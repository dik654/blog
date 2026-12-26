import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: 절 머리 그림(hikes, regional, direct-buy, special-zone, nonrenewable, supply-plan). 숫자는 본문 값이고 가정·보도 기준은 장면에 표시한다. */
type Tone = ShortNode["tone"];
const n = (id: string, label: string, role: string, x: number, y: number, tone?: Tone): ShortNode => ({ id, label, role, x, y, tone });
type Edge = readonly [string, string];
type Mark = readonly [x: number, y: number, text: string, tone?: Tone];

/** 장면 하나: 마지막 선 위로 요청 점이 흐르고, fresh 상자를 강조한다. */
function scene(
  label: string,
  title: string,
  subtitle: string,
  nodes: readonly ShortNode[],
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
      nodes,
      edges: edges.map(([from, to]) => ({ from, to })),
      pulses: last ? [{ from: last[0], to: last[1], kind: "request" as const }] : [],
      marks: marks.map(([x, y, text, tone]) => ({ x, y, text, tone: tone ?? ("muted" as const), anchor: "middle" as const })),
      highlight: fresh,
    },
    takeaway,
    narration,
    mentions,
  };
}

const HIKES_B = n("b", "산업용(을)", "일곱 번 인상", C[0], R[0]);
const HIKES_A = n("a", "고압A 누계", "+71.0원", C[1], R[0]);
const HIKES_BC = n("bc", "고압B·C", "+82.5원", C[1], R[1]);
const HIKES_YA = n("ya", "연 환산", "약 199억 원", C[0], R[1]);
const HIKES_YB = n("yb", "154kV 환산", "약 231억 원", C[0], R[2]);
const HIKES_HOW = n("how", "확인 방법", "대조·보도", C[1], R[2], "warn");

export const HIKES_SHORT: ShortExplainerSpec = {
  id: "dcp-hikes",
  tag: "요금 인상",
  question: "두 해 반에 얼마 올랐나?",
  scenes: [
    scene(
      "일곱 번",
      "일곱 번의 인상폭을 더한다",
      "2022.4~2024.10",
      [HIKES_B, HIKES_A],
      [["b", "a"]],
      ["b", "a"],
      "고압A 누계는 **+71.0원/kWh**다",
      "산업용(을) 요금은 일곱 번 올랐고, 22.9kV급인 고압A 누계를 더하면 kWh당 71.0원이다.",
      ["산업용(을)", "고압A 누계", "71.0원"],
      [[144, 130, "2022.4 ~ 2024.10"]],
    ),
    scene(
      "전압",
      "154kV는 더 많이 올랐다",
      "두 번의 추가분 차이",
      [HIKES_B, HIKES_A, HIKES_BC],
      [["b", "a"], ["b", "bc"]],
      ["bc"],
      "**고압B·C**는 82.5원으로 더 크다",
      "2022년 10월과 2023년 11월의 추가분 차이 4.7원과 6.8원을 71.0원에 더하면 고압B·C의 82.5원이 된다.",
      ["고압B·C", "82.5원"],
      [[72, 110, "4.7 + 6.8 = 11.5원"]],
    ),
    scene(
      "금액",
      "같은 센터의 연간 금액",
      "280.32GWh에 곱한 세전 값",
      [HIKES_A, HIKES_BC, HIKES_YA, HIKES_YB],
      [["a", "ya"], ["bc", "yb"]],
      ["ya", "yb"],
      "늘어난 몫은 **연 199억 원**이다",
      "연 280.32GWh에 71.0원을 곱한 연 환산은 약 199억 원이다. 같은 양을 154kV로 받는다고 가정한 154kV 환산은 약 231억 원이다.",
      ["연 환산", "154kV 환산"],
    ),
    scene(
      "확인",
      "합계에는 두 종류가 섞였다",
      "2023.11·2024.10은 요금표 대조",
      [HIKES_A, HIKES_YA, HIKES_HOW, HIKES_B],
      [["b", "a"], ["a", "how"]],
      ["how"],
      "**확인 방법**이 칸마다 다르다",
      "2023년 11월과 2024년 10월 칸은 한전 요금표와 맞춰 봤고 앞의 다섯 칸은 보도 기준이라, 확인 방법을 함께 적는 편이 안전하다.",
      ["확인 방법"],
    ),
  ],
};

const ZONE_PLAN = n("plan", "지역요금제", "2027-04 예정", C[0], R[0]);
const ZONE_AREA = n("area", "11개 지역", "228개 시군구", C[1], R[0]);
const ZONE_SUM = n("sum", "세 조각", "11.4+5+1원", C[0], R[1]);
const ZONE_SOUTH = n("south", "남부권", "−16.4원", C[1], R[1]);
const ZONE_NORTH = n("north", "수도권 남부", "현행 유지", C[0], R[2], "warn");
const ZONE_CUT = n("cut", "연 인하", "약 46억 원", C[1], R[2]);

export const ZONE_SHORT: ShortExplainerSpec = {
  id: "dcp-zone",
  tag: "지역요금제",
  question: "인하는 얼마나 되나?",
  scenes: [
    scene(
      "발표",
      "시행은 2027년 4월이다",
      "2026-12-22 발표",
      [ZONE_PLAN, ZONE_AREA],
      [["plan", "area"]],
      ["plan", "area"],
      "아직 **시행 전**인 예정이다",
      "지역요금제는 2027년 4월 1일 시행 예정이며, 제주를 뺀 228개 시군구를 11개 지역으로 나눈다.",
      ["지역요금제", "11개 지역"],
      [[144, 130, "2026-12-22 발표"]],
    ),
    scene(
      "세 조각",
      "인하 폭은 세 조각의 합",
      "송전·균형성장·특별지역",
      [ZONE_PLAN, ZONE_AREA, ZONE_SUM],
      [["plan", "area"], ["area", "sum"]],
      ["sum"],
      "셋을 더하면 **최대 17.4원**이다",
      "세 조각은 광역권별 최대 11.4원, 균형성장 여건 최대 5원, 산업위기 대응·석탄발전폐지지역 1원이다. 더하면 최대 17.4원이 된다.",
      ["세 조각", "17.4원"],
      [[222, 110, "최대 17.4원", "accent"]],
    ),
    scene(
      "지역",
      "어디냐에 따라 값이 다르다",
      "해남·안동·통영 등",
      [ZONE_AREA, ZONE_SUM, ZONE_SOUTH, ZONE_NORTH],
      [["area", "south"], ["sum", "north"]],
      ["south", "north"],
      "**수도권 남부**는 그대로다",
      "남부권의 해남·안동·통영 등은 16.4원이 내리지만 서울과 경기 남부, 곧 수도권 남부 대부분은 현행을 유지한다.",
      ["남부권", "수도권 남부"],
    ),
    scene(
      "40MW",
      "최대로 받아도 46억 원",
      "280.32GWh × 16.4원",
      [ZONE_SOUTH, ZONE_NORTH, ZONE_CUT, ZONE_SUM],
      [["sum", "south"], ["south", "cut"]],
      ["cut"],
      "**연 인하**는 약 46억 원이다",
      "평균 32MW 센터의 연 인하는 약 46억 원이고 두 해 반 사이 늘어난 199억 원의 23%다.",
      ["연 인하", "23%"],
      [[72, 250, "46 ÷ 199 = 23%", "accent"]],
    ),
  ],
};

const DIRECT_USER = n("user", "전기사용자", "원칙은 불가", C[0], R[0]);
const DIRECT_MKT = n("mkt", "전력시장", "도매", C[1], R[0]);
const DIRECT_GATE = n("gate", "3만kVA", "수전설비 문턱", C[0], R[1]);
const DIRECT_DC = n("dc", "40MW 센터", "42,105kVA", C[1], R[1]);
const DIRECT_NET = n("net", "송배전망", "차별 없이", C[0], R[2]);

export const DIRECT_SHORT: ShortExplainerSpec = {
  id: "dcp-direct",
  tag: "직접 구매",
  question: "시장에서 누가 직접 사나?",
  scenes: [
    scene(
      "원칙",
      "사용자는 직접 못 산다",
      "전기사업법 제32조",
      [DIRECT_USER, DIRECT_MKT],
      [["user", "mkt"]],
      ["user", "mkt"],
      "**전력시장** 직접 구매는 원칙상 막힌다",
      "전기사용자는 전력시장에서 직접 살 수 없다는 것이 원칙이고, 대통령령이 정한 규모 이상만 예외다.",
      ["전기사용자", "전력시장"],
      [[144, 130, "전기사업법 제32조"]],
    ),
    scene(
      "예외",
      "3만kVA 이상이면 된다",
      "시행령 제20조",
      [DIRECT_USER, DIRECT_MKT, DIRECT_GATE],
      [["user", "gate"], ["gate", "mkt"]],
      ["gate"],
      "문턱은 수전설비 **3만kVA**다",
      "시행령 제20조는 수전설비 용량 3만kVA 이상이면 직접 구매를 허용한다. 재생에너지 공급을 받는 경우에는 합산할 수도 있다.",
      ["3만kVA"],
    ),
    scene(
      "40MW",
      "역률로 나눠 확인한다",
      "(가정) 역률 0.95",
      [DIRECT_USER, DIRECT_GATE, DIRECT_DC, DIRECT_MKT],
      [["dc", "gate"], ["gate", "mkt"]],
      ["dc"],
      "**40MW 센터**는 문턱을 넘는다",
      "40MW 센터의 수전설비는 40,000kW ÷ 0.95, 곧 42,105kVA라 3만kVA를 넘는다. 같은 역률에서 3만kVA는 약 28.5MW다.",
      ["40MW 센터", "3만kVA", "42,105kVA"],
    ),
    scene(
      "망",
      "망은 차별 없이 열어야 한다",
      "법 제20조",
      [DIRECT_GATE, DIRECT_DC, DIRECT_NET, DIRECT_MKT],
      [["mkt", "dc"], ["gate", "net"]],
      ["net"],
      "**송배전망**은 차별 없이 쓰게 한다",
      "송전·배전사업자는 직접 구매자에게 송배전망을 차별 없이 이용하게 해야 한다. 정산 항목 단가와 유지 기간은 확인하지 못했다.",
      ["송배전망"],
      [[222, 172, "정산 단가 미확인"]],
    ),
  ],
};

const SPECIAL_GEN = n("gen", "특구 발전", "40MW 이하 등", C[0], R[0]);
const SPECIAL_USE = n("use", "특구 사용자", "직접 공급", C[1], R[0]);
const SPECIAL_BACK = n("back", "시장·한전", "모자람·남음", C[0], R[1]);
const SPECIAL_SEL = n("sel", "지정 지역", "2025~26 지정", C[1], R[1]);
const SPECIAL_DC = n("dc", "데이터센터", "공급 미확인", C[0], R[2], "warn");

export const SPECIAL_SHORT: ShortExplainerSpec = {
  id: "dcp-special",
  tag: "분산특구",
  question: "특구에서는 무엇이 열리나?",
  scenes: [
    scene(
      "직접",
      "특구 안에서는 직접 판다",
      "분산에너지법 제43조",
      [SPECIAL_GEN, SPECIAL_USE],
      [["gen", "use"]],
      ["gen", "use"],
      "**특구 사용자**에게 바로 공급한다",
      "특구 발전 사업자는 시장을 거치지 않고 특구 사용자에게 직접 공급하며 요금은 개별 협의한다. 분산에너지 범위는 40MW 이하 발전설비 등이다.",
      ["특구 발전", "특구 사용자"],
      [[144, 130, "분산에너지법 제43조"]],
    ),
    scene(
      "보충",
      "모자라거나 남으면 따로 거래",
      "직접 거래분은 REC 없음",
      [SPECIAL_GEN, SPECIAL_USE, SPECIAL_BACK],
      [["gen", "use"], ["back", "use"]],
      ["back"],
      "**시장·한전**이 빈 몫을 메운다",
      "특구 안 전기가 모자라거나 남으면 시장·한전과 거래할 수 있고 한전은 정당한 사유 없이 거부하지 못한다. 직접 거래 전기에는 REC가 없다.",
      ["시장·한전"],
      [[222, 100, "REC 없음"]],
    ),
    scene(
      "지정",
      "지정은 세 차례 나왔다",
      "2025-11, 12, 2026-12",
      [SPECIAL_GEN, SPECIAL_USE, SPECIAL_BACK, SPECIAL_SEL, SPECIAL_DC],
      [["back", "use"], ["sel", "use"]],
      ["sel"],
      "**지정 지역**이 곧 공급 지역은 아니다",
      "2025년에 두 차례 지정 지역이 나왔고 2026년 12월에는 8개 시도 14곳이 정해졌다. 14곳 사업에 데이터센터 직접 공급은 나오지 않는다.",
      ["지정 지역"],
    ),
    scene(
      "센터",
      "실제 공급 여부는 다른 문제",
      "공급 개시 자료 없음",
      [SPECIAL_GEN, SPECIAL_USE, SPECIAL_SEL, SPECIAL_DC],
      [["sel", "use"], ["gen", "dc"]],
      ["dc"],
      "**데이터센터** 공급은 확인되지 않았다",
      "특구의 데이터센터가 직접 거래 전기를 받기 시작했다는 자료는 찾지 못했다. 추진 보도가 있었지만 계약 체결도 확인하지 못했다.",
      ["데이터센터"],
    ),
  ],
};

const NONRE_DC = n("dc", "센터", "평탄한 부하", C[0], R[0]);
const NONRE_NOW = n("now", "열린 세 곳", "구역·특구·제약", C[1], R[0]);
const NONRE_OPEN = n("open", "열자는 쪽", "안정 전력", C[0], R[1]);
const NONRE_CARE = n("care", "신중한 쪽", "비용은 누가?", C[1], R[1], "warn");
const NONRE_KEPCO = n("kepco", "한전", "백업 공급", C[0], R[2]);
const NONRE_OTHER = n("other", "다른 소비자", "비용 분담", C[1], R[2], "warn");

export const NONRE_SHORT: ShortExplainerSpec = {
  id: "dcp-nonre",
  tag: "LNG·원전",
  question: "LNG·원전 직접거래는?",
  scenes: [
    scene(
      "현행",
      "재생 밖 직접거래는 좁다",
      "현행 조문",
      [NONRE_DC, NONRE_NOW],
      [["dc", "now"]],
      ["dc", "now"],
      "**열린 세 곳**은 모두 조건이 붙는다",
      "평탄한 부하의 센터에 재생 밖 직접거래가 가능한 열린 세 곳은 구역전기사업, 분산특구 안, 송전제약 지역의 신규 시설이다.",
      ["센터", "열린 세 곳"],
      [[144, 130, "현행 조문 기준"]],
    ),
    scene(
      "열자",
      "업계는 안정 전력을 원한다",
      "2026-09 기고문",
      [NONRE_DC, NONRE_NOW, NONRE_OPEN],
      [["dc", "now"], ["dc", "open"]],
      ["open"],
      "**열자는 쪽**은 부하 모양을 본다",
      "열자는 쪽은 AI 센터와 반도체 공장의 안정 전력, RE100 가입을 사정으로 든다고 기고문이 소개했다.",
      ["열자는 쪽"],
    ),
    scene(
      "신중",
      "신중한 쪽은 비용을 묻는다",
      "기고문의 주장, 검증 안 됨",
      [NONRE_DC, NONRE_OPEN, NONRE_CARE, NONRE_NOW],
      [["dc", "open"], ["open", "care"]],
      ["care"],
      "**신중한 쪽**은 누가 내는지를 묻는다",
      "신중한 쪽은 원전이 멈추거나 정비에 들어가면 백업이 필요하고 그 비용이 어디로 가느냐고 묻는다. 기고문의 주장이며 이 글이 검증하지 않았다.",
      ["신중한 쪽"],
    ),
    scene(
      "장부",
      "바깥 비용까지 넣어 계산한다",
      "한 곳의 전기료로는 부족",
      [NONRE_OPEN, NONRE_CARE, NONRE_KEPCO, NONRE_OTHER],
      [["care", "kepco"], ["care", "other"]],
      ["kepco", "other"],
      "**한전**과 **다른 소비자**까지 봐야 한다",
      "결론은 한 곳의 전기료만이 아니라 한전과 다른 소비자까지 포함한 장부에서 나온다.",
      ["한전", "다른 소비자"],
    ),
  ],
};

const PLAN_PLAN = n("plan", "12차 전기본", "2026~2040", C[0], R[0]);
const PLAN_GOV = n("gov", "정부안", "확정 전", C[1], R[0], "warn");
const PLAN_DC = n("dc", "센터 수요", "14.2GW", C[0], R[1]);
const PLAN_INV = n("inv", "투자 계획", "계약 20.8GW", C[1], R[1]);
const PLAN_S1 = n("s1", "1단계", "10.8GW 반영", C[0], R[2]);
const PLAN_S2 = n("s2", "2단계", "10GW 차기", C[1], R[2], "warn");

export const PLAN_SHORT: ShortExplainerSpec = {
  id: "dcp-plan",
  tag: "12차 전기본",
  question: "센터 수요는 계획에 들까?",
  scenes: [
    scene(
      "계획",
      "정부안은 아직 확정 전이다",
      "2026-12-25 기준",
      [PLAN_PLAN, PLAN_GOV],
      [["plan", "gov"]],
      ["plan", "gov"],
      "**12차 전기본** 정부안은 미확정이다",
      "12차 전기본은 2026년부터 2040년까지를 다루며 2026년 12월 25일 현재 정부안이 확정되지 않았다.",
      ["12차 전기본", "정부안"],
      [[144, 130, "2026-12-25 기준"]],
    ),
    scene(
      "수요",
      "2040년 센터 수요 14.2GW",
      "2026-08-20 재전망 보도",
      [PLAN_PLAN, PLAN_GOV, PLAN_DC],
      [["plan", "gov"], ["plan", "dc"]],
      ["dc"],
      "**센터 수요**의 순증은 11.9GW다",
      "재전망 보도 기준으로 2040년 센터 수요의 최대전력은 14.2GW이고 기존 추세를 뺀 순증은 11.9GW다.",
      ["센터 수요", "14.2GW"],
      [[222, 110, "순증 11.9GW"]],
    ),
    scene(
      "반영",
      "투자 계획의 절반가량만 담았다",
      "10.8 ÷ 20.8 = 51.9%",
      [PLAN_PLAN, PLAN_DC, PLAN_INV, PLAN_S1],
      [["dc", "inv"], ["inv", "s1"]],
      ["inv", "s1"],
      "**1단계** 10.8GW만 반영했다",
      "계약전력 기준 투자 계획 20.8GW 가운데 1단계 10.8GW가 반영됐고 비중은 51.9%다.",
      ["투자 계획", "1단계"],
    ),
    scene(
      "남은 몫",
      "2단계는 다음 계획으로",
      "진척을 본 뒤 반영",
      [PLAN_DC, PLAN_INV, PLAN_S1, PLAN_S2],
      [["inv", "s1"], ["inv", "s2"]],
      ["s2"],
      "**2단계** 10GW는 뒤로 밀렸다",
      "반영하지 않은 2단계 10GW는 사업 진척을 본 뒤 다음 계획에 넣는다고 했다. 송변전 계획에서도 뒤로 밀릴 수 있다는 것은 해석이다.",
      ["2단계"],
    ),
  ],
};
