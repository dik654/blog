// 장면 1 overview, 장면 2 compounding, 장면 3 discounting, 장면 4 npv, 장면 5 irr, 장면 6 real-rate, 장면 7 boundary
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["1권 돈과 청구권", "돈과 시간", "시간 가치"], origin: { x: 222, y: 99 } },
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
  id: "fn-time",
  tag: "시간 가치",
  question: "3년 뒤 얼마를 받을까?",
  scenes: [
    {
      label: "시간",
      title: "오늘 받은 돈은 3년간 굴릴 수 있다",
      subtitle: "1.2 · 시간 가치 (가정)",
      diagram: compare("100만 원", "받는 날", "오늘", "3년간 운용", "3년 뒤", "그 기회를 포기"),
      takeaway: "같은 **100만 원**이라도 기다리는 동안의 기회가 다르다.",
      narration: "오늘 받으면 3년간 이자를 받을 수 있다. 3년 뒤에 받는다면 그 기회를 포기한다.",
      mentions: ["그 기회를 포기", "100만 원"],
    },
    {
      label: "복리",
      title: "이자에 붙은 이자만큼 차이가 난다",
      subtitle: "1.2 · 시간 가치 (가정)",
      diagram: compare("100만 원", "연 5%로 3년", "단리", "115만 원", "연 복리", "115만 7,625원"),
      takeaway: "복리로 받는 돈이 **7,625원** 더 많다.",
      narration: "단리로는 매년 원금에 5만 원씩 붙는다. 연 복리로 이자를 다시 맡기면 끝에 115만 7,625원이 된다.",
      mentions: ["115만 7,625원", "연 복리"],
    },
    {
      label: "할인",
      title: "연 5%로 세 해를 거슬러 간다",
      subtitle: "1.2 · 시간 가치 (가정)",
      diagram: compare("115만 7,625원", "3년간 연 5%", "미래 금액", "배율로 나눔", "현재가치", "100만 원"),
      takeaway: "미래 금액을 배율로 나누면 처음의 **100만 원**이 나온다.",
      narration: "돈을 불릴 때 곱했던 배율을 거꾸로 쓴다. 3년 뒤 115만 7,625원의 현재가치는 100만 원이다.",
      mentions: ["115만 7,625원", "100만 원"],
    },
    {
      label: "합계",
      title: "세 번 받을 돈을 오늘 값으로 더한다",
      subtitle: "1.2 · 시간 가치 (가정)",
      diagram: compare("처음에 1억 원", "할인율 8%", "3년간 매년", "4천만 원 유입", "순현재가치", "약 308만 원"),
      takeaway: "들어올 돈을 할인한 합에서 **1억 원**을 빼면 약 308만 원이다.",
      narration: "3년간 매년 받는 4천만 원에 해마다 다른 할인계수를 곱한다. 할인율 8%로 계산한 순현재가치는 양수다.",
      mentions: ["약 308만 원", "할인율 8%"],
    },
    {
      label: "수익률",
      title: "할인율을 바꿔 합이 0인 곳을 찾는다",
      subtitle: "1.2 · 시간 가치 (가정)",
      diagram: compare("같은 사업", "순현재가치", "할인율 8%", "약 308만 원", "약 9.7%", "약 0원"),
      takeaway: "이 사업의 내부수익률은 **약 9.7%**다.",
      narration: "처음에 한 번 나가고 뒤로 계속 들어오는 이 사례에서는 순현재가치가 0이 되는 할인율이 하나다. 현금흐름의 부호가 여러 번 변하면 해도 여러 개일 수 있다.",
      mentions: ["약 9.7%", "순현재가치"],
    },
    {
      label: "구매력",
      title: "잔액은 얼마나 늘고 물가는 얼마나 올랐나",
      subtitle: "1.2 · 시간 가치 (가정)",
      diagram: compare("1년 뒤", "105만 원", "명목금리", "5%", "물가상승률", "4%"),
      takeaway: "물가가 **4%** 올랐으므로 구매력 증가율은 5%보다 낮다.",
      narration: "잔액이 늘어난 배율을 물가가 오른 배율로 나눈다. 명목금리에서 물가상승률을 빼는 계산은 둘 다 작을 때의 근사다.",
      mentions: ["물가상승률", "명목금리"],
    },
    {
      label: "할인율",
      title: "먼 미래의 1억 원에 할인율 두 가지를 쓴다",
      subtitle: "1.2 · 시간 가치 (가정)",
      diagram: compare("10년 뒤", "1억 원", "할인율 3%", "약 7,441만 원", "할인율 8%", "약 4,632만 원"),
      takeaway: "**할인율**을 바꾸면 같은 1억 원의 현재가치가 1.6배나 달라진다.",
      narration: "할인율 3%를 쓰면 약 7,441만 원, 할인율 8%를 쓰면 약 4,632만 원이다. 비교할 대상의 만기와 위험을 살펴야 한다.",
      mentions: ["약 7,441만 원", "약 4,632만 원"],
    },
  ],
};
