// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["3권 모형과 가격", "가격과 민감도", "헤지 수량"], origin: { x: 222, y: 25 } },
    nodes: [
      { id: "trade", x: C[0], y: R[0], label: "거래 한 건", role: trade, tone: "accent" },
      { id: "test", x: C[1], y: R[0], label: "확인할 것", role: test, tone: "base" },
      { id: "a", x: C[0], y: R[1], label: "한쪽", role: a, tone: "base" },
      { id: "first", x: C[1], y: R[1], label: "결과", role: first, tone: "store" },
      { id: "b", x: C[0], y: R[2], label: "다른 쪽", role: b, tone: "base" },
      { id: "second", x: C[1], y: R[2], label: "결과", role: second, tone: "store" },
    ],
    edges: [{ from: "trade", to: "test" }, { from: "a", to: "first" }, { from: "b", to: "second" }],
    pulses: [
      { from: "trade", to: "test", kind: "request" },
      { from: "a", to: "first", kind: "request", delay: 0.25 },
      { from: "b", to: "second", kind: "request", delay: 0.5 },
    ],
    highlight: ["first", "second"],
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "fn-hedge",
  tag: "헤지 수량",
  question: "40계약을 다 팔아야 할까?",
  scenes: [
    {
      label: "재고",
      title: "가격이 내리면 얼마나 잃을까?",
      subtitle: "1.1 · 헤지 수량 (가정)",
      diagram: compare("재고 1,000개", "가치 1억 원", "1% 하락", "100만 원 손실", "선물 매도", "손실 일부 상쇄"),
      takeaway: "재고와 선물 가격이 함께 내리면 **선물 매도** 이익으로 재고 손실을 줄일 수 있다.",
      narration: "회사가 보관한 부품의 가격이 선물 가격과 얼마나 비슷하게 움직였는지 살펴보자.",
      mentions: ["선물 매도"],
    },
    {
      label: "금액",
      title: "얼마를 기준으로 정할까?",
      subtitle: "1.1 · 헤지 수량 (가정)",
      diagram: compare("재고 가치", "1억 원", "한 계약 가치", "250만 원", "금액 일치", "40계약"),
      takeaway: "1억 원을 250만 원으로 나누면 **40계약**이다. 두 가격의 관계는 아직 반영하지 않았다.",
      narration: "과거 수익률과 두 시장의 변동성, 선물 한 계약의 가치를 알아야 헤지 수량을 계산할 수 있다.",
      mentions: ["250만 원", "1억 원"],
    },
    {
      label: "수량",
      title: "기울기 0.8을 어디에 쓸까?",
      subtitle: "1.1 · 헤지 수량 (가정)",
      diagram: compare("같은 날 수익률", "회귀 기울기", "금액만 맞추면", "40계약", "0.8을 곱하면", "32계약"),
      takeaway: "회귀 기울기 0.8을 40에 곱하면 매도 수량은 **32계약**이다.",
      narration: "재고 가치 1억 원을 선물 한 계약의 가치 250만 원으로 나눈 뒤 두 가격이 함께 움직인 정도를 반영한다.",
      mentions: ["회귀 기울기", "32계약"],
    },
    {
      label: "비교",
      title: "하루만 보면 어떤 차이가 날까?",
      subtitle: "1.1 · 헤지 수량 (가정)",
      diagram: compare("재고 2% 하락", "200만 원 손실", "32계약 매도", "72만 원 손실", "40계약 매도", "40만 원 손실"),
      takeaway: "선물이 1.6% 내린 날은 **40계약 매도** 때 손실이 더 작다. 표본 전체의 분산은 32계약에서 작다.",
      narration: "가격이 떨어진 하루에 남은 손실과 여러 날에 걸쳐 손익이 변한 정도를 따로 비교한다.",
      mentions: ["40계약 매도"],
    },
    {
      label: "변화",
      title: "과거의 관계가 깨지면?",
      subtitle: "1.1 · 헤지 수량",
      diagram: compare("판매 일정", "석 달 뒤", "공급 차질", "기울기 변화", "매일 재조정", "비용 증가"),
      takeaway: "**공급 차질**로 기울기가 바뀌면 기존 수량이 맞지 않을 수 있다. 자주 바꾸면 비용이 든다.",
      narration: "재고를 파는 시점이나 시장 상황이 달라지면 두 가격의 관계도 다시 확인해야 한다.",
      mentions: ["공급 차질"],
    },
    {
      label: "위험",
      title: "수량을 정해도 왜 손실이 날까?",
      subtitle: "1.1 · 헤지 수량",
      diagram: compare("헤지비율", "수량 결정", "가격 차이 변화", "베이시스 위험", "노출 변화", "수량 재조정"),
      takeaway: "**베이시스 위험**이 남아 있다. 두 가격의 관계나 보유 재고가 달라지면 계약 수를 다시 계산한다.",
      narration: "계약 수를 정해도 두 가격이 어긋날 위험은 남는다. 언제 계약 수를 조정해야 할까?",
      mentions: ["베이시스 위험"],
    },
    {
      label: "기간",
      title: "며칠 동안의 자료를 쓸까?",
      subtitle: "1.1 · 헤지 수량 (가정)",
      diagram: compare("20일과 60일", "기울기 비교", "250일과 급변기", "수량 재계산", "계약 단위", "반올림 후 검토"),
      takeaway: "**수량 재계산** 뒤에는 거래비용과 증거금, 남은 위험까지 비교한다.",
      narration: "며칠 동안의 가격을 쓰느냐에 따라 과거 자료에서 구한 기울기가 달라진다.",
      mentions: ["수량 재계산"],
    },
    {
      label: "근거",
      title: "주식의 베타를 어떻게 쓸까?",
      subtitle: "1.1 · 헤지 수량 (가정)",
      diagram: compare("지수 선물", "시장 추종", "주식 포트폴리오", "베타 적용", "재고 사례", "기울기 0.8"),
      takeaway: "**지수 선물**이 시장을 잘 따라가면 주식의 베타를 쓸 수 있다. 재고에 쓴 0.8은 설명용 가정이다.",
      narration: "주식 포트폴리오의 가격 움직임을 지수 선물과 비교한 방법을 재고 사례에 옮겨 보자.",
      mentions: ["주식 포트폴리오", "지수 선물"],
    },
    {
      label: "현금",
      title: "수량만 알면 충분할까?",
      subtitle: "1.1 · 헤지 수량 (가정)",
      diagram: compare("매도 32계약", "유지 조건", "추가 증거금", "현금 여력 확인", "매출 취소", "노출 재검토"),
      takeaway: "**매출 취소**로 재고를 팔 계획이 바뀌면 헤지 목적과 수량을 다시 살펴야 한다.",
      narration: "금융투자교육원의 파생상품투자권유자문인력 과정에서 다루는 투자자 보호와 판매 실무를 적용해 보자.",
      mentions: ["매출 취소"],
    },
    {
      label: "한계",
      title: "미래 손실에도 한도가 생길까?",
      subtitle: "1.1 · 헤지 수량",
      diagram: compare("과거 표본", "분산 최소화", "큰 가격 충격", "꼬리손실 가능", "거래 중단", "종료 곤란"),
      takeaway: "**분산 최소화**만으로 손실에 한도가 생기지는 않는다. 현금과 종료 시점도 따로 확인한다.",
      narration: "무엇을 최소화했는지, 어떤 위험이 여전히 남는지 짚어 보자.",
      mentions: ["분산 최소화"],
    },
  ],
};
