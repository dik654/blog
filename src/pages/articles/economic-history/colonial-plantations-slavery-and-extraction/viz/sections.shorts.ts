import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 흐름 그림. black-box·case·mechanism·source 절은 기존 그림이 절 첫 그림을 맡는다. */
const n = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2, tone: ShortNode["tone"] = "base"): ShortNode => ({
  id, label, role, x: col === 0 ? 2 : 158, y: [2, 76, 150][row], tone,
});

const export_ = n("a", "수출 증가", "설탕·면화", 0, 0, "store");
const port = n("b", "항구와 제국", "장부·세수", 0, 1, "accent");
const land = n("c", "빼앗은 땅", "강제 노동", 1, 0, "warn");
const living = n("d", "주민의 번영", "따로 확인", 1, 1, "warn");

export const OVERVIEW_SPEC: ShortExplainerSpec = {
  id: "hi-col-over",
  tag: "수출과 생활",
  question: "수출이 늘면 잘살까?",
  scenes: [
    {
      label: "장부",
      title: "수출이 늘면 장부는 커진다",
      subtitle: "설탕과 면화",
      diagram: { nodes: [export_, port], edges: [{ from: "a", to: "b" }], highlight: ["b"] },
      takeaway: "**수출 증가**는 **항구와 제국**의 수입을 늘린다",
      narration: "수출 증가에 따라 항구와 제국의 장부와 세수가 불어난다.",
      mentions: ["수출 증가", "항구와 제국"],
    },
    {
      label: "조건",
      title: "어떻게 만든 상품인가",
      subtitle: "생산의 조건",
      diagram: { nodes: [export_, port, land], edges: [{ from: "a", to: "b" }, { from: "c", to: "a" }], highlight: ["c"] },
      takeaway: "**빼앗은 땅**과 강제 노동이 상품을 만들 수 있다",
      narration: "생산지가 빼앗은 땅이고 일하는 사람이 소유물로 취급될 수 있다.",
      mentions: ["빼앗은 땅"],
    },
    {
      label: "번영",
      title: "번영은 따로 물어야 한다",
      subtitle: "장부와 사람",
      diagram: { nodes: [export_, port, land, living], edges: [{ from: "a", to: "b" }, { from: "c", to: "a" }, { from: "b", to: "d", dashed: true, dir: "none" }], highlight: ["d"] },
      takeaway: "높은 수출액이 **주민의 번영**을 뜻하지는 않는다",
      narration: "빼앗은 땅에서 나온 수출액은 아무리 높아도 주민의 번영을 뜻하지 않는다.",
      mentions: ["빼앗은 땅", "주민의 번영"],
    },
  ],
};

const books = n("a", "회계 장부", "약속한 지급", 0, 0, "accent");
const pay = n("f", "지급 약속", "주기로 한 돈", 0, 1);
const law = n("b", "법", "사람을 재산", 1, 0, "warn");
const loss = n("c", "권리 손실", "빚에 안 적힘", 1, 1, "warn");
const force = n("d", "강제 수단", "몰수·인두세", 0, 2);
const price = n("e", "시장 가격", "함께 작동", 1, 2, "store");

export const PICTURE_SPEC: ShortExplainerSpec = {
  id: "hi-col-pic",
  tag: "가격과 강제",
  question: "가격이 있으면 자발적일까?",
  scenes: [
    {
      label: "기록",
      title: "장부는 약속한 지급을 적는다",
      subtitle: "회계의 범위",
      diagram: { nodes: [books, pay], edges: [{ from: "a", to: "f" }], highlight: ["a", "f"] },
      takeaway: "**회계 장부**는 약속된 지급을 잘 적는다",
      narration: "회계 장부는 지급 약속, 곧 주기로 한 돈을 잘 기록한다.",
      mentions: ["회계 장부", "지급 약속"],
    },
    {
      label: "권리",
      title: "법이 인정하지 않으면 빠진다",
      subtitle: "인정된 권리",
      diagram: { nodes: [books, pay, law, loss], edges: [{ from: "a", to: "f" }, { from: "b", to: "c" }], highlight: ["b", "c"] },
      takeaway: "**권리 손실**은 소유주의 빚으로 적히지 않는다",
      narration: "법이 사람을 재산으로 다루면 그 사람의 권리 손실은 회계 장부에 빚으로 남지 않는다.",
      mentions: ["법", "권리 손실", "회계 장부"],
    },
    {
      label: "가격",
      title: "가격과 강제는 함께 간다",
      subtitle: "한 생산 체제",
      diagram: { nodes: [books, pay, law, loss, force, price], edges: [{ from: "a", to: "f" }, { from: "b", to: "c" }, { from: "d", to: "e", dir: "none" }], highlight: ["d", "e"] },
      takeaway: "**시장 가격**은 자발적 거래의 증거가 아니다",
      narration: "토지 몰수·인두세 같은 강제 수단과 시장 가격은 한 생산 체제 안에서 함께 작동한다.",
      mentions: ["강제 수단", "시장 가격"],
    },
  ],
};

const leave = n("a", "떠날 자유", "임금 흥정", 0, 0, "store");
const block = n("b", "자유 차단", "폭력 위협", 0, 1, "warn");
const wage = n("c", "장부 임금", "낮아짐", 1, 1);
const rest = n("d", "소유주 잔여", "커짐", 1, 0, "accent");
const rule = n("e", "독점과 관세", "판매처·가격", 0, 2);
const risk = n("f", "금융·보험", "위험을 나눔", 1, 2);

export const NEED_SPEC: ShortExplainerSpec = {
  id: "hi-col-need",
  tag: "강제력",
  question: "강제력은 왜 필요했나?",
  scenes: [
    {
      label: "자유",
      title: "떠날 수 있으면 비용이 오른다",
      subtitle: "흥정할 수 있을 때",
      diagram: { nodes: [leave, block], edges: [{ from: "a", to: "b", dir: "none" }], highlight: ["a", "b"] },
      takeaway: "**떠날 자유**가 있으면 비용과 안전 조건이 오른다",
      narration: "떠날 자유가 있으면 소유주는 더 높은 비용과 안전 조건을 떠안는다. 자유 차단은 이 조건을 없앤다.",
      mentions: ["떠날 자유", "자유 차단"],
    },
    {
      label: "차단",
      title: "자유를 막으면 잔여가 커진다",
      subtitle: "비용표가 바뀜",
      diagram: { nodes: [leave, block, wage, rest], edges: [{ from: "a", to: "b", dir: "none" }, { from: "b", to: "c" }, { from: "c", to: "d" }], highlight: ["c", "d"] },
      takeaway: "**자유 차단**이 **소유주 잔여**를 키운다",
      narration: "자유 차단은 장부 임금을 낮추고 소유주 잔여를 키운다.",
      mentions: ["자유 차단", "장부 임금", "소유주 잔여"],
    },
    {
      label: "판로",
      title: "팔 곳과 값도 정해졌다",
      subtitle: "무역과 금융",
      diagram: { nodes: [leave, block, wage, rest, rule, risk], edges: [{ from: "a", to: "b", dir: "none" }, { from: "b", to: "c" }, { from: "c", to: "d" }], highlight: ["e", "f"] },
      takeaway: "**금융·보험**은 노예를 계약 당사자로 두지 않았다",
      narration: "독점과 관세가 판매처와 가격을 정하고, 금융·보험은 위험을 나누되 노예로 만든 사람은 당사자로 두지 않았다.",
      mentions: ["독점과 관세", "금융·보험"],
    },
  ],
};

const farm = n("a", "플랜테이션", "생산 조직", 0, 0, "store");
const slave = n("b", "노예제", "법적 지위", 0, 1, "warn");
const take = n("c", "식민 수탈", "가치 이전", 1, 1, "accent");
const net = n("d", "세계 상품망", "연결망", 1, 0, "accent");

export const NAMES_SPEC: ShortExplainerSpec = {
  id: "hi-col-name",
  tag: "네 이름",
  question: "네 이름은 뭐가 다를까?",
  scenes: [
    {
      label: "조직·지위",
      title: "농업 조직과 법적 지위는 다르다",
      subtitle: "두 이름",
      diagram: { nodes: [farm, slave], highlight: ["a", "b"] },
      takeaway: "**노예제**는 낮은 임금 일반과 다르다",
      narration: "플랜테이션은 수출용 작물을 대규모로 기르는 생산 조직이고, 노예제는 사람을 남의 재산으로 삼는 법적 지위다.",
      mentions: ["플랜테이션", "노예제", "생산 조직", "법적 지위"],
    },
    {
      label: "이전",
      title: "수탈은 가치를 옮긴다",
      subtitle: "가치 이전",
      diagram: { nodes: [farm, slave, take], edges: [{ from: "b", to: "c", dir: "none" }], highlight: ["c"] },
      takeaway: "**식민 수탈**은 정치 지배를 타고 이익을 옮긴다",
      narration: "식민 수탈은 토지·노동·세금·교역의 이익을 지배 중심으로 옮기는 가치 이전이다.",
      mentions: ["식민 수탈", "가치 이전"],
    },
    {
      label: "연결",
      title: "상품망은 여러 지역을 잇는다",
      subtitle: "연결망",
      diagram: { nodes: [farm, slave, take, net], edges: [{ from: "b", to: "c", dir: "none" }, { from: "a", to: "d", dir: "none" }], highlight: ["d"] },
      takeaway: "**세계 상품망**이 있다고 몫이 고르게 나뉘지는 않는다",
      narration: "세계 상품망은 원료부터 판매까지 잇는 연결망이다.",
      mentions: ["세계 상품망", "연결망"],
    },
  ],
};

const raid = n("a", "습격 노출", "노예 무역", 0, 0, "warn");
const trust = n("b", "낮은 신뢰", "Nunn 등", 0, 1, "accent");
const boom = n("c", "상품 호황", "19세기", 1, 0, "store");
const special = n("d", "상품 특화", "Frankema 등", 1, 1, "accent");
const other = n("e", "다른 요인", "전쟁·정책", 0, 2);

export const COMPARISON_SPEC: ShortExplainerSpec = {
  id: "hi-col-cmp",
  tag: "긴 흔적",
  question: "과거는 운명일까?",
  scenes: [
    {
      label: "신뢰",
      title: "노예 무역과 신뢰의 관계",
      subtitle: "개인 조사와 역사 자료",
      diagram: { nodes: [raid, trust], edges: [{ from: "a", to: "b", dashed: true }], highlight: ["a", "b"] },
      takeaway: "**습격 노출**과 **낮은 신뢰**의 관계를 분석한다",
      narration: "Nunn 등은 노예 습격 노출과 오늘의 낮은 신뢰 사이 관계를 분석한다.",
      mentions: ["Nunn", "습격 노출", "낮은 신뢰"],
    },
    {
      label: "특화",
      title: "수출 확대 뒤에 특화가 깊어졌다",
      subtitle: "아프리카 상품 교역",
      diagram: { nodes: [raid, trust, boom, special], edges: [{ from: "a", to: "b", dashed: true }, { from: "c", to: "d" }], highlight: ["c", "d"] },
      takeaway: "**상품 호황**과 **상품 특화**는 함께 볼 수 있다",
      narration: "Frankema 등은 상품 호황이 쟁탈의 조건을 바꾸고 식민 통치 뒤 상품 특화가 깊어졌다고 분석한다.",
      mentions: ["Frankema", "상품 호황", "상품 특화"],
    },
    {
      label: "주의",
      title: "다른 요인도 함께 섞인다",
      subtitle: "읽는 법",
      diagram: { nodes: [raid, trust, boom, special, other], edges: [{ from: "a", to: "b", dashed: true }, { from: "c", to: "d" }], highlight: ["e"] },
      takeaway: "**다른 요인**이 있으니 운명으로 읽지 않는다",
      narration: "식민 통치·국경·전쟁·정책 같은 다른 요인도 긴 시간의 결과에 섞인다.",
      mentions: ["다른 요인"],
    },
  ],
};

const model = n("a", "대서양 모형", "다 설명 못 함", 0, 0, "warn");
const far = n("f", "다른 제도", "인도양·아시아", 0, 1);
const owned = n("b", "노예제", "영국 1833", 1, 0, "warn");
const comp = n("c", "소유주 보상", "2천만 파운드", 1, 1, "accent");
const term = n("d", "기간 계약", "인도 1883", 0, 2, "store");
const unknown = n("e", "미확인", "조건·이탈", 1, 2);

export const LIMITS_SPEC: ShortExplainerSpec = {
  id: "hi-col-lim",
  tag: "적용 범위",
  question: "어디까지 같을까?",
  scenes: [
    {
      label: "범위",
      title: "제국마다 법과 상품이 다르다",
      subtitle: "한 도식의 한계",
      diagram: { nodes: [model, far], edges: [{ from: "a", to: "f", dashed: true, dir: "none" }], highlight: ["a", "f"] },
      takeaway: "**대서양 모형** 하나로 모두를 설명할 수 없다",
      narration: "대서양 모형을 인도양과 아시아 같은 다른 제도에 그대로 씌우지 않는다.",
      mentions: ["대서양 모형", "다른 제도"],
    },
    {
      label: "보상",
      title: "사람의 권리가 보상 대상이었다",
      subtitle: "폐지법의 재원",
      diagram: { nodes: [model, far, owned, comp], edges: [{ from: "b", to: "c" }], highlight: ["b", "c"] },
      takeaway: "**노예제** 폐지의 **소유주 보상**은 2천만 파운드였다",
      narration: "영국의 노예제 폐지법은 소유주 보상의 재원을 2천만 파운드로 정했다.",
      mentions: ["노예제", "소유주 보상", "2천만 파운드"],
    },
    {
      label: "계약",
      title: "기간 계약은 소유와 다르다",
      subtitle: "1883년 이민법",
      diagram: { nodes: [model, far, owned, comp, term, unknown], edges: [{ from: "b", to: "c" }], highlight: ["d", "e"] },
      takeaway: "**기간 계약**의 이탈 처리는 **미확인**이다",
      narration: "기간 계약에는 기간과 귀환 조항이 있었지만, 조건을 누가 정했고 이탈을 어떻게 다뤘는지는 미확인이다.",
      mentions: ["기간 계약", "미확인"],
    },
  ],
};
