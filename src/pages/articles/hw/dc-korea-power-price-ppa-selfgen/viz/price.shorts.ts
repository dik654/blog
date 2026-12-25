import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview·hikes·regional(40MW 센터의 연 요금과 인상·인하 환산), ppa-24h(태양광 직접 PPA와 24시간 부하), selfgen(발전소 옆 입지의 길).
 * 숫자는 ../../dc-korea-power-price-ppa-selfgen.tsx 머리 주석의 공유 숫자. 40MW·평균 32MW·153.2원은 (가정)이고,
 * 인상 누계 +71.0원과 지역요금제 최대 16.4원은 원문 또는 한전 요금표 대조로 확인한 값이다.
 */

/* ---------- 40MW 센터의 연 요금과 두 번의 환산 ---------- */
const CENTER = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "center", label: "센터", role, x: C[0], y: R[0], tone });
const BILL = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "bill", label: "요금표", role, x: C[1], y: R[0], tone });
const YEAR = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "year", label: "연 요금", role, x: C[0], y: R[1], tone });
const HIKE = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "hike", label: "인상 누계", role, x: C[1], y: R[1], tone });
const ZONE = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "zone", label: "지역요금제", role, x: C[0], y: R[2], tone });
const HIKEW = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "hikew", label: "인상 환산", role, x: C[1], y: R[2], tone });
const ZONEW = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "zonew", label: "인하 환산", role, x: C[0], y: R[3], tone });

export const PRICE_SHORT: ShortExplainerSpec = {
  id: "dc-price",
  tag: "전기요금",
  question: "40MW 센터의 전기료는 얼마이고 얼마나 움직였나?",
  scenes: [
    {
      label: "센터",
      title: "(가정) 평균 32MW를 쓰는 센터",
      subtitle: "연간 280GWh, 단가 153.2원/kWh",
      diagram: {
        nodes: [CENTER("평균 32MW", "accent"), BILL("153.2원/kWh", "accent")],
        edges: [{ from: "center", to: "bill" }],
        pulses: [{ from: "center", to: "bill", kind: "payload" }],
        marks: [{ x: 144, y: 120, text: "32,000kW × 8,760시간", tone: "muted", anchor: "middle" }, { x: 144, y: 152, text: "= 약 280GWh", tone: "accent", anchor: "middle" }],
        highlight: ["center", "bill"],
      },
      takeaway: "연간 **280GWh**를 쓰는 센터로 계산합니다",
      narration: "계약전력 40MW에 평균 32MW를 쓰는 센터를 가정하면 한 해 8,760시간 동안 약 280GWh를 쓰고, 요금표는 기후환경요금과 연료비조정을 가정으로 더한 153.2원/kWh를 적용합니다.",
      mentions: ["센터", "요금표", "280GWh", "153.2원/kWh"],
    },
    {
      label: "연 요금",
      title: "세금까지 넣으면 연 532억 원",
      subtitle: "전력량 429.5억 + 기본 42.4억, ×1.127",
      diagram: {
        nodes: [CENTER("평균 32MW"), BILL("153.2원/kWh"), YEAR("약 532억 원", "accent")],
        edges: [{ from: "center", to: "bill" }, { from: "center", to: "year" }],
        pulses: [{ from: "center", to: "year", kind: "payload" }],
        marks: [{ x: 222, y: 128, text: "kWh당 약 190원", tone: "muted", anchor: "middle" }],
        highlight: ["year"],
      },
      takeaway: "연 **532억 원**, kWh당 190원 안팎입니다",
      narration: "전력량요금 429.5억 원과 기본요금 42.4억 원을 더한 471.8억 원에 부가세와 기금 12.7%를 얹으면 연 약 532억 원이고, 280GWh로 나누면 kWh당 약 190원이 됩니다.",
      mentions: ["532억 원", "190원"],
    },
    {
      label: "누계",
      title: "두 해 반 동안 일곱 번 올랐다",
      subtitle: "2022.4~2024.10, 고압A +71.0원/kWh",
      diagram: {
        nodes: [CENTER("평균 32MW"), BILL("153.2원/kWh"), YEAR("약 532억 원"), HIKE("+71.0원", "accent")],
        edges: [{ from: "center", to: "year" }, { from: "bill", to: "hike" }],
        pulses: [{ from: "bill", to: "hike", kind: "request" }],
        marks: [{ x: 144, y: 214, text: "일곱 차례 합계", tone: "muted", anchor: "middle" }],
        highlight: ["hike"],
      },
      takeaway: "인상 누계는 **+71.0원/kWh**입니다",
      narration: "2022년 4월부터 2024년 10월까지 일곱 차례 오른 폭을 22.9kV 수전 기준으로 더하면 kWh당 71.0원인데, 그 가운데 2023년 11월과 2024년 10월분만 한전 요금표로 맞춰 봤고 나머지는 보도 기준입니다.",
      mentions: ["인상 누계", "71.0원", "일곱 차례"],
    },
    {
      label: "환산",
      title: "같은 사용량이면 연 199억 원",
      subtitle: "280.32GWh × 71.0원",
      diagram: {
        nodes: [HIKE("+71.0원"), YEAR("약 532억 원"), HIKEW("약 199억 원", "accent"), BILL("153.2원/kWh")],
        edges: [{ from: "hike", to: "hikew" }, { from: "bill", to: "hike" }],
        pulses: [{ from: "hike", to: "hikew", kind: "payload" }],
        marks: [{ x: 144, y: 214, text: "154kV는 82.5원 → 231억 원", tone: "muted", anchor: "middle" }],
        highlight: ["hikew"],
      },
      takeaway: "인상분만 연 **199억 원**입니다",
      narration: "연 280.32GWh에 71.0원을 곱하면 약 199억 원이라서 이 가정에서 세금·기금을 빼기 전 전기료 가운데 두 해 반 사이에 늘어난 몫이 그만큼이라는 뜻이고, 154kV로 받으면 82.5원이라 약 231억 원입니다.",
      mentions: ["199억 원", "231억 원"],
    },
    {
      label: "지역제",
      title: "2027년 4월에 시행 예정인 지역요금제",
      subtitle: "비수도권만 최대 16.4원 인하",
      diagram: {
        nodes: [HIKE("+71.0원"), HIKEW("약 199억 원"), ZONE("최대 −16.4원", "accent")],
        edges: [{ from: "hike", to: "hikew" }, { from: "zone", to: "hikew", dir: "none" }],
        marks: [{ x: 144, y: 226, text: "비수도권만 인하", tone: "accent", anchor: "middle" }, { x: 144, y: 254, text: "서울·경기 남부는 그대로", tone: "muted", anchor: "middle" }],
        highlight: ["zone"],
      },
      takeaway: "**비수도권**만 최대 16.4원이 내려갑니다",
      narration: "정부는 2026년 12월 22일 산업용 지역요금제를 2027년 4월 1일부터 시행하겠다고 발표했고, 어느 지역도 오르지 않게 하되 서울과 경기 남부 대부분은 현행을 유지하고 남부권의 해남·안동·통영 등은 kWh당 16.4원을 내립니다.",
      mentions: ["지역요금제", "16.4원", "비수도권"],
    },
    {
      label: "인하",
      title: "인하를 다 받아도 연 46억 원",
      subtitle: "280.32GWh × 16.4원, 인상의 약 4분의 1",
      diagram: {
        nodes: [ZONE("최대 −16.4원"), HIKEW("약 199억 원"), ZONEW("약 46억 원", "accent")],
        edges: [{ from: "zone", to: "zonew" }],
        pulses: [{ from: "zone", to: "zonew", kind: "payload" }],
        marks: [{ x: 222, y: 242, text: "46 ÷ 199 = 23%", tone: "accent", anchor: "middle" }],
        highlight: ["zonew"],
      },
      takeaway: "인하는 인상분의 **약 4분의 1**입니다",
      narration: "인하 폭을 전부 받는다고 가정하면 280.32GWh에 16.4원을 곱한 약 46억 원이 줄어드는데, 이는 두 해 반 사이 늘어난 199억 원의 23%여서 오른 요금이 되돌아가는 정도로 읽으면 과합니다.",
      mentions: ["46억 원", "23%"],
    },
  ],
};

/* ---------- 태양광 직접 PPA와 24시간 부하 ---------- */
const LOAD = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "load", label: "센터", role, x: C[0], y: R[0], tone });
const SUN = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "sun", label: "태양광", role, x: C[1], y: R[0], tone });
const SHARE = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "share", label: "채운 몫", role, x: C[1], y: R[1], tone });
const GRID = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "grid", label: "한전", role, x: C[0], y: R[1], tone });
const BIG = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "big", label: "큰 설비", role, x: C[1], y: R[2], tone });
const NOON = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "noon", label: "한낮", role, x: C[0], y: R[2], tone });

export const PPA_SHORT: ShortExplainerSpec = {
  id: "dc-ppa",
  tag: "직접 PPA",
  question: "태양광 직접 PPA로 24시간 센터를 채울 수 있나?",
  scenes: [
    {
      label: "부하",
      title: "센터는 밤낮 없이 32MW",
      subtitle: "(가정) 평탄 부하, 연 280.32GWh",
      diagram: {
        nodes: [LOAD("(가정) 평균 32MW", "accent"), SUN("낮에만 발전")],
        edges: [{ from: "sun", to: "load" }],
        marks: [{ x: 144, y: 120, text: "32MW × 8,760시간", tone: "muted", anchor: "middle" }, { x: 144, y: 152, text: "= 280.32GWh", tone: "accent", anchor: "middle" }],
        highlight: ["load"],
      },
      takeaway: "센터는 **24시간** 같은 전기를 씁니다",
      narration: "앞 장의 가정대로 센터가 평균 32MW를 한 해 내내 쓴다고 보면 연 280.32GWh이고, 태양광은 낮에만 발전해서 이 평평한 선을 혼자 채우지 못합니다.",
      mentions: ["센터", "32MW", "태양광"],
    },
    {
      label: "40MW",
      title: "센터 용량만큼의 태양광을 직접 PPA로",
      subtitle: "(가정) 설비이용률 15% → 연 52.56GWh",
      diagram: {
        nodes: [LOAD("(가정) 평균 32MW"), SUN("(가정) 40MW 설비", "accent")],
        edges: [{ from: "sun", to: "load" }],
        pulses: [{ from: "sun", to: "load", kind: "payload" }],
        marks: [{ x: 144, y: 120, text: "40MW × 8,760 × 0.15", tone: "muted", anchor: "middle" }, { x: 144, y: 152, text: "= 52.56GWh", tone: "accent", anchor: "middle" }],
        highlight: ["sun"],
      },
      takeaway: "설비이용률 15%면 연 **52.56GWh**를 냅니다",
      narration: "센터 계약 용량과 같은 40MW 태양광을 짓고 한 해 평균 15%만큼 발전한다고 가정하면 연 52.56GWh가 나오는데, 이용률 15%는 설명용이고 실제 값은 설비와 지역마다 다릅니다.",
      mentions: ["40MW", "태양광", "52.56GWh"],
    },
    {
      label: "몫",
      title: "채우는 몫은 연 18.75%",
      subtitle: "52.56GWh ÷ 280.32GWh",
      diagram: {
        nodes: [LOAD("(가정) 평균 32MW"), SUN("(가정) 40MW 설비"), SHARE("18.75%", "accent"), GRID("나머지 81.25%", "warn")],
        edges: [{ from: "sun", to: "share" }, { from: "grid", to: "load" }],
        pulses: [{ from: "grid", to: "load", kind: "payload" }],
        highlight: ["share", "grid"],
      },
      takeaway: "나머지 **81.25%**는 다른 곳에서 와야 합니다",
      narration: "연 280.32GWh 가운데 태양광이 대는 몫은 52.56GWh로 18.75%이고, 나머지 81.25%는 밤과 흐린 날에 한전이나 다른 전원에서 와야 합니다.",
      mentions: ["18.75%", "한전", "81.25%"],
    },
    {
      label: "213MW",
      title: "연 합계를 맞추려면 설비가 5배",
      subtitle: "280.32GWh ÷ 1,314시간 = 213MW",
      diagram: {
        nodes: [LOAD("(가정) 평균 32MW"), SUN("(가정) 40MW 설비"), BIG("약 213MW", "accent")],
        edges: [{ from: "sun", to: "load" }, { from: "big", to: "load", dir: "none" }],
        pulses: [{ from: "big", to: "load", kind: "payload" }],
        marks: [{ x: 144, y: 214, text: "계약 용량 40MW의 5.3배", tone: "muted", anchor: "middle" }],
        highlight: ["big"],
      },
      takeaway: "연 합계만 맞추려면 설비가 **약 213MW**입니다",
      narration: "연 280.32GWh를 태양광만으로 채우려면 한 해 1,314시간에 해당하는 발전을 내는 설비가 필요하고 그 크기는 약 213MW인데, 이는 센터 계약 용량 40MW의 5.3배라서 태양광만으로 연 합계를 맞추는 구상은 터무니없이 커집니다.",
      mentions: ["213MW", "5.3배", "센터"],
    },
    {
      label: "한낮",
      title: "그 설비가 한낮에는 센터의 6배 넘게 낸다",
      subtitle: "(가정) 한낮 최대 출력 = 설비 용량",
      diagram: {
        nodes: [LOAD("(가정) 평균 32MW"), BIG("약 213MW"), NOON("센터는 32MW", "warn")],
        edges: [{ from: "big", to: "noon" }, { from: "big", to: "load", dir: "none" }],
        pulses: [{ from: "big", to: "noon", kind: "payload" }],
        marks: [{ x: 144, y: 214, text: "남는 181MW는?", tone: "warn", anchor: "middle" }, { x: 144, y: 242, text: "213 − 32 = 181", tone: "muted", anchor: "middle" }],
        highlight: ["noon"],
      },
      takeaway: "한낮에는 **181MW**가 남습니다",
      narration: "한낮 최대 출력에서 213MW 가운데 센터가 쓰는 32MW를 빼면 181MW가 남는데, 이 남는 전기를 계약상 누구에게 어떻게 파는지는 제도와 계약에 달려 있어 이 글은 단정하지 않습니다.",
      mentions: ["213MW", "32MW", "181MW"],
    },
    {
      label: "밤",
      title: "밤에는 0, 그래서 보조 공급이 남는다",
      subtitle: "태양광만으로는 24시간을 채울 수 없다",
      diagram: {
        nodes: [GRID("밤에는 한전", "accent"), LOAD("(가정) 평균 32MW"), SUN("밤에는 0", "warn")],
        edges: [{ from: "grid", to: "load" }, { from: "sun", to: "load", dir: "none" }],
        pulses: [{ from: "grid", to: "load", kind: "payload" }],
        highlight: ["grid", "sun"],
      },
      takeaway: "밤에는 **한전**이 채웁니다",
      narration: "해가 진 뒤에는 태양광이 0이 되니 센터는 한전에서 계속 전기를 받아야 하고, 직접 PPA는 이 보조 공급 위에 얹는 계약이라서 센터의 전기 인입이 줄어드는 것이 아닙니다.",
      mentions: ["한전", "태양광", "센터"],
    },
  ],
};

/* ---------- 발전소 옆에 지으면 ---------- */
const DC = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "dc", label: "센터", role, x: C[0], y: R[2], tone });
const PLANT = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "plant", label: "발전소", role, x: C[0], y: R[0], tone });
const MARKET = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "market", label: "전력시장", role, x: C[1], y: R[0], tone });
const KEPCO = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "kepco", label: "한전", role, x: C[1], y: R[1], tone });
const SELF = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "self", label: "자가 발전", role, x: C[1], y: R[2], tone });
const DOOR = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "door", label: "예외 통로", role, x: C[1], y: R[1], tone });

export const SELFGEN_SHORT: ShortExplainerSpec = {
  id: "dc-selfgen",
  tag: "자가 발전",
  question: "발전소 옆에 지으면 전기를 바로 받을 수 있나?",
  scenes: [
    {
      label: "원칙",
      title: "발전소는 시장에 팔고 한전이 되판다",
      subtitle: "전기사업법 제31조 제1항",
      diagram: {
        nodes: [PLANT("발전사업자", "accent"), MARKET("시장 거래 의무"), KEPCO("판매사업자")],
        edges: [{ from: "plant", to: "market" }, { from: "market", to: "kepco" }],
        pulses: [{ from: "plant", to: "market", kind: "payload" }, { from: "market", to: "kepco", kind: "payload" }],
        highlight: ["plant", "market"],
      },
      takeaway: "발전사업자는 **전력시장**에서 거래합니다",
      narration: "발전사업자와 전기판매사업자는 전력시장에서 거래해야 한다는 것이 원칙이어서, 발전소가 사용자 바로 옆에 있어도 전기는 시장을 거쳐 한전을 통해 사용자에게 돌아옵니다.",
      mentions: ["발전소", "전력시장", "한전"],
    },
    {
      label: "직접",
      title: "옆 센터에 바로 팔면 전기사업",
      subtitle: "허가, 그리고 한 사람에게 두 종류는 안 됨",
      diagram: {
        nodes: [PLANT("발전사업자"), MARKET("시장 거래 의무"), DC("직접 공급?", "warn"), KEPCO("판매사업자")],
        edges: [{ from: "plant", to: "dc", dir: "none" }, { from: "plant", to: "market" }],
        marks: [{ x: 144, y: 226, text: "전기사업 허가 필요", tone: "warn", anchor: "middle" }],
        highlight: ["dc"],
      },
      takeaway: "바로 팔려면 **전기사업 허가**를 따로 받아야 합니다",
      narration: "발전소가 옆 센터에 전기를 직접 팔면 그것 자체가 전기사업이라 종류별 허가를 받아야 하고, 법은 동일인에게 두 종류 이상의 전기사업을 허가하지 않는 것을 원칙으로 해서 발전과 판매를 한 곳이 겸하기 어렵습니다.",
      mentions: ["전기사업 허가", "센터"],
    },
    {
      label: "자가용",
      title: "내 부지에서 내가 쓰는 건 자유",
      subtitle: "자가용전기설비, 남는 전기는 시장에 못 판다",
      diagram: {
        nodes: [DC("내가 쓰는 전기", "accent"), SELF("자가용 설비", "accent")],
        edges: [{ from: "self", to: "dc" }],
        pulses: [{ from: "self", to: "dc", kind: "payload" }],
        marks: [{ x: 144, y: 100, text: "시장 판매는 예외만", tone: "muted", anchor: "middle" }, { x: 144, y: 126, text: "연 생산 30% 미만", tone: "accent", anchor: "middle" }, { x: 144, y: 226, text: "남는 전기는 원칙상 불가", tone: "warn", anchor: "middle" }],
        highlight: ["self"],
      },
      takeaway: "**자가용**은 남는 전기를 시장에 팔 수 없습니다",
      narration: "자기 부지에 발전기를 두고 자기가 쓰는 것은 전기사업 허가 대상이 아니지만, 이 설비가 만든 전력은 시장에서 거래할 수 없고 시행령이 정한 예외만 허용되며 태양광이 아닌 설비는 연 생산량의 30% 미만만 거래할 수 있습니다.",
      mentions: ["자가용", "30% 미만"],
    },
    {
      label: "구역전기",
      title: "35MW 이하로 구역에 맞춰 발전",
      subtitle: "공급구역 수요의 50% 이상 공급 능력",
      diagram: {
        nodes: [PLANT("35MW 이하", "accent"), DC("구역 수요"), DOOR("구역전기사업", "accent")],
        edges: [{ from: "plant", to: "dc" }, { from: "door", to: "plant", dir: "none" }],
        pulses: [{ from: "plant", to: "dc", kind: "payload" }],
        marks: [{ x: 144, y: 226, text: "구역 수요의 50% 이상", tone: "accent", anchor: "middle" }],
        highlight: ["door"],
      },
      takeaway: "구역전기는 발전설비가 **35MW 이하**입니다",
      narration: "구역전기사업은 35MW 이하의 발전설비로 특정 공급구역의 수요에 맞춰 시장을 거치지 않고 공급하는 사업이고 허가 때 구역 수요의 50% 이상을 댈 공급 능력을 갖춰야 해서, 평균 32MW를 쓰는 센터 전부를 혼자 대기에는 여유가 모자랍니다.",
      mentions: ["구역전기사업", "35MW 이하", "50% 이상"],
    },
    {
      label: "특구",
      title: "분산특구 안에서는 직접 거래",
      subtitle: "분산에너지법 제43조, REC는 발급 안 됨",
      diagram: {
        nodes: [PLANT("특구 안 발전", "accent"), DC("특구 안 센터"), DOOR("분산특구", "accent")],
        edges: [{ from: "plant", to: "dc" }, { from: "door", to: "plant", dir: "none" }],
        pulses: [{ from: "plant", to: "dc", kind: "payload" }],
        marks: [{ x: 144, y: 226, text: "직접 거래, REC 없음", tone: "accent", anchor: "middle" }],
        highlight: ["door"],
      },
      takeaway: "**분산특구** 안에서는 직접 팔 수 있습니다",
      narration: "분산에너지 특화지역에 발전설비를 둔 사업자는 시장을 거치지 않고 특구 안 사용자에게 직접 공급하며 요금과 조건을 개별 협의할 수 있고, 모자라거나 남는 전기는 별도로 거래합니다.",
      mentions: ["분산특구", "직접"],
    },
    {
      label: "송전제약",
      title: "송전선이 모자라 못 파는 전기",
      subtitle: "발전소 인접 지역의 신규 시설에 공급",
      diagram: {
        nodes: [PLANT("송전제약 지역", "accent"), DC("신규 시설"), DOOR("송전제약 공급", "accent")],
        edges: [{ from: "plant", to: "dc" }, { from: "door", to: "plant", dir: "none" }],
        pulses: [{ from: "plant", to: "dc", kind: "payload" }],
        highlight: ["door"],
      },
      takeaway: "**송전제약** 지역의 **신규 시설**이면 받습니다",
      narration: "송전선 용량이 모자라 시장에 팔지 못하는 전기는 발전설비 인접 지역의 신규 시설에 직접 공급할 수 있는데, 이 사업의 세부는 장관 고시에 위임돼 있고 고시 원문과 실제 사례는 확인하지 못했습니다.",
      mentions: ["송전제약", "신규 시설"],
    },
  ],
};
