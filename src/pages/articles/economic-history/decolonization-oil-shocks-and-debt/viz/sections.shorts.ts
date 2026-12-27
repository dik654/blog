import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 흐름 그림. black-box·case·need·mechanism·source 절은 기존 그림이 절 첫 그림을 맡는다. */
type Box = readonly [id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2, tone?: ShortNode["tone"]];

/** 앞 장면의 상자를 그대로 두고 count개까지만 그린다. 선은 양끝이 모두 있을 때만 긋는다. */
function grow(boxes: readonly Box[], edges: readonly (readonly [string, string])[]) {
  return (count: number, highlight: readonly string[]): ShortDiagram => {
    const nodes: ShortNode[] = boxes.slice(0, count).map(([id, label, role, col, row, tone]) => ({ id, label, role, x: C[col], y: R[row], tone: tone ?? "base" }));
    const has = new Set(nodes.map((node) => node.id));
    return { nodes, edges: edges.filter(([from, to]) => has.has(from) && has.has(to)).map(([from, to]) => ({ from, to })), highlight };
  };
}

const over = grow(
  [
    ["flag", "정치적 독립", "국기를 바꾼 날", 0, 0, "accent"],
    ["gov", "새 정부", "법·예산 결정", 1, 1],
    ["goods", "한두 품목", "커피·구리", 1, 0],
    ["buy", "외화 수입품", "기계·석유·약", 1, 2],
    ["terms", "세계 조건", "가격과 대출", 0, 2, "warn"],
  ],
  [["flag", "gov"], ["terms", "buy"]],
);

export const OVERVIEW_SPEC: ShortExplainerSpec = {
  id: "hi-do-over",
  tag: "독립 뒤",
  question: "독립하면 선택이 자유로울까?",
  scenes: [
    { label: "권한", title: "법과 예산을 스스로 정하게 된다", subtitle: "정치의 시간표", diagram: over(2, ["flag", "gov"]), takeaway: "**정치적 독립**은 결정 권한을 바꾼다", narration: "정치적 독립으로 새 정부에 법과 예산을 스스로 정할 권한이 생긴다.", mentions: ["정치적 독립", "새 정부"] },
    { label: "구조", title: "벌이는 한두 품목, 살 것은 외화로", subtitle: "생산의 시간표", diagram: over(4, ["goods", "buy"]), takeaway: "**한두 품목**을 팔아 **외화 수입품**을 산다", narration: "수출은 커피·구리 같은 한두 품목에 몰려 있고, 기계와 석유는 외화 수입품이다.", mentions: ["한두 품목", "외화 수입품"] },
    { label: "조건", title: "세계 가격과 대출 조건이 폭을 좁힌다", subtitle: "선택의 비용", diagram: over(5, ["terms"]), takeaway: "**세계 조건**이 새 정부의 선택을 좁힌다", narration: "가격과 대출이라는 세계 조건은 새 정부의 선택을 계속 좁힌다.", mentions: ["세계 조건"] },
  ],
};

const pic = grow(
  [
    ["right", "정할 권한", "세금·보호·산업", 0, 0, "accent"],
    ["gov", "독립 정부", "스스로 고른다", 0, 1],
    ["means", "자원 조건", "유가·수출가·대출", 1, 1, "warn"],
    ["pick", "실제 선택", "비용이 붙는다", 0, 2, "store"],
  ],
  [["right", "gov"], ["gov", "pick"], ["means", "pick"]],
);

export const PICTURE_SPEC: ShortExplainerSpec = {
  id: "hi-do-pic",
  tag: "두 축",
  question: "권한과 지급 능력은 같을까?",
  scenes: [
    { label: "권한", title: "무엇을 할지 고르는 권한", subtitle: "첫째 축", diagram: pic(2, ["right", "gov"]), takeaway: "**정할 권한**은 독립으로 달라진다", narration: "누구에게 세금을 걷고 무엇을 보호할지 정할 권한이 독립 정부에 생긴다.", mentions: ["정할 권한", "독립 정부"] },
    { label: "조건", title: "고를 수 있게 해 주는 자원", subtitle: "둘째 축", diagram: pic(3, ["means"]), takeaway: "**자원 조건**은 혼자 정할 수 없다", narration: "유가와 수출 가격, 대출 계약 같은 자원 조건은 혼자 정하지 못한다.", mentions: ["자원 조건"] },
    { label: "선택", title: "두 축이 만나 실제 선택이 된다", subtitle: "함께 보기", diagram: pic(4, ["pick"]), takeaway: "**실제 선택**에는 두 축이 모두 들어 있다", narration: "실제 선택은 권한과 자원을 함께 봐야 하며, 제약이 있다고 독립의 의미가 사라지지는 않는다.", mentions: ["실제 선택"] },
  ],
};

const names = grow(
  [
    ["old", "식민 지배", "끝낸다", 0, 0, "muted"],
    ["free", "탈식민", "자결과 국가", 1, 1, "accent"],
    ["ratio", "교역조건", "수출가/수입가", 1, 0],
    ["loop", "재순환", "달러가 대출로", 0, 2],
    ["debt", "외채", "미래 외화 지급", 1, 2, "warn"],
  ],
  [["old", "free"], ["loop", "debt"]],
);

export const NAMES_SPEC: ShortExplainerSpec = {
  id: "hi-do-names",
  tag: "네 이름",
  question: "네 이름은 무엇을 가를까?",
  scenes: [
    { label: "탈식민", title: "지배를 끝내고 국가를 세운다", subtitle: "정치 변화", diagram: names(2, ["free"]), takeaway: "**탈식민**은 정치 권한의 변화다", narration: "탈식민은 식민 지배를 끝내고 자결과 국가를 세우는 과정이며, 경제 구조가 한꺼번에 사라진다는 뜻은 아니다.", mentions: ["탈식민", "식민 지배"] },
    { label: "교역조건", title: "같은 수출로 살 수 있는 양", subtitle: "가격 비율", diagram: names(3, ["ratio"]), takeaway: "**교역조건**은 가격의 비율이다", narration: "교역조건은 수출가를 수입가와 견준 비율이며, 물량과 국내 분배는 혼자 보여 주지 않는다.", mentions: ["교역조건"] },
    { label: "재순환", title: "산유국 달러가 다시 대출로", subtitle: "페트로달러", diagram: names(4, ["loop"]), takeaway: "**재순환**은 달러의 이동 경로다", narration: "페트로달러 재순환은 산유국의 늘어난 달러가 은행 예금과 다른 나라 대출로 흐르는 과정이다.", mentions: ["재순환"] },
    { label: "외채", title: "나중에 낼 외화의 약속", subtitle: "미래 의무", diagram: names(5, ["debt"]), takeaway: "**외채**는 미래 외화 지급의 약속이다", narration: "외채는 국외 채권자에게 미래 외화 지급을 약속한 빚이며, 있다는 것만으로 위기는 아니다.", mentions: ["외채"] },
  ],
};

const cmp = grow(
  [
    ["shock", "석유 충격", "1974년 첫 충격", 0, 0, "accent"],
    ["sell", "산유국", "흑자, 투자 차이", 1, 1],
    ["buy", "비산유국", "수입비 부담", 1, 2],
    ["offset", "다른 원자재", "함께 오르면 상쇄", 0, 2],
    ["policy", "국내 정책", "제조업·대출 노출", 0, 1, "store"],
  ],
  [["shock", "sell"], ["offset", "buy"]],
);

export const COMPARISON_SPEC: ShortExplainerSpec = {
  id: "hi-do-cmp",
  tag: "비교",
  question: "같은 충격, 같은 결과였을까?",
  scenes: [
    { label: "산유", title: "가격 상승이 흑자가 된 쪽", subtitle: "1974년", diagram: cmp(2, ["sell"]), takeaway: "**산유국**도 투자 결과는 서로 달랐다", narration: "석유 충격으로 산유국은 큰 흑자를 얻었지만 투자 결과는 인구와 제도에 따라 달랐다.", mentions: ["석유 충격", "산유국"] },
    { label: "비산유", title: "수입비를 진 쪽과 상쇄한 쪽", subtitle: "가격의 조합", diagram: cmp(4, ["buy", "offset"]), takeaway: "**다른 원자재**가 오른 나라는 일부 상쇄했다", narration: "비산유국은 수입비를 졌고, 다른 원자재 가격이 함께 오른 나라는 충격 일부를 상쇄했다.", mentions: ["비산유국", "다른 원자재"] },
    { label: "정책", title: "정책과 노출도 결과를 갈랐다", subtitle: "지역별 선택", diagram: cmp(5, ["policy"]), takeaway: "**국내 정책**과 대출 노출도 함께 본다", narration: "국내 정책의 예로, 동아시아 일부는 제조업 수출을 토지·교육 정책과 결합했고 라틴아메리카 여러 나라는 대출 노출이 컸다.", mentions: ["국내 정책", "제조업"] },
  ],
};

const lim = grow(
  [
    ["home", "국내 선택", "사업·부패·환율", 0, 0],
    ["abroad", "외부 조건", "유가·금리·대출", 1, 1],
    ["debt", "외채 130", "숫자만으론 부족", 0, 2, "warn"],
    ["check", "함께 볼 것", "만기·통화·수익", 1, 2, "store"],
  ],
  [["home", "debt"], ["abroad", "debt"], ["debt", "check"]],
);

export const LIMITS_SPEC: ShortExplainerSpec = {
  id: "hi-do-lim",
  tag: "한계",
  question: "빚의 크기만 보면 될까?",
  scenes: [
    { label: "양쪽", title: "안의 선택과 밖의 조건", subtitle: "원인 나누기", diagram: lim(2, ["home", "abroad"]), takeaway: "**국내 선택**도 **외부 조건**도 영향을 줬다", narration: "부실 사업과 부패 같은 국내 선택도, 유가와 선진국 금리 같은 외부 조건도 결과를 바꿨다.", mentions: ["국내 선택", "외부 조건"] },
    { label: "크기", title: "130이라는 수만으로는 모른다", subtitle: "지속 가능성", diagram: lim(3, ["debt"]), takeaway: "**외채 130**만으로는 판정할 수 없다", narration: "외채 130이라는 숫자만으로는 지속 가능한지 가릴 수 없다.", mentions: ["외채 130"] },
    { label: "함께", title: "만기와 통화, 채권자까지", subtitle: "함께 볼 것", diagram: lim(4, ["check"]), takeaway: "**함께 볼 것**이 있어야 경로가 보인다", narration: "함께 볼 것은 수출과 세수, 만기, 금리 방식, 빌린 통화, 투자 수익, 채권자 구성과 재조정 제도다.", mentions: ["함께 볼 것", "만기"] },
  ],
};
