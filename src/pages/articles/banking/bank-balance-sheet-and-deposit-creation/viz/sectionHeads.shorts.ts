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

const millRows = [["대출 10억 원", "두 약속"], ["공장 통장", "10억 원 증가"], ["갚을 원금", "10억 원 증가"]] as const;

export const BANK_MILL: ShortExplainerSpec = {
  id: "fn-bank-mill",
  tag: "공장",
  question: "공장이 받은 돈은 빚일까?",
  scenes: [
    {
      label: "대출 10억 원",
      title: "기계를 살 돈을 빌린다",
      subtitle: "2.1 · 대출과 예금 (가정)",
      diagram: reveal(millRows, 0),
      takeaway: "대출 10억 원을 은행과 공장 양쪽에서 본다.",
      narration: "통장에 10억 원이 찍혀도 은행 금고에서 그만큼의 지폐를 꺼낸 것은 아니다. 두 약속이 함께 생겼다.",
      mentions: ["대출 10억 원", "두 약속"],
    },
    {
      label: "공장 통장",
      title: "쓸 수 있는 돈이 늘어난다",
      subtitle: "2.1 · 대출과 예금 (가정)",
      diagram: reveal(millRows, 1),
      takeaway: "공장 통장에 찍힌 10억 원을 판매자에게 보낼 수 있다.",
      narration: "은행은 그 금액을 공장에 지급할 의무가 있다.",
      mentions: ["공장 통장", "공장 통장"],
    },
    {
      label: "갚을 원금",
      title: "갚을 돈도 남는다",
      subtitle: "2.1 · 대출과 예금 (가정)",
      diagram: reveal(millRows, 2),
      takeaway: "갚을 원금이 늘어 공장의 순재산이 그만큼 늘지는 않는다.",
      narration: "공장은 10억 원을 쓸 수 있고 같은 돈을 갚아야 한다.",
      mentions: ["갚을 원금", "갚을 원금"],
    },
  ],
};

const dateRows = [["은행의 자산", "지급 시점"], ["오늘", "송금 요청"], ["몇 년 뒤", "대출금 회수"]] as const;

export const BANK_DATE: ShortExplainerSpec = {
  id: "fn-bank-date",
  tag: "날짜",
  question: "언제 돈을 쓸 수 있을까?",
  scenes: [
    {
      label: "은행의 자산",
      title: "은행이 돈을 받아야 할 날",
      subtitle: "2.1 · 대출과 예금",
      diagram: reveal(dateRows, 0),
      takeaway: "은행의 자산을 언제 쓸 수 있는지 따진다.",
      narration: "공장이 빚을 다 갚더라도 고객이 먼저 돈을 빼면 은행은 오늘 쓸 돈을 구해야 한다.",
      mentions: ["은행의 자산", "오늘"],
    },
    {
      label: "오늘",
      title: "고객의 요구가 먼저 온다",
      subtitle: "2.1 · 대출과 예금",
      diagram: reveal(dateRows, 1),
      takeaway: "오늘 송금을 청하면 바로 보낼 돈이 있어야 한다.",
      narration: "공장이 돈을 갚을 때까지 고객이 기다려 준다는 보장은 없다.",
      mentions: ["오늘", "오늘"],
    },
    {
      label: "몇 년 뒤",
      title: "기다려야 하는 돈이 있다",
      subtitle: "2.1 · 대출과 예금",
      diagram: reveal(dateRows, 2),
      takeaway: "몇 년 뒤 공장이 전액을 갚아도 오늘의 부족분은 따로 구해야 한다.",
      narration: "몇 년 뒤 받을 돈으로 오늘 송금할 수는 없다.",
      mentions: ["몇 년 뒤", "몇 년 뒤"],
    },
  ],
};

const startRows = [["A은행", "억 원 단위"], ["20과 80", "자산 100"], ["92와 8", "예금과 자본"]] as const;

export const BANK_START: ShortExplainerSpec = {
  id: "fn-bank-start",
  tag: "출발",
  question: "처음 주주 몫은 얼마일까?",
  scenes: [
    {
      label: "A은행",
      title: "공장이 빌리기 전이다",
      subtitle: "2.1 · 대출과 예금 (가정)",
      diagram: reveal(startRows, 0),
      takeaway: "A은행에서 다른 은행으로 보낼 돈과 나중에 받을 돈을 더한다.",
      narration: "A은행의 자산 100에서 고객에게 갚을 예금 92를 빼면 주주 몫은 8이다.",
      mentions: ["A은행"],
    },
    {
      label: "20과 80",
      title: "두 종류의 자산을 더한다",
      subtitle: "2.1 · 대출과 예금 (가정)",
      diagram: reveal(startRows, 1),
      takeaway: "20과 80을 합쳐 자산은 100이다.",
      narration: "단위는 억 원이다. 이 가운데 당장 다른 은행에 보낼 돈은 20뿐이다.",
      mentions: ["20과 80", "20과 80"],
    },
    {
      label: "92와 8",
      title: "갚을 돈을 뺀다",
      subtitle: "2.1 · 대출과 예금 (가정)",
      diagram: reveal(startRows, 2),
      takeaway: "92와 8은 고객에게 갚을 몫과 주주 몫이다.",
      narration: "A은행은 오늘 쓸 20과 나중에 받을 80을 갖고 있다.",
      mentions: ["92와 8", "92와 8"],
    },
  ],
};

const sidesRows = [["대출 전", "A은행 장부"], ["준비금과 대출", "20과 80"], ["예금과 자본", "92와 8"]] as const;

export const BANK_SIDES: ShortExplainerSpec = {
  id: "fn-bank-sides",
  tag: "장부",
  question: "준비금과 예금은 같은 돈일까?",
  scenes: [
    {
      label: "대출 전",
      title: "같은 시점의 장부를 펼친다",
      subtitle: "2.1 · 대출과 예금 (가정)",
      diagram: reveal(sidesRows, 0),
      takeaway: "대출 전 은행이 보유한 것과 지급할 의무를 나눈다.",
      narration: "대출 전 자산 합계는 100, 예금은 92다. 차액인 자본 8을 준비금에 또 더할 수 없다.",
      mentions: ["대출 전"],
    },
    {
      label: "준비금과 대출",
      title: "은행의 자산을 더한다",
      subtitle: "2.1 · 대출과 예금 (가정)",
      diagram: reveal(sidesRows, 1),
      takeaway: "준비금과 대출을 더하면 100이다.",
      narration: "준비금은 은행이 중앙은행에, 대출채권은 은행이 차주에게 가진 권리다.",
      mentions: ["준비금과 대출", "준비금과 대출"],
    },
    {
      label: "예금과 자본",
      title: "예금을 갚고 남는 몫을 찾는다",
      subtitle: "2.1 · 대출과 예금 (가정)",
      diagram: reveal(sidesRows, 2),
      takeaway: "예금과 자본의 합계도 자산과 같은 100이다.",
      narration: "예금은 고객이 받을 돈이고 은행이 갚을 돈이다.",
      mentions: ["예금과 자본", "예금과 자본"],
    },
  ],
};

const newRows = [["신규 대출 10", "A은행"], ["대출채권", "80에서 90"], ["예금", "92에서 102"]] as const;

export const BANK_NEW: ShortExplainerSpec = {
  id: "fn-bank-new",
  tag: "대출",
  question: "대출하면 무엇이 늘어날까?",
  scenes: [
    {
      label: "신규 대출 10",
      title: "차주의 통장에 돈을 적는다",
      subtitle: "2.1 · 대출과 예금 (가정)",
      diagram: reveal(newRows, 0),
      takeaway: "신규 대출 10을 내주고 같은 금액을 차주에게 청구할 수 있다.",
      narration: "대출채권과 예금이 같은 만큼 늘었다. 비용과 예상 손실을 뺀 이 예에서 자본 8은 변하지 않는다.",
      mentions: ["신규 대출 10", "대출채권"],
    },
    {
      label: "대출채권",
      title: "은행이 받을 권리가 늘어난다",
      subtitle: "2.1 · 대출과 예금 (가정)",
      diagram: reveal(newRows, 1),
      takeaway: "대출채권이 80에서 90이 된다.",
      narration: "차주에게 나중에 받을 돈을 자산에 더한다.",
      mentions: ["80에서 90", "대출채권"],
    },
    {
      label: "예금",
      title: "은행이 지급할 의무도 늘어난다",
      subtitle: "2.1 · 대출과 예금 (가정)",
      diagram: reveal(newRows, 2),
      takeaway: "예금이 92에서 102가 된다. 기존 고객의 잔액은 그대로다.",
      narration: "예금이 10 늘어도 준비금 20은 그대로다.",
      mentions: ["92에서 102", "예금"],
    },
  ],
};

const boeRows = [["2014년 공보", "설명용 숫자"], ["Figure 1", "대출과 예금 10"], ["Figure 2", "준비금 6 이동"]] as const;

export const BANK_BOE: ShortExplainerSpec = {
  id: "fn-bank-boe",
  tag: "영란은행",
  question: "어디까지 원문에 나올까?",
  scenes: [
    {
      label: "2014년 공보",
      title: "두 그림을 순서대로 읽는다",
      subtitle: "2.1 · 대출과 예금 (가정)",
      diagram: reveal(boeRows, 0),
      takeaway: "2014년 공보의 막대는 실측값을 뜻하지 않는다.",
      narration: "Figure 1과 Figure 2에 10과 6을 넣은 것은 여기서 정한 가정이다. 원금 4 상환도 따로 덧붙였다.",
      mentions: ["2014년 공보", "Figure 1"],
    },
    {
      label: "Figure 1",
      title: "첫 그림에 공장의 대출을 넣는다",
      subtitle: "2.1 · 대출과 예금 (가정)",
      diagram: reveal(boeRows, 1),
      takeaway: "Figure 1에 대출과 예금을 10씩 적어 본다.",
      narration: "두 항목이 늘어날 때 준비금이 동시에 늘지는 않는다.",
      mentions: ["Figure 1", "Figure 1"],
    },
    {
      label: "Figure 2",
      title: "둘째 그림에서 지급을 찾는다",
      subtitle: "2.1 · 대출과 예금 (가정)",
      diagram: reveal(boeRows, 2),
      takeaway: "Figure 2에서 구매자와 판매자가 서로 다른 은행을 쓴다.",
      narration: "Figure 2에서는 송금 뒤 자금을 확보할 일도 남는다.",
      mentions: ["Figure 2", "Figure 2"],
    },
  ],
};

const bookRows = [["은행 간 송금 6", "준비금 기록"], ["A은행", "대변 6"], ["B은행", "차변 6"]] as const;

export const BANK_BOOK: ShortExplainerSpec = {
  id: "fn-bank-book",
  tag: "분개",
  question: "어디에 6을 적을까?",
  scenes: [
    {
      label: "은행 간 송금 6",
      title: "같은 거래를 은행별로 읽는다",
      subtitle: "2.1 · 대출과 예금 (가정)",
      diagram: reveal(bookRows, 0),
      takeaway: "은행 간 송금 6에서 준비금이 이동한다.",
      narration: "A은행은 예금도 차변에 6을 적어 줄인다. B은행은 예금 대변에 6을 더한다.",
      mentions: ["은행 간 송금 6", "A은행"],
    },
    {
      label: "A은행",
      title: "보내는 은행의 자산이 줄어든다",
      subtitle: "2.1 · 대출과 예금 (가정)",
      diagram: reveal(bookRows, 1),
      takeaway: "A은행은 준비금 6을 대변에 적는다.",
      narration: "예금 부채도 6 줄어 차변에 같은 금액을 적는다.",
      mentions: ["A은행", "A은행"],
    },
    {
      label: "B은행",
      title: "받는 은행의 자산이 늘어난다",
      subtitle: "2.1 · 대출과 예금 (가정)",
      diagram: reveal(bookRows, 2),
      takeaway: "B은행은 준비금 6을 차변에 적는다. 예금은 대변에 늘어난다.",
      narration: "준비금은 A은행에서 줄고 B은행에서 늘어난다.",
      mentions: ["A은행", "B은행"],
    },
  ],
};

const needsRows = [["상환 뒤 A은행", "두 가지 여력"], ["준비금 14", "당일 지급"], ["자본 8", "손실 흡수"]] as const;

export const BANK_NEEDS: ShortExplainerSpec = {
  id: "fn-bank-needs",
  tag: "제약",
  question: "자본도 송금에 쓸 수 있을까?",
  scenes: [
    {
      label: "상환 뒤 A은행",
      title: "당장 보낼 돈을 찾는다",
      subtitle: "2.1 · 대출과 예금 (가정)",
      diagram: reveal(needsRows, 0),
      takeaway: "상환 뒤 A은행의 장부를 다시 펼친다.",
      narration: "준비금 14와 자본 8은 서로 다른 질문에 답한다. 고객의 상환 능력과 은행이 돈을 구할 조건도 중요하다.",
      mentions: ["상환 뒤 A은행", "준비금 14"],
    },
    {
      label: "준비금 14",
      title: "보낼 수 있는 잔액을 읽는다",
      subtitle: "2.1 · 대출과 예금 (가정)",
      diagram: reveal(needsRows, 1),
      takeaway: "준비금 14는 은행 간 지급에 쓸 수 있다.",
      narration: "부족하면 조건에 맞춰 자금을 구해야 한다.",
      mentions: ["준비금 14", "준비금 14"],
    },
    {
      label: "자본 8",
      title: "손실을 감당할 몫을 찾는다",
      subtitle: "2.1 · 대출과 예금 (가정)",
      diagram: reveal(needsRows, 2),
      takeaway: "자본 8은 자산에서 부채를 뺀 값이다. 별도 현금이 아니다.",
      narration: "자본 8을 준비금에 더해 오늘 22를 보낼 수는 없다.",
      mentions: ["자본 8", "자본 8"],
    },
  ],
};

const netRows = [["대출 10", "6 송금·4 상환"], ["두 은행 예금", "6 증가"], ["A 준비금", "6 감소"]] as const;

export const BANK_NET: ShortExplainerSpec = {
  id: "fn-bank-net",
  tag: "결과",
  question: "두 6은 왜 방향이 다를까?",
  scenes: [
    {
      label: "대출 10",
      title: "세 거래를 한꺼번에 본다",
      subtitle: "2.1 · 대출과 예금 (가정)",
      diagram: reveal(netRows, 0),
      takeaway: "대출 10 중 6을 보내고 4를 갚았다.",
      narration: "두 은행 예금은 새 대출에서 상환액을 뺀 만큼 늘었다. A 준비금이 줄어든 이유는 다른 은행으로 보낸 돈 때문이다.",
      mentions: ["두 은행 예금", "대출 10"],
    },
    {
      label: "두 은행 예금",
      title: "고객 잔액의 합을 구한다",
      subtitle: "2.1 · 대출과 예금 (가정)",
      diagram: reveal(netRows, 1),
      takeaway: "두 은행 예금에 대출 10을 더하고 상환 4를 뺀다.",
      narration: "은행 사이의 송금은 두 은행 합계를 바꾸지 않는다.",
      mentions: ["두 은행 예금", "두 은행 예금"],
    },
    {
      label: "A 준비금",
      title: "준비금은 은행별로 읽는다",
      subtitle: "2.1 · 대출과 예금 (가정)",
      diagram: reveal(netRows, 2),
      takeaway: "A 준비금에서 빠진 6은 B은행으로 넘어갔다.",
      narration: "6 증가와 6 감소는 보는 대상도 계정도 다르다.",
      mentions: ["A 준비금", "A 준비금"],
    },
  ],
};

const testRows = [["송금 6", "상환 직전"], ["다른 은행", "A 준비금 감소"], ["같은 은행", "A 안에서 이동"]] as const;

export const BANK_TEST: ShortExplainerSpec = {
  id: "fn-bank-test",
  tag: "조건",
  question: "판매자도 A은행 고객이면?",
  scenes: [
    {
      label: "송금 6",
      title: "송금 직후를 생각한다",
      subtitle: "2.1 · 대출과 예금 (가정)",
      diagram: reveal(testRows, 0),
      takeaway: "송금 6을 받은 판매자가 어느 은행을 쓰는지 바꿔 본다.",
      narration: "다른 은행을 쓰는 판매자에게 보낼 때와 구분한다. 손실을 적거나 급히 돈을 구할 때도 어느 칸이 달라질지 따져 보자.",
      mentions: ["다른 은행", "송금 6"],
    },
    {
      label: "다른 은행",
      title: "판매자가 B은행을 쓴다",
      subtitle: "2.1 · 대출과 예금 (가정)",
      diagram: reveal(testRows, 1),
      takeaway: "다른 은행으로 보내면 이 모형에서 A의 준비금이 6 줄어든다.",
      narration: "B의 준비금과 판매자 예금은 그만큼 늘어난다.",
      mentions: ["다른 은행", "다른 은행"],
    },
    {
      label: "같은 은행",
      title: "판매자도 A은행을 쓴다",
      subtitle: "2.1 · 대출과 예금 (가정)",
      diagram: reveal(testRows, 2),
      takeaway: "같은 은행이면 고객별 잔액만 달라진다. A의 총예금도 그대로다.",
      narration: "같은 은행이면 예금의 주인만 바뀐다.",
      mentions: ["같은 은행", "같은 은행"],
    },
  ],
};
