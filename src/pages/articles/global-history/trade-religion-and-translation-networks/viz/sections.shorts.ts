import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 흐름 그림. mechanism은 GoodsVsBookViz, source는 SilkRoadBundleViz가 절 첫 그림을 맡는다. */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: number, row: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

const GOODS = N("goods", "상품", "금·직물·향신료", 0, 0, "accent");
const WAYS = N("ways", "여러 길", "육상·해상·사막", 0, 1);
const IDEAS = N("ideas", "신앙·지식", "사람과 책", 1, 0, "store");
const REMAKE = N("remake", "받아 고친 곳", "항구·학교·가족", 1, 1);

export const OVERVIEW_SPEC: ShortExplainerSpec = {
  id: "hi-trade-over",
  tag: "이어진 세계",
  question: "멈춰 있던 세계였나?",
  scenes: [
    { label: "상품", title: "상품은 길을 여러 번 갈아탔다", subtitle: "600~1500년", diagram: { nodes: [GOODS, WAYS], edges: [{ from: "goods", to: "ways" }], pulses: [{ from: "goods", to: "ways", kind: "payload" }], highlight: ["ways"] }, takeaway: "**상품**은 **여러 길**을 거쳤다", narration: "금·직물·향신료 같은 상품은 여러 길을 갈아타며 움직였다.", mentions: ["상품", "여러 길"] },
    { label: "생각", title: "신앙과 지식도 따라갔다", subtitle: "사람과 책을 타고", diagram: { nodes: [GOODS, WAYS, IDEAS], edges: [{ from: "goods", to: "ways" }, { from: "ideas", to: "ways" }], highlight: ["ideas"] }, takeaway: "**신앙·지식**도 같은 시대에 움직였다", narration: "불교·이슬람·기독교와 수학·천문·의학 같은 신앙·지식도 이동했다.", mentions: ["신앙·지식"] },
    { label: "수정", title: "완성품을 건넨 것이 아니다", subtitle: "받는 쪽도 만들었다", diagram: { nodes: [GOODS, WAYS, IDEAS, REMAKE], edges: [{ from: "goods", to: "ways" }, { from: "ideas", to: "ways" }, { from: "ways", to: "remake" }], pulses: [{ from: "ways", to: "remake", kind: "payload" }], highlight: ["remake"] }, takeaway: "**받아 고친 곳**마다 모습이 달라졌다", narration: "받아 고친 곳은 항구와 수도, 사원과 학교, 상인 가족과 번역자였다.", mentions: ["받아 고친 곳"] },
  ],
};

const WIND = N("wind", "계절풍", "떠날 달", 0, 0, "accent");
const PORT = N("port", "항구", "창고·수리·환전", 0, 1);
const COMM = N("comm", "상인 공동체", "언어와 신용", 1, 1);
const TRANS = N("trans", "번역자", "현지 개념으로", 1, 0, "store");
const FOUR = [{ from: "wind", to: "port" }, { from: "port", to: "comm" }, { from: "comm", to: "trans" }] as const;

export const LINKS_SPEC: ShortExplainerSpec = {
  id: "hi-trade-link",
  tag: "네 조건",
  question: "무엇이 길을 이었나?",
  scenes: [
    { label: "바다", title: "바람이 달을, 항구가 쉴 곳을", subtitle: "배가 움직일 조건", diagram: { nodes: [WIND, PORT], edges: [FOUR[0]], pulses: [{ from: "wind", to: "port", kind: "request" }], highlight: ["port"] }, takeaway: "**계절풍**과 **항구**가 배를 받친다", narration: "계절풍은 떠날 달을 정하고 항구는 창고·세금·수리·환전을 맡는다.", mentions: ["계절풍", "항구"] },
    { label: "사람", title: "공동체가 말과 신용을 잇는다", subtitle: "타지의 상인", diagram: { nodes: [WIND, PORT, COMM], edges: [FOUR[0], FOUR[1]], highlight: ["comm"] }, takeaway: "**상인 공동체**가 낯선 거래를 잇는다", narration: "타지의 상인 공동체는 언어와 신용을 이어 준다.", mentions: ["상인 공동체"] },
    { label: "번역", title: "번역자가 지식을 옮긴다", subtitle: "궁정·사원·학교", diagram: { nodes: [WIND, PORT, COMM, TRANS], edges: FOUR, pulses: [{ from: "comm", to: "trans", kind: "payload" }], highlight: ["trans"] }, takeaway: "**번역자**는 현지 개념으로 다시 옮긴다", narration: "궁정·사원·학교의 번역자는 낯선 지식을 현지 개념으로 옮긴다.", mentions: ["번역자"] },
  ],
};

const SE = N("se", "동남아 항구", "100묶음", 0, 0, "accent");
const IN = (tone: Tone = "base") => N("in", "인도 항구", "80묶음", 0, 1, tone);
const WA = N("wa", "서아시아 항구", "50묶음", 0, 2, "store");
const OUT1 = N("o1", "소비와 세금", "20묶음", 1, 0, "muted");
const OUT2 = N("o2", "중간 판매", "30묶음", 1, 1, "muted");

export const CASE_SPEC: ShortExplainerSpec = {
  id: "hi-trade-case",
  tag: "100묶음 (가정)",
  question: "몇 묶음이 끝까지 갈까?",
  scenes: [
    { label: "첫 구간", title: "20묶음이 빠지고 80이 간다", subtitle: "(가정) 첫 항구", diagram: { nodes: [SE, IN(), OUT1], edges: [{ from: "se", to: "in" }, { from: "se", to: "o1" }], pulses: [{ from: "se", to: "in", kind: "payload" }], highlight: ["in"] }, takeaway: "**인도 항구**로 가는 것은 80묶음", narration: "(가정) 100묶음에서 소비와 세금 20을 빼면 인도 항구로 80이 간다.", mentions: ["소비와 세금", "인도 항구"] },
    { label: "둘째 구간", title: "30묶음이 팔리고 50이 간다", subtitle: "(가정) 인도에서", diagram: { nodes: [SE, IN(), OUT1, WA, OUT2], edges: [{ from: "se", to: "in" }, { from: "se", to: "o1" }, { from: "in", to: "wa" }, { from: "in", to: "o2", dashed: true }], pulses: [{ from: "in", to: "wa", kind: "payload" }], highlight: ["wa", "o2"] }, takeaway: "**서아시아 항구**에 닿는 것은 50묶음", narration: "중간 판매 30묶음을 빼면 서아시아 항구로 50묶음이 이어진다.", mentions: ["중간 판매", "서아시아 항구"] },
    { label: "장부", title: "실측이 아닌 중개의 장부다", subtitle: "위험과 이익을 나눈다", diagram: { nodes: [SE, IN("accent"), OUT1, WA, OUT2], edges: [{ from: "se", to: "in" }, { from: "se", to: "o1" }, { from: "in", to: "wa" }, { from: "in", to: "o2", dashed: true }], marks: [{ x: 222, y: 180, text: "상인·통치자·운송인" }], highlight: ["in"] }, takeaway: "**상인·통치자·운송인**이 위험과 이익을 나눈다", narration: "이 숫자는 실측값이 아니다. 각 항구의 상인·통치자·운송인이 위험과 이익을 나눈다.", mentions: ["상인·통치자·운송인"] },
  ],
};

const SHIP = N("ship", "상인의 체류", "항구에 머묾", 0, 0, "accent");
const BONDS = N("bonds", "쌓이는 관계", "혼인·후원·교육", 0, 1);
const FAITH = N("faith", "신앙과 법 관습", "일부부터 바뀜", 1, 1, "store");
const BOOK = N("book", "천문표·의학서", "말·측정법 맞춤", 0, 2);
const GROWN = N("grown", "다른 전통", "덧붙임과 오류", 1, 2, "store");

export const ROUTE_SPEC: ShortExplainerSpec = {
  id: "hi-trade-route",
  tag: "두 갈래 길",
  question: "같은 배면 같이 퍼질까?",
  scenes: [
    { label: "체류", title: "머문다고 다 믿는 것은 아니다", subtitle: "관계가 쌓여야 한다", diagram: { nodes: [SHIP, BONDS], edges: [{ from: "ship", to: "bonds", dashed: true }], highlight: ["bonds"] }, takeaway: "**상인의 체류**만으로 개종이 따르지는 않는다", narration: "상인의 체류 위에 혼인·후원·교육·정치 동맹 같은 쌓이는 관계가 더해진다.", mentions: ["상인의 체류", "쌓이는 관계"] },
    { label: "일부", title: "도시와 계층부터 바뀔 수 있다", subtitle: "한꺼번에가 아니다", diagram: { nodes: [SHIP, BONDS, FAITH], edges: [{ from: "ship", to: "bonds", dashed: true }, { from: "bonds", to: "faith" }], pulses: [{ from: "bonds", to: "faith", kind: "payload" }], highlight: ["faith"] }, takeaway: "**신앙과 법 관습**은 일부부터 바뀔 수 있다", narration: "특정 도시와 계층부터 신앙과 법 관습이 바뀔 수 있다.", mentions: ["신앙과 법 관습"] },
    { label: "번역", title: "책은 옮기며 달라진다", subtitle: "새 독자의 물음", diagram: { nodes: [SHIP, BONDS, FAITH, BOOK, GROWN], edges: [{ from: "ship", to: "bonds", dashed: true }, { from: "bonds", to: "faith" }, { from: "book", to: "grown" }], pulses: [{ from: "book", to: "grown", kind: "payload" }], highlight: ["book", "grown"] }, takeaway: "**천문표·의학서**는 **다른 전통**으로 자란다", narration: "천문표·의학서를 옮기며 설명이 덧붙고 오류가 생겨 원문과 다른 전통이 된다.", mentions: ["천문표·의학서", "다른 전통"] },
  ],
};

const FAR = N("far", "먼 항구의 계약", "어기는 일 생김", 0, 0, "accent");
const COURT = N("court", "고향의 법정", "바로 집행 못 함", 0, 1, "muted");
const REP = N("rep", "평판과 보증", "친족·동향·신앙", 1, 0, "store");
const HARM = N("harm", "배제와 몰수", "바깥 사람·갈등", 1, 1, "warn");

export const NEED_SPEC: ShortExplainerSpec = {
  id: "hi-trade-need",
  tag: "신뢰의 장소",
  question: "누가 약속을 지켜 주나?",
  scenes: [
    { label: "법정", title: "고향의 법정은 멀리 있다", subtitle: "바로 손쓰지 못한다", diagram: { nodes: [FAR, COURT], edges: [{ from: "court", to: "far", dashed: true }], highlight: ["court"] }, takeaway: "**고향의 법정**은 먼 계약에 늦다", narration: "먼 항구의 계약이 깨져도 고향의 법정이 바로 집행할 수 없다.", mentions: ["먼 항구의 계약", "고향의 법정"] },
    { label: "보증", title: "공동체의 평판이 받친다", subtitle: "상대를 찾고 분쟁을 푼다", diagram: { nodes: [FAR, COURT, REP], edges: [{ from: "court", to: "far", dashed: true }, { from: "rep", to: "far" }], pulses: [{ from: "rep", to: "far", kind: "request" }], highlight: ["rep"] }, takeaway: "**평판과 보증**이 거래를 잇는다", narration: "친족·동향 상인·종교 공동체의 평판과 보증이 거래 상대를 찾고 분쟁을 푼다.", mentions: ["평판과 보증"] },
    { label: "그늘", title: "돕는 망이 밀어내기도 한다", subtitle: "통치자의 손도 있다", diagram: { nodes: [FAR, COURT, REP, HARM], edges: [{ from: "court", to: "far", dashed: true }, { from: "rep", to: "far" }, { from: "rep", to: "harm", dir: "none", dashed: true }], highlight: ["harm"] }, takeaway: "**배제와 몰수**도 같은 연결에서 나왔다", narration: "공동체는 바깥 사람을 밀어낼 수 있었고, 통치자는 갈등 때 재산을 몰수하기도 했다. 이 두 일을 배제와 몰수로 묶는다.", mentions: ["배제와 몰수"] },
  ],
};

const MONSOON = N("mon", "계절풍 항해", "자연의 주기", 0, 0, "accent");
const DIA = N("dia", "상인 디아스포라", "사람의 관계", 1, 0);
const INST = N("inst", "번역 기관", "지식의 재구성", 1, 1, "store");
const PLACES = N("places", "지역 조건", "계절과 정치", 1, 2, "warn");
const TIMING = N("timing", "출항과 귀환", "바람의 때", 0, 1);

export const NAMES_SPEC: ShortExplainerSpec = {
  id: "hi-trade-name",
  tag: "세 이름",
  question: "세 장치의 이름은?",
  scenes: [
    { label: "바람", title: "자연의 주기를 읽는 항해", subtitle: "출항과 귀환", diagram: { nodes: [MONSOON, TIMING], edges: [{ from: "mon", to: "timing" }], highlight: ["mon"] }, takeaway: "**계절풍 항해**는 바람의 때를 쓴다", narration: "계절풍 항해는 바람을 읽어 출항과 귀환 시기를 정한다.", mentions: ["계절풍 항해"] },
    { label: "관계", title: "타지에 정착한 상인들", subtitle: "그리고 문장을 옮기는 곳", diagram: { nodes: [MONSOON, TIMING, DIA, INST], edges: [{ from: "mon", to: "timing" }, { from: "mon", to: "dia" }, { from: "dia", to: "inst" }], highlight: ["dia", "inst"] }, takeaway: "**상인 디아스포라**와 **번역 기관**이 보탠다", narration: "상인 디아스포라는 타지의 공동체이고, 번역 기관은 지식을 다른 개념 체계로 옮긴다.", mentions: ["상인 디아스포라", "번역 기관"] },
    { label: "차이", title: "지역마다 영향이 다르다", subtitle: "한 모형이 아니다", diagram: { nodes: [MONSOON, TIMING, DIA, INST, PLACES], edges: [{ from: "mon", to: "timing" }, { from: "mon", to: "dia" }, { from: "dia", to: "inst" }, { from: "places", to: "inst", dashed: true }], highlight: ["places"] }, takeaway: "**지역 조건**에 따라 셋의 힘이 달랐다", narration: "인도양, 사하라, 중앙아시아, 동아시아는 지역 조건인 계절과 정치가 달랐다.", mentions: ["지역 조건"] },
  ],
};

const MS = N("ms", "필사본", "1350년 무렵", 0, 0, "accent");
const MIX = N("mix", "섞인 내용", "보고·전언·전설", 0, 1, "warn");
const HANDS = N("hands", "겹친 손", "구술·필사·소장", 1, 1);
const CHECK = N("check", "대조 자료", "사료·고고학", 1, 0, "store");

export const COMPARE_SPEC: ShortExplainerSpec = {
  id: "hi-trade-book",
  tag: "여행기 읽기",
  question: "다 직접 본 것일까?",
  scenes: [
    { label: "내용", title: "한 필사본에 여러 말이 섞였다", subtitle: "실용 정보도 함께", diagram: { nodes: [MS, MIX], edges: [{ from: "ms", to: "mix" }], highlight: ["mix"] }, takeaway: "**필사본**의 문장은 모두 관찰이 아니다", narration: "마르코 폴로 여행기 필사본에는 섞인 내용, 곧 여행 보고와 전해 들은 말, 전설이 있다.", mentions: ["필사본", "섞인 내용"] },
    { label: "손", title: "여러 손을 거쳐 남았다", subtitle: "저자만의 글이 아니다", diagram: { nodes: [MS, MIX, HANDS], edges: [{ from: "ms", to: "mix" }, { from: "hands", to: "mix" }], highlight: ["hands"] }, takeaway: "**겹친 손**이 내용에 층을 만든다", narration: "저자·구술 기록자·필사자·후대 소장 과정의 겹친 손이 있다.", mentions: ["겹친 손"] },
    { label: "대조", title: "다른 자료에 대 본다", subtitle: "정확도가 고르지 않다", diagram: { nodes: [MS, MIX, HANDS, CHECK], edges: [{ from: "ms", to: "mix" }, { from: "hands", to: "mix" }, { from: "check", to: "ms" }], pulses: [{ from: "check", to: "ms", kind: "request" }], highlight: ["check"] }, takeaway: "**대조 자료** 없이 전부 믿지 않는다", narration: "13세기 유라시아의 모든 지역이 같은 정확도는 아니므로 대조 자료가 필요하다.", mentions: ["대조 자료"] },
  ],
};

const NET = N("net", "교류망", "같은 길", 0, 0, "accent");
const WEALTH = N("wealth", "번영", "상품과 지식", 1, 0, "store");
const SHOCK = N("shock", "충격", "전염병·노예·정복", 1, 1, "warn");
const LINE = N("line", "한 줄 설명", "중간을 지움", 0, 1, "muted");
const MID = N("mid", "재구성 지점", "번역자·지역 학자", 0, 2, "store");

export const LIMITS_SPEC: ShortExplainerSpec = {
  id: "hi-trade-limit",
  tag: "교류의 한계",
  question: "좋은 것만 오갔을까?",
  scenes: [
    { label: "양면", title: "번영과 충격이 같은 길에 있다", subtitle: "14세기 흑사병", diagram: { nodes: [NET, WEALTH, SHOCK], edges: [{ from: "net", to: "wealth" }, { from: "net", to: "shock" }], pulses: [{ from: "net", to: "shock", kind: "payload" }], highlight: ["shock"] }, takeaway: "**교류망**은 **충격**도 넓게 퍼뜨릴 수 있다", narration: "교류망은 번영과 함께 전염병, 노예 거래, 정복군 같은 충격도 옮겼다.", mentions: ["교류망", "번영", "충격"] },
    { label: "지움", title: "한 문장은 중간을 지운다", subtitle: "출발과 도착만 남는다", diagram: { nodes: [NET, WEALTH, SHOCK, LINE], edges: [{ from: "net", to: "wealth" }, { from: "net", to: "shock" }, { from: "net", to: "line", dashed: true }], highlight: ["line"] }, takeaway: "**한 줄 설명**은 고친 사람을 빠뜨린다", narration: "어느 문명이 전해 주었다는 한 줄 설명은 중간의 번역과 수정을 지운다.", mentions: ["한 줄 설명"] },
    { label: "지점", title: "여러 재구성 지점을 본다", subtitle: "다른 사례에도 적용", diagram: { nodes: [NET, WEALTH, SHOCK, LINE, MID], edges: [{ from: "net", to: "wealth" }, { from: "net", to: "shock" }, { from: "net", to: "line", dashed: true }, { from: "line", to: "mid", dashed: true }], highlight: ["mid"] }, takeaway: "**재구성 지점**마다 누가 고쳤는지 묻는다", narration: "출발지와 도착지 사이의 재구성 지점을 봐야 한다.", mentions: ["재구성 지점"] },
  ],
};
