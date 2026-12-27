import type { ShortEdge, ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 흐름 그림. case·mechanism·source 절은 기존 Viz가 절 첫 그림을 맡는다. 100·108·114는 설명용 가정이다. */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const link = (from: string, to: string): ShortEdge => ({ from, to });
const tie = (from: string, to: string): ShortEdge => ({ from, to, dir: "none", dashed: true });

type Text = readonly [label: string, title: string, subtitle: string, takeaway: string, narration: string, mentions: readonly string[]];
/** 맨 위 "기록 한 줄" 아래에 장면마다 [왼쪽 칸, 오른쪽 칸] 한 줄을 더한다. */
function rows(
  subject: string,
  pairs: readonly (readonly [ShortNode, ShortNode, ShortEdge])[],
  texts: readonly Text[],
): ShortScene[] {
  return texts.map(([label, title, subtitle, takeaway, narration, mentions], i) => {
    const shown = pairs.slice(0, i + 1);
    return {
      label,
      title,
      subtitle,
      diagram: {
        nodes: [N("record", "기록 한 줄", subject, 0, 0, "accent"), ...shown.flatMap(([a, b]) => [a, b])],
        edges: [link("record", pairs[0][0].id), ...shown.map(([, , edge]) => edge)],
        highlight: [pairs[i][0].id, pairs[i][1].id],
      },
      takeaway,
      narration,
      mentions,
    };
  });
}

export const OVERVIEW_SPEC: ShortExplainerSpec = {
  id: "hi-infl-over",
  tag: "가구 장부",
  question: "누가 더 힘들까?",
  scenes: rows(
    "한 가구",
    [
      [N("wage", "월급 지수", "100 → 108", 0, 1, "accent"), N("basket", "장바구니", "100 → 114", 1, 1, "warn"), tie("wage", "basket")],
      [N("slow", "늦은 쪽", "임금·예금", 0, 2), N("fast", "빠른 쪽", "가격·자산", 1, 2, "store"), tie("slow", "fast")],
      [N("tight", "중앙은행", "긴축", 0, 3), N("cost", "다른 비용", "대출·고용·자산", 1, 3, "warn"), link("tight", "cost")],
    ],
    [
      ["격차", "장바구니가 월급보다 더 올랐다", "(가정) 기준연도 100", "**장바구니**가 **월급 지수**보다 더 올랐다", "(가정) 월급 지수는 108인데 장바구니는 114다. 살 수 있는 양은 기준의 약 94.7%다.", ["월급 지수", "장바구니"]],
      ["속도", "가격은 같은 속도로 오르지 않는다", "누가 먼저 따라가나", "**늦은 쪽**과 **빠른 쪽**의 결과가 갈린다", "임금·예금이 늦은 쪽과, 가격을 빨리 바꾸거나 금리연동 자산을 가진 빠른 쪽은 결과가 다르다.", ["늦은 쪽", "빠른 쪽"]],
      ["긴축", "긴축에도 비용이 따른다", "물가를 낮추는 쪽", "**중앙은행**의 긴축은 **다른 비용**을 낳는다", "중앙은행의 긴축은 대출·고용·자산가격에 서로 다른 비용을 준다.", ["중앙은행", "다른 비용"]],
    ],
  ),
};

export const LINKS_SPEC: ShortExplainerSpec = {
  id: "hi-infl-link",
  tag: "원인과 통로",
  question: "물가는 왜 오를까?",
  scenes: rows(
    "물가 상승",
    [
      [N("oil", "공급 감소", "석유·식량", 0, 1, "accent"), N("output", "생산비↑", "산출 감소 가능", 1, 1, "warn"), link("oil", "output")],
      [N("spend", "지출·신용", "능력보다 빨리", 0, 2), N("push", "가격 압력", "전반적 상승", 1, 2, "warn"), link("spend", "push")],
      [N("expect", "예상 물가", "계약에 미리", 0, 3), N("share", "실질 몫", "채무·채권", 1, 3, "store"), link("expect", "share")],
    ],
    [
      ["공급", "석유와 식량이 줄면", "첫째 원인", "**공급 감소**는 **생산비↑**로 이어질 수 있다", "석유·식량의 공급 감소는 생산비↑와 산출 감소를 함께 부를 수 있다.", ["공급 감소", "생산비↑"]],
      ["수요", "지출이 생산 능력을 앞서면", "둘째 원인", "**지출·신용**이 오래 빠르면 **가격 압력**이 생긴다", "지출·신용이 생산 능력보다 오래 빠르게 늘면 가격 압력이 생긴다.", ["지출·신용", "가격 압력"]],
      ["계약", "예상은 계약 속으로 들어간다", "기대와 금융계약", "**예상 물가**가 빗나가면 **실질 몫**이 바뀐다", "예상 물가는 임금·가격·금리 계약에 미리 들어간다. 예상 못 한 물가는 채무자와 채권자의 실질 몫을 바꾼다.", ["예상 물가", "실질 몫"]],
    ],
  ),
};

export const PICTURE_SPEC: ShortExplainerSpec = {
  id: "hi-infl-pic",
  tag: "자금 경로",
  question: "1970년대 뒤는?",
  scenes: rows(
    "1970년대",
    [
      [N("gold", "금 교환 중단", "1971년", 0, 1, "accent"), N("oil", "석유 충격", "73~74·79~81", 1, 1, "warn"), tie("gold", "oil")],
      [N("stag", "스태그플레이션", "물가·실업 높음", 0, 2, "warn"), N("belief", "흔들린 믿음", "안정된 교환", 1, 2), link("stag", "belief")],
      [N("tight", "1979년 뒤", "강한 긴축", 0, 3), N("market", "시장금융", "담보를 거침", 1, 3, "store"), tie("tight", "market")],
    ],
    [
      ["겹침", "달러 질서와 석유가 함께 흔들린다", "1960년대 중반부터 오른 물가", "**금 교환 중단**과 **석유 충격**이 겹쳤다", "1971년 금 교환 중단 뒤로 1973~74년과 1979~81년의 석유 충격이 겹쳤다.", ["금 교환 중단", "석유 충격"]],
      ["동시", "물가와 실업이 함께 높다", "기존 생각의 위기", "**스태그플레이션**이 **흔들린 믿음**을 남겼다", "스태그플레이션은 안정된 물가·실업 교환관계라는 생각에 흔들린 믿음을 남겼다.", ["스태그플레이션", "흔들린 믿음"]],
      ["이후", "긴축 뒤 은행 밖의 길이 넓어진다", "자본 이동과 증권화", "**1979년 뒤** 긴축, 이후 **시장금융** 확대", "1979년 뒤 긴축은 물가를 낮추며 고용 비용을 남겼고, 이후 채권·증권화 같은 시장금융이 넓어졌다.", ["1979년 뒤", "시장금융"]],
    ],
  ),
};

export const NEED_SPEC: ShortExplainerSpec = {
  id: "hi-infl-need",
  tag: "분배",
  question: "누가 비용을 냈나?",
  scenes: rows(
    "긴축 뒤",
    [
      [N("tight", "긴축", "수요·기대 낮춤", 0, 1, "accent"), N("first", "앞선 부담", "이자·실업", 1, 1, "warn"), link("tight", "first")],
      [N("gain", "장기 편익", "신뢰 회복", 0, 2, "store"), N("home", "당시 가구", "잃은 일자리", 1, 2, "warn"), tie("gain", "home")],
      [N("market", "시장금융", "위험을 나눔", 0, 3), N("run", "급매 위험", "은행 밖에서도", 1, 3, "warn"), tie("market", "run")],
    ],
    [
      ["순서", "이자와 실업이 먼저 올 수 있다", "변동금리 대출", "**긴축**에는 **앞선 부담**이 따를 수 있다", "긴축은 수요와 기대를 낮추지만, 이자·실업이라는 앞선 부담이 생길 수 있다.", ["긴축", "앞선 부담"]],
      ["시점", "편익과 비용은 때가 다르다", "따로 적는다", "**장기 편익**과 **당시 가구**의 비용을 나눈다", "신뢰를 되찾는 장기 편익과, 당시 가구가 일자리를 잃은 비용은 시점이 다르다.", ["장기 편익", "당시 가구"]],
      ["위험", "나눈 위험이 다시 몰릴 수 있다", "담보·환매·단기자금", "**시장금융**에도 **급매 위험**이 있다", "시장금융은 위험을 나누지만 담보 하락과 환매, 단기자금 인출이 겹치면 급매 위험이 생긴다.", ["시장금융", "급매 위험"]],
    ],
  ),
};

export const NAMES_SPEC: ShortExplainerSpec = {
  id: "hi-infl-name",
  tag: "세 이름",
  question: "무엇이라 부를까?",
  scenes: rows(
    "세 변화",
    [
      [N("expect", "기대의 반영", "계약에 미리", 0, 1, "accent"), N("persist", "물가 지속성", "영향을 줌", 1, 1), link("expect", "persist")],
      [N("real", "실물 비용", "긴축의 손실", 0, 2, "warn"), N("loss", "생산·고용", "주택·상환", 1, 2), link("real", "loss")],
      [N("fin", "시장금융화", "경로의 변화", 0, 3, "store"), N("way", "채권·펀드", "더 많이 거침", 1, 3), link("fin", "way")],
    ],
    [
      ["기대", "예상이 계약에 들어간다", "첫째 이름", "**기대의 반영**은 **물가 지속성**에 닿는다", "기대의 반영은 예상 상승을 임금·가격·금리에 넣어 물가 지속성에 영향을 주는 과정이다.", ["기대의 반영", "물가 지속성"]],
      ["비용", "물가를 낮추는 동안의 손실", "둘째 이름", "**실물 비용**은 **생산·고용**에 생긴다", "긴축의 실물 비용은 생산·고용, 주택투자와 채무 상환에 생기는 손실이다.", ["실물 비용", "생산·고용"]],
      ["경로", "돈이 거치는 길이 달라진다", "셋째 이름", "**시장금융화**는 **채권·펀드**를 더 거친다", "시장금융화는 조달과 저축이 채권·펀드·파생상품을 더 많이 거치는 변화다.", ["시장금융화", "채권·펀드"]],
    ],
  ),
};

export const COMPARE_SPEC: ShortExplainerSpec = {
  id: "hi-infl-comp",
  tag: "BIS 자료",
  question: "돈의 길은 어떻게?",
  scenes: rows(
    "국제 금융",
    [
      [N("strict", "전후 체제", "강한 규제", 0, 1), N("open", "통합 체제", "시장 중심", 1, 1, "accent"), link("strict", "open")],
      [N("free", "자유화", "혁신·규제 차이", 0, 2), N("cross", "해외 차입", "파생상품", 1, 2), link("free", "cross")],
      [N("nonbank", "비은행 차입", "채권시장", 0, 3, "store"), N("risk", "새 연결 위험", "유동성·환헤지", 1, 3, "warn"), link("nonbank", "risk")],
    ],
    [
      ["전환", "규제 체제에서 시장 체제로", "BIS의 설명", "**전후 체제**에서 **통합 체제**로 옮겨 갔다", "전후 체제의 강한 규제에서 시장 중심의 통합 체제로 옮겨 가며 국제 은행 청구권이 성장했다.", ["전후 체제", "통합 체제"]],
      ["확대", "차입과 파생상품이 늘었다", "무엇이 밀었나", "**자유화**가 **해외 차입**을 늘렸다", "규제 차이와 혁신, 자유화가 해외 차입·대출과 파생상품 사용을 늘렸다.", ["자유화", "해외 차입"]],
      ["최근", "채권시장에서 구하는 몫이 커졌다", "비은행의 역할", "**비은행 차입**은 **새 연결 위험**도 만든다", "비은행 차입은 채권시장에서 더 늘었다. 자금원은 넓어지고 새 연결 위험도 생긴다.", ["비은행 차입", "새 연결 위험"]],
    ],
  ),
};

export const LIMITS_SPEC: ShortExplainerSpec = {
  id: "hi-infl-lim",
  tag: "한계",
  question: "다른 나라도 같았나?",
  scenes: rows(
    "세계의 사례",
    [
      [N("oil", "석유 수입국", "수출국과 다름", 0, 1, "accent"), N("rate", "환율·노동", "흡수 방식 차이", 1, 1), tie("oil", "rate")],
      [N("debt", "외화부채", "중앙은행 신뢰", 0, 2), N("power", "긴축 능력", "나라마다 다름", 1, 2, "warn"), link("debt", "power")],
      [N("name", "기관 이름", "이름만으론 부족", 0, 3), N("flow", "실제 경로", "자금·담보·손실", 1, 3, "store"), tie("name", "flow")],
    ],
    [
      ["충격", "같은 충격도 다르게 흡수한다", "나라의 조건", "**석유 수입국**과 **환율·노동** 조건이 다르다", "석유 수입국인지, 환율·노동 조건이 어떤지에 따라 충격을 다르게 흡수했다.", ["석유 수입국", "환율·노동"]],
      ["여력", "긴축할 수 있는 힘도 달랐다", "빚과 신뢰", "**외화부채**에 따라 **긴축 능력**이 달랐다", "외화부채와 중앙은행 신뢰에 따라 긴축 능력이 달랐다.", ["외화부채", "긴축 능력"]],
      ["은행", "이름보다 돈이 지나는 길을 본다", "은행이 줄었다는 뜻은 아니다", "**기관 이름**보다 **실제 경로**를 본다", "은행은 채권 인수와 파생상품을 이어 주기도 한다. 기관 이름보다 실제 경로를 본다.", ["기관 이름", "실제 경로"]],
    ],
  ),
};
