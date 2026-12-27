import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../../components/viz/short-explainer-types.ts";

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

const overviRows = [["재고 1,000개", "가치 1억 원"], ["1% 하락", "100만 원 손실"], ["선물 매도", "손실 일부 상쇄"]] as const;

export const HEDGE_OVERVI: ShortExplainerSpec = {
  id: "fn-hedge-overvi",
  tag: "재고",
  question: "가격이 내리면 얼마나 잃을까?",
  scenes: [
    {
      label: "재고 1,000개",
      title: "재고 1,000개 · 가치 1억 원",
      subtitle: "1.1 · 헤지 수량 (가정)",
      diagram: reveal(overviRows, 0),
      takeaway: "석 달 뒤 팔 재고 1,000개의 가격이 바뀔 수 있다.",
      narration: "회사가 보관한 부품의 가격이 선물 가격과 얼마나 비슷하게 움직였는지 살펴보자.",
      mentions: ["재고 1,000개"],
    },
    {
      label: "1% 하락",
      title: "1% 하락 · 100만 원 손실",
      subtitle: "1.1 · 헤지 수량 (가정)",
      diagram: reveal(overviRows, 1),
      takeaway: "재고 1억 원의 가격이 1% 하락하면 약 100만 원을 잃는다.",
      narration: "석 달 뒤 팔 재고 1,000개의 가격이 바뀔 수 있다.",
      mentions: ["재고 1,000개", "1% 하락"],
    },
    {
      label: "선물 매도",
      title: "선물 매도 · 손실 일부 상쇄",
      subtitle: "1.1 · 헤지 수량 (가정)",
      diagram: reveal(overviRows, 2),
      takeaway: "재고와 선물 가격이 함께 내리면 **선물 매도** 이익으로 재고 손실을 줄일 수 있다.",
      narration: "재고 1억 원의 가격이 1% 하락하면 약 100만 원을 잃는다.",
      mentions: ["1% 하락", "선물 매도"],
    },
  ],
};

const blackRows = [["재고 가치", "1억 원"], ["한 계약 가치", "250만 원"], ["금액 일치", "40계약"]] as const;

export const HEDGE_BLACK: ShortExplainerSpec = {
  id: "fn-hedge-black",
  tag: "금액",
  question: "얼마를 기준으로 정할까?",
  scenes: [
    {
      label: "재고 가치",
      title: "재고 가치 · 1억 원",
      subtitle: "1.1 · 헤지 수량 (가정)",
      diagram: reveal(blackRows, 0),
      takeaway: "재고 가치는 팔기 전까지 시장 가격에 따라 변한다.",
      narration: "과거 수익률과 두 시장의 변동성, 선물 한 계약의 가치를 알아야 헤지 수량을 계산할 수 있다.",
      mentions: ["재고 가치"],
    },
    {
      label: "한 계약 가치",
      title: "한 계약 가치 · 250만 원",
      subtitle: "1.1 · 헤지 수량 (가정)",
      diagram: reveal(blackRows, 1),
      takeaway: "한 계약 가치는 선물 가격에 계약 승수를 곱한 금액이다.",
      narration: "재고 가치는 팔기 전까지 시장 가격에 따라 변한다.",
      mentions: ["한 계약 가치", "한 계약 가치"],
    },
    {
      label: "금액 일치",
      title: "금액 일치 · 40계약",
      subtitle: "1.1 · 헤지 수량 (가정)",
      diagram: reveal(blackRows, 2),
      takeaway: "1억 원을 250만 원으로 나누면 **40계약**이다. 두 가격의 관계는 아직 반영하지 않았다.",
      narration: "한 계약 가치는 선물 가격에 계약 승수를 곱한 금액이다.",
      mentions: ["한 계약 가치", "한 계약 가치"],
    },
  ],
};

const caseRows = [["같은 날 수익률", "회귀 기울기"], ["금액만 맞추면", "40계약"], ["0.8을 곱하면", "32계약"]] as const;

export const HEDGE_CASE: ShortExplainerSpec = {
  id: "fn-hedge-case",
  tag: "수량",
  question: "기울기 0.8을 어디에 쓸까?",
  scenes: [
    {
      label: "같은 날 수익률",
      title: "같은 날 수익률 · 회귀 기울기",
      subtitle: "1.1 · 헤지 수량 (가정)",
      diagram: reveal(caseRows, 0),
      takeaway: "같은 날 수익률로 두 시장의 움직임을 비교한다.",
      narration: "재고 가치 1억 원을 선물 한 계약의 가치 250만 원으로 나눈 뒤 두 가격이 함께 움직인 정도를 반영한다.",
      mentions: ["같은 날 수익률"],
    },
    {
      label: "금액만 맞추면",
      title: "금액만 맞추면 · 40계약",
      subtitle: "1.1 · 헤지 수량 (가정)",
      diagram: reveal(caseRows, 1),
      takeaway: "재고와 금액만 맞추면 선물 40계약이 필요하다.",
      narration: "같은 날 수익률로 두 시장의 움직임을 비교한다.",
      mentions: ["같은 날 수익률", "금액만 맞추면"],
    },
    {
      label: "0.8을 곱하면",
      title: "0.8을 곱하면 · 32계약",
      subtitle: "1.1 · 헤지 수량 (가정)",
      diagram: reveal(caseRows, 2),
      takeaway: "회귀 기울기 0.8을 40에 곱하면 매도 수량은 **32계약**이다.",
      narration: "재고와 금액만 맞추면 선물 40계약이 필요하다.",
      mentions: ["금액만 맞추면", "금액만 맞추면"],
    },
  ],
};

const needRows = [["판매 일정", "석 달 뒤"], ["공급 차질", "기울기 변화"], ["매일 재조정", "비용 증가"]] as const;

export const HEDGE_NEED: ShortExplainerSpec = {
  id: "fn-hedge-need",
  tag: "변화",
  question: "과거의 관계가 깨지면?",
  scenes: [
    {
      label: "판매 일정",
      title: "판매 일정 · 석 달 뒤",
      subtitle: "1.1 · 헤지 수량",
      diagram: reveal(needRows, 0),
      takeaway: "판매 일정이 바뀌면 헤지를 유지할 기간도 달라진다.",
      narration: "재고를 파는 시점이나 시장 상황이 달라지면 두 가격의 관계도 다시 확인해야 한다.",
      mentions: ["판매 일정"],
    },
    {
      label: "공급 차질",
      title: "공급 차질 · 기울기 변화",
      subtitle: "1.1 · 헤지 수량",
      diagram: reveal(needRows, 1),
      takeaway: "공급 차질이 생기면 재고와 선물 가격이 다르게 움직일 수 있다.",
      narration: "판매 일정이 바뀌면 헤지를 유지할 기간도 달라진다.",
      mentions: ["판매 일정", "공급 차질"],
    },
    {
      label: "매일 재조정",
      title: "매일 재조정 · 비용 증가",
      subtitle: "1.1 · 헤지 수량",
      diagram: reveal(needRows, 2),
      takeaway: "**공급 차질**로 기울기가 바뀌면 기존 수량이 맞지 않을 수 있다. 자주 바꾸면 비용이 든다.",
      narration: "공급 차질이 생기면 재고와 선물 가격이 다르게 움직일 수 있다.",
      mentions: ["공급 차질", "공급 차질"],
    },
  ],
};

const namesRows = [["헤지비율", "수량 결정"], ["가격 차이 변화", "베이시스 위험"], ["노출 변화", "수량 재조정"]] as const;

export const HEDGE_NAMES: ShortExplainerSpec = {
  id: "fn-hedge-names",
  tag: "위험",
  question: "수량을 정해도 왜 손실이 날까?",
  scenes: [
    {
      label: "헤지비율",
      title: "헤지비율 · 수량 결정",
      subtitle: "1.1 · 헤지 수량",
      diagram: reveal(namesRows, 0),
      takeaway: "헤지비율은 과거 자료에서 손익 분산을 가장 작게 만드는 비율이다.",
      narration: "계약 수를 정해도 두 가격이 어긋날 위험은 남는다. 언제 계약 수를 조정해야 할까?",
      mentions: ["헤지비율"],
    },
    {
      label: "가격 차이 변화",
      title: "가격 차이 변화 · 베이시스 위험",
      subtitle: "1.1 · 헤지 수량",
      diagram: reveal(namesRows, 1),
      takeaway: "가격 차이 변화가 손익에 영향을 준다.",
      narration: "헤지비율은 과거 자료에서 손익 분산을 가장 작게 만드는 비율이다.",
      mentions: ["가격 차이 변화", "가격 차이 변화"],
    },
    {
      label: "노출 변화",
      title: "노출 변화 · 수량 재조정",
      subtitle: "1.1 · 헤지 수량",
      diagram: reveal(namesRows, 2),
      takeaway: "**베이시스 위험**이 남아 있다. 두 가격의 관계나 보유 재고가 달라지면 계약 수를 다시 계산한다.",
      narration: "가격 차이 변화가 손익에 영향을 준다.",
      mentions: ["가격 차이 변화", "가격 차이 변화"],
    },
  ],
};

const mechanRows = [["20일과 60일", "기울기 비교"], ["250일과 급변기", "수량 재계산"], ["계약 단위", "반올림 후 검토"]] as const;

export const HEDGE_MECHAN: ShortExplainerSpec = {
  id: "fn-hedge-mechan",
  tag: "기간",
  question: "며칠 동안의 자료를 쓸까?",
  scenes: [
    {
      label: "20일과 60일",
      title: "20일과 60일 · 기울기 비교",
      subtitle: "1.1 · 헤지 수량 (가정)",
      diagram: reveal(mechanRows, 0),
      takeaway: "20일과 60일 자료에서 구한 기울기를 비교한다.",
      narration: "며칠 동안의 가격을 쓰느냐에 따라 과거 자료에서 구한 기울기가 달라진다.",
      mentions: ["20일과 60일"],
    },
    {
      label: "250일과 급변기",
      title: "250일과 급변기 · 수량 재계산",
      subtitle: "1.1 · 헤지 수량 (가정)",
      diagram: reveal(mechanRows, 1),
      takeaway: "250일과 급변기 자료를 따로 써서 수량을 다시 구한다.",
      narration: "20일과 60일 자료에서 구한 기울기를 비교한다.",
      mentions: ["250일과 급변기", "250일과 급변기"],
    },
    {
      label: "계약 단위",
      title: "계약 단위 · 반올림 후 검토",
      subtitle: "1.1 · 헤지 수량 (가정)",
      diagram: reveal(mechanRows, 2),
      takeaway: "**수량 재계산** 뒤에는 거래비용과 증거금, 남은 위험까지 비교한다.",
      narration: "250일과 급변기 자료를 따로 써서 수량을 다시 구한다.",
      mentions: ["250일과 급변기", "250일과 급변기"],
    },
  ],
};

const sourceRows = [["지수 선물", "시장 추종"], ["주식 포트폴리오", "베타 적용"], ["재고 사례", "기울기 0.8"]] as const;

export const HEDGE_SOURCE: ShortExplainerSpec = {
  id: "fn-hedge-source",
  tag: "근거",
  question: "주식의 베타를 어떻게 쓸까?",
  scenes: [
    {
      label: "지수 선물",
      title: "지수 선물 · 시장 추종",
      subtitle: "1.1 · 헤지 수량 (가정)",
      diagram: reveal(sourceRows, 0),
      takeaway: "지수 선물이 시장 수익률을 얼마나 잘 따라가는지 살핀다.",
      narration: "주식 포트폴리오의 가격 움직임을 지수 선물과 비교한 방법을 재고 사례에 옮겨 보자.",
      mentions: ["주식 포트폴리오", "지수 선물"],
    },
    {
      label: "주식 포트폴리오",
      title: "주식 포트폴리오 · 베타 적용",
      subtitle: "1.1 · 헤지 수량 (가정)",
      diagram: reveal(sourceRows, 1),
      takeaway: "주식 포트폴리오의 베타를 헤지비율로 쓴다.",
      narration: "지수 선물이 시장 수익률을 얼마나 잘 따라가는지 살핀다.",
      mentions: ["주식 포트폴리오", "주식 포트폴리오"],
    },
    {
      label: "재고 사례",
      title: "재고 사례 · 기울기 0.8",
      subtitle: "1.1 · 헤지 수량 (가정)",
      diagram: reveal(sourceRows, 2),
      takeaway: "**지수 선물**이 시장을 잘 따라가면 주식의 베타를 쓸 수 있다. 재고에 쓴 0.8은 설명용 가정이다.",
      narration: "주식 포트폴리오의 베타를 헤지비율로 쓴다.",
      mentions: ["주식 포트폴리오", "주식 포트폴리오"],
    },
  ],
};

const comparRows = [["매도 32계약", "유지 조건"], ["추가 증거금", "현금 여력 확인"], ["매출 취소", "노출 재검토"]] as const;

export const HEDGE_COMPAR: ShortExplainerSpec = {
  id: "fn-hedge-compar",
  tag: "현금",
  question: "수량만 알면 충분할까?",
  scenes: [
    {
      label: "매도 32계약",
      title: "매도 32계약 · 유지 조건",
      subtitle: "1.1 · 헤지 수량 (가정)",
      diagram: reveal(comparRows, 0),
      takeaway: "매도 32계약을 유지하는 데 필요한 조건을 확인한다.",
      narration: "금융투자교육원의 파생상품투자권유자문인력 과정에서 다루는 투자자 보호와 판매 실무를 적용해 보자.",
      mentions: ["매도 32계약"],
    },
    {
      label: "추가 증거금",
      title: "추가 증거금 · 현금 여력 확인",
      subtitle: "1.1 · 헤지 수량 (가정)",
      diagram: reveal(comparRows, 1),
      takeaway: "추가 증거금을 낼 현금을 마련할 수 있는지도 중요하다.",
      narration: "매도 32계약을 유지하는 데 필요한 조건을 확인한다.",
      mentions: ["매도 32계약", "추가 증거금"],
    },
    {
      label: "매출 취소",
      title: "매출 취소 · 노출 재검토",
      subtitle: "1.1 · 헤지 수량 (가정)",
      diagram: reveal(comparRows, 2),
      takeaway: "**매출 취소**로 재고를 팔 계획이 바뀌면 헤지 목적과 수량을 다시 살펴야 한다.",
      narration: "추가 증거금을 낼 현금을 마련할 수 있는지도 중요하다.",
      mentions: ["추가 증거금", "추가 증거금"],
    },
  ],
};

const limitsRows = [["과거 표본", "분산 최소화"], ["큰 가격 충격", "꼬리손실 가능"], ["거래 중단", "종료 곤란"]] as const;

export const HEDGE_LIMITS: ShortExplainerSpec = {
  id: "fn-hedge-limits",
  tag: "한계",
  question: "미래 손실에도 한도가 생길까?",
  scenes: [
    {
      label: "과거 표본",
      title: "과거 표본 · 분산 최소화",
      subtitle: "1.1 · 헤지 수량",
      diagram: reveal(limitsRows, 0),
      takeaway: "과거 표본에서 구한 수량은 가격의 관계가 유지될 때 의미가 있다.",
      narration: "무엇을 최소화했는지, 어떤 위험이 여전히 남는지 짚어 보자.",
      mentions: ["과거 표본"],
    },
    {
      label: "큰 가격 충격",
      title: "큰 가격 충격 · 꼬리손실 가능",
      subtitle: "1.1 · 헤지 수량",
      diagram: reveal(limitsRows, 1),
      takeaway: "큰 가격 충격이 오면 과거 자료에서 보기 힘든 손실도 날 수 있다.",
      narration: "과거 표본에서 구한 수량은 가격의 관계가 유지될 때 의미가 있다.",
      mentions: ["큰 가격 충격", "큰 가격 충격"],
    },
    {
      label: "거래 중단",
      title: "거래 중단 · 종료 곤란",
      subtitle: "1.1 · 헤지 수량",
      diagram: reveal(limitsRows, 2),
      takeaway: "**분산 최소화**만으로 손실에 한도가 생기지는 않는다. 현금과 종료 시점도 따로 확인한다.",
      narration: "큰 가격 충격이 오면 과거 자료에서 보기 힘든 손실도 날 수 있다.",
      mentions: ["큰 가격 충격", "큰 가격 충격"],
    },
  ],
};
