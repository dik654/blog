import type { ShortDiagram, ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [name: string, value: string];

// 한 번의 선택에서 출발한다. 두 경우를 비교할 때는 왼쪽과 오른쪽을 각각 아래로 읽는다.
const compare = (topic: string, rule: string, a: Cell, b: Cell, c: Cell, d: Cell): ShortDiagram => ({
  nodes: [
    { id: "pick", x: C[0], y: R[0], label: "한 번의 선택", role: topic, tone: "accent" },
    { id: "rule", x: C[1], y: R[0], label: "돈의 회전", role: rule, tone: "base" },
    { id: "a", x: C[0], y: R[1], label: a[0], role: a[1], tone: "base" },
    { id: "b", x: C[1], y: R[1], label: b[0], role: b[1], tone: "base" },
    { id: "c", x: C[0], y: R[2], label: c[0], role: c[1], tone: "store" },
    { id: "d", x: C[1], y: R[2], label: d[0], role: d[1], tone: "store" },
  ],
  edges: [
    { from: "pick", to: "rule" },
    { from: "a", to: "c" }, { from: "b", to: "d" },
  ],
  pulses: [
    { from: "pick", to: "rule", kind: "request" },
    { from: "a", to: "c", kind: "payload", delay: 0.2 },
    { from: "b", to: "d", kind: "payload", delay: 0.2 },
  ],
  highlight: ["rule", "c", "d"],
});

export const PAY_GOODS: ShortExplainerSpec = {
  id: "ec-pay-goods",
  tag: "같은 거래",
  question: "두 금액이 왜 같을까?",
  scenes: [
    {
      label: "한 거래",
      title: "설탕값을 두 방법으로 적는다",
      subtitle: "피셔의 예 (가정)",
      diagram: compare("설탕을 산다", "한 거래",
        ["낸 돈", "70센트"], ["설탕 단가", "파운드당 7센트"],
        ["지출액", "70센트"], ["10파운드", "10 × 7센트"]),
      takeaway: "**10파운드**에 단가를 곱하면 낸 돈과 같다",
      narration: "설탕 단가가 7센트다. 10파운드를 살 때 낸 돈은 70센트다. 같은 거래를 돈과 물건으로 적었다.",
      mentions: ["10파운드", "낸 돈"],
    },
    {
      label: "다른 거래",
      title: "빵과 석탄도 거래액을 구한다",
      subtitle: "연간 거래량 (가정)",
      diagram: compare("물건별 합계", "두 품목",
        ["빵 2억 개", "개당 0.1달러"], ["석탄 천만 톤", "톤당 5달러"],
        ["2천만 달러", "빵값 합계"], ["5천만 달러", "석탄값 합계"]),
      takeaway: "빵값 **2천만 달러**에 석탄값 5천만 달러를 더한다",
      narration: "빵 2억 개에 0.1달러를 곱하면 2천만 달러다. 석탄 천만 톤에 5달러를 곱하면 5천만 달러다.",
      mentions: ["빵 2억 개", "석탄 천만 톤"],
    },
    {
      label: "더하기",
      title: "세 품목을 모두 합치면",
      subtitle: "옷감 3천만 야드 (가정)",
      diagram: compare("한 해 거래", "금액을 더함",
        ["빵과 석탄", "7천만 달러"], ["옷감", "야드당 1달러"],
        ["두 품목", "7천만 달러"], ["세 품목", "1억 달러"]),
      takeaway: "**빵과 석탄**에 옷감 3천만 달러를 더하니 1억 달러다",
      narration: "빵과 석탄에 옷감을 더하면 세 품목의 거래액이 1억 달러다. 이 예에서 지출을 합쳐도 같은 금액이 나온다.",
      mentions: ["빵과 석탄", "세 품목"],
    },
  ],
};

export const COUNT_TURNS: ShortExplainerSpec = {
  id: "ec-count-turns",
  tag: "돈의 회전",
  question: "돈이 몇 번 쓰였을까?",
  scenes: [
    {
      label: "구별",
      title: "지금 있는 돈과 한 해 오간 돈",
      subtitle: "피셔의 예 (가정)",
      diagram: compare("돈을 센다", "언제 셀까",
        ["지금 있는 돈", "한 시점의 양"], ["오간 돈", "한 해의 합계"],
        ["500만 달러", "가진 돈"], ["1억 달러", "지출 총액"]),
      takeaway: "**500만 달러**는 지금 있는 돈이고 1억 달러는 한 해 오간 돈이다",
      narration: "같은 돈을 다시 쓸 수 있다. 500만 달러와 1억 달러의 차이는 한 해 동안 그 돈이 여러 차례 손을 바꿨기 때문이다.",
      mentions: ["500만 달러", "1억 달러"],
    },
    {
      label: "횟수",
      title: "한 해 쓴 금액을 가진 돈으로 나눈다",
      subtitle: "같은 예 (가정)",
      diagram: compare("한 해 평균", "횟수를 구함",
        ["한 해 지출", "1억 달러"], ["가진 돈", "500만 달러"],
        ["1억 ÷ 500만", "횟수를 계산"], ["스무 번", "한 해 평균"]),
      takeaway: "**한 해 지출**을 가진 돈으로 나누면 스무 번이다",
      narration: "피셔는 개인의 한 해 지출을 평소 가진 돈으로 나눠 횟수를 구했다. 이 나라에서는 같은 돈이 평균 스무 번 쓰였다.",
      mentions: ["한 해 지출", "가진 돈"],
    },
    {
      label: "덜 쓴다면",
      title: "불안해서 돈을 쥐고만 있다면",
      subtitle: "돈과 물량은 고정 (가정)",
      diagram: compare("지출을 미룬다", "둘을 견줌",
        ["전과 같음", "연 20회"], ["덜 씀", "횟수가 절반"],
        ["거래액 유지", "1억 달러"], ["거래액 절반", "물가도 절반"]),
      takeaway: "횟수가 절반이면 **거래액 절반**에 같은 물량을 사게 된다",
      narration: "돈을 쓰는 횟수만 절반으로 줄인 경우다. 거래액 유지 때와 견주면 거래액 절반에 같은 물량을 거래하므로 물가도 절반이다.",
      mentions: ["거래액 유지", "거래액 절반"],
    },
  ],
};

export const TEST_REASON: ShortExplainerSpec = {
  id: "ec-test-reason",
  tag: "관찰과 원인",
  question: "무엇을 더 물어야 할까?",
  scenes: [
    {
      label: "역산",
      title: "물가가 두 배이고 물량은 같다",
      subtitle: "그림의 가정",
      diagram: compare("두 경우를 봄", "횟수는 모름",
        ["돈 두 배", "2 × 1 ÷ 2"], ["돈 네 배", "2 × 1 ÷ 4"],
        ["횟수 그대로", "1배"], ["횟수 절반", "0.5배"]),
      takeaway: "**돈 두 배**와 돈 네 배 모두 횟수를 역산하면 식에 맞는다",
      narration: "돈 두 배라면 횟수는 그대로다. 돈 네 배라면 횟수는 절반이다. 식으로 구한 횟수를 식에 다시 넣었으니 양쪽 모두 맞는다.",
      mentions: ["돈 두 배", "돈 네 배"],
    },
    {
      label: "확인",
      title: "등식에 없는 자료를 찾는다",
      subtitle: "물가가 올랐을 때",
      diagram: compare("원인을 묻자", "독립된 관측",
        ["돈의 양", "더 늘었나"], ["쓰인 횟수", "더 자주 썼나"],
        ["물량도 확인", "더 줄었나"], ["자료로 대조", "어느 수가 바뀜"]),
      takeaway: "**돈의 양**과 쓰인 횟수, 물량이 어떻게 달라졌는지 따로 본다",
      narration: "돈의 양과 쓰인 횟수, 물량이 변하지 않았다면 같은 기준의 물가가 올랐다는 주장은 식과 맞지 않는다. 실제 변화는 자료로 확인해야 한다.",
      mentions: ["돈의 양", "쓰인 횟수"],
    },
    {
      label: "비중",
      title: "물가를 하나로 만들 때도 선택이 들어간다",
      subtitle: "품목마다 다른 기준",
      diagram: compare("여러 해 비교", "평균의 비중",
        ["빵값", "얼마나 반영할까"], ["석탄값", "얼마나 반영할까"],
        ["물가 수준", "비중에 따라 변함"], ["남은 물량", "가격 변화를 뺌"]),
      takeaway: "**빵값**과 석탄값에 둔 비중이 물가 수준에 남는다",
      narration: "빵값과 석탄값의 변화를 한 수로 묶으려면 비중부터 정한다. 그 물가 수준으로 나눈 뒤의 숫자에도 이 선택이 남는다.",
      mentions: ["빵값", "석탄값"],
    },
  ],
};

export const PRICE_OUT: ShortExplainerSpec = {
  id: "ec-prices-out",
  tag: "통계의 기준",
  question: "무엇으로 나눠야 할까?",
  scenes: [
    {
      label: "금액",
      title: "두 해의 거래액이 다를 때",
      subtitle: "비교할 항목",
      diagram: compare("거래액 변화", "금액의 두 부분",
        ["가격", "물가 수준"], ["수량", "거래한 양"],
        ["먼저 확인", "품목과 비중"], ["다음 확인", "실제 물량 변화"]),
      takeaway: "**가격**이 변한 몫을 걷어 내야 수량을 견줄 수 있다",
      narration: "거래액이 늘어도 가격이 올랐는지 수량이 늘었는지 구별해야 한다. 물가를 어떤 품목과 비중으로 구했는지 먼저 확인한다.",
      mentions: ["가격", "수량"],
    },
    {
      label: "사람 수",
      title: "한 사람 몫을 구할 때의 순서",
      subtitle: "같은 기준의 생산",
      diagram: compare("두 나눗셈", "순서가 다름",
        ["첫째", "물가로 나눔"], ["둘째", "사람 수로 나눔"],
        ["생산한 양", "가격 변화를 뺌"], ["한 사람 평균", "살림을 견줌"]),
      takeaway: "**생산한 양**을 같은 기준으로 맞춘 뒤 한 사람 평균을 구한다",
      narration: "두 해에 생산한 양이 얼마나 다른지 확인한다. 그 뒤에 각각 인구로 나누면 한 사람 평균이 나온다.",
      mentions: ["생산한 양", "한 사람 평균"],
    },
    {
      label: "실업률",
      title: "이제 누구를 셀지 정해야 한다",
      subtitle: "다음 글의 질문",
      diagram: compare("사람을 센다", "실업률의 기준",
        ["분자", "누가 실업자인가"], ["분모", "누구와 견주나"],
        ["세 조건", "실업자를 구별"], ["계산 기준", "어디까지 셀까"]),
      takeaway: "**세 조건** 중 하나가 바뀌면 실업률도 달라질 수 있다",
      narration: "국제 기준에는 실업자를 가리는 세 조건이 있다. 다음 글에서는 분자에 넣을 사람과 분모에 넣을 사람을 고른다.",
      mentions: ["분자", "세 조건"],
    },
  ],
};
