import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 흐름 그림. case 절은 RationSplitViz, mechanism 절은 MissingTenTraceViz가 절 첫 그림을 맡는다. */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });

const FARM = N("farm", "농사", "곡물을 낸다", C[0], R[0]);
const CITY = N("city", "도시의 일", "장인·병사 등", C[1], R[1], "accent");
const KEEP = N("keep", "모아 보관", "주변의 식량", C[0], R[1], "store");
const MEMO = N("memo", "배급 기억", "누구에게 얼마", C[0], R[2]);

export const OVERVIEW_SPEC: ShortExplainerSpec = {
  id: "hi-cw-over",
  tag: "초기 도시",
  question: "도시는 큰 마을이었을까?",
  scenes: [
    { label: "일", title: "서로 다른 일이 가까이 모였다", subtitle: "모두가 농사를 짓지는 않는다", diagram: { nodes: [FARM, CITY], edges: [{ from: "farm", to: "city" }], highlight: ["city"] }, takeaway: "**도시의 일**은 **농사**가 낸 식량에 기댄다", narration: "장인과 병사 같은 도시의 일은 농사 밖에 있어 남이 거둔 식량이 필요하다.", mentions: ["농사", "도시의 일"] },
    { label: "창고", title: "식량은 모아 두어야 했다", subtitle: "일을 계속하기 위한 조건", diagram: { nodes: [FARM, CITY, KEEP], edges: [{ from: "farm", to: "keep" }, { from: "keep", to: "city" }], pulses: [{ from: "keep", to: "city", kind: "payload" }], highlight: ["keep"] }, takeaway: "**모아 보관**한 식량이 도시의 일을 받친다", narration: "주변에서 식량을 모아 보관해야 농사 밖의 일을 계속할 수 있었다.", mentions: ["모아 보관"] },
    { label: "기억", title: "나눠 준 양도 기억해야 했다", subtitle: "글이 먼저 널리 쓰인 자리", diagram: { nodes: [FARM, CITY, KEEP, MEMO], edges: [{ from: "farm", to: "keep" }, { from: "keep", to: "city" }, { from: "keep", to: "memo" }], highlight: ["memo"] }, takeaway: "**배급 기억**을 적는 일에 글이 널리 쓰였다", narration: "배급 기억은 누구에게 얼마를 주었는지를 남긴다. 글은 문학보다 이런 배급과 빚, 날짜를 적는 데 먼저 널리 쓰였다.", mentions: ["배급 기억"] },
  ],
};

const SEND = N("send", "주변 마을", "곡물·가축", C[0], R[0]);
const WARE = N("ware", "창고", "무게와 양", C[1], R[1], "store");
const SCRIBE = N("scribe", "서기관", "날짜·배급 대상", C[1], R[2], "accent");
const SEAL = N("seal", "인장·증인", "봉인과 인수", C[0], R[2]);

export const BLACK_BOX_SPEC: ShortExplainerSpec = {
  id: "hi-cw-link",
  tag: "도시의 사슬",
  question: "곡물은 어디를 거칠까?",
  scenes: [
    { label: "입고", title: "들어온 곡물을 먼저 잰다", subtitle: "창고의 확인", diagram: { nodes: [SEND, WARE], edges: [{ from: "send", to: "ware" }], pulses: [{ from: "send", to: "ware", kind: "payload" }], highlight: ["ware"] }, takeaway: "**창고**는 받은 곡물의 무게와 양을 확인한다", narration: "주변 마을에서 곡물과 가축이 들어오면 창고가 무게와 양을 확인한다.", mentions: ["주변 마을", "창고"] },
    { label: "기록", title: "적고 봉인해 인수를 확인한다", subtitle: "서기관·인장·증인", diagram: { nodes: [SEND, WARE, SCRIBE, SEAL], edges: [{ from: "send", to: "ware" }, { from: "ware", to: "scribe" }, { from: "scribe", to: "seal" }], highlight: ["scribe", "seal"] }, takeaway: "**서기관**이 적고 **인장·증인**이 확인한다", narration: "서기관은 납부자·날짜·배급 대상을 적고, 인장·증인은 봉인과 인수를 확인한다.", mentions: ["서기관", "인장·증인"] },
    { label: "분쟁", title: "어긋나면 법정이 다룬다", subtitle: "관습·사원·왕실", diagram: { nodes: [SEND, WARE, SCRIBE, SEAL, N("court", "법정", "분쟁을 다룸", C[0], R[3], "warn")], edges: [{ from: "send", to: "ware" }, { from: "ware", to: "scribe" }, { from: "scribe", to: "seal" }, { from: "seal", to: "court", dashed: true }], highlight: ["court"] }, takeaway: "**법정**까지 이어져야 장부의 다툼을 다룬다", narration: "장부가 어긋나거나 계약이 깨지면 법정이 분쟁을 다룬다. 기록을 쓰고 읽는 사람에게 권한이 모일 수도 있다.", mentions: ["법정"] },
  ],
};

const TAB = N("tab", "점토판", "날짜·양·이름", C[0], R[0], "accent");
const AGAIN = N("again", "같은 거래", "나중에 확인", C[1], R[1], "store");
const HIDE = N("hide", "보이지 않는 일", "돌봄·가사", C[0], R[1], "muted");
const ORAL = N("oral", "구술 전승", "기억 장치", C[1], R[2]);

export const PICTURE_SPEC: ShortExplainerSpec = {
  id: "hi-cw-pic",
  tag: "기록의 안팎",
  question: "무엇이 기록에 남았나?",
  scenes: [
    { label: "남음", title: "반복해 적으면 다시 확인된다", subtitle: "더 큰 조직이 움직인다", diagram: { nodes: [TAB, AGAIN], edges: [{ from: "tab", to: "again" }], pulses: [{ from: "tab", to: "again", kind: "payload" }], highlight: ["again"] }, takeaway: "**점토판**이 **같은 거래**를 다시 보게 한다", narration: "점토판에 남은 날짜·양·이름으로 다음 담당자가 같은 거래를 확인한다.", mentions: ["점토판", "같은 거래"] },
    { label: "빠짐", title: "분류에 없는 일은 흐려진다", subtitle: "서기관이 고른 항목", diagram: { nodes: [TAB, AGAIN, HIDE], edges: [{ from: "tab", to: "again" }, { from: "tab", to: "hide", dashed: true }], highlight: ["hide"] }, takeaway: "**보이지 않는 일**이 생긴다", narration: "서기관의 분류에 없는 돌봄·가사·비공식 교환은 보이지 않는 일이 되기 쉽다.", mentions: ["보이지 않는 일"] },
    { label: "구술", title: "문자 밖에도 기억은 있었다", subtitle: "우열의 문제가 아니다", diagram: { nodes: [TAB, AGAIN, HIDE, ORAL], edges: [{ from: "tab", to: "again" }, { from: "tab", to: "hide", dashed: true }], highlight: ["oral"] }, takeaway: "**구술 전승**도 과거와 규칙을 지켰다", narration: "구술 전승, 매듭과 그림, 의례와 장소도 기억 장치였다.", mentions: ["구술 전승"] },
  ],
};

const OWE = N("owe", "서로 모름", "빚·품삯", C[0], R[0]);
const NOTE = N("note", "남기는 것", "날짜·담보·증인", C[1], R[1], "accent");
const BOUND = N("bound", "불리한 묶임", "글을 모를 때", C[1], R[2], "warn");

export const NEED_SPEC: ShortExplainerSpec = {
  id: "hi-cw-need",
  tag: "낯선 약속",
  question: "기록만 있으면 될까?",
  scenes: [
    { label: "증거", title: "모르는 사이를 기록이 잇는다", subtitle: "분쟁의 범위를 줄인다", diagram: { nodes: [OWE, NOTE], edges: [{ from: "owe", to: "note" }], pulses: [{ from: "owe", to: "note", kind: "request" }], highlight: ["note"] }, takeaway: "**남기는 것**이 분쟁의 범위를 줄인다", narration: "도시에서는 ‘서로 모름’이 흔해 날짜·수량·담보·증인을 남긴다.", mentions: ["서로 모름", "남기는 것"] },
    { label: "불리", title: "읽지 못하면 도리어 묶인다", subtitle: "기록의 반대쪽", diagram: { nodes: [OWE, NOTE, BOUND], edges: [{ from: "owe", to: "note" }, { from: "note", to: "bound", dashed: true }], highlight: ["bound"] }, takeaway: "**불리한 묶임**도 기록에서 생길 수 있다", narration: "글을 이해하지 못한 당사자에게 기록은 불리하게 옭아매는 것이 될 수 있다.", mentions: ["불리한 묶임"] },
    { label: "판단문", title: "새긴 글만으로는 다 모른다", subtitle: "재판 문서와 함께 읽는다", diagram: { nodes: [OWE, NOTE, BOUND, N("stone", "새긴 판단문", "지위와 손해", C[0], R[2], "store"), N("real", "재판 문서", "지역 관습도", C[0], R[3])], edges: [{ from: "owe", to: "note" }, { from: "note", to: "bound", dashed: true }, { from: "stone", to: "real", dir: "both" }], highlight: ["stone", "real"] }, takeaway: "**새긴 판단문**과 **재판 문서**를 견준다", narration: "새긴 판단문이 모든 사건에 적용됐다고 볼 수는 없어 재판 문서와 지역 관습을 함께 읽는다.", mentions: ["새긴 판단문", "재판 문서"] },
  ],
};

const SCRIPT = N("script", "행정 문자", "다시 확인할 기록", C[0], R[0], "accent");
const DIV = N("divide", "도시 분업", "식량에 기댐", C[1], R[1]);
const LAW = N("law", "사례형 법 모음", "사건과 판단", C[0], R[2]);

export const NAMES_SPEC: ShortExplainerSpec = {
  id: "hi-cw-name",
  tag: "세 이름",
  question: "세 이름은 뭘 가리키나?",
  scenes: [
    { label: "문자", title: "행정 문자는 기록 체계다", subtitle: "양·날짜·사람·의무", diagram: { nodes: [SCRIPT, N("item", "적는 항목", "양·날짜·의무", C[1], R[1])], edges: [{ from: "item", to: "script" }], highlight: ["script"] }, takeaway: "**행정 문자**는 조직이 다시 확인하게 한다", narration: "행정 문자는 양·날짜·사람·의무를 적는 항목으로 삼는 기록 체계다.", mentions: ["행정 문자", "적는 항목"] },
    { label: "분업", title: "도시 분업은 일의 구조다", subtitle: "농사 밖의 전문 일", diagram: { nodes: [SCRIPT, DIV], edges: [{ from: "script", to: "divide", dir: "none" }], highlight: ["divide"] }, takeaway: "**도시 분업**은 남의 식량과 교환에 기댄다", narration: "도시 분업에서는 일부가 전문 일을 계속하고 다른 생산자의 식량과 교환에 기댄다.", mentions: ["도시 분업"] },
    { label: "법", title: "사례형 법 모음은 판단을 배열한다", subtitle: "현대 법전과는 다르다", diagram: { nodes: [SCRIPT, DIV, LAW, N("who", "접근하는 사람", "효과를 정함", C[1], R[2], "warn")], edges: [{ from: "script", to: "divide", dir: "none" }, { from: "script", to: "law", dir: "none" }, { from: "who", to: "law" }], highlight: ["law", "who"] }, takeaway: "**접근하는 사람**에 따라 장치의 효과가 다르다", narration: "사례형 법 모음은 사건과 판단을 묶는다. 누가 재고 적으며 법정에 접근하는 사람인지가 효과를 정한다.", mentions: ["사례형 법 모음", "접근하는 사람"] },
  ],
};

const MET = N("met", "신수메르 점토판", "BC 2028 무렵", C[0], R[0], "accent");
const RATION = N("ration", "배급 품목", "맥주·빵·기름·양파", C[1], R[1]);
const DATE = N("date", "연·월·일", "날짜별 확인", C[1], R[2], "store");

export const SOURCE_SPEC: ShortExplainerSpec = {
  id: "hi-cw-src",
  tag: "원문 점토판",
  question: "판 하나는 무엇을 말하나?",
  scenes: [
    { label: "품목", title: "전령에게 줄 몫이 적혔다", subtitle: "메트로폴리탄박물관 소장", diagram: { nodes: [MET, RATION], edges: [{ from: "met", to: "ration" }], highlight: ["ration"] }, takeaway: "**배급 품목**은 맥주·빵·기름·양파다", narration: "신수메르 점토판에는 전령에게 줄 배급 품목이 적혔다.", mentions: ["신수메르 점토판", "배급 품목"] },
    { label: "날짜", title: "날짜가 함께 남았다", subtitle: "사람과 물자의 이동", diagram: { nodes: [MET, RATION, DATE], edges: [{ from: "met", to: "ration" }, { from: "ration", to: "date" }], highlight: ["date"] }, takeaway: "**연·월·일**로 이동을 날짜별로 확인한다", narration: "연·월·일이 함께 적혀 도시 조직이 사람과 물자의 이동을 확인한 방식이 보인다.", mentions: ["연·월·일"] },
    { label: "범위", title: "한 행정의 특정 거래다", subtitle: "다른 판을 모아야 한다", diagram: { nodes: [MET, RATION, DATE, N("limit", "대표 못 함", "전체 식단·대우", C[0], R[2], "warn")], edges: [{ from: "met", to: "ration" }, { from: "ration", to: "date" }, { from: "met", to: "limit", dashed: true }], highlight: ["limit"] }, takeaway: "판 하나는 도시 전체를 **대표 못 함**", narration: "도시 전체의 식단이나 모든 노동자의 대우는 대표하지 못한다. 출토 맥락과 다른 판이 필요하다.", mentions: ["대표 못 함"] },
  ],
};

const STELE = N("stele", "함무라비 비문", "BC 1750 무렵", C[0], R[0], "accent");
const CASES = N("cases", "사례형 판단", "282개", C[1], R[1], "store");
const KING = N("king", "통치 정당성", "부조와 문장", C[0], R[1]);
const RANK = N("rank", "다른 대우", "신분·성별·자유", C[1], R[2], "warn");

export const COMPARE_SPEC: ShortExplainerSpec = {
  id: "hi-cw-comp",
  tag: "왕의 비문",
  question: "비문은 법전이었을까?",
  scenes: [
    { label: "모음", title: "사건을 묶은 판단 모음이다", subtitle: "루브르의 설명", diagram: { nodes: [STELE, CASES], edges: [{ from: "stele", to: "cases" }], highlight: ["cases"] }, takeaway: "**함무라비 비문**은 **사례형 판단** 모음이다", narration: "루브르는 함무라비 비문을 가족·재산·무역·노동 사건의 사례형 판단 모음으로 설명한다.", mentions: ["함무라비 비문", "사례형 판단"] },
    { label: "왕권", title: "법의 내용과 왕권이 함께 있다", subtitle: "정의를 세우는 왕", diagram: { nodes: [STELE, CASES, KING], edges: [{ from: "stele", to: "cases" }, { from: "stele", to: "king" }], highlight: ["king"] }, takeaway: "부조와 문장은 **통치 정당성**도 보여 준다", narration: "왕이 정의를 세운다는 부조와 문장은 통치 정당성을 함께 드러낸다.", mentions: ["통치 정당성"] },
    { label: "차이", title: "모두가 같은 보호를 받지 않았다", subtitle: "공개가 평등은 아니다", diagram: { nodes: [STELE, CASES, KING, RANK], edges: [{ from: "stele", to: "cases" }, { from: "stele", to: "king" }, { from: "cases", to: "rank" }], highlight: ["rank"] }, takeaway: "**다른 대우**가 판단 안에 들어 있다", narration: "판단에는 신분에 따른 다른 대우가 있다. 실제 효력은 재판 문서와 지역, 시기로 확인해야 한다.", mentions: ["다른 대우"] },
  ],
};

const MESO = N("meso", "메소포타미아", "자료가 풍부", C[0], R[0], "accent");
const OTHERS = N("others", "다른 지역", "환경·연대가 다름", C[1], R[1]);
const KEPT = N("kept", "보존된 기록", "사원·왕실·상인", C[0], R[1], "store");
const SILENT = N("silent", "못 쓴 사람들", "노동자·여성 등", C[0], R[2], "warn");

export const LIMITS_SPEC: ShortExplainerSpec = {
  id: "hi-cw-lim",
  tag: "일반화의 한계",
  question: "모두 같은 길이었을까?",
  scenes: [
    { label: "지역", title: "한 지역의 순서로 묶지 않는다", subtitle: "이집트·인더스·중국 등", diagram: { nodes: [MESO, OTHERS], edges: [{ from: "meso", to: "others", dir: "none", dashed: true }], highlight: ["others"] }, takeaway: "**다른 지역**은 같은 순서를 따르지 않았다", narration: "메소포타미아는 중요한 사례지만 다른 지역의 도시와 기록은 환경과 연대가 달랐다.", mentions: ["메소포타미아", "다른 지역"] },
    { label: "시선", title: "남은 글에는 치우침이 있다", subtitle: "누가 적었는가", diagram: { nodes: [MESO, OTHERS, KEPT], edges: [{ from: "meso", to: "others", dir: "none", dashed: true }, { from: "meso", to: "kept" }], highlight: ["kept"] }, takeaway: "**보존된 기록**은 일부의 시선을 많이 담는다", narration: "보존된 기록은 사원·왕실·상인의 시선을 많이 담는다.", mentions: ["보존된 기록"] },
    { label: "우회", title: "빠진 경험은 돌아서 찾는다", subtitle: "주거·뼈·도구·쓰레기", diagram: { nodes: [MESO, OTHERS, KEPT, SILENT, N("trace", "우회 증거", "뼈·도구·쓰레기", C[1], R[2], "store")], edges: [{ from: "meso", to: "others", dir: "none", dashed: true }, { from: "meso", to: "kept" }, { from: "kept", to: "silent", dashed: true }, { from: "trace", to: "silent" }], highlight: ["silent", "trace"] }, takeaway: "**못 쓴 사람들**은 **우회 증거**로 찾는다", narration: "못 쓴 사람들의 경험은 주거·뼈·도구·쓰레기 같은 우회 증거와 다른 사람의 문서에서 찾는다.", mentions: ["못 쓴 사람들", "우회 증거"] },
  ],
};
