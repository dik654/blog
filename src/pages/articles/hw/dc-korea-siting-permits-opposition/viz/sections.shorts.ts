import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: 절 머리 그림(permit-chain, heat-noise-line, cases, small-sites, decentralization, checklist). 숫자는 본문 값이고 가정은 장면에 표시한다. */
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

const CHAIN_BIZ = n("biz", "사업자", "건축허가 신청", C[0], R[0]);
const CHAIN_CITY = n("city", "시청", "허가·통지", C[1], R[0]);
const CHAIN_DUE = n("due", "통지 기한", "3일 안", C[1], R[1]);
const CHAIN_BOUND = n("bound", "기속행위", "재량 거부 불가", C[0], R[1]);
const CHAIN_LIMIT = n("limit", "제한 권한", "장관·시도지사", C[0], R[2]);
const CHAIN_WIN = n("win", "상생 대책", "미흡이 이유", C[1], R[2], "warn");

export const CHAIN_SHORT: ShortExplainerSpec = {
  id: "dcs-chain",
  tag: "허가와 신고",
  question: "누가 착공을 막을 수 있나?",
  scenes: [
    scene(
      "허가",
      "건축허가는 시청이 낸다",
      "건축법 제11조",
      [CHAIN_BIZ, CHAIN_CITY],
      [["biz", "city"]],
      ["biz", "city"],
      "**건축허가**는 시장·군수·구청장이 내준다",
      "건물을 지으려는 사업자는 먼저 건축허가를 받는다. 허가권자는 시장·군수·구청장이고 근거는 건축법 제11조다.",
      ["사업자", "건축허가"],
      [[144, 130, "건축법 제11조"]],
    ),
    scene(
      "신고",
      "공사 전에 착공신고를 낸다",
      "건축법 제21조",
      [CHAIN_BIZ, CHAIN_CITY, CHAIN_DUE],
      [["biz", "city"], ["city", "due"]],
      ["due"],
      "**착공신고**에 3일 안 답이 없으면 수리로 본다",
      "허가받은 건축주가 착공신고를 내면 시청은 3일 안에 수리 여부나 처리기간 연장을 알려야 한다. 이 통지 기한을 넘기면 다음 날 수리한 것으로 본다.",
      ["시청", "통지 기한"],
    ),
    scene(
      "기속",
      "요건을 갖추면 거부하기 어렵다",
      "구청 설명, 2026-10 보도",
      [CHAIN_BIZ, CHAIN_CITY, CHAIN_DUE, CHAIN_BOUND],
      [["biz", "city"], ["bound", "city"]],
      ["bound"],
      "건축허가는 **기속행위**라는 설명이 있다",
      "구청 쪽은 건축허가를 기속행위로 설명한다고 보도됐다. 법이 정한 요건을 갖추면 행정청이 재량으로 거부할 수 없는 처분이라는 뜻이다.",
      ["기속행위", "건축허가"],
    ),
    scene(
      "제한",
      "막을 수 있는 사람은 정해져 있다",
      "건축법 제18조",
      [CHAIN_BIZ, CHAIN_CITY, CHAIN_BOUND, CHAIN_LIMIT],
      [["biz", "city"], ["bound", "limit"]],
      ["limit"],
      "시·군·구청장은 **제한 권한**의 목록에 없다",
      "제18조의 제한 권한은 국토교통부장관과 시·도지사에게만 있다. 주민 의견 청취와 건축위원회 심의를 거쳐야 하고 기간은 2년에 1년 연장이 한도다.",
      ["제한 권한"],
      [[222, 226, "2년 + 1년 연장"]],
    ),
    scene(
      "반려",
      "두 시가 든 이유는 다른 곳에 있었다",
      "고양·김포, 2024년",
      [CHAIN_BIZ, CHAIN_CITY, CHAIN_LIMIT, CHAIN_WIN],
      [["biz", "city"], ["win", "city"]],
      ["win"],
      "반려 이유는 **상생 대책** 미흡 쪽이었다",
      "고양시는 보완 사항이 미흡하다고 했고 김포시장은 4차례 보완을 요구해도 주민 우려가 충분히 줄지 않았다고 설명했다. 형식 요건보다 상생 대책이 쟁점이었던 셈이다.",
      ["상생 대책"],
    ),
  ],
};

const HEAT_DC = n("dc", "센터", "서버 전력", C[0], R[0]);
const HEAT_HEAT = n("heat", "열", "건물 밖으로", C[1], R[0], "warn");
const HEAT_COOL = n("cool", "냉각 설비", "소음원", C[1], R[1], "warn");
const HEAT_LINE = n("line", "지중선로", "특고압", C[0], R[1]);
const HEAT_SCHOOL = n("school", "초등학교", "100m 앞", C[0], R[2], "warn");
const HEAT_SUB = n("sub", "변전소", "하남 불허", C[1], R[2]);

export const HEAT_SHORT: ShortExplainerSpec = {
  id: "dcs-heat",
  tag: "열·소음·선로",
  question: "전자파 말고 무엇이 문제인가?",
  scenes: [
    scene(
      "열",
      "서버가 쓴 전기는 열이 된다",
      "(가정) 4.98MW 전부 열",
      [HEAT_DC, HEAT_HEAT],
      [["dc", "heat"]],
      ["dc", "heat"],
      "전기는 결국 **열**이 되어 나간다",
      "센터의 서버가 쓴 전기는 열이 된다. 4.98MW를 전부 열로 본 설명용 가정에서는 1.5kW 전기히터 약 3,300대 분량이다.",
      ["센터", "열"],
      [[144, 110, "4,980 ÷ 1.5kW"], [144, 136, "≈ 3,300대", "accent"]],
    ),
    scene(
      "소음",
      "열을 내보내는 설비가 소리를 낸다",
      "냉각탑·실외기",
      [HEAT_DC, HEAT_HEAT, HEAT_COOL],
      [["dc", "heat"], ["heat", "cool"]],
      ["cool"],
      "**냉각 설비**가 소음원이다",
      "열을 밖으로 보내는 냉각 설비인 냉각탑과 실외기가 소음원이다. 주민은 열섬 현상을 걱정하고 사업자는 소음과 발열이 허용 범위 안이라고 알렸다고 보도됐다.",
      ["냉각 설비", "열"],
    ),
    scene(
      "선로",
      "집 앞 땅 밑으로 특고압선이 온다",
      "김포 구래동",
      [HEAT_DC, HEAT_COOL, HEAT_LINE, HEAT_SCHOOL],
      [["dc", "cool"], ["line", "school"]],
      ["line", "school"],
      "**지중선로**는 공사와 자기장이 겹친다",
      "지중선로를 놓는 동안에는 굴착 소음과 진동이 있고 운영 중에는 자기장이 올라온다. 김포에서는 초등학교 100m 앞 설치에 반대가 나왔다.",
      ["지중선로", "초등학교", "100m 앞"],
    ),
    scene(
      "변전소",
      "전기를 나르는 곳도 같은 질문을 받는다",
      "동서울변전소, 2024-08",
      [HEAT_LINE, HEAT_SCHOOL, HEAT_SUB, HEAT_DC],
      [["dc", "line"], ["line", "sub"]],
      ["sub"],
      "**변전소** 증설도 불허된 일이 있다",
      "하남시는 동서울변전소 옥내화와 증설을 신도시·학교와의 거리, 의견 수렴 부재를 들어 불허했고 한전은 행정심판과 소송을 예고했다.",
      ["변전소"],
    ),
  ],
};

const CASES_KG = n("kg", "김포·고양", "착공신고 반려", C[0], R[0], "warn");
const CASES_AP = n("ap", "행정심판", "청구 인용", C[1], R[0]);
const CASES_DS = n("ds", "독산동", "각자 소송", C[0], R[1], "warn");
const CASES_YP = n("yp", "양평동", "검토 중", C[1], R[1]);
const CASES_MA = n("ma", "무안", "설명회 무산", C[0], R[2], "warn");
const CASES_SV = n("sv", "수도권 33건", "절반 넘게 지연", C[1], R[2]);

export const CASES_SHORT: ShortExplainerSpec = {
  id: "dcs-cases",
  tag: "지연 사례",
  question: "사례마다 어디서 걸렸나?",
  scenes: [
    scene(
      "김포·고양",
      "반려된 신고가 심판에서 풀렸다",
      "2024년 기사 기준",
      [CASES_KG, CASES_AP],
      [["kg", "ap"]],
      ["kg", "ap"],
      "두 건은 **행정심판**을 거쳐 풀렸다",
      "김포·고양은 착공신고 반려를 겪었고, 행정심판에서 청구가 받아들여진 뒤 풀렸다. 막혔다기보다 두어 달 늦춰진 모습이다.",
      ["김포·고양", "행정심판"],
      [[144, 130, "2024년 기사 기준"]],
    ),
    scene(
      "독산동",
      "시행사·구청·주민이 각자 다툰다",
      "주간경향 2026-10",
      [CASES_KG, CASES_AP, CASES_DS],
      [["kg", "ap"], ["ap", "ds"]],
      ["ds"],
      "**독산동**은 소송이 아직 이어진다",
      "독산동에서는 업무방해 금지 가처분 1심이 주민 쪽, 서울시 행정심판이 구청 쪽에 섰고, 주민은 구청을 상대로 행정소송을 하고 있다.",
      ["독산동"],
    ),
    scene(
      "양평·무안",
      "검토 중인 곳과 설명회가 무산된 곳",
      "수도권과 지방",
      [CASES_KG, CASES_DS, CASES_YP, CASES_MA],
      [["kg", "ds"], ["yp", "ma"]],
      ["yp", "ma"],
      "**무안**처럼 지방에서도 반대가 있다",
      "양평동은 빌라와 약 1m 떨어진 부지의 건립 신청을 구청이 검토 중이다. 무안 오룡지구는 주민설명회가 무산됐고 군의회가 불허 결의안을 냈다.",
      ["양평동", "무안"],
    ),
    scene(
      "전체",
      "지연 원인은 하나가 아니다",
      "세빌스 인용 보도, 원문 미확인",
      [CASES_DS, CASES_YP, CASES_MA, CASES_SV],
      [["ds", "ma"], ["yp", "sv"]],
      ["sv"],
      "지연 원인은 **민원 하나가 아니다**",
      "2024년 4월 기준 인허가를 받은 수도권 33건 가운데 절반 이상이 지연이나 어려움을 겪는다고 보도됐는데, 원인으로는 운영사업자 구하기와 주민 민원이 함께 꼽혔다.",
      ["수도권 33건"],
    ),
  ],
};

const SMALL_DC = n("dc", "독산동 센터", "수전 4.98MW", C[0], R[0]);
const SMALL_APT = n("apt", "아파트", "약 90m", C[1], R[0], "warn");
const SMALL_LINE = n("line", "10MW 선", "평가 대상선", C[1], R[1]);
const SMALL_IT = n("it", "IT 부하", "약 3.56MW", C[0], R[1]);
const SMALL_RACK = n("rack", "랙 수", "약 356대", C[0], R[2]);
const SMALL_LAW = n("law", "특별법", "2027-03 시행", C[1], R[2]);

export const SMALL_SHORT: ShortExplainerSpec = {
  id: "dcs-small",
  tag: "소형 센터",
  question: "4.98MW는 어느 크기인가?",
  scenes: [
    scene(
      "거리",
      "아파트 가까이 선다",
      "2026-10 보도",
      [SMALL_DC, SMALL_APT],
      [["dc", "apt"]],
      ["dc", "apt"],
      "**아파트**에서 약 90m 거리다",
      "독산동 센터의 보도된 수전 용량은 4.98MW이고 아파트에서 약 90m 떨어져 있다. 공사장 300m 안에는 1천 가구 넘는 아파트와 어린이집, 학교가 있다.",
      ["독산동 센터", "아파트"],
      [[144, 130, "2026-10 주간경향"]],
    ),
    scene(
      "심사선",
      "평가 대상선의 절반 아래다",
      "4.98 ÷ 10 = 49.8%",
      [SMALL_DC, SMALL_APT, SMALL_LINE],
      [["dc", "apt"], ["dc", "line"]],
      ["line"],
      "**10MW 선** 아래라 심사를 거치지 않는다",
      "10MW 이상이면 전력계통영향평가를 받는데 4.98MW는 10MW 선의 49.8%다. 일부러 맞췄는지는 자료로 알 수 없다.",
      ["10MW 선", "49.8%"],
      [[144, 250, "49.8%", "accent"]],
    ),
    scene(
      "랙",
      "서버 랙으로 바꿔 본다",
      "(가정) PUE 1.4, 랙당 10kW",
      [SMALL_DC, SMALL_LINE, SMALL_IT, SMALL_RACK],
      [["dc", "it"], ["it", "rack"]],
      ["it", "rack"],
      "가정하면 **랙** 356대 안팎이다",
      "PUE 1.4를 가정하면 IT 부하는 약 3.56MW다. 랙당 10kW라면 랙 수는 약 356대이며 그 센터의 실제 값은 아니다.",
      ["IT 부하", "랙 수"],
    ),
    scene(
      "새 법",
      "의견 수렴의 모양은 아직 모른다",
      "2026-06-09 공포",
      [SMALL_DC, SMALL_IT, SMALL_RACK, SMALL_LAW],
      [["rack", "law"]],
      ["law"],
      "**특별법**의 하위 법령은 아직 없다",
      "AI 데이터센터 특별법은 주민 의견 수렴의 근거를 뒀다고 보도됐지만 시행일이 2027년 3월 10일이고 하위 법령이 없어 절차의 모양은 알 수 없다.",
      ["특별법"],
    ),
  ],
};

const MOVE_CAP = n("cap", "수도권", "신청 601곳", C[0], R[0]);
const MOVE_LOC = n("loc", "비수도권", "신청 131곳", C[1], R[0]);
const MOVE_CS = n("cs", "수도권 공급", "6.7%", C[0], R[1], "warn");
const MOVE_LS = n("ls", "지방 공급", "48.9%", C[1], R[1]);
const MOVE_FEE = n("fee", "지역요금제", "최대 17.4원", C[1], R[2]);
const MOVE_MA = n("ma", "무안", "설명회 무산", C[0], R[2], "warn");

export const MOVE_SHORT: ShortExplainerSpec = {
  id: "dcs-move",
  tag: "지방 분산",
  question: "지방으로 가면 풀릴까?",
  scenes: [
    scene(
      "신청",
      "신청은 수도권에 몰렸다",
      "2023-03 산업부 문서",
      [MOVE_CAP, MOVE_LOC],
      [["cap", "loc"]],
      ["cap", "loc"],
      "신청의 **82.1%**가 수도권이었다",
      "수도권 신청 601곳과 비수도권 131곳을 합치면 732곳이고 수도권 몫은 601 ÷ 732, 곧 82.1%다.",
      ["수도권", "비수도권", "82.1%"],
      [[144, 110, "601 ÷ 732 = 82.1%", "accent"]],
    ),
    scene(
      "전기",
      "제때 받을 수 있는 비율은 다르다",
      "2023년 시점의 추정",
      [MOVE_CAP, MOVE_LOC, MOVE_CS, MOVE_LS],
      [["cap", "cs"], ["loc", "ls"]],
      ["cs", "ls"],
      "**지방 공급** 가능 비율이 훨씬 높다",
      "제때 공급이 가능하다고 추정한 곳은 수도권 40곳으로 6.7%, 비수도권 64곳으로 48.9%다. 수도권 공급보다 지방 공급의 여유가 컸다.",
      ["지방 공급", "수도권 공급"],
    ),
    scene(
      "요금",
      "비수도권에만 내려 준다",
      "2027-04-01 시행 예정",
      [MOVE_CS, MOVE_LS, MOVE_FEE, MOVE_LOC],
      [["loc", "ls"], ["ls", "fee"]],
      ["fee"],
      "**지역요금제**는 혜택을 더하는 장치다",
      "지역요금제는 비수도권 요금을 kWh당 최대 17.4원 내리며, 서울과 경기 남부 대부분은 그대로 둔다. 최대값은 석탄발전폐지지역에 해당한다.",
      ["지역요금제", "17.4원"],
      [[72, 226, "수도권 인상 없음"]],
    ),
    scene(
      "반대",
      "지방에도 반대가 없지 않다",
      "수요는 따라올까",
      [MOVE_LS, MOVE_FEE, MOVE_MA, MOVE_LOC],
      [["loc", "ls"], ["fee", "ma"]],
      ["ma"],
      "**무안**에서는 설명회가 무산됐다",
      "무안에서는 주민설명회가 무산되고 군의회가 불허 결의안을 냈다. 고객 수요가 지방으로 따라오는지도 공개 근거가 얇다.",
      ["무안"],
    ),
  ],
};

const CHECK_SITE = n("site", "고를 터", "다섯 가지 확인", C[0], R[0]);
const CHECK_DIST = n("dist", "선로 거리", "주택·학교", C[1], R[0]);
const CHECK_MEAS = n("meas", "측정 위치", "선 위·경계", C[1], R[1]);
const CHECK_MEET = n("meet", "주민 설명회", "허가 전에?", C[0], R[1]);
const CHECK_CAP = n("cap", "수전 용량", "입구 크기?", C[0], R[2]);
const CHECK_DISP = n("disp", "분쟁·일정", "계약서에", C[1], R[2], "warn");

export const CHECK_SHORT: ShortExplainerSpec = {
  id: "dcs-check",
  tag: "미리 묻기",
  question: "터를 고를 때 무엇을 묻나?",
  scenes: [
    scene(
      "거리",
      "인입 선로가 지나는 길부터",
      "주거 시설까지의 거리",
      [CHECK_SITE, CHECK_DIST],
      [["site", "dist"]],
      ["site", "dist"],
      "**선로 거리**가 큰 변수다",
      "고를 터에서는 부지 경계보다 선로 거리, 곧 지중선로가 지나는 길과 주거 시설 사이의 거리를 먼저 묻는다.",
      ["고를 터", "선로 거리"],
      [[144, 130, "법적 요건은 아니다"]],
    ),
    scene(
      "측정",
      "전자파를 어디서 쟀나",
      "선로 위와 부지 경계",
      [CHECK_SITE, CHECK_DIST, CHECK_MEAS],
      [["site", "dist"], ["dist", "meas"]],
      ["meas"],
      "**측정 위치** 없는 값은 비교가 어렵다",
      "인입로 위와 부지 경계 두 곳의 값을 함께 받아 두면 측정 위치를 모른 채 견주는 일을 피할 수 있다.",
      ["측정 위치"],
    ),
    scene(
      "설명회",
      "설명회를 허가 전에 열었나",
      "갈등은 신고 단계에서",
      [CHECK_SITE, CHECK_MEAS, CHECK_MEET],
      [["site", "meet"], ["meet", "meas"]],
      ["meet"],
      "**주민 설명회**를 먼저 열면 자료를 일찍 본다",
      "갈등은 신고 단계에서 터졌고 시가 요구한 것도 설명회와 보완이었다. 주민 설명회를 허가 전에 열면 시와 주민이 같은 자료를 일찍 본다.",
      ["주민 설명회"],
    ),
    scene(
      "일정",
      "용량의 뜻과 분쟁을 적는다",
      "행정심판 기간과 소송",
      [CHECK_SITE, CHECK_MEET, CHECK_CAP, CHECK_DISP],
      [["meet", "cap"], ["cap", "disp"]],
      ["cap", "disp"],
      "**분쟁·일정**은 계약서에 적어 둔다",
      "수전 용량이 입구 크기인지 IT 부하인지 확인하고, 분쟁·일정 항목에는 소송이 걸린 부지인지와 두어 달의 심판 기간을 적어 둔다.",
      ["수전 용량", "분쟁·일정"],
    ),
  ],
};
