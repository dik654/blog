import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 흐름 그림. black-box·case·mechanism 절은 기존 그림이 절 첫 그림을 맡는다. */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

const CITY = N("city", "도시 지역", "주민 100", 0, 0);
const REST = N("rest", "나머지 지역", "주민 200", 1, 0);
const CGDP = N("cgdp", "생산 180", "1인당 1.8", 0, 1, "store");
const RGDP = N("rgdp", "생산 120", "1인당 0.6", 1, 1, "store");
const CINC = N("cinc", "소득 120", "1인당 1.2", 0, 2, "accent");
const RINC = N("rinc", "소득 180", "1인당 0.9", 1, 2, "accent");

export const OVERVIEW_SPEC: ShortExplainerSpec = {
  id: "hi-regional-over",
  tag: "두 지역",
  question: "어느 격차가 진짜일까?",
  scenes: [
    {
      label: "두 지역",
      title: "도시 100명과 나머지 200명",
      subtitle: "가정 사례",
      diagram: { nodes: [CITY, REST], highlight: ["city", "rest"], marks: [{ x: 144, y: 99, text: "1인당 값은 나눗셈", anchor: "middle" }] },
      takeaway: "**도시 지역**과 **나머지 지역**의 주민 수가 다르다",
      narration: "(가정) 도시 지역에는 100명, 나머지 지역에는 200명이 산다.",
      mentions: ["도시 지역", "나머지 지역"],
    },
    {
      label: "생산",
      title: "1인당 생산은 1.8과 0.6",
      subtitle: "일한 곳 기준",
      diagram: { nodes: [CITY, REST, CGDP, RGDP], edges: [{ from: "city", to: "cgdp" }, { from: "rest", to: "rgdp" }], highlight: ["cgdp", "rgdp"] },
      takeaway: "**생산 180**과 **생산 120**의 1인당 격차는 세 배다",
      narration: "도시는 생산 180, 나머지는 생산 120을 만들어 1인당 1.8과 0.6이 된다.",
      mentions: ["생산 180", "생산 120"],
    },
    {
      label: "소득",
      title: "1인당 소득은 1.2와 0.9",
      subtitle: "사는 사람 기준",
      diagram: {
        nodes: [CITY, REST, CGDP, RGDP, CINC, RINC],
        edges: [{ from: "city", to: "cgdp" }, { from: "rest", to: "rgdp" }, { from: "cgdp", to: "cinc", dashed: true }, { from: "rgdp", to: "rinc", dashed: true }],
        highlight: ["cinc", "rinc"],
        marks: [{ x: 144, y: 212, text: "격차 약 1.33배", anchor: "middle" }],
      },
      takeaway: "**소득 120**과 **소득 180**의 1인당 격차는 약 1.33배다",
      narration: "처분가능소득을 도시에 소득 120, 나머지에 소득 180으로 놓으면 1인당 1.2와 0.9, 격차는 약 1.33배다.",
      mentions: ["소득 120", "소득 180", "약 1.33배"],
    },
  ],
};

const NAT = N("nat", "국민계정", "나라 전체", 0, 0, "store");
const REG = N("reg", "지역계정", "지역에 배분", 1, 1);
const SUR = N("sur", "가계조사", "소득·소비", 0, 1);
const ADM = N("adm", "행정자료", "세금·보험", 0, 2);
const DIST = N("dist", "분포계정", "총량을 나눔", 1, 2, "accent");

export const PICTURE_SPEC: ShortExplainerSpec = {
  id: "hi-regional-pic",
  tag: "측정의 순서",
  question: "평균 아래를 어떻게 봤을까?",
  scenes: [
    {
      label: "총량",
      title: "먼저 나라 전체의 장부가 섰다",
      subtitle: "전쟁과 대공황 뒤",
      diagram: { nodes: [NAT], highlight: ["nat"], marks: [{ x: 218, y: 99, text: "생산·소득·지출", anchor: "middle" }] },
      takeaway: "**국민계정**은 생산·소득·지출을 한 장부로 묶었다",
      narration: "전쟁과 대공황 뒤 국민계정이 나라 전체의 생산·소득·지출을 일관된 장부로 만들었다.",
      mentions: ["국민계정"],
    },
    {
      label: "지역",
      title: "생산과 고용을 지역에 배분한다",
      subtitle: "지방정책과 도시화",
      diagram: { nodes: [NAT, REG], edges: [{ from: "nat", to: "reg" }], highlight: ["reg"] },
      takeaway: "**지역계정**이 총량을 지역에 배분한다",
      narration: "지방정책과 도시화가 중요해지면서 지역계정이 발전했다.",
      mentions: ["지역계정"],
    },
    {
      label: "사람",
      title: "조사와 행정자료가 사람을 본다",
      subtitle: "표본·누락과 결합",
      diagram: { nodes: [NAT, REG, SUR, ADM], edges: [{ from: "nat", to: "reg" }, { from: "sur", to: "adm", dir: "both" }], highlight: ["sur", "adm"] },
      takeaway: "**가계조사**의 빈틈을 **행정자료** 결합으로 줄인다",
      narration: "가계조사는 사람의 특성을 보여 주지만 표본과 누락 문제가 있다. 행정자료와 인구총조사를 결합하면 작은 지역과 상위소득이 더 잘 보인다.",
      mentions: ["가계조사", "행정자료"],
    },
    {
      label: "분포",
      title: "총량을 집단별로 나누려 한다",
      subtitle: "최근의 시도",
      diagram: { nodes: [NAT, REG, SUR, ADM, DIST], edges: [{ from: "nat", to: "reg" }, { from: "sur", to: "adm", dir: "both" }, { from: "adm", to: "dist" }], highlight: ["dist"] },
      takeaway: "**분포계정**은 국민계정 총량을 집단에 맞춰 나눈다",
      narration: "분포계정은 국민계정 총량을 소득·부·지역 집단에 맞춰 나누려는 시도다.",
      mentions: ["분포계정", "국민계정"],
    },
  ],
};

const GROW = N("grow", "지역 생산", "공장·본사·대학", 0, 0, "store");
const OUT = N("out", "빠지는 몫", "통근·외부 주주", 1, 0, "warn");
const RENT = N("rent", "높은 주거비", "몫을 줄임", 1, 1, "warn");
const PAY = N("pay", "이전소득", "연금 등", 0, 1);
const INSIDE = N("inside", "지역 안 차이", "평균이 숨김", 0, 2, "accent");
const HOME = N("home", "주민의 몫", "따로 확인", 1, 2);

export const NEED_SPEC: ShortExplainerSpec = {
  id: "hi-regional-need",
  tag: "성장과 몫",
  question: "성장하면 누가 나아졌을까?",
  scenes: [
    {
      label: "성장",
      title: "생산은 빠르게 늘 수 있다",
      subtitle: "모인 곳",
      diagram: { nodes: [GROW, HOME], highlight: ["grow", "home"] },
      takeaway: "**지역 생산**은 빠르게 늘 수 있다",
      narration: "공장·본사·대학이 모인 곳은 지역 생산이 빠르게 늘 수 있다. 주민의 몫은 따로 확인한다.",
      mentions: ["지역 생산", "주민의 몫"],
    },
    {
      label: "빠짐",
      title: "주민 몫은 다르게 보인다",
      subtitle: "통근·주주·주거비",
      diagram: { nodes: [GROW, HOME, OUT, RENT], edges: [{ from: "grow", to: "out" }, { from: "out", to: "rent", dir: "none", dashed: true }], highlight: ["out", "rent"] },
      takeaway: "**빠지는 몫**과 **높은 주거비**를 함께 본다",
      narration: "통근자 임금과 외부 주주의 이익은 빠지는 몫이고, 높은 주거비를 빼면 주민이 누리는 몫은 또 달라진다.",
      mentions: ["빠지는 몫", "높은 주거비"],
    },
    {
      label: "이전",
      title: "쇠퇴 지역은 덜 줄 수 있다",
      subtitle: "연금과 이전",
      diagram: { nodes: [GROW, HOME, OUT, RENT, PAY], edges: [{ from: "grow", to: "out" }, { from: "out", to: "rent", dir: "none", dashed: true }, { from: "pay", to: "grow", dashed: true }], highlight: ["pay"] },
      takeaway: "**이전소득**이 있으면 생활소득 감소가 더 작을 수 있다",
      narration: "쇠퇴 지역은 연금 같은 이전소득 덕분에 생활소득 감소가 생산 감소보다 작을 수 있다.",
      mentions: ["이전소득"],
    },
    {
      label: "안쪽",
      title: "평균 안에도 차이가 있다",
      subtitle: "지도·분위·가구 유형",
      diagram: { nodes: [GROW, HOME, OUT, RENT, PAY, INSIDE], edges: [{ from: "grow", to: "out" }, { from: "out", to: "rent", dir: "none", dashed: true }, { from: "pay", to: "grow", dashed: true }], highlight: ["inside"] },
      takeaway: "**지역 안 차이**는 평균 가계소득에 숨는다",
      narration: "지역 안 차이, 곧 상위와 하위, 세입자와 집주인, 도시와 농촌의 차이는 평균에 숨는다.",
      mentions: ["지역 안 차이"],
    },
  ],
};

const GDPN = N("gdpn", "지역 GDP", "생산의 가치", 0, 0, "store");
const DISP = N("disp", "처분가능소득", "주민이 쓸 돈", 1, 0, "accent");
const EDGE = N("border", "경계 효과", "생활권과 어긋남", 0, 1, "warn");
const NUTS = N("nuts", "NUTS", "EU 세 단계", 1, 1);

export const NAMES_SPEC: ShortExplainerSpec = {
  id: "hi-regional-name",
  tag: "세 이름",
  question: "무엇을 무엇이라 부를까?",
  scenes: [
    {
      label: "두 지표",
      title: "생산의 지표와 주민의 지표",
      subtitle: "만든 곳과 사는 곳",
      diagram: { nodes: [GDPN, DISP], edges: [{ from: "gdpn", to: "disp", dir: "none", dashed: true }], highlight: ["gdpn", "disp"], marks: [{ x: 144, y: 99, text: "같은 지역, 다른 질문", anchor: "middle" }] },
      takeaway: "**지역 GDP**와 **처분가능소득**은 다른 것을 센다",
      narration: "지역 GDP는 생산의 부가가치를, 지역 가계 처분가능소득은 주민이 세금과 이전 뒤 쓸 수 있는 소득을 센다.",
      mentions: ["지역 GDP", "처분가능소득"],
    },
    {
      label: "어긋남",
      title: "지표와 생활권이 어긋난다",
      subtitle: "통근·본사·구역",
      diagram: { nodes: [GDPN, DISP, EDGE], edges: [{ from: "gdpn", to: "disp", dir: "none", dashed: true }, { from: "gdpn", to: "border" }], highlight: ["border"] },
      takeaway: "**경계 효과**는 통근·소재·구역에서 생긴다",
      narration: "통근·본사·자산 소재와 행정구역 설정 때문에 지표가 실제 생활권과 다르게 보이는 것이 경계 효과다.",
      mentions: ["경계 효과"],
    },
    {
      label: "구역",
      title: "NUTS는 EU의 통계 구역이다",
      subtitle: "2024년판",
      diagram: { nodes: [GDPN, DISP, EDGE, NUTS], edges: [{ from: "gdpn", to: "disp", dir: "none", dashed: true }, { from: "gdpn", to: "border" }, { from: "border", to: "nuts", dir: "none" }], highlight: ["nuts"] },
      takeaway: "같은 **NUTS** 단계라도 크기와 기능이 다르다",
      narration: "NUTS는 EU가 통계용으로 나라를 세 단계로 나눈 분류다. 같은 단계라도 지역 크기와 기능이 다르니 단순 순위를 조심한다.",
      mentions: ["NUTS"],
    },
  ],
};

const UNIT = N("unit", "생산 단위", "지역 안", 0, 0);
const VA = N("va", "지역 GDP", "가치+세−보조", 1, 0, "store");
const PPP = N("ppp", "국가 PPP", "PPS 환산", 1, 1, "warn");
const HH = N("hh", "가계 계정", "따로 작성", 0, 1, "accent");
const SET: ShortNode = { ...N("set", "NUTS 2 가계소득", "nama_10r_2hhinc", 0, 2, "store"), w: 284 };

export const SOURCE_SPEC: ShortExplainerSpec = {
  id: "hi-regional-src",
  tag: "Eurostat",
  question: "실제 통계는 어떻게 셀까?",
  scenes: [
    {
      label: "생산",
      title: "생산 단위의 가치를 센다",
      subtitle: "지출 접근은 안 씀",
      diagram: { nodes: [UNIT, VA], edges: [{ from: "unit", to: "va" }], highlight: ["unit", "va"], marks: [{ x: 144, y: 99, text: "지출 접근은 쓰지 않음", anchor: "middle" }] },
      takeaway: "**지역 GDP**는 **생산 단위**의 부가가치에서 나온다",
      narration: "Eurostat은 지역 GDP를 생산 단위의 부가가치와 상품세·보조금으로 계산한다. 지역 사이 흐름 자료가 부족해 지출 접근은 쓰지 않는다.",
      mentions: ["지역 GDP", "생산 단위"],
    },
    {
      label: "환산",
      title: "PPS에는 국가 PPP를 쓴다",
      subtitle: "지역 물가가 아니다",
      diagram: { nodes: [UNIT, VA, PPP], edges: [{ from: "unit", to: "va" }, { from: "va", to: "ppp" }], highlight: ["ppp"] },
      takeaway: "**국가 PPP**라서 지역 생활비 차이는 남는다",
      narration: "PPS로 바꿀 때 국가 PPP를 쓰므로 지역 생활비가 크게 다르면 구매력 비교에 한계가 남는다.",
      mentions: ["국가 PPP"],
    },
    {
      label: "가계",
      title: "주민 소득은 다른 표에 있다",
      subtitle: "분배와 재분배",
      diagram: { nodes: [UNIT, VA, PPP, HH], edges: [{ from: "unit", to: "va" }, { from: "va", to: "ppp" }], highlight: ["hh"] },
      takeaway: "**가계 계정**은 소득의 분배와 재분배를 적는다",
      narration: "가계 계정은 따로 작성하고 거래를 소득의 분배와 재분배로 한정한다. 값은 ESA 2010 개념을 따른다.",
      mentions: ["가계 계정"],
    },
    {
      label: "자료",
      title: "1차소득에서 처분가능소득까지",
      subtitle: "데이터셋",
      diagram: { nodes: [UNIT, VA, PPP, HH, SET], edges: [{ from: "unit", to: "va" }, { from: "va", to: "ppp" }, { from: "hh", to: "set" }], highlight: ["set"] },
      takeaway: "**nama_10r_2hhinc**로 지역마다 단계를 따라간다",
      narration: "nama_10r_2hhinc에는 피용자 보수부터 순처분가능소득까지의 항목이 나란히 있다.",
      mentions: ["nama_10r_2hhinc"],
    },
  ],
};

const HIGH = N("high", "높은 GDP", "1인당", 0, 0, "store");
const MNE = N("mne", "다국적기업", "아일랜드 일부", 1, 0, "warn");
const LUX = N("lux", "국경 통근", "룩셈부르크", 1, 1, "warn");
const ASKP = N("askp", "생산 거점", "지역 GDP", 0, 2);
const ASKH = N("askh", "거주자 소득", "가계소득", 1, 2, "accent");

export const COMPARISON_SPEC: ShortExplainerSpec = {
  id: "hi-reg-cmp",
  tag: "순위의 함정",
  question: "높은 GDP는 부유한 주민?",
  scenes: [
    {
      label: "기업",
      title: "자산 소재가 값을 키울 수 있다",
      subtitle: "Eurostat 2026",
      diagram: { nodes: [HIGH, MNE], edges: [{ from: "mne", to: "high" }], highlight: ["high", "mne"], marks: [{ x: 144, y: 99, text: "높은 순위의 뒤를 본다", anchor: "middle" }] },
      takeaway: "**높은 GDP**는 **다국적기업** 소재와 관련될 수 있다",
      narration: "아일랜드 일부 지역의 높은 GDP는 다국적기업 자산 소재와 관련될 수 있다.",
      mentions: ["높은 GDP", "다국적기업"],
    },
    {
      label: "통근",
      title: "통근자는 인구에 없다",
      subtitle: "룩셈부르크",
      diagram: { nodes: [HIGH, MNE, LUX], edges: [{ from: "mne", to: "high" }, { from: "lux", to: "high" }], highlight: ["lux"] },
      takeaway: "**국경 통근**자는 생산에는 있고 인구에는 없다",
      narration: "룩셈부르크의 국경 통근자는 생산에는 들어가지만 거주 인구에는 들어가지 않는다.",
      mentions: ["국경 통근", "룩셈부르크"],
    },
    {
      label: "질문",
      title: "묻는 것에 맞는 지표를 고른다",
      subtitle: "생산과 거주",
      diagram: { nodes: [HIGH, MNE, LUX, ASKP, ASKH], edges: [{ from: "mne", to: "high" }, { from: "lux", to: "high" }, { from: "askp", to: "askh", dir: "none", dashed: true }], highlight: ["askp", "askh"] },
      takeaway: "**생산 거점**과 **거주자 소득**은 다른 질문이다",
      narration: "생산 거점을 물으면 지역 GDP를, 거주자 소득을 물으면 가계소득을 쓴다. 어느 지표가 더 참인지 고르는 일이 아니다.",
      mentions: ["생산 거점", "거주자 소득"],
    },
  ],
};

const ASSUME = N("assume", "1.8·0.6", "1.2·0.9 가정", 0, 0, "store");
const INF = N("inf", "비공식 경제", "자가생산·송금", 1, 0, "warn");
const AREA = N("area", "넓은 구역", "작은 표본", 1, 1, "warn");
const CHECK = N("check", "실제 비교", "조건을 맞춤", 0, 1, "accent");

export const LIMITS_SPEC: ShortExplainerSpec = {
  id: "hi-regional-lim",
  tag: "옮길 때의 경계",
  question: "다른 나라에도 통할까?",
  scenes: [
    {
      label: "기록",
      title: "기록이 생활을 덜 담을 수 있다",
      subtitle: "비공식이 큰 곳",
      diagram: { nodes: [ASSUME, INF], edges: [{ from: "assume", to: "inf", dir: "none", dashed: true }], highlight: ["inf"], marks: [{ x: 144, y: 99, text: "유럽 NUTS 밖에서", anchor: "middle" }] },
      takeaway: "**비공식 경제**가 크면 기록이 덜 포착할 수 있다",
      narration: "비공식 경제, 자가생산, 송금이 큰 나라에서는 사업·세금 기록이 생활을 덜 포착할 수 있다.",
      mentions: ["비공식 경제"],
    },
    {
      label: "구역",
      title: "내부 격차가 안 보일 수 있다",
      subtitle: "구역과 표본",
      diagram: { nodes: [ASSUME, INF, AREA], edges: [{ from: "assume", to: "inf", dir: "none", dashed: true }, { from: "inf", to: "area", dir: "none", dashed: true }], highlight: ["area"] },
      takeaway: "**넓은 구역**과 작은 표본은 소수 집단을 가린다",
      narration: "넓은 구역이나 작은 표본으로는 지역 내부 격차와 소수 집단을 따로 볼 수 없다.",
      mentions: ["넓은 구역", "작은 표본"],
    },
    {
      label: "확인",
      title: "비교 전에 조건을 맞춘다",
      subtitle: "확인할 항목",
      diagram: { nodes: [ASSUME, INF, AREA, CHECK], edges: [{ from: "assume", to: "check" }, { from: "inf", to: "area", dir: "none", dashed: true }], highlight: ["check"] },
      takeaway: "**실제 비교**는 연도·가격·지역 단계를 맞춰야 한다",
      narration: "1.8·0.6·1.2·0.9는 가정이다. 실제 비교에서는 연도·가격기준·지역단계, 통근과 소유, 세후소득·주거비, 표본오차와 경계 개편을 확인한다.",
      mentions: ["실제 비교", "1.8·0.6"],
    },
  ],
};
