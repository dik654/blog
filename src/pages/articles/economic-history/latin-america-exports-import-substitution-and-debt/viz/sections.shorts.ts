import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 첫 흐름 그림. case·comparison 절은 기존 ForexLedgerShockViz·PetrodollarLoopViz가 첫 그림을 맡는다. */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const E = (from: string, to: string, extra: Partial<ShortEdge> = {}): ShortEdge => ({ from, to, ...extra });

// overview
const SELL = (role: string): ShortNode => N("sell", "수출", role, C[0], R[0], "accent");
const PAY = (role: string): ShortNode => N("pay", "수입·이자", role, C[1], R[0]);
const LEFT = (role: string, tone: Tone = "store"): ShortNode => N("left", "남는 외화", role, C[1], R[1], tone);
const O_EDGES = [E("sell", "pay"), E("pay", "left")];

export const OVERVIEW_SPEC: ShortExplainerSpec = {
  id: "hi-lx-over",
  tag: "외화 장부 (가정)",
  question: "흑자는 왜 뒤집힐까?",
  scenes: [
    { label: "첫해", title: "수출 100으로 치르면 10이 남는다", subtitle: "(가정) 원자재를 파는 나라", diagram: { nodes: [SELL("100"), PAY("80 + 10"), LEFT("+10")], edges: O_EDGES, pulses: [{ from: "sell", to: "pay", kind: "payload" }], highlight: ["left"] }, takeaway: "**남는 외화**는 처음에 10이다", narration: "(가정) 원자재를 100 수출하고 수입에 80, 이자에 10을 내면 남는 외화는 10이다.", mentions: ["남는 외화", "수출", "이자"] },
    { label: "충격", title: "가격이 내리고 이자가 오른다", subtitle: "20% 하락과 18", diagram: { nodes: [SELL("100 → 80"), PAY("80 + 18"), LEFT("−18", "warn")], edges: O_EDGES, highlight: ["left"] }, takeaway: "**남는 외화**가 10에서 −18로 바뀐다", narration: "수출가격이 20% 떨어지고 이자가 18로 오르면 80−80−18=−18이 된다.", mentions: ["남는 외화", "이자"] },
    { label: "조합", title: "개방과 폐쇄 하나로 나뉘지 않는다", subtitle: "시기마다 다른 조합", diagram: { nodes: [SELL("은·커피·석유"), PAY("80 + 18"), LEFT("−18", "warn"), N("policy", "관세·산업", "국내 선택", C[0], R[1]), N("state", "외채·국가", "시기마다 다름", C[0], R[2])], edges: [...O_EDGES, E("policy", "sell", { dir: "none" }), E("state", "policy", { dir: "none" })], highlight: ["policy", "state"] }, takeaway: "**관세·산업**과 **외채·국가**가 함께 얽혔다", narration: "은·설탕·커피·구리·석유 수출에 관세·산업과 외채·국가 형성이 시기마다 다르게 얽혔다.", mentions: ["관세·산업", "외채·국가"] },
  ],
};

// black-box
const VOL = N("vol", "수출액", "물량 × 가격", C[0], R[0], "accent");
const IMP = N("imp", "필수 수입", "먼저 뺀다", C[1], R[0]);
const REM = N("rem", "이익 송금", "해외 기업 몫", C[1], R[1]);
const DEBT = N("debt", "외채 원리금", "갚을 몫", C[1], R[2]);
const USE = (role: string): ShortNode => N("use", "쓸 외화", role, C[0], R[2], "store");

export const BOXES_SPEC: ShortExplainerSpec = {
  id: "hi-lx-box",
  tag: "네 칸",
  question: "수출이 늘면 외화도?",
  scenes: [
    { label: "수출", title: "수출액은 물량과 가격의 곱이다", subtitle: "가격만 내려도 준다", diagram: { nodes: [VOL, IMP, USE("남는 것")], edges: [E("vol", "imp"), E("imp", "use")], highlight: ["vol"] }, takeaway: "**수출액**은 많이 팔아도 가격에 달렸다", narration: "수출액은 물량에 국제가격을 곱한 값이다. 쓸 외화를 알려면 먼저 필수 수입을 뺀다.", mentions: ["수출액", "필수 수입", "쓸 외화"] },
    { label: "빼기", title: "송금과 원리금도 빠진다", subtitle: "남아야 쓸 수 있다", diagram: { nodes: [VOL, IMP, REM, DEBT, USE("남은 것")], edges: [E("vol", "imp"), E("imp", "rem"), E("rem", "debt"), E("debt", "use")], pulses: [{ from: "vol", to: "imp", kind: "payload" }], highlight: ["rem", "debt"] }, takeaway: "**쓸 외화**는 세 몫을 뺀 나머지다", narration: "해외 기업의 이익 송금과 외채 원리금까지 빼야 쓸 외화를 알 수 있다.", mentions: ["이익 송금", "외채 원리금", "쓸 외화"] },
    { label: "소유", title: "누가 갖느냐에 따라 갈린다", subtitle: "집중과 관세", diagram: { nodes: [VOL, IMP, REM, DEBT, USE("분배는 따로"), N("own", "토지·광산", "소유 집중", C[0], R[1], "warn")], edges: [E("vol", "imp"), E("imp", "rem"), E("rem", "debt"), E("debt", "use"), E("own", "vol", { dir: "none", dashed: true })], highlight: ["own"] }, takeaway: "**토지·광산**이 몰리면 불평등이 커질 수 있다", narration: "토지·광산 소유와 조세가 한쪽에 몰리면 수출 성장이 불평등과 함께 갈 수 있다.", mentions: ["토지·광산"] },
  ],
};

// picture
const COL = N("col", "식민기", "은·강제 노동", C[0], R[0], "accent");
const IND = N("ind", "독립 뒤", "관세·외채", C[1], R[0]);
const BOOM = N("boom", "1870~1913", "수출 호황", C[1], R[1]);
const ISI = N("isi", "대공황 뒤", "수입대체 확대", C[0], R[1]);
const LOAN = N("loan", "1970년대", "쉬운 국제대출", C[0], R[2]);
const BUST = N("bust", "1982년", "멕시코 부채위기", C[1], R[2], "warn");

export const TIMELINE_SPEC: ShortExplainerSpec = {
  id: "hi-lx-time",
  tag: "시간 순서",
  question: "어떤 순서였나?",
  scenes: [
    { label: "식민", title: "식민의 위계 위에서 호황이 왔다", subtitle: "토지·인구·인종", diagram: { nodes: [COL, IND, BOOM], edges: [E("col", "ind"), E("ind", "boom")], highlight: ["col", "boom"] }, takeaway: "**식민기** 뒤 **1870~1913** 호황이 이어진다", narration: "식민기의 은 광산과 플랜테이션, 강제 노동이 위계를 남겼다. 독립 뒤에는 관세와 외채에 기댔고 1870~1913년에는 수출 호황이 왔다.", mentions: ["식민기", "독립 뒤", "1870~1913"] },
    { label: "전환", title: "수출 호황 뒤 수입대체로 옮긴다", subtitle: "성장과 불평등", diagram: { nodes: [COL, IND, BOOM, ISI], edges: [E("col", "ind"), E("ind", "boom"), E("boom", "isi")], pulses: [{ from: "boom", to: "isi", kind: "payload" }], highlight: ["isi"] }, takeaway: "**1870~1913** 호황 뒤에 **대공황 뒤** 전환", narration: "1870~1913년 수출 호황은 많은 곳에서 성장과 불평등을 함께 키웠고, 대공황 뒤에는 수입대체가 넓어졌다.", mentions: ["1870~1913", "대공황 뒤"] },
    { label: "위기", title: "빌린 돈이 1982년에 막힌다", subtitle: "금리와 원자재 가격", diagram: { nodes: [COL, IND, BOOM, ISI, LOAN, BUST], edges: [E("col", "ind"), E("ind", "boom"), E("boom", "isi"), E("isi", "loan"), E("loan", "bust", { label: "금리" })], highlight: ["loan", "bust"] }, takeaway: "**1982년** 위기는 멕시코에서 번졌다", narration: "1970년대의 쉬운 대출에 1980년대 금리 상승과 원자재 가격 하락이 겹쳤다. 1982년 멕시코에서 시작한 위기가 지역으로 번졌다.", mentions: ["1970년대", "1982년", "멕시코"] },
  ],
};

// need
const TOOL = N("tool", "정책 도구", "관세·공기업", C[0], R[0], "accent");
const CAP = N("cap", "생산 능력", "철강·차·화학", C[1], R[0], "store");
const COST = N("cost", "남은 비용", "약한 경쟁", C[1], R[1], "warn");
const COND = N("cond", "조건", "시장·환율", C[0], R[1]);

export const ISI_SPEC: ShortExplainerSpec = {
  id: "hi-lx-need",
  tag: "수입대체",
  question: "성공이냐 실패냐?",
  scenes: [
    { label: "도구", title: "국내에서 만드는 능력이 생겼다", subtitle: "개발은행도 거든다", diagram: { nodes: [TOOL, CAP, COND], edges: [E("tool", "cap")], pulses: [{ from: "tool", to: "cap", kind: "payload" }], highlight: ["cap"] }, takeaway: "**생산 능력**은 분명히 만들어졌다", narration: "관세와 공기업·개발은행 같은 정책 도구가 철강·자동차·화학의 생산 능력을 만들었다. 결과는 시장과 환율 같은 조건에도 달렸다.", mentions: ["정책 도구", "생산 능력", "조건"] },
    { label: "비용", title: "비용은 오래 남을 수 있었다", subtitle: "작은 시장의 한계", diagram: { nodes: [TOOL, CAP, COND, COST], edges: [E("tool", "cap"), E("cap", "cost"), E("cond", "cost")], highlight: ["cost"] }, takeaway: "**남은 비용**은 조건에 따라 커진다", narration: "국내시장이 작고 부품을 수입하며 환율이 과대평가되면 남은 비용으로 경쟁과 수출이 약해질 수 있었다.", mentions: ["남은 비용", "조건"] },
    { label: "비교", title: "나라마다 결과가 달랐다", subtitle: "보호율 하나로는 안 된다", diagram: { nodes: [TOOL, CAP, COND, COST, N("big", "브라질·멕시코", "큰 시장", C[0], R[2]), N("small", "작은 나라", "카리브해 포함", C[1], R[2])], edges: [E("tool", "cap"), E("cap", "cost"), E("cond", "cost"), E("big", "small", { dir: "none", dashed: true })], highlight: ["big", "small"] }, takeaway: "**브라질·멕시코**와 **작은 나라**는 따로 본다", narration: "브라질·멕시코의 큰 시장과 작은 나라는 같은 보호율로 비교할 수 없다. 교육·토지·거시 안정도 본다.", mentions: ["브라질·멕시코", "작은 나라"] },
  ],
};

// names
const EXP = N("exp", "수출 주도", "팔아서 키움", C[0], R[0], "accent");
const ISUB = N("isub", "수입대체", "국내에서 만듦", C[0], R[1], "accent");
const TOT = N("tot", "교역조건", "1876~80=100", C[1], R[1], "store");
const STOP = N("stop", "자금 중단", "대출이 끊김", C[0], R[2], "warn");

export const NAMES_SPEC: ShortExplainerSpec = {
  id: "hi-lx-name",
  tag: "세 이름",
  question: "무엇이라 부를까?",
  scenes: [
    { label: "수출", title: "팔아서 키우는 길이 있다", subtitle: "세계시장에 판매", diagram: { nodes: [EXP, ISUB], highlight: ["exp"] }, takeaway: "**수출 주도**는 팔아 번 돈으로 키운다", narration: "원자재나 제조품을 세계시장에 팔아 투자·재정·수입 능력을 키우는 길이 수출 주도 성장이다. 수입대체는 이와 다른 길이다.", mentions: ["수출 주도", "수입대체"] },
    { label: "대체", title: "만들어서 바꾸는 전략이 있다", subtitle: "프레비시 보고서 1950", diagram: { nodes: [EXP, ISUB, TOT], edges: [E("tot", "isub")], highlight: ["isub", "tot"] }, takeaway: "**교역조건**이 100에서 64.1로 줄었다", narration: "수입대체는 국내에서 만드는 전략이다. 프레비시 보고서 표 1의 교역조건은 1876~80년 100에서 1936~38년 64.1로 줄었다.", mentions: ["수입대체", "교역조건"] },
    { label: "중단", title: "새 돈이 갑자기 끊긴다", subtitle: "만기를 잇지 못한다", diagram: { nodes: [EXP, ISUB, TOT, STOP], edges: [E("tot", "isub"), E("isub", "stop", { dashed: true, dir: "none" })], highlight: ["stop"] }, takeaway: "**자금 중단**은 빚이 크고 가격이 내릴 때 세다", narration: "자금 중단은 해외 대출과 투자가 빠르게 끊겨 만기 연장과 경상수지 조정을 강요하는 상황이다.", mentions: ["자금 중단"] },
  ],
};

// mechanism
const HOLE = N("hole", "외화 −18", "메울 방법", C[0], R[0], "warn");
const DEV = N("dev", "평가절하", "수출에 유리", C[1], R[0]);
const PRICE = N("price", "물가·외채", "비용이 오름", C[1], R[1], "warn");
const TIGHT = N("tight", "긴축", "금리·재정", C[0], R[1]);
const JOB = N("job", "투자·고용", "줄 수 있음", C[0], R[2], "warn");
const WHO = N("who", "비용 나눔", "집단마다 다름", C[1], R[2], "store");

export const SPREAD_SPEC: ShortExplainerSpec = {
  id: "hi-lx-mech",
  tag: "번지는 길",
  question: "적자는 누가 떠안나?",
  scenes: [
    { label: "환율", title: "평가절하는 물가를 올린다", subtitle: "수출에는 유리할 수 있다", diagram: { nodes: [HOLE, DEV, PRICE], edges: [E("hole", "dev"), E("dev", "price")], pulses: [{ from: "hole", to: "dev", kind: "request" }], highlight: ["price"] }, takeaway: "**평가절하**의 대가는 **물가·외채**다", narration: "평가절하하면 수출 경쟁력은 나아질 수 있지만 물가·외채의 국내 통화 비용이 오른다.", mentions: ["평가절하", "물가·외채"] },
    { label: "긴축", title: "조이면 외화는 아끼고 일자리가 준다", subtitle: "금리와 재정", diagram: { nodes: [HOLE, DEV, PRICE, TIGHT, JOB], edges: [E("hole", "dev"), E("dev", "price"), E("hole", "tight"), E("tight", "job")], highlight: ["tight", "job"] }, takeaway: "**긴축**은 **투자·고용**을 줄일 수 있다", narration: "금리와 재정 긴축은 외화를 아끼는 대신 투자·고용을 줄일 수 있다.", mentions: ["긴축", "투자·고용"] },
    { label: "분배", title: "비용은 고르게 떨어지지 않는다", subtitle: "회복 시점도 다르다", diagram: { nodes: [HOLE, DEV, PRICE, TIGHT, JOB, WHO], edges: [E("hole", "dev"), E("dev", "price"), E("hole", "tight"), E("tight", "job"), E("job", "who", { dir: "none" })], highlight: ["who"] }, takeaway: "**비용 나눔**은 채권자부터 빈곤 가구까지 다르다", narration: "은행 구제와 재협상, 사회지출 삭감의 비용 나눔은 채권자·기업·노동자·빈곤 가구마다 다르다.", mentions: ["비용 나눔"] },
  ],
};

// source
const SHIP = N("ship", "운송비 하락", "세계화", C[0], R[0]);
const PRICEUP = N("up", "가격 호황", "수출가격", C[1], R[0]);
const GROW = N("grow", "성장", "도움이 됨", C[1], R[1], "accent");
const TARIFF = N("tariff", "높은 관세", "개방≠저관세", C[0], R[1]);
const GAP = N("gap", "불평등 증가", "1차 대전 전", C[0], R[2], "warn");

export const SOURCE_SPEC: ShortExplainerSpec = {
  id: "hi-lx-src",
  tag: "NBER 연구",
  question: "호황은 무엇을 남겼나?",
  scenes: [
    { label: "성장", title: "운송비와 가격이 성장을 도왔다", subtitle: "19세기 말 세계화", diagram: { nodes: [SHIP, PRICEUP, GROW], edges: [E("ship", "up"), E("up", "grow")], pulses: [{ from: "up", to: "grow", kind: "payload" }], highlight: ["grow"] }, takeaway: "**가격 호황**은 **성장**을 도왔다", narration: "19세기 말 세계화는 운송비 하락과 수출 가격 호황으로 성장을 도왔다.", mentions: ["운송비 하락", "가격 호황", "성장"] },
    { label: "분배", title: "관세는 높고 불평등은 늘었다", subtitle: "Bértola·Williamson", diagram: { nodes: [SHIP, PRICEUP, GROW, TARIFF, GAP], edges: [E("ship", "up"), E("up", "grow"), E("grow", "gap")], highlight: ["tariff", "gap"] }, takeaway: "**불평등 증가**는 여러 나라에서 나타났다", narration: "그런데도 높은 관세가 이어졌고 여러 나라에서 1차 대전 전까지 불평등 증가가 나타났다.", mentions: ["높은 관세", "불평등 증가"] },
    { label: "한계", title: "지역 평균은 차이를 가린다", subtitle: "나라별 자료로 확인", diagram: { nodes: [SHIP, PRICEUP, GROW, TARIFF, GAP, N("avg", "지역 평균", "인과 단정 금지", C[1], R[2], "muted")], edges: [E("ship", "up"), E("up", "grow"), E("grow", "gap"), E("avg", "gap", { dashed: true, dir: "none" })], highlight: ["avg"] }, takeaway: "**지역 평균**의 상관을 모든 나라에 옮기지 않는다", narration: "지역 평균은 토지제도·수출품·이민·재정의 차이를 가리므로 나라별 자료를 다시 본다.", mentions: ["지역 평균"] },
  ],
};

// limits
const MEX = N("mex", "멕시코", "미국 생산망", C[0], R[0]);
const BRA = N("bra", "브라질", "큰 내수·산업", C[1], R[0]);
const AND = N("and", "안데스", "광물", C[0], R[1]);
const ARG = N("arg", "아르헨티나", "농축산", C[1], R[1]);
const CAR = N("car", "카리브해", "관광·금융", C[0], R[2]);
const ASK = N("ask", "누가 냈나", "자산·세금·통화", C[1], R[2], "accent");

export const LIMITS_SPEC: ShortExplainerSpec = {
  id: "hi-lx-lim",
  tag: "서로 다른 장부",
  question: "한 문장이 될까?",
  scenes: [
    { label: "북·남", title: "외화를 버는 방법이 다르다", subtitle: "생산망·내수·광물", diagram: { nodes: [MEX, BRA, AND], highlight: ["mex", "bra", "and"] }, takeaway: "**멕시코**·**브라질**·**안데스**는 장부가 다르다", narration: "멕시코는 미국 생산망에, 브라질은 큰 내수와 산업에, 안데스는 광물에 기댄다.", mentions: ["멕시코", "브라질", "안데스"] },
    { label: "농축산", title: "농축산의 장부도 따로다", subtitle: "가격 충격도 다르다", diagram: { nodes: [MEX, BRA, AND, ARG], highlight: ["arg"] }, takeaway: "**안데스**와 **아르헨티나**는 다른 상품이다", narration: "안데스의 광물과 달리 아르헨티나는 농축산으로 외화를 번다.", mentions: ["안데스", "아르헨티나"] },
    { label: "질문", title: "누가 충격을 냈는지 묻는다", subtitle: "정책 이름 대신", diagram: { nodes: [MEX, BRA, AND, ARG, CAR, ASK], edges: [E("car", "ask", { dir: "none" })], highlight: ["car", "ask"] }, takeaway: "**누가 냈나**를 나라마다 따라간다", narration: "카리브해는 관광과 금융이다. 어느 곳이든 누가 냈나를 자산·세금·통화에서 따라간다.", mentions: ["카리브해", "누가 냈나"] },
  ],
};
