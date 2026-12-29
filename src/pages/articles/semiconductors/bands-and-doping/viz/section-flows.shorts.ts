import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * semiconductors/bands-and-doping의 절 머리 흐름 그림. 절 안에 절 전체를 보이는 그림이 없는 절에만 둔다.
 * 구체물은 글 머리 그림과 같은 1 cm³ 실리콘 조각이다. 숫자는 해당 절 본문의 값이고 도핑량은 (가정)이다.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const SI = (role: string) => N("si", "실리콘 조각", role, C[0], R[0], "accent");

/* 1절 overview */
export const BD_OVERVIEW: ShortExplainerSpec = {
  id: "el-bands-overview",
  tag: "1절 출발",
  question: "전자를 다 세면 될까?",
  scenes: [
    {
      label: "섞기",
      title: "원자를 조금 섞으면 이동 전하가 달라진다",
      subtitle: "크기와 온도는 같다",
      diagram: { nodes: [SI("크기·온도 같음"), N("add", "다른 원자", "조금 섞음", C[0], R[1])], edges: [{ from: "add", to: "si" }] },
      takeaway: "**다른 원자**를 조금만 섞어도 차이가 크다",
      narration: "크기와 온도가 같은 실리콘 조각에 다른 원자를 조금 섞으면 움직이는 전하 수가 크게 달라진다.",
      mentions: ["실리콘 조각", "다른 원자"],
    },
    {
      label: "나누기",
      title: "원래 전자가 모두 전류를 만들지는 않는다",
      subtitle: "참여하는 상태를 먼저",
      diagram: { nodes: [SI("어떤 전자?"), N("add", "다른 원자", "조금 섞음", C[0], R[1]), N("state", "움직이는 상태", "참여하는 것", C[1], R[1])], edges: [{ from: "add", to: "si" }, { from: "si", to: "state" }], highlight: ["state"] },
      takeaway: "**움직이는 상태**를 먼저 가려야 한다",
      narration: "실리콘 조각에 원래 있던 전자를 전부 세면 안 된다. 어떤 움직이는 상태가 전류에 참여하는지부터 나눠야 원자를 섞은 효과를 설명할 수 있다.",
      mentions: ["실리콘 조각", "움직이는 상태"],
    },
    {
      label: "세기",
      title: "두 조각의 전자·빈자리·고정 전하를 센다",
      subtitle: "끝에는 평형식까지",
      diagram: { nodes: [SI("A와 B"), N("state", "움직이는 상태", "전자·빈자리", C[1], R[1]), N("fixed", "남은 전하", "원자 자리", C[1], R[2], "store"), N("eq", "평형식", "적은 쪽 계산", C[0], R[2], "accent")], edges: [{ from: "si", to: "state" }, { from: "state", to: "eq" }], highlight: ["eq"] },
      takeaway: "**평형식**으로 적은 쪽까지 구한다",
      narration: "같은 부피의 실리콘 조각 둘에서 움직이는 상태를 세고 남은 전하를 더한 뒤, 평형식에 같은 숫자를 넣어 적은 쪽 전하 수를 구한다.",
      mentions: ["실리콘 조각", "움직이는 상태", "남은 전하", "평형식"],
    },
  ],
};

/* 5절 why */
export const BD_WHY: ShortExplainerSpec = {
  id: "el-bands-why",
  tag: "5절 두 장부",
  question: "왜 둘로 나눠 셀까?",
  scenes: [
    {
      label: "이동",
      title: "어느 전자가 움직이는지부터 가려낸다",
      subtitle: "전체 수로는 안 보인다",
      diagram: { nodes: [SI("조각 B"), N("move", "이동 장부", "움직이는 상태", C[0], R[1])], edges: [{ from: "si", to: "move" }] },
      takeaway: "**이동 장부**는 움직이는 전자만 센다",
      narration: "실리콘 조각의 전체 전자를 세어서는 누가 움직이는지 드러나지 않는다. 그래서 이동 장부는 움직일 수 있는 상태의 전자를 따로 가려낸다.",
      mentions: ["실리콘 조각", "이동 장부"],
    },
    {
      label: "남음",
      title: "내놓은 자리에 남은 양전하를 세야 맞는다",
      subtitle: "순수 조각과 다르다",
      diagram: { nodes: [SI("조각 B"), N("move", "이동 장부", "전자 증가", C[0], R[1]), N("charge", "전하 장부", "양전하 남음", C[1], R[1], "store")], edges: [{ from: "si", to: "move" }, { from: "si", to: "charge" }], highlight: ["charge"] },
      takeaway: "**전하 장부**까지 맞춰야 농도를 안 틀린다",
      narration: "실리콘 조각 B에서는 이동 장부의 전자가 늘어도 전하 장부에 그만큼의 양전하가 남는다. 순수 조각처럼 빈자리와 짝이라고 세면 농도를 잘못 예측한다.",
      mentions: ["실리콘 조각", "이동 장부", "전하 장부"],
    },
    {
      label: "평형",
      title: "생기는 속도와 합쳐지는 속도도 맞아야 한다",
      subtitle: "빈자리 수도 바뀐다",
      diagram: { nodes: [SI("안정 상태"), N("gen", "생성", "전자·빈자리", C[0], R[1]), N("rec", "재결합", "다시 합침", C[1], R[1])], edges: [{ from: "gen", to: "rec", dir: "both" }], highlight: ["rec"] },
      takeaway: "**생성**과 **재결합**의 속도가 같아야 한다",
      narration: "안정된 실리콘 조각에서는 생성과 재결합이 같은 속도여야 한다. 전자 수만 늘리고 빈자리 수를 그대로 두면 이 조건이 어긋난다.",
      mentions: ["실리콘 조각", "생성", "재결합"],
    },
  ],
};

/* 10절 source */
export const BD_SOURCE: ShortExplainerSpec = {
  id: "el-bands-source",
  tag: "10절 평형과 중성",
  question: "원문식은 어떻게 쓰나?",
  scenes: [
    {
      label: "평형",
      title: "G₀=R₀에서 n₀p₀=nᵢ²로 잇는다",
      subtitle: "MIT 강의안 9쪽",
      diagram: { nodes: [SI("열평형"), N("law", "평형식", "n₀p₀ = nᵢ²", C[0], R[1])], edges: [{ from: "si", to: "law" }] },
      takeaway: "**평형식**은 두 농도의 곱을 정한다",
      narration: "강의안은 생성과 재결합이 같은 G₀=R₀에서 평형식 n₀p₀=nᵢ²을 얻는다. 실리콘 조각의 두 농도는 이 곱을 따른다.",
      mentions: ["실리콘 조각", "평형식"],
    },
    {
      label: "중성",
      title: "도너만 있으면 n=p+Nd다",
      subtitle: "작은 p는 근사로 무시",
      diagram: { nodes: [SI("도너 10¹⁶"), N("law", "평형식", "p ≈ 10⁴", C[0], R[1]), N("neutral", "중성 조건", "n = p + Nd", C[1], R[1], "accent")], edges: [{ from: "si", to: "law" }, { from: "si", to: "neutral" }], highlight: ["neutral"] },
      takeaway: "**중성 조건**으로 n과 p, Nd를 잇는다",
      narration: "도너만 있는 실리콘 조각의 중성 조건은 n=p+Nd다. p≈10⁴는 10¹⁶에 비해 작아서 n≈Nd로 근사하고 평형식에 넣는다.",
      mentions: ["실리콘 조각", "중성 조건", "평형식"],
    },
    {
      label: "보상",
      title: "억셉터는 도너에서 빼서 센다",
      subtitle: "8×10¹⁵와 1.25×10⁴",
      diagram: { nodes: [SI("억셉터 추가"), N("law", "평형식", "p≈1.25×10⁴", C[0], R[1]), N("neutral", "중성 조건", "n+Na=p+Nd", C[1], R[1]), N("comp", "보상", "10−2 = 8", C[0], R[2], "accent")], edges: [{ from: "neutral", to: "comp" }, { from: "comp", to: "law" }], highlight: ["comp"] },
      takeaway: "**보상**은 더하지 않고 뺀다",
      narration: "억셉터 2×10¹⁵을 넣은 실리콘 조각은 보상이 일어나 n≈8×10¹⁵, 평형식에서 p≈1.25×10⁴ cm⁻³가 된다(가정). 중성 조건은 n+Na=p+Nd다.",
      mentions: ["실리콘 조각", "보상", "평형식", "중성 조건"],
    },
  ],
};

/* 11절 boundaries */
export const BD_LIMITS: ShortExplainerSpec = {
  id: "el-bands-limits",
  tag: "11절 한계",
  question: "어디까지 맞을까?",
  scenes: [
    {
      label: "이동도",
      title: "전하 수와 이동도가 함께 전류를 정한다",
      subtitle: "σ = q(nμn + pμp)",
      diagram: { nodes: [SI("조각 B"), N("count", "전하 수", "n·p", C[0], R[1]), N("mob", "이동도", "산란에 달림", C[1], R[1], "warn")], edges: [{ from: "si", to: "count" }, { from: "si", to: "mob" }] },
      takeaway: "**전하 수**가 같아도 **이동도**가 다르면 전도도가 다르다",
      narration: "실리콘 조각의 전도도는 전하 수와 이동도를 함께 곱해 정한다. 불순물이 늘면 산란도 늘어 이동도가 달라질 수 있다.",
      mentions: ["실리콘 조각", "전하 수", "이동도"],
    },
    {
      label: "온도",
      title: "온도가 바뀌면 순수 농도부터 바뀐다",
      subtitle: "아주 낮으면 덜 풀린다",
      diagram: { nodes: [SI("다른 온도"), N("temp", "온도", "nᵢ가 바뀜", C[0], R[1], "warn"), N("ion", "이온화", "덜 풀릴 수 있음", C[1], R[1], "warn")], edges: [{ from: "si", to: "temp" }, { from: "temp", to: "ion" }] },
      takeaway: "**온도**와 **이온화**를 다시 확인한다",
      narration: "실리콘 조각의 온도가 바뀌면 10¹⁰이던 순수 농도부터 달라지고, 아주 낮은 온도에서는 이온화가 모자랄 수 있다.",
      mentions: ["실리콘 조각", "온도", "이온화"],
    },
    {
      label: "빛",
      title: "빛이나 주입이 있으면 평형 곱을 못 쓴다",
      subtitle: "전후를 비교한다",
      diagram: { nodes: [SI("빛을 비춤"), N("light", "빛·주입", "바깥 에너지", C[0], R[1], "warn"), N("np", "평형 곱", "고정하지 않음", C[1], R[1])], edges: [{ from: "si", to: "light" }, { from: "light", to: "np" }], highlight: ["light"] },
      takeaway: "**빛·주입**이 있으면 **평형 곱**을 고정하지 않는다",
      narration: "실리콘 조각에 빛·주입이 있으면 전자·정공이 바깥 에너지를 받아 생긴다. 값이 일정해 보여도 평형 곱을 그대로 두지 않고 전후의 n·p를 비교한다.",
      mentions: ["실리콘 조각", "빛·주입", "평형 곱"],
    },
  ],
};

/* 12절 handoff */
export const BD_NEXT: ShortExplainerSpec = {
  id: "el-bands-next",
  tag: "12절 다음",
  question: "맞닿으면 무엇이?",
  scenes: [
    {
      label: "두 영역",
      title: "전자가 많은 쪽과 정공이 많은 쪽을 만든다",
      subtitle: "한 결정 안에서",
      diagram: { nodes: [SI("한 결정"), N("nreg", "도너 영역", "전자 많음", C[0], R[1]), N("preg", "억셉터 영역", "정공 많음", C[1], R[1])], edges: [{ from: "si", to: "nreg" }, { from: "si", to: "preg" }] },
      takeaway: "**도너 영역**과 **억셉터 영역**은 많은 쪽이 다르다",
      narration: "한 실리콘 조각 안에 도너 영역을 두면 움직이는 전자가 많고, 억셉터 영역에는 정공이 많다.",
      mentions: ["실리콘 조각", "도너 영역", "억셉터 영역"],
    },
    {
      label: "경계",
      title: "경계를 넘은 전하와 남은 이온이 생긴다",
      subtitle: "다음 글의 출발점",
      diagram: { nodes: [SI("한 결정"), N("nreg", "도너 영역", "전자 많음", C[0], R[1]), N("preg", "억셉터 영역", "정공 많음", C[1], R[1]), N("edge", "경계", "이온이 남음", C[0], R[2], "accent")], edges: [{ from: "nreg", to: "preg", dir: "both" }, { from: "nreg", to: "edge" }], highlight: ["edge"] },
      takeaway: "**경계**에서 전압과 전류가 달라진다",
      narration: "도너 영역과 억셉터 영역을 맞대면 경계를 넘어 전하가 퍼지고 뒤에 고정 이온이 남아 전압과 전류를 바꾼다.",
      mentions: ["도너 영역", "억셉터 영역", "경계"],
    },
    {
      label: "점검",
      title: "답할 수 있으면 다음 글로",
      subtitle: "7·9·10·11절",
      diagram: { nodes: [SI("한 결정"), N("nreg", "도너 영역", "전자 많음", C[0], R[1]), N("preg", "억셉터 영역", "정공 많음", C[1], R[1]), N("edge", "경계", "이온이 남음", C[0], R[2]), N("quiz", "예측 문제", "짝·곱·이동도", C[1], R[2], "accent")], edges: [{ from: "nreg", to: "preg", dir: "both" }, { from: "nreg", to: "edge" }, { from: "preg", to: "quiz" }], highlight: ["quiz"] },
      takeaway: "**예측 문제**로 짝·곱·이동도를 설명해 보자",
      narration: "다음 글로 가기 전에 예측 문제를 풀어 보자. 짝이 왜 함께 생기는지, 곱이 10²⁰일 때 정공이 왜 10⁴인지, 이동도가 왜 전도도를 가르는지 답하면 된다.",
      mentions: ["예측 문제"],
    },
  ],
};
