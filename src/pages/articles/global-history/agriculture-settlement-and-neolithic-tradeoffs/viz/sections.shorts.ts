import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 흐름 그림. case 절은 GranaryTwoYearViz, source 절은 CatalhoyukLayersViz가 절 첫 그림을 맡는다. */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const link = (from: string, to: string): ShortEdge => ({ from, to });
const tie = (from: string, to: string): ShortEdge => ({ from, to, dir: "none", dashed: true });

const CARE = N("care", "돌봄과 선택", "식물·동물", 0, 0, "accent");
const STAY = N("stay", "오래 머묾", "따로 시작", 1, 0);
const AREA = N("area", "여러 지역", "서로 다른 생물", 0, 1);
const MIX = N("mix", "섞은 생계", "사냥·채집·목축", 1, 1);
const HUNDRED = N("hundred", "수확 100", "(가정)의 사례", 1, 2, "store");
const O_EDGES = [tie("care", "stay"), link("area", "care")];

export const OVERVIEW_SPEC: ShortExplainerSpec = {
  id: "hi-neo-over",
  tag: "긴 과정",
  question: "어느 날 시작됐을까?",
  scenes: [
    { label: "따로", title: "돌봄과 머묾은 시점이 다르다", subtitle: "여러 지역, 오랜 기간", diagram: { nodes: [CARE, STAY, AREA], edges: O_EDGES, highlight: ["care", "stay"] }, takeaway: "**돌봄과 선택**과 **오래 머묾**은 따로 시작했다", narration: "여러 지역에서 돌봄과 선택이 이어졌다. 오래 머무는 생활이 같은 날 함께 시작되지는 않았다.", mentions: ["돌봄과 선택", "오래 머묾", "여러 지역"] },
    { label: "섞음", title: "농사와 다른 생계를 함께 했다", subtitle: "한 방향이 아니다", diagram: { nodes: [CARE, STAY, AREA, MIX], edges: [...O_EDGES, link("area", "mix")], highlight: ["mix"] }, takeaway: "농사에 **섞은 생계**를 둔 공동체가 많았다", narration: "농사를 지으면서도 사냥·채집·이동 목축을 섞은 생계가 흔했다.", mentions: ["섞은 생계"] },
    { label: "사례", title: "곡물 100으로 변화를 따라간다", subtitle: "손익을 함께 센다", diagram: { nodes: [CARE, STAY, AREA, MIX, HUNDRED], edges: [...O_EDGES, link("area", "mix"), link("mix", "hundred")], highlight: ["hundred"] }, takeaway: "**수확 100**의 장부로 손익을 함께 본다", narration: "수확 100을 종자·소비·비축으로 나누며 노동, 질병, 격차, 흉년 위험을 함께 본다.", mentions: ["수확 100"] },
  ],
};

const TEND = N("tend", "식물 돌봄", "물 대기·김매기", 0, 0, "accent");
const PICK = N("pick", "세대의 선택", "씨와 동물 고르기", 1, 0);
const TRAIT = N("trait", "생물의 특성", "달라짐", 1, 1);
const LIVE = N("live", "장기 거주", "농경 없이도", 0, 1);
const KEEP = N("keep", "저장", "창고의 권한", 0, 2, "store");
const CROWD = N("crowd", "인구 밀도", "분업·감염 부담", 1, 2, "warn");
const L_EDGES = [link("tend", "pick"), link("pick", "trait")];

export const LINKS_SPEC: ShortExplainerSpec = {
  id: "hi-neo-link",
  tag: "다섯 요소",
  question: "무엇이 따로 바뀌나?",
  scenes: [
    { label: "생물", title: "조건을 바꾸고 씨를 고른다", subtitle: "생물 쪽의 변화", diagram: { nodes: [TEND, PICK, TRAIT], edges: L_EDGES, highlight: ["pick", "trait"] }, takeaway: "**세대의 선택**이 **생물의 특성**을 바꾼다", narration: "식물 돌봄은 자라는 조건을 바꾸고, 여러 세대의 선택은 생물의 특성까지 바꾼다.", mentions: ["식물 돌봄", "세대의 선택", "생물의 특성"] },
    { label: "거주", title: "머무는 일과 저장은 별개다", subtitle: "장소 쪽의 변화", diagram: { nodes: [TEND, PICK, TRAIT, LIVE, KEEP], edges: [...L_EDGES, link("live", "keep")], highlight: ["live", "keep"] }, takeaway: "**장기 거주**는 농경 없이도 가능했다", narration: "장기 거주는 농경 없이도 가능했다. 저장은 식량을 다음 철로 옮기면서 창고의 권한을 만든다.", mentions: ["장기 거주", "저장", "창고의 권한"] },
    { label: "밀도", title: "모여 살면 이익과 부담이 함께 온다", subtitle: "사람 쪽의 변화", diagram: { nodes: [TEND, PICK, TRAIT, LIVE, KEEP, CROWD], edges: [...L_EDGES, link("live", "keep"), tie("keep", "crowd")], highlight: ["crowd"] }, takeaway: "**인구 밀도**는 분업과 감염 부담을 함께 키운다", narration: "인구 밀도가 높아지면 돌봄과 분업이 쉬워지고 감염과 위생 부담도 커진다.", mentions: ["인구 밀도"] },
  ],
};

const VILLAGE = N("village", "머무는 마을", "노동을 들임", 0, 0, "accent");
const GOOD = N("good", "쉬워지는 일", "돌봄·지식 축적", 1, 0, "store");
const INVEST = N("invest", "쌓는 투자", "집·화덕·저장고", 0, 1);
const HARD = N("hard", "어려워지는 일", "떠나기", 1, 1, "warn");
const RIGHT = N("right", "이어지는 권리", "밭·집·저장물", 0, 2);
const GAP = N("gap", "가구 차이", "커질 수 있음", 1, 2, "warn");
const P_EDGES = [link("village", "good"), link("village", "invest")];

export const PICTURE_SPEC: ShortExplainerSpec = {
  id: "hi-neo-pic",
  tag: "정착 의존",
  question: "정착은 무엇을 남겼나?",
  scenes: [
    { label: "이익", title: "가까이에서 돌보고 쌓는다", subtitle: "투자가 늘어난다", diagram: { nodes: [VILLAGE, GOOD, INVEST], edges: P_EDGES, highlight: ["good", "invest"] }, takeaway: "**머무는 마을**에서는 돌봄과 축적이 쉬워진다", narration: "머무는 마을에서는 어린이와 노인을 돌보고 지식을 쌓기 쉽다. 집·화덕·저장고에 쌓는 투자도 늘어난다.", mentions: ["머무는 마을", "쌓는 투자"] },
    { label: "의존", title: "밭이 나빠져도 떠나기 어렵다", subtitle: "투자가 발목을 잡는다", diagram: { nodes: [VILLAGE, GOOD, INVEST, HARD], edges: [...P_EDGES, link("invest", "hard")], highlight: ["hard"] }, takeaway: "**어려워지는 일**은 마을을 떠나는 것이다", narration: "물길과 밭이 나빠져도 쉽게 떠나지 못해 어려움이 커진다.", mentions: ["어려워지는 일"] },
    { label: "차이", title: "권리가 이어지면 차이가 커질 수 있다", subtitle: "반드시 그런 것은 아니다", diagram: { nodes: [VILLAGE, GOOD, INVEST, HARD, RIGHT, GAP], edges: [...P_EDGES, link("invest", "hard"), link("invest", "right"), tie("right", "gap")], highlight: ["gap"] }, takeaway: "**가구 차이**가 곧 왕과 계급은 아니다", narration: "이어지는 권리는 가구 차이를 키울 수 있다. 모든 마을이 곧 계급을 만든 것은 아니다.", mentions: ["이어지는 권리", "가구 차이"] },
  ],
};

const YIELD = N("yield", "생산 증가", "면적당 더 많이", 0, 0, "accent");
const PEAK = N("peak", "농사일", "파종·수확철", 1, 0, "warn");
const FEED = N("feed", "더 많은 사람", "먹일 수 있음", 0, 1);
const RISK = N("risk", "큰 손실", "날씨·병충해", 1, 1, "warn");
const BASE = N("base", "생기는 기반", "기술·의례·교환", 0, 2, "store");
const WHO = N("who", "누구에게?", "이익과 위험", 1, 2, "accent");
const N_EDGES = [link("yield", "peak"), link("yield", "feed")];

export const NEED_SPEC: ShortExplainerSpec = {
  id: "hi-neo-need",
  tag: "이익과 위험",
  question: "많으면 넉넉할까?",
  scenes: [
    { label: "노동", title: "파종철과 수확철에는 왜 바쁠까?", subtitle: "계절의 노동", diagram: { nodes: [YIELD, PEAK, FEED], edges: N_EDGES, highlight: ["peak"] }, takeaway: "더 많은 사람을 먹일 수 있어도 **농사일**은 특정 시기에 몰린다", narration: "생산 증가로 더 많은 사람이 먹고살 수 있다. 씨 뿌리기와 김매기, 수확은 각각 때를 맞춰야 해서 일손이 한꺼번에 필요하다.", mentions: ["생산 증가", "농사일", "더 많은 사람"] },
    { label: "위험", title: "몇 작물에 기대면 함께 잃는다", subtitle: "질병 경로도 열린다", diagram: { nodes: [YIELD, PEAK, FEED, RISK], edges: [...N_EDGES, tie("peak", "risk")], highlight: ["risk"] }, takeaway: "날씨와 병충해가 **큰 손실**을 낼 수 있다", narration: "몇 작물에 기대면 큰 손실이 한꺼번에 올 수 있다. 가축과 가까워지면 새 질병 경로도 열린다.", mentions: ["큰 손실"] },
    { label: "몫", title: "기반도 생기니 돌아간 곳을 본다", subtitle: "양쪽을 함께", diagram: { nodes: [YIELD, PEAK, FEED, RISK, BASE, WHO], edges: [...N_EDGES, tie("peak", "risk"), link("feed", "base"), tie("base", "who")], highlight: ["base", "who"] }, takeaway: "이익과 위험이 **누구에게?** 갔는지 본다", narration: "저장과 정착은 생기는 기반이 된다. 이익과 위험이 누구에게 돌아갔는지 함께 봐야 한다.", mentions: ["생기는 기반", "누구에게?"] },
  ],
};

const DOM = N("dom", "작물·가축화", "긴 과정", 0, 0, "accent");
const SEDENT = N("dep", "정착 의존", "이동 비용 증가", 1, 0);
const CROPS = N("crops", "식물과 동물", "특성이 달라짐", 0, 1);
const BALANCE = N("bal", "전환의 손익", "이익과 비용", 1, 1, "store");
const REVOL = N("rev", "신석기 혁명", "결과는 컸다", 0, 2);
const WARNING = N("warn", "뜻이 아닌 것", "같은 순서", 1, 2, "warn");
const M_EDGES = [tie("dom", "dep"), link("dom", "crops")];

export const NAMES_SPEC: ShortExplainerSpec = {
  id: "hi-neo-name",
  tag: "이름 셋",
  question: "무엇을 뭐라 부를까?",
  scenes: [
    { label: "과정", title: "생물의 변화와 장소의 비용", subtitle: "과정과 상태", diagram: { nodes: [DOM, SEDENT, CROPS], edges: M_EDGES, highlight: ["dom", "dep"] }, takeaway: "**작물·가축화**는 과정, **정착 의존**은 상태다", narration: "작물·가축화는 식물과 동물의 특성이 달라지는 긴 과정이고, 정착 의존은 이동 비용이 커지는 상태다.", mentions: ["작물·가축화", "정착 의존", "식물과 동물"] },
    { label: "손익", title: "이익과 비용이 함께 생긴다", subtitle: "한 장부에", diagram: { nodes: [DOM, SEDENT, CROPS, BALANCE], edges: [...M_EDGES, link("dep", "bal")], highlight: ["bal"] }, takeaway: "**전환의 손익**은 이익과 비용의 관계다", narration: "전환의 손익은 생산·인구·저장의 이익과 노동·질병·격차의 비용을 함께 본다.", mentions: ["전환의 손익"] },
    { label: "혁명", title: "큰 결과가 갑작스러움은 아니다", subtitle: "이름의 한계", diagram: { nodes: [DOM, SEDENT, CROPS, BALANCE, REVOL, WARNING], edges: [...M_EDGES, link("dep", "bal"), tie("rev", "warn")], highlight: ["rev", "warn"] }, takeaway: "**신석기 혁명**은 같은 순서라는 뜻이 아니다", narration: "신석기 혁명이라는 이름은 결과의 크기를 보여 준다. 다만 갑작스럽게 같은 순서로 일어났다는 것은 이 이름에서 ‘뜻이 아닌 것’이다.", mentions: ["신석기 혁명", "뜻이 아닌 것"] },
  ],
};

const BAD = N("bad", "흉작 50", "(가정)", 0, 0, "warn");
const STOCK = N("stock", "비축 20", "관리자가 확인", 1, 0, "store");
const SUM = N("sum", "쓸 곡물 70", "50 + 20", 0, 1);
const EAT_SEED = N("eatseed", "종자까지 먹기", "내년 생산↓", 1, 1, "warn");
const SAVE_SEED = N("save", "종자 15 보관", "남은 몫 55", 0, 2, "accent");
const RULE = N("rule", "배급 규칙", "열쇠·순서", 0, 3);
const K_EDGES = [link("bad", "stock"), link("bad", "sum")];
const K_SPLIT = [...K_EDGES, tie("sum", "eatseed"), link("sum", "save")];

export const MECH_SPEC: ShortExplainerSpec = {
  id: "hi-neo-mech",
  tag: "흉년의 선택 (가정)",
  question: "씨앗을 먹을까?",
  scenes: [
    { label: "확인", title: "창고에 남은 양부터 확인한다", subtitle: "흉작이 온 해", diagram: { nodes: [BAD, STOCK, SUM], edges: K_EDGES, highlight: ["stock", "sum"] }, takeaway: "**흉작 50**에 **비축 20**을 더해 본다", narration: "(가정) 흉작 50이 오면 관리자는 남은 비축 20을 확인한다. 합친 쓸 곡물 70이 출발점이다.", mentions: ["흉작 50", "비축 20", "쓸 곡물 70"] },
    { label: "선택", title: "오늘의 부족과 내년의 생산", subtitle: "종자의 두 길", diagram: { nodes: [BAD, STOCK, SUM, EAT_SEED, SAVE_SEED], edges: K_SPLIT, highlight: ["eatseed", "save"] }, takeaway: "지금 **종자**까지 먹으면 내년에 뿌릴 씨앗이 줄어든다", narration: "종자까지 먹으면 당장 먹을 양은 늘어난다. 종자 15를 남겨 두면 내년에 씨를 뿌릴 수 있지만 지금 먹을 몫은 55다.", mentions: ["종자까지", "종자 15"] },
    { label: "권한", title: "나누는 순서가 정치가 된다", subtitle: "누가 정하나", diagram: { nodes: [BAD, STOCK, SUM, EAT_SEED, SAVE_SEED, RULE], edges: [...K_SPLIT, link("save", "rule")], pulses: [{ from: "save", to: "rule", kind: "request" }], highlight: ["rule"] }, takeaway: "**배급 규칙**에서 보이지 않던 권한이 드러난다", narration: "배급 규칙은 공동회의가 정할 수도, 특정 가구·사원·지도자가 쥘 수도 있다.", mentions: ["배급 규칙"] },
  ],
};

const LECTURE = N("mit", "MIT 강의", "비교 질문", 0, 0, "accent");
const SIZE = N("size", "결과의 크기", "컸다", 1, 0);
const SPEED = N("speed", "변화의 속도", "따로 검증", 1, 1);
const PROOF = N("proof", "겹친 증거", "재배·부분 정착", 1, 2);
const WEST = N("west", "서아시아", "밀·보리·가축", 0, 1, "store");
const OTHERS = N("others", "다른 지역", "다른 순서", 0, 2, "store");
const C_EDGES = [link("mit", "size"), tie("size", "speed")];

export const COMPARE_SPEC: ShortExplainerSpec = {
  id: "hi-neo-comp",
  tag: "두 질문",
  question: "컸으면 빨랐을까?",
  scenes: [
    { label: "질문", title: "크기와 속도를 따로 묻는다", subtitle: "MIT의 기술사 강의", diagram: { nodes: [LECTURE, SIZE, SPEED], edges: C_EDGES, highlight: ["size", "speed"] }, takeaway: "**결과의 크기**와 **변화의 속도**는 다르다", narration: "MIT 강의를 읽을 때도 결과의 크기와 변화의 속도를 나눈다.", mentions: ["MIT 강의", "결과의 크기", "변화의 속도"] },
    { label: "증거", title: "속도는 겹친 증거로 따진다", subtitle: "긴 시간의 흔적", diagram: { nodes: [LECTURE, SIZE, SPEED, PROOF], edges: [...C_EDGES, link("speed", "proof")], highlight: ["proof"] }, takeaway: "**겹친 증거**로 갑작스러웠는지 따진다", narration: "재배 실험, 부분 정착, 작물화와 가축화가 오랜 시간 겹친 증거를 살핀다.", mentions: ["겹친 증거"] },
    { label: "지역", title: "서아시아의 연대가 표준은 아니다", subtitle: "독립된 여러 기원", diagram: { nodes: [LECTURE, SIZE, SPEED, PROOF, WEST, OTHERS], edges: [...C_EDGES, link("speed", "proof"), link("mit", "west"), tie("west", "others")], highlight: ["west", "others"] }, takeaway: "**다른 지역**은 저마다 다른 순서로 변했다", narration: "서아시아의 밀·보리와 다른 지역의 벼·옥수수·수수 등은 다른 순서로 변했다.", mentions: ["서아시아", "다른 지역"] },
  ],
};

const MARKS = N("marks", "키·치아·질병", "나빠진 흔적", 0, 0, "warn");
const CAUSES = N("causes", "원인 나누기", "식단·노동·밀집", 1, 0);
const UNEQUAL = N("unequal", "불평등", "따로 따짐", 1, 1);
const GROW = N("grow", "인구·도시", "늘어남", 0, 2);
const BETTER = N("better", "생활 개선?", "단정 못 함", 1, 2, "warn");
const TOOL = N("tool", "돌도구", "지식도 기술", 0, 3, "store");
const B_EDGES = [link("marks", "causes"), link("causes", "unequal")];

export const LIMITS_SPEC: ShortExplainerSpec = {
  id: "hi-neo-lim",
  tag: "판정의 한계",
  question: "진보일까 재앙일까?",
  scenes: [
    { label: "몸", title: "몸의 흔적은 원인을 나눠 읽는다", subtitle: "불평등도 따진다", diagram: { nodes: [MARKS, CAUSES, UNEQUAL], edges: B_EDGES, highlight: ["causes", "unequal"] }, takeaway: "**키·치아·질병**을 농경 하나로 설명하지 않는다", narration: "키·치아·질병의 흔적은 원인 나누기가 필요하다. 식단·노동·밀집·불평등을 따로 본다.", mentions: ["키·치아·질병", "원인 나누기", "불평등"] },
    { label: "증가", title: "늘었다고 나아진 것은 아니다", subtitle: "반대쪽의 함정", diagram: { nodes: [MARKS, CAUSES, UNEQUAL, GROW, BETTER], edges: [...B_EDGES, tie("grow", "better")], highlight: ["grow", "better"] }, takeaway: "**인구·도시**의 증가가 곧 **생활 개선?**은 아니다", narration: "인구·도시가 늘었다고 생활이 나아졌냐는 물음에 곧바로 그렇다고 답할 수 없다.", mentions: ["인구·도시", "생활 개선?"] },
    { label: "도구", title: "돌도구의 시대도 기술이 깊었다", subtitle: "지역마다 다르게", diagram: { nodes: [MARKS, CAUSES, UNEQUAL, GROW, BETTER, TOOL], edges: [...B_EDGES, tie("grow", "better")], highlight: ["tool"] }, takeaway: "**돌도구**를 썼다고 기술이 단순하지 않다", narration: "돌도구를 쓴 사람들의 토양·물·종자·가축 지식도 기술의 일부다.", mentions: ["돌도구"] },
  ],
};
