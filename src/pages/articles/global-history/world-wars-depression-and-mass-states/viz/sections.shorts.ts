import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 흐름 그림. case·need·mechanism·source 절은 기존 Viz가 절 첫 그림을 맡는다. */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });

const WW1 = N("ww1", "1차 세계대전", "유럽에서 시작", C[0], R[0], "accent");
const AFTER = N("after", "전쟁 뒤", "제국 붕괴·국경", C[1], R[0]);
const SEA = N("sea", "번진 전장", "식민지·대양", C[0], R[1], "store");
const MANDATE = N("mandate", "위임통치", "위계를 다시 짬", C[1], R[1], "warn");
const SLUMP = N("slump", "대공황", "1929년 시작", C[0], R[2], "warn");
const WW2 = N("ww2", "2차 세계대전", "침략과 팽창", C[1], R[2], "accent");

export const OVERVIEW_SPEC: ShortExplainerSpec = {
  id: "hi-ww-over",
  tag: "1914~1945",
  question: "평화가 끼어든 연표일까?",
  scenes: [
    { label: "첫 전쟁", title: "유럽에서 시작해 식민지로 번졌다", subtitle: "전쟁과 그 뒤", diagram: { nodes: [WW1, AFTER, SEA], edges: [{ from: "ww1", to: "after" }, { from: "ww1", to: "sea" }], highlight: ["after"] }, takeaway: "**전쟁 뒤** 제국이 무너지고 새 국경이 생겼다", narration: "1차 세계대전은 식민지와 대양까지 이어졌다. 전쟁 뒤에는 제국이 무너지고 새 국경이 생겼다.", mentions: ["1차 세계대전", "전쟁 뒤"] },
    { label: "위계", title: "식민 지배는 다시 짜이기도 했다", subtitle: "국제연맹의 이름 아래", diagram: { nodes: [WW1, AFTER, SEA, MANDATE], edges: [{ from: "ww1", to: "after" }, { from: "after", to: "mandate" }], highlight: ["mandate"] }, takeaway: "**위임통치** 아래 식민 위계가 다시 짜였다", narration: "식민 지배와 인종의 위계는 국제연맹의 위임통치라는 이름 아래 다시 짜이기도 했다.", mentions: ["위임통치"] },
    { label: "불황", title: "불황과 팽창이 다음 전쟁으로 민다", subtitle: "1929년 뒤", diagram: { nodes: [WW1, AFTER, SEA, MANDATE, SLUMP, WW2], edges: [{ from: "ww1", to: "after" }, { from: "after", to: "mandate" }, { from: "slump", to: "ww2" }], pulses: [{ from: "slump", to: "ww2", kind: "payload" }], highlight: ["slump", "ww2"] }, takeaway: "**대공황** 뒤의 침략이 **2차 세계대전**으로 갔다", narration: "1929년 대공황이 무역·신용·고용을 줄였고, 일본·이탈리아·나치 독일의 침략과 팽창이 이 시기를 2차 세계대전으로 밀어 넣었다.", mentions: ["대공황", "2차 세계대전"] },
  ],
};

const STATE = N("state", "국가", "징집·주문", C[0], R[0], "accent");
const MONEY = N("money", "세금·국채", "비용 마련", C[1], R[0], "store");
const PLANT = N("plant", "공장", "군수품 주문", C[0], R[1]);
const RATION = N("ration", "배급·검열", "식량·연료·선전", C[1], R[1]);
const COLONY = N("colony", "식민지", "병사·곡물·금속", C[0], R[2]);
const BURDEN = N("burden", "부담", "고르지 않음", C[1], R[2], "warn");

export const SYSTEM_SPEC: ShortExplainerSpec = {
  id: "hi-ww-sys",
  tag: "동원 체계",
  question: "전선만으로 버텼을까?",
  scenes: [
    { label: "비용", title: "징집과 주문에는 돈이 든다", subtitle: "세금과 국채", diagram: { nodes: [STATE, MONEY, PLANT], edges: [{ from: "money", to: "state" }, { from: "state", to: "plant" }], pulses: [{ from: "money", to: "state", kind: "payload" }], highlight: ["money"] }, takeaway: "**국채**가 당장 모자라는 세금을 메웠다", narration: "국가는 사람을 징집하고 군수품을 주문하면서 비용은 세금·국채로 마련했다.", mentions: ["국가", "세금·국채"] },
    { label: "배분", title: "배급이 몫을 먼저 정한다", subtitle: "선전과 식민지", diagram: { nodes: [STATE, MONEY, PLANT, RATION, COLONY], edges: [{ from: "money", to: "state" }, { from: "state", to: "plant" }, { from: "plant", to: "ration", dir: "none" }, { from: "plant", to: "colony", dir: "none", dashed: true }], highlight: ["ration", "colony"] }, takeaway: "**배급**은 군대와 공장의 몫을 먼저 확보했다", narration: "식량과 연료는 배급하고 언론은 검열했다. 식민지에서는 병사와 곡물·금속을 끌어왔다.", mentions: ["배급", "식민지"] },
    { label: "부담", title: "부담은 고르게 나뉘지 않았다", subtitle: "가계와 식민지", diagram: { nodes: [STATE, MONEY, PLANT, RATION, COLONY, BURDEN], edges: [{ from: "money", to: "state" }, { from: "state", to: "plant" }, { from: "plant", to: "ration", dir: "none" }, { from: "plant", to: "colony", dir: "none", dashed: true }, { from: "ration", to: "burden" }], highlight: ["burden"] }, takeaway: "물가·부채·부상의 **부담**은 고르지 않았다", narration: "물가 상승·부채·부상·돌봄 부담과 강제 이주는 가계와 식민지에 고르게 나뉘지 않았다.", mentions: ["부담", "식민지"] },
  ],
};

const SAME = N("same", "같은 전쟁", "같은 군복·물자", C[0], R[0], "accent");
const HOME = N("home", "본국 시민", "보상을 요구", C[0], R[1]);
const SUBJ = N("subj", "식민지 주민", "똑같이 못 받음", C[1], R[1], "warn");
const WOMEN = N("women", "여성 노동", "전후 밀려남", C[0], R[2]);
const CLAIM = N("claim", "책임의 언어", "권리·독립 요구", C[1], R[2], "store");

export const PLACE_SPEC: ShortExplainerSpec = {
  id: "hi-ww-place",
  tag: "자리의 차이",
  question: "비용은 똑같았을까?",
  scenes: [
    { label: "비교", title: "같은 복무가 다른 조건을 만난다", subtitle: "본국과 식민지", diagram: { nodes: [SAME, HOME, SUBJ], edges: [{ from: "same", to: "home" }, { from: "same", to: "subj" }], highlight: ["home", "subj"] }, takeaway: "**식민지 주민**은 보상을 똑같이 받지 못했다", narration: "본국 시민은 연금·투표권 확대·전후 주택을 요구할 수 있었다. 식민지 주민은 같은 군복을 입고도 대표와 보상이 달랐다.", mentions: ["본국 시민", "식민지 주민"] },
    { label: "여성", title: "일을 떠받치고도 밀려나기도 했다", subtitle: "전시의 유급 노동", diagram: { nodes: [SAME, HOME, SUBJ, WOMEN], edges: [{ from: "same", to: "home" }, { from: "same", to: "subj" }], highlight: ["women"] }, takeaway: "**여성 노동**은 생산과 행정을 떠받쳤다", narration: "여성 노동은 군수 생산과 행정을 떠받쳤지만 전쟁이 끝나자 일자리에서 밀려나기도 했다.", mentions: ["여성 노동"] },
    { label: "책임", title: "동원 경험이 요구의 근거가 된다", subtitle: "권한과 책임", diagram: { nodes: [SAME, HOME, SUBJ, WOMEN, CLAIM], edges: [{ from: "same", to: "home" }, { from: "same", to: "subj" }, { from: "women", to: "claim" }, { from: "subj", to: "claim" }], pulses: [{ from: "subj", to: "claim", kind: "request" }], highlight: ["claim"] }, takeaway: "국가 권한이 커지며 **책임의 언어**도 넓어졌다", narration: "전쟁 경험은 여성 참정권, 노동권, 식민지 독립 요구의 근거가 되어 책임의 언어를 넓혔다.", mentions: ["책임의 언어"] },
  ],
};

const TOTAL = N("total", "총력전 동원", "일상까지 맞춤", C[0], R[0], "accent");
const LIFE = N("life", "맞추는 대상", "생산·금융·일상", C[1], R[0]);
const SOLDIER = N("soldier", "병사", "동원의 한 부분", C[0], R[1]);
const CYCLE = N("cycle", "전간기 불황", "1929년 뒤 심화", C[1], R[1]);
const MAND = N("mandate", "위임통치", "승전국이 맡음", C[0], R[2], "warn");
const RULE = N("rule", "외부 통치", "계속 허용", C[1], R[2], "warn");

export const NAMES_SPEC: ShortExplainerSpec = {
  id: "hi-ww-name",
  tag: "세 이름",
  question: "커진 국가는 다 같을까?",
  scenes: [
    { label: "총력전", title: "병사 밖까지 전쟁 목표에 맞춘다", subtitle: "생산·금융·정보", diagram: { nodes: [TOTAL, LIFE, SOLDIER], edges: [{ from: "total", to: "life" }, { from: "total", to: "soldier" }], highlight: ["total"] }, takeaway: "**총력전 동원**은 일상생활까지 맞춘다", narration: "총력전 동원은 병사뿐 아니라 생산·금융·정보와 일상생활까지 전쟁 목표에 맞추는 과정이다.", mentions: ["총력전 동원", "병사"] },
    { label: "불황", title: "두 전쟁 사이의 불안정", subtitle: "1918~1939년", diagram: { nodes: [TOTAL, LIFE, SOLDIER, CYCLE], edges: [{ from: "total", to: "life" }, { from: "total", to: "soldier" }], highlight: ["cycle"] }, takeaway: "**전간기 불황**은 1929년 뒤 더 깊어졌다", narration: "전간기 불황은 1918년과 1939년 사이에 무역·신용·고용이 불안정해진 상태를 가리킨다.", mentions: ["전간기 불황"] },
    { label: "위임", title: "독립 약속과 지배가 공존한다", subtitle: "국제연맹의 감독", diagram: { nodes: [TOTAL, LIFE, SOLDIER, CYCLE, MAND, RULE], edges: [{ from: "total", to: "life" }, { from: "total", to: "soldier" }, { from: "mandate", to: "rule" }], highlight: ["mandate", "rule"] }, takeaway: "**위임통치**는 **외부 통치**를 계속 허용했다", narration: "위임통치 규약은 주민의 복지를 내세우면서도 사회를 발전 단계로 줄 세우고 외부 통치를 계속 허용했다.", mentions: ["위임통치", "외부 통치"] },
  ],
};

const ARCH = N("arch", "기록 묶음", "1929~1945년", C[0], R[0], "accent");
const ITEMS = N("items", "담긴 것", "실업·뉴딜·생산", C[1], R[0], "store");
const NARA = N("nara", "기록관리청", "미국 국립", C[0], R[1]);
const FED = N("fed", "연방정부", "일·생활에 깊이", C[1], R[1]);
const ELSE = N("else", "다른 지역", "정권·전쟁 피해", C[1], R[2], "warn");

export const COMPARE_SPEC: ShortExplainerSpec = {
  id: "hi-ww-us",
  tag: "미국 자료",
  question: "세계의 표준일까?",
  scenes: [
    { label: "자료", title: "문서와 사진이 사건을 잇는다", subtitle: "미국 국립문서기록관리청", diagram: { nodes: [ARCH, ITEMS, NARA], edges: [{ from: "nara", to: "arch" }, { from: "arch", to: "items" }], highlight: ["items"] }, takeaway: "**기록 묶음**은 1929~1945년을 담는다", narration: "이 기록 묶음은 실업·뉴딜 사업·농촌 전력화·진주만과 전시 생산을 문서와 사진으로 연결한다.", mentions: ["기록 묶음"] },
    { label: "확대", title: "연방정부가 생활 속으로 들어온다", subtitle: "불황 대응과 동원", diagram: { nodes: [ARCH, ITEMS, NARA, FED], edges: [{ from: "nara", to: "arch" }, { from: "arch", to: "items" }, { from: "items", to: "fed" }], highlight: ["fed"] }, takeaway: "**연방정부**가 일과 생활에 더 깊게 들어갔다", narration: "불황 대응 기관과 전시 동원은 연방정부를 사람들의 일과 생활에 더 깊게 넣었다.", mentions: ["연방정부"] },
    { label: "범위", title: "같은 모형으로 옮길 수 없다", subtitle: "비교의 한 축", diagram: { nodes: [ARCH, ITEMS, NARA, FED, ELSE], edges: [{ from: "nara", to: "arch" }, { from: "arch", to: "items" }, { from: "items", to: "fed" }, { from: "fed", to: "else", dashed: true, dir: "none" }], highlight: ["else"] }, takeaway: "**다른 지역**에는 다른 자료를 맞춰 봐야 한다", narration: "다른 지역은 통화 제도, 정권, 전쟁 피해와 식민 지위가 달라서 뉴딜 경로를 그대로 옮길 수 없다.", mentions: ["다른 지역"] },
  ],
};

const EUMAP = N("map", "유럽 지도", "주요 외교·전투", C[0], R[0], "accent");
const MISS = N("miss", "빠지는 곳", "중국·아프리카", C[1], R[0], "warn");
const DRAFT = N("draft", "빠지는 동원", "병력·물자", C[0], R[1], "warn");
const SRC = N("src", "지역별 사료", "학살·노동·폭격", C[1], R[1], "store");
const COUNT = N("count", "사망자 수", "범위와 원인", C[1], R[2]);

export const LIMITS_SPEC: ShortExplainerSpec = {
  id: "hi-ww-lim",
  tag: "읽는 범위",
  question: "지도 한 장이면 될까?",
  scenes: [
    { label: "지도", title: "유럽만 보면 전선이 빠진다", subtitle: "동원의 범위도 빠진다", diagram: { nodes: [EUMAP, MISS, DRAFT], edges: [{ from: "map", to: "miss", dashed: true }, { from: "map", to: "draft", dashed: true }], highlight: ["miss"] }, takeaway: "**유럽 지도** 밖에도 긴 전쟁과 동원이 있다", narration: "유럽 지도만으로 배우면 중국의 장기 전쟁과 아프리카 전선, 인도의 동원이 빠진다.", mentions: ["유럽 지도"] },
    { label: "사료", title: "지역의 사료로 확인한다", subtitle: "홀로코스트와 함께", diagram: { nodes: [EUMAP, MISS, DRAFT, SRC], edges: [{ from: "map", to: "miss", dashed: true }, { from: "map", to: "draft", dashed: true }, { from: "src", to: "miss" }], highlight: ["src"] }, takeaway: "아시아의 비극도 **지역별 사료**로 확인한다", narration: "홀로코스트와 함께 아시아의 학살·강제 노동과 민간인 폭격도 지역별 사료로 확인해야 한다.", mentions: ["지역별 사료"] },
    { label: "숫자", title: "세는 기준이 수를 바꾼다", subtitle: "누가·언제·어떤 기록", diagram: { nodes: [EUMAP, MISS, DRAFT, SRC, COUNT], edges: [{ from: "map", to: "miss", dashed: true }, { from: "map", to: "draft", dashed: true }, { from: "src", to: "miss" }, { from: "src", to: "count" }], highlight: ["count"] }, takeaway: "**사망자 수**는 세는 범위에 따라 달라진다", narration: "사망자 수는 군인·민간인, 원인, 국경 기준에 따라 달라진다. 누가 언제 어떤 기록으로 셌는지 확인한다.", mentions: ["사망자 수"] },
  ],
};
