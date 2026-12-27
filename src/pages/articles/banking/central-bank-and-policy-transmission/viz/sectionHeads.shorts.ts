import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 위에서부터 한 줄씩 조건에 따른 결과를 연다. 앞줄은 비교할 수 있도록 남겨 둔다.
type Pair = readonly [before: string, after: string];

function reveal(rows: readonly [Pair, Pair, Pair], active: number): ShortDiagram {
  const labels = ["거래 한 건", "조건", "비교"];
  return {
    nodes: rows.flatMap(([before, after], i) => [
      { id: "from" + i, x: C[0], y: R[i], label: labels[i], role: before, tone: i === active ? "accent" as const : "base" as const },
      { id: "to" + i, x: C[1], y: R[i], label: i === 0 ? "확인할 것" : "결과", role: i > active ? "?" : after, tone: i > active ? "muted" as const : "store" as const },
    ]),
    edges: rows.slice(0, active + 1).map((_, i) => ({ from: "from" + i, to: "to" + i, dashed: i < active })),
    pulses: [{ from: "from" + active, to: "to" + active, kind: "request" }],
    highlight: ["from" + active, "to" + active],
  };
}

const shortRows = [["A은행", "20억 원 필요"], ["지금 쓸 돈", "14억 원"], ["부족액", "6억 원"]] as const;

export const DAY_SHORT: ShortExplainerSpec = {
  id: "fn-day-short",
  tag: "부족액",
  question: "얼마를 하루 빌려야 할까?",
  scenes: [
    {
      label: "A은행",
      title: "고객의 지급 지시를 읽는다",
      subtitle: "2.2 · 하루 금리 (가정)",
      diagram: reveal(shortRows, 0),
      takeaway: "A은행이 오늘 보낼 돈은 20억 원이다.",
      narration: "몇 년 뒤에 돌아올 대출은 당장 보내기 어렵다.",
      mentions: ["A은행"],
    },
    {
      label: "지금 쓸 돈",
      title: "바로 쓸 수 있는 잔액을 읽는다",
      subtitle: "2.2 · 하루 금리 (가정)",
      diagram: reveal(shortRows, 1),
      takeaway: "지금 쓸 돈은 14억 원뿐이다.",
      narration: "A은행이 오늘 보낼 돈은 20억 원이다. / 몇 년 뒤에 돌아올 대출은 당장 보내기 어렵다.",
      mentions: ["지금 쓸 돈", "지금 쓸 돈"],
    },
    {
      label: "부족액",
      title: "모자란 돈을 하루만 빌린다",
      subtitle: "2.2 · 하루 금리 (가정)",
      diagram: reveal(shortRows, 2),
      takeaway: "부족액 6억 원을 빌리려면 어느 곳에서 어떤 조건으로 구할 수 있을까?",
      narration: "A은행이 오늘 구해야 할 돈은 6억 원이다.",
      mentions: ["6억 원", "A은행"],
    },
  ],
};

const offerRows = [["6억 원", "중앙은행 거래"], ["B가 맡기면", "연 4%"], ["A가 빌리면", "연 5%"]] as const;

export const DAY_OFFER: ShortExplainerSpec = {
  id: "fn-day-offer",
  tag: "조건",
  question: "협상 밖의 선택은 무엇일까?",
  scenes: [
    {
      label: "6억 원",
      title: "두 곳 모두 이용할 수 있다",
      subtitle: "2.2 · 하루 금리 (가정)",
      diagram: reveal(offerRows, 0),
      takeaway: "6억 원을 하루 맡기거나 빌릴 때의 조건을 놓고 본다.",
      narration: "두 은행이 모두 거래 자격을 갖췄다고 하자. 같은 하루 동안 B는 연 4%를 받고 A는 담보를 내고 연 5%에 빌릴 수 있다.",
      mentions: ["6억 원"],
    },
    {
      label: "B가 맡기면",
      title: "B은행은 맡길 곳이 있다",
      subtitle: "2.2 · 하루 금리 (가정)",
      diagram: reveal(offerRows, 1),
      takeaway: "B가 맡기면 연 4%를 받는다.",
      narration: "위험과 비용 차이가 없다면 그보다 낮은 제안을 거절할 수 있다.",
      mentions: ["B가 맡기면", "B가 맡기면"],
    },
    {
      label: "A가 빌리면",
      title: "A은행도 다른 곳을 찾을 수 있다",
      subtitle: "2.2 · 하루 금리 (가정)",
      diagram: reveal(offerRows, 2),
      takeaway: "A가 빌리면 연 5%를 낸다. 조건이 같다면 더 비싼 거래는 거절한다.",
      narration: "중앙은행과 직접 거래할 수 있어야 이 조건을 쓸 수 있다.",
      mentions: ["A가 빌리면", "A가 빌리면"],
    },
  ],
};

const futureRows = [["공장 대출", "계약 기간"], ["오늘", "하루 차입 비용"], ["3년", "미래 금리 예상"]] as const;

export const DAY_FUTURE: ShortExplainerSpec = {
  id: "fn-day-future",
  tag: "기대",
  question: "오늘과 내일의 금리는 같을까?",
  scenes: [
    {
      label: "공장 대출",
      title: "계약 기간을 먼저 읽는다",
      subtitle: "2.2 · 하루 금리 (가정)",
      diagram: reveal(futureRows, 0),
      takeaway: "공장 대출은 하루보다 긴 기간에 걸쳐 있다.",
      narration: "공장이 3년 동안 빌릴 비용은 오늘의 금리 외에 내년과 그다음 해의 예상, 상환 위험에도 달려 있다.",
      mentions: ["공장 대출", "오늘"],
    },
    {
      label: "오늘",
      title: "오늘의 조건을 본다",
      subtitle: "2.2 · 하루 금리 (가정)",
      diagram: reveal(futureRows, 1),
      takeaway: "오늘의 비용은 처음 보이는 숫자다.",
      narration: "지금의 인상 발표가 당장 빌릴 조건을 바꿀 수 있다.",
      mentions: ["오늘", "오늘"],
    },
    {
      label: "3년",
      title: "만기까지의 경로를 예상한다",
      subtitle: "2.2 · 하루 금리 (가정)",
      diagram: reveal(futureRows, 2),
      takeaway: "3년 뒤까지 빌릴 비용을 따질 때는 이후 금리가 낮아질 가능성도 반영한다.",
      narration: "오늘 금리가 올라도 그 뒤의 예상 금리는 내릴 수 있다.",
      mentions: ["오늘", "3년"],
    },
  ],
};

const termsRows = [["하루 금리", "누가 정할까"], ["관리금리", "중앙은행"], ["시장금리", "거래 당사자"]] as const;

export const DAY_TERMS: ShortExplainerSpec = {
  id: "fn-day-terms",
  tag: "이름",
  question: "금리에 붙은 이름이 왜 다를까?",
  scenes: [
    {
      label: "하루 금리",
      title: "금리를 정하는 주체를 찾는다",
      subtitle: "2.2 · 하루 금리",
      diagram: reveal(termsRows, 0),
      takeaway: "하루 금리라도 정하는 쪽에 따라 뜻이 다르다.",
      narration: "중앙은행은 거래 조건을 제시한다. 시장금리는 참가자들이 실제로 맺은 계약에서 관찰한다.",
      mentions: ["하루 금리", "시장금리"],
    },
    {
      label: "관리금리",
      title: "중앙은행이 조건을 제시한다",
      subtitle: "2.2 · 하루 금리",
      diagram: reveal(termsRows, 1),
      takeaway: "관리금리는 중앙은행이 직접 제시한다.",
      narration: "하루 금리라도 정하는 쪽에 따라 뜻이 다르다.",
      mentions: ["하루 금리", "관리금리"],
    },
    {
      label: "시장금리",
      title: "거래 참가자가 조건에 합의한다",
      subtitle: "2.2 · 하루 금리",
      diagram: reveal(termsRows, 2),
      takeaway: "시장금리를 알려면 실제로 얼마에 거래했는지 확인한다.",
      narration: "관리금리와 시장에서 합의한 금리는 구분한다.",
      mentions: ["관리금리", "시장금리"],
    },
  ],
};

const targetRows = [["한국은행", "금리 운용"], ["기준금리", "유도 기준"], ["익일물 콜금리", "실제 시장 거래"]] as const;

export const DAY_TARGET: ShortExplainerSpec = {
  id: "fn-day-target",
  tag: "목표",
  question: "목표와 거래는 같을까?",
  scenes: [
    {
      label: "한국은행",
      title: "두 금리를 나눠 읽는다",
      subtitle: "2.2 · 하루 금리",
      diagram: reveal(targetRows, 0),
      takeaway: "한국은행의 기준이 되는 금리와 시장에서 거래된 금리를 구분한다.",
      narration: "한국은행이 기준금리를 정해도 콜금리가 매 순간 정확히 그 값으로 고정되지는 않는다.",
      mentions: ["한국은행", "기준금리"],
    },
    {
      label: "기준금리",
      title: "유도할 수준을 정한다",
      subtitle: "2.2 · 하루 금리",
      diagram: reveal(targetRows, 1),
      takeaway: "기준금리를 정한 뒤 공개시장운영으로 시장에 영향을 준다.",
      narration: "한국은행의 기준이 되는 금리와 시장에서 거래된 금리를 구분한다.",
      mentions: ["한국은행", "기준금리"],
    },
    {
      label: "익일물 콜금리",
      title: "실제 거래에서 값을 읽는다",
      subtitle: "2.2 · 하루 금리",
      diagram: reveal(targetRows, 2),
      takeaway: "익일물 콜금리는 그날의 수요와 공급에도 영향을 받는다.",
      narration: "익일물 콜금리가 기준금리 부근에 머물도록 유도한다.",
      mentions: ["익일물 콜금리", "익일물 콜금리"],
    },
  ],
};

const repoRows = [["가정 금액 6", "준비금 방향"], ["RP매입", "6 공급"], ["RP매각", "6 흡수"]] as const;

export const DAY_REPO: ShortExplainerSpec = {
  id: "fn-day-repo",
  tag: "방향",
  question: "매입하면 준비금이 늘까?",
  scenes: [
    {
      label: "가정 금액 6",
      title: "중앙은행 입장에서 읽는다",
      subtitle: "2.2 · 하루 금리 (가정)",
      diagram: reveal(repoRows, 0),
      takeaway: "가정 금액 6의 이동 방향을 대조한다.",
      narration: "한국은행의 매입과 매각을 구분한다. 6은 보고서의 관측값이 아니라 거래 방향을 읽기 위한 가정이다.",
      mentions: ["가정 금액 6"],
    },
    {
      label: "RP매입",
      title: "중앙은행이 오늘 증권을 산다",
      subtitle: "2.2 · 하루 금리 (가정)",
      diagram: reveal(repoRows, 1),
      takeaway: "RP매입은 거래 상대 은행에 준비금 6을 공급한다.",
      narration: "가정 금액 6의 이동 방향을 대조한다.",
      mentions: ["가정 금액 6", "RP매입"],
    },
    {
      label: "RP매각",
      title: "같은 날 증권을 파는 경우",
      subtitle: "2.2 · 하루 금리 (가정)",
      diagram: reveal(repoRows, 2),
      takeaway: "RP매각은 준비금 6을 흡수한다. 만기에는 반대 거래를 한다.",
      narration: "RP매입은 처음에 공급하고 만기에는 반대로 움직인다.",
      mentions: ["RP매입", "RP매각"],
    },
  ],
};

const systemRows = [["운영 사례", "정책 수단"], ["한국", "익일물 콜금리"], ["싱가포르", "환율 정책 밴드"]] as const;

export const DAY_SYSTEM: ShortExplainerSpec = {
  id: "fn-day-system",
  tag: "제도",
  question: "어떤 가격을 조절할까?",
  scenes: [
    {
      label: "운영 사례",
      title: "공식 문서에서 대상을 찾는다",
      subtitle: "2.2 · 하루 금리",
      diagram: reveal(systemRows, 0),
      takeaway: "정책 수단의 이름과 실제 조절 대상부터 구분한다.",
      narration: "한국의 금리 운용 사례만으로 모든 나라의 거래 조건을 설명할 수 없다. 제도 개편 날짜와 적용 대상을 확인한다.",
      mentions: ["정책 수단", "한국"],
    },
    {
      label: "한국",
      title: "하루 자금 시장을 본다",
      subtitle: "2.2 · 하루 금리",
      diagram: reveal(systemRows, 1),
      takeaway: "한국은 익일물 콜금리를 기준금리 부근으로 유도한다.",
      narration: "정책 수단의 이름과 실제 조절 대상부터 구분한다.",
      mentions: ["익일물 콜금리", "정책 수단"],
    },
    {
      label: "싱가포르",
      title: "정책 밴드에 주목한다",
      subtitle: "2.2 · 하루 금리",
      diagram: reveal(systemRows, 2),
      takeaway: "싱가포르는 무역가중 통화 바스켓에 대한 명목실효환율을 쓴다.",
      narration: "싱가포르에서는 환율이 정책을 전달하는 중심 변수다.",
      mentions: ["싱가포르", "싱가포르"],
    },
  ],
};

const newsRows = [["금리 인상", "사전 기대"], ["예상한 인상", "미리 반영 가능"], ["예상 초과", "새 정보"]] as const;

export const DAY_NEWS: ShortExplainerSpec = {
  id: "fn-day-news",
  tag: "발표",
  question: "인상은 얼마나 뜻밖이었을까?",
  scenes: [
    {
      label: "금리 인상",
      title: "발표를 듣기 전으로 돌아간다",
      subtitle: "2.2 · 하루 금리",
      diagram: reveal(newsRows, 0),
      takeaway: "금리 인상 폭만으로는 시장이 새로 얻은 정보를 알기 어렵다.",
      narration: "발표 전의 예상과 다른 충격을 구분한다. 중앙은행이 먼저 물가 상승을 예상하고 대응한 경우도 있다.",
      mentions: ["금리 인상"],
    },
    {
      label: "예상한 인상",
      title: "미리 예상한 경우다",
      subtitle: "2.2 · 하루 금리",
      diagram: reveal(newsRows, 1),
      takeaway: "예상한 인상은 이미 가격에 반영됐을 수 있다.",
      narration: "금리 인상 폭만으로는 시장이 새로 얻은 정보를 알기 어렵다.",
      mentions: ["예상한 인상", "예상한 인상"],
    },
    {
      label: "예상 초과",
      title: "새 소식이 있는지 살핀다",
      subtitle: "2.2 · 하루 금리",
      diagram: reveal(newsRows, 2),
      takeaway: "예상 초과 인상이라도 다른 충격과 나눠 봐야 영향을 가릴 수 있다.",
      narration: "금리 인상과 물가 상승이 이어져도 원인은 따로 살펴야 한다.",
      mentions: ["금리 인상", "예상 초과"],
    },
  ],
};

const testRows = [["4% 예치", "접근 자격"], ["은행", "직접 이용"], ["비은행 제공자", "3.83% 거래"]] as const;

export const DAY_TEST: ShortExplainerSpec = {
  id: "fn-day-test",
  tag: "다시 보기",
  question: "누가 4%에 맡길 수 있을까?",
  scenes: [
    {
      label: "4% 예치",
      title: "접근 자격을 확인한다",
      subtitle: "2.2 · 하루 금리 (가정)",
      diagram: reveal(testRows, 0),
      takeaway: "4% 예치가 누구에게나 열린 거래인지 먼저 살펴보자.",
      narration: "비은행 제공자가 실제로 받을 수 있는 금리와 은행의 중개 비용을 확인한다. 채권을 파는 주체를 바꾸면 예금은 어떻게 달라질까?",
      mentions: ["비은행 제공자", "4% 예치"],
    },
    {
      label: "은행",
      title: "은행은 직접 맡길 수 있다",
      subtitle: "2.2 · 하루 금리 (가정)",
      diagram: reveal(testRows, 1),
      takeaway: "은행은 중개 비용을 내고도 남는 금액을 계산한다.",
      narration: "4% 예치가 누구에게나 열린 거래인지 먼저 살펴보자.",
      mentions: ["4% 예치", "은행"],
    },
    {
      label: "비은행 제공자",
      title: "제공자는 직접 맡길 수 없다",
      subtitle: "2.2 · 하루 금리 (가정)",
      diagram: reveal(testRows, 2),
      takeaway: "비은행 제공자는 3.83%와 실제로 택할 수 있는 수익률을 견준다.",
      narration: "3.83%에 거래했다는 사실만으로 무위험 차익을 단정할 수 없다.",
      mentions: ["비은행 제공자", "비은행 제공자"],
    },
  ],
};
