import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 흐름 그림. black-box·case·mechanism 절은 기존 Viz가 절 첫 그림을 맡는다. */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });

const PRICE = N("price", "판매가 100", "(가정) 제품 하나", C[0], R[0], "accent");
const SHARES = N("shares", "여섯 몫", "부품에서 대비까지", C[1], R[0]);
const BOX = N("box", "컨테이너", "갈아타기가 빨라짐", C[0], R[1], "store");
const NET = N("net", "정보통신", "단계를 멀리 나눔", C[1], R[1], "store");
const APP = N("app", "플랫폼", "고객·노동을 모음", C[0], R[2]);
const RULE = N("rule", "운영자 규칙", "수수료·순위·배정", C[1], R[2], "warn");

export const OVERVIEW_SPEC: ShortExplainerSpec = {
  id: "hi-cv-over",
  tag: "가격 하나",
  question: "100은 누구 매출일까?",
  scenes: [
    { label: "장부", title: "가격 하나를 여섯 몫으로 적는다", subtitle: "(가정) 온라인 구매", diagram: { nodes: [PRICE, SHARES], edges: [{ from: "price", to: "shares" }], highlight: ["shares"], marks: [{ x: 144, y: 110, text: "35·8·15·12·20·10" }] }, takeaway: "**판매가 100**은 **여섯 몫**으로 갈라진다", narration: "(가정) 판매가 100은 부품, 운송·보험, 조립, 중개·결제, 판매자 몫, 위험 대비의 여섯 몫으로 갈라진다.", mentions: ["판매가 100", "여섯 몫"] },
    { label: "분산", title: "생산은 먼 곳으로 나뉜다", subtitle: "운송과 통신", diagram: { nodes: [PRICE, SHARES, BOX, NET], edges: [{ from: "price", to: "shares" }, { from: "box", to: "net", dir: "none" }], highlight: ["box", "net"] }, takeaway: "**컨테이너**와 **정보통신**이 거리를 이었다", narration: "컨테이너는 물건이 빨리 갈아타게 했고, 정보통신은 설계·부품·조립·판매를 멀리 나눌 수 있게 했다.", mentions: ["컨테이너", "정보통신"] },
    { label: "집중", title: "규칙은 운영자에게 모인다", subtitle: "플랫폼", diagram: { nodes: [PRICE, SHARES, BOX, NET, APP, RULE], edges: [{ from: "price", to: "shares" }, { from: "box", to: "net", dir: "none" }, { from: "app", to: "rule" }], highlight: ["app", "rule"] }, takeaway: "**플랫폼**은 모으고 **운영자 규칙**은 집중된다", narration: "플랫폼은 고객과 노동을 한 화면에 모았지만 수수료·검색순위·작업 배정이라는 운영자 규칙을 집중시켰다.", mentions: ["플랫폼", "운영자 규칙"] },
  ],
};

const SHIP = N("ship", "58개 상자", "1956년 출항", C[0], R[0], "accent");
const STD = N("iso", "ISO 668", "치수·정격 표준", C[1], R[0], "store");
const COST = N("cost", "통신비 하락", "무역 규칙·투자", C[0], R[1]);
const GVC = N("gvc", "가치사슬", "1990년대 이후", C[1], R[1], "accent");
const PLAT = N("plat", "디지털 플랫폼", "2000년대 이후", C[0], R[2]);
const NECK = N("neck", "병목·재고 부족", "차질에서 드러남", C[1], R[2], "warn");

export const PICTURE_SPEC: ShortExplainerSpec = {
  id: "hi-cv-pic",
  tag: "시간 순서",
  question: "사슬은 언제 길어졌나?",
  scenes: [
    { label: "상자", title: "상자가 먼저, 표준이 뒤따랐다", subtitle: "1956년과 그 뒤", diagram: { nodes: [SHIP, STD], edges: [{ from: "ship", to: "iso" }], highlight: ["ship", "iso"], marks: [{ x: 144, y: 110, text: "1956년 4월 26일부터" }] }, takeaway: "**58개 상자** 뒤에 **ISO 668** 같은 표준이 왔다", narration: "1956년 4월 26일 58개 상자가 뉴어크를 떠났다. 크기가 다르면 갈아타기가 막히므로 ISO 668 같은 국제표준이 뒤따랐다.", mentions: ["58개 상자", "ISO 668"] },
    { label: "사슬", title: "여러 조건이 겹쳐 사슬이 커졌다", subtitle: "1990년대 이후", diagram: { nodes: [SHIP, STD, COST, GVC], edges: [{ from: "ship", to: "iso" }, { from: "cost", to: "gvc" }], highlight: ["cost", "gvc"] }, takeaway: "**가치사슬**은 여러 조건이 겹치며 빨리 커졌다", narration: "컨테이너와 통관 표준에 무역 규칙, 외국인 투자, 통신비 하락이 겹치며 가치사슬이 빠르게 커졌다.", mentions: ["통신비 하락", "가치사슬"] },
    { label: "병목", title: "긴 사슬의 약한 곳이 드러났다", subtitle: "2000년대 이후", diagram: { nodes: [SHIP, STD, COST, GVC, PLAT, NECK], edges: [{ from: "ship", to: "iso" }, { from: "cost", to: "gvc" }, { from: "gvc", to: "neck" }], highlight: ["plat", "neck"] }, takeaway: "차질은 **병목·재고 부족**을 드러냈다", narration: "디지털 플랫폼이 주문과 배정을 실시간으로 이은 뒤, 팬데믹과 해협·운하 차질, 무역 갈등과 기후 재난이 병목·재고 부족을 드러냈다.", mentions: ["디지털 플랫폼", "병목·재고 부족"] },
  ],
};

const CHEAP = N("cheap", "낮은 단가", "한 곳 대량 생산", C[0], R[0], "accent");
const ALT = N("alt", "대체 어려움", "항만·전력·정치", C[1], R[0], "warn");
const STOCK = N("stock", "재고 축소", "자금은 아낌", C[0], R[1]);
const TIME = N("time", "짧은 시간", "지연을 버틸 여유", C[1], R[1], "warn");
const WORK = N("work", "플랫폼 노동", "새 고객을 만남", C[0], R[2]);
const SELF = N("self", "스스로 부담", "대기·장비·보험", C[1], R[2], "warn");

export const NEED_SPEC: ShortExplainerSpec = {
  id: "hi-cv-need",
  tag: "싼 공급자",
  question: "가장 싸면 가장 좋을까?",
  scenes: [
    { label: "집중", title: "단가를 낮추면 대신할 곳이 준다", subtitle: "한 지역 생산", diagram: { nodes: [CHEAP, ALT], edges: [{ from: "cheap", to: "alt" }], highlight: ["alt"], marks: [{ x: 144, y: 110, text: "평균비용 밖의 위험" }] }, takeaway: "**낮은 단가** 뒤에 **대체 어려움**이 있을 수 있다", narration: "부품을 한 지역에서 대량 생산하면 낮은 단가를 얻을 수 있지만 충격이 오면 대체하기 어려워진다.", mentions: ["낮은 단가", "대체 어려움"] },
    { label: "재고", title: "배송이 늦어질 때 재고가 하는 일", subtitle: "평소와 지연 때", diagram: { nodes: [CHEAP, ALT, STOCK, TIME], edges: [{ from: "cheap", to: "alt" }, { from: "stock", to: "time" }], highlight: ["stock", "time"] }, takeaway: "**재고 축소**로 자금을 아끼면 배송 지연을 버틸 시간도 짧아진다", narration: "창고에 쌓아 둔 물건이 적으면 재고에 묶이는 돈도 적다. 다음 배가 늦게 오면 짧은 시간 안에 물건이 바닥날 수 있다.", mentions: ["재고 축소", "짧은 시간"] },
    { label: "노동", title: "낮은 가격 밖의 비용을 따로 본다", subtitle: "플랫폼과 공급자", diagram: { nodes: [CHEAP, ALT, STOCK, TIME, WORK, SELF], edges: [{ from: "cheap", to: "alt" }, { from: "stock", to: "time" }, { from: "work", to: "self" }], highlight: ["work", "self"] }, takeaway: "**플랫폼 노동**은 비용을 **스스로 부담**할 수 있다", narration: "플랫폼 노동은 새 고객을 만날 수 있지만 대기·장비·연료·사회보험 비용을 스스로 부담할 수 있다.", mentions: ["플랫폼 노동", "스스로 부담"] },
  ],
};

const MOVE = N("move", "운송", "같은 상자", C[0], R[0], "accent");
const STDN = N("std", "물류 표준", "크기·고정·인수", C[1], R[0], "store");
const MAKE = N("make", "생산", "설계~판매", C[0], R[1], "accent");
const SPLIT = N("split", "가치사슬 분절", "나라·기업에 나눔", C[1], R[1], "store");
const LINK = N("link", "중개", "거래를 연결", C[0], R[2], "accent");
const PASS = N("pass", "비용 이전", "일부를 넘김", C[1], R[2], "warn");

export const NAMES_SPEC: ShortExplainerSpec = {
  id: "hi-cv-name",
  tag: "세 이름",
  question: "무엇이 바뀌었을까?",
  scenes: [
    { label: "운송", title: "같은 상자를 함께 다룬다", subtitle: "배·철도·트럭", diagram: { nodes: [MOVE, STDN], edges: [{ from: "move", to: "std" }], highlight: ["std"], marks: [{ x: 144, y: 110, text: "첫째 변화: 옮기는 방식" }] }, takeaway: "**물류 표준**은 상자를 다루는 약속이다", narration: "컨테이너 물류 표준은 같은 상자를 운송수단과 항만 장비가 다룰 수 있게 크기·고정·인수 절차를 맞춘다.", mentions: ["물류 표준"] },
    { label: "생산", title: "생산 단계를 나눠 맡긴다", subtitle: "비용과 역량", diagram: { nodes: [MOVE, STDN, MAKE, SPLIT], edges: [{ from: "move", to: "std" }, { from: "make", to: "split" }], highlight: ["split"] }, takeaway: "**가치사슬 분절**은 단계를 나라별로 나눈다", narration: "가치사슬 분절은 설계·부품·조립·판매를 지역별 비용과 역량에 따라 나누는 방식이다.", mentions: ["가치사슬 분절"] },
    { label: "중개", title: "연결하면서 비용 일부를 넘긴다", subtitle: "판매자·노동자", diagram: { nodes: [MOVE, STDN, MAKE, SPLIT, LINK, PASS], edges: [{ from: "move", to: "std" }, { from: "make", to: "split" }, { from: "link", to: "pass" }], highlight: ["pass"] }, takeaway: "**비용 이전**은 수수료율만으로 다 안 보인다", narration: "플랫폼 비용 이전은 거래를 연결하면서 대기·장비·보험·수요 변동과 데이터 관리 비용 일부를 넘기는 구조다.", mentions: ["비용 이전"] },
  ],
};

const WB = N("wb", "2020 보고서", "세계은행", C[0], R[0], "accent");
const HALF = N("half", "거의 절반", "세계 무역 가운데", C[1], R[0], "store");
const GROW = N("grow", "성장 기여", "1990년 이후", C[1], R[1]);
const CRISIS = N("crisis", "금융위기", "2008년", C[0], R[1], "warn");
const POLICY = N("policy", "함께 필요한 것", "정책·연결·보호", C[0], R[2]);
const DIST = N("dist", "분배", "참여율로는 모름", C[1], R[2], "warn");

export const SOURCE_SPEC: ShortExplainerSpec = {
  id: "hi-cv-src",
  tag: "세계은행",
  question: "참여율이면 충분할까?",
  scenes: [
    { label: "성장", title: "무역과 성장에 크게 기여했다", subtitle: "1990년 이후", diagram: { nodes: [WB, HALF, GROW], edges: [{ from: "wb", to: "half" }, { from: "wb", to: "grow" }], highlight: ["half", "grow"] }, takeaway: "세계 무역의 **거의 절반**이 가치사슬이다", narration: "2020 보고서는 가치사슬이 1990년 이후 성장에 크게 기여했고 세계 무역의 거의 절반을 차지한다고 정리한다.", mentions: ["2020 보고서", "거의 절반"] },
    { label: "정체", title: "위기 뒤에는 확대가 멈칫했다", subtitle: "2008년 이후", diagram: { nodes: [WB, HALF, GROW, CRISIS], edges: [{ from: "wb", to: "half" }, { from: "wb", to: "grow" }, { from: "crisis", to: "grow", dashed: true, dir: "none" }], highlight: ["crisis"] }, takeaway: "**금융위기** 뒤에는 확대가 정체됐다", narration: "2008년 세계 금융위기 뒤에는 가치사슬의 확대가 정체됐다.", mentions: ["금융위기"] },
    { label: "조건", title: "참여만으로 분배는 알 수 없다", subtitle: "더 나은 일자리의 조건", diagram: { nodes: [WB, HALF, GROW, CRISIS, POLICY, DIST], edges: [{ from: "wb", to: "half" }, { from: "wb", to: "grow" }, { from: "policy", to: "dist", dashed: true, dir: "none" }], highlight: ["policy", "dist"] }, takeaway: "**분배**는 참여율만 보고는 알 수 없다", narration: "더 나은 일자리와 빈곤 감소에는 개방적이고 예측 가능한 정책, 연결성, 사회·환경 보호가 함께 필요한 것이다. 국내 부가가치와 분배는 참여율로 알 수 없다.", mentions: ["함께 필요한 것", "분배"] },
  ],
};

const UNC = N("unc", "UNCTAD", "2024 해운 보고서", C[0], R[0], "accent");
const SEA = N("sea", "우회·운임", "홍해·수에즈 차질", C[1], R[0], "warn");
const ILO = N("ilo", "ILO", "전망 2021", C[0], R[1], "accent");
const JOB = N("job", "노동의 빈칸", "소득·시간·보장", C[1], R[1], "warn");
const IPCC = N("ipcc", "IPCC", "6차 평가 11장", C[0], R[2], "accent");
const CUT = N("cut", "산업 감축", "수요·순환·연료", C[1], R[2], "store");

export const COMPARE_SPEC: ShortExplainerSpec = {
  id: "hi-cv-cmp",
  tag: "세 자료",
  question: "장부 밖엔 뭐가 있나?",
  scenes: [
    { label: "해운", title: "차질이 항로와 운임을 흔들었다", subtitle: "운송 병목", diagram: { nodes: [UNC, SEA], edges: [{ from: "unc", to: "sea" }], highlight: ["sea"], marks: [{ x: 144, y: 110, text: "효율 장부 밖의 첫 비용" }] }, takeaway: "**UNCTAD**는 병목이 키운 변동을 다룬다", narration: "UNCTAD의 2024년 보고서는 홍해와 수에즈 차질이 우회·운임 변동을 키운 과정을 다룬다.", mentions: ["UNCTAD", "우회·운임"] },
    { label: "노동", title: "플랫폼 노동의 빈칸을 정리했다", subtitle: "노동자 약 1만 2천 명 조사", diagram: { nodes: [UNC, SEA, ILO, JOB], edges: [{ from: "unc", to: "sea" }, { from: "ilo", to: "job" }], highlight: ["ilo", "job"] }, takeaway: "**ILO**는 **노동의 빈칸**을 조사로 정리했다", narration: "ILO는 약 1만 2천 명의 노동자와 85개 기업을 조사해 불규칙한 소득, 긴 시간, 사회보장·단체교섭이라는 노동의 빈칸을 정리했다.", mentions: ["ILO", "노동의 빈칸"] },
    { label: "기후", title: "효율만으로는 감축이 부족하다", subtitle: "산업 부문", diagram: { nodes: [UNC, SEA, ILO, JOB, IPCC, CUT], edges: [{ from: "unc", to: "sea" }, { from: "ilo", to: "job" }, { from: "ipcc", to: "cut" }], highlight: ["ipcc", "cut"] }, takeaway: "**산업 감축**에는 효율 밖의 수단도 필요하다", narration: "IPCC는 산업 감축에 에너지 효율과 함께 재료 수요 절감, 순환 이용, 전기화와 저탄소 원료가 필요하다고 평가한다.", mentions: ["IPCC", "산업 감축"] },
  ],
};

const KIND = N("kind", "제품마다", "시간·자본·데이터", C[0], R[0], "accent");
const HOME = N("home", "국내 이전", "공급망을 옮김", C[0], R[1]);
const DEP = N("dep", "남는 의존", "광물·장비·시장", C[1], R[1], "warn");
const SHARE = N("share", "100의 몫", "계약·협상력", C[0], R[2]);
const WHO = N("who", "따로 추적", "납부·부담·손실", C[1], R[2], "store");

export const LIMITS_SPEC: ShortExplainerSpec = {
  id: "hi-cv-lim",
  tag: "남는 한계",
  question: "옮기면 끝일까?",
  scenes: [
    { label: "제품", title: "제품마다 조건이 다르다", subtitle: "반도체부터 소프트웨어까지", diagram: { nodes: [KIND], highlight: ["kind"], marks: [{ x: 144, y: 110, text: "한 가지 경로로 묶지 않는다" }] }, takeaway: "**제품마다** 운송·자본·데이터 조건이 다르다", narration: "반도체·의류·식품·소프트웨어는 제품마다 운송 시간, 자본집약도, 데이터 이동이 다르다.", mentions: ["제품마다"] },
    { label: "이전", title: "국내로 옮겨도 의존은 남을 수 있다", subtitle: "핵심 투입물", diagram: { nodes: [KIND, HOME, DEP], edges: [{ from: "home", to: "dep" }], highlight: ["home", "dep"] }, takeaway: "**국내 이전** 뒤에도 **남는 의존**이 있다", narration: "공급망을 국내 이전해도 핵심 광물·장비·시장의 남는 의존이 있을 수 있다.", mentions: ["국내 이전", "남는 의존"] },
    { label: "부담", title: "내는 쪽과 지는 쪽을 가른다", subtitle: "몫은 계속 바뀐다", diagram: { nodes: [KIND, HOME, DEP, SHARE, WHO], edges: [{ from: "home", to: "dep" }, { from: "share", to: "who" }], highlight: ["share", "who"] }, takeaway: "**100의 몫**은 바뀌므로 **따로 추적**한다", narration: "100의 몫은 계약과 협상력에 따라 바뀐다. 누가 먼저 내고 누가 끝내 지며 손실이 어디 쌓이는지 따로 추적한다.", mentions: ["100의 몫", "따로 추적"] },
  ],
};
