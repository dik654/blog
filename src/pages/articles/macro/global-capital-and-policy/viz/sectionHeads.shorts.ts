import type { ShortDiagram, ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [name: string, value: string];

// 한 번의 선택에서 출발한다. 두 경우를 비교할 때는 왼쪽과 오른쪽을 각각 아래로 읽는다.
const compare = (topic: string, rule: string, a: Cell, b: Cell, c: Cell, d: Cell): ShortDiagram => ({
  nodes: [
    { id: "pick", x: C[0], y: R[0], label: "한 번의 선택", role: topic, tone: "accent" },
    { id: "rule", x: C[1], y: R[0], label: "환율과 원금", role: rule, tone: "base" },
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

export const FX_START: ShortExplainerSpec = {
  id: "ec-fx-start",
  tag: "원화와 달러",
  question: "갚을 돈이 왜 달라질까?",
  scenes: [
    {
      label: "계약",
      title: "버는 통화와 빌린 통화가 다르다",
      subtitle: "한 회사의 예 (가정)",
      diagram: compare("갚을 돈 준비", "두 통화",
        ["국내 매출", "원화로 받음"], ["해외 차입", "달러로 빌림"],
        ["쓸 수 있는 돈", "원화"], ["계약상 원금", "1억 달러"]),
      takeaway: "**국내 매출**로 받은 돈을 달러로 바꿔 갚는다",
      narration: "해외 차입 원금이 1억 달러고 국내 매출은 원화로 받는다. 달러가 따로 없다면 원화를 바꿔 마련해야 한다.",
      mentions: ["국내 매출", "해외 차입"],
    },
    {
      label: "변화",
      title: "원금과 이자에 다른 수를 곱한다",
      subtitle: "1억 달러 기준 (가정)",
      diagram: compare("부담 계산", "바뀐 조건",
        ["환율", "1000원→1200원"], ["연 이자율", "4% → 6%"],
        ["원금 환산", "1000억→1200억"], ["연 이자 환산", "40억→72억"]),
      takeaway: "**원금 환산**에는 환율을, 연 이자 환산에는 금리와 환율을 쓴다",
      narration: "환율이 오르면 원금 환산 금액이 달라진다. 연 이자율까지 바뀌면 달러로 낼 이자부터 다시 구한다.",
      mentions: ["환율", "연 이자율"],
    },
    {
      label: "시점",
      title: "장부의 변화와 당장 필요한 돈은 다르다",
      subtitle: "다음 해 만기 (가정)",
      diagram: compare("언제 내야 할까", "날짜를 구분",
        ["원금 상환", "만기를 확인"], ["이자 지급", "적용 금리를 확인"],
        ["연장한 몫", "나중에 갚음"], ["지급일", "따로 확인"]),
      takeaway: "**원금 상환**에 앞서 얼마를 연장할 수 있는지도 확인한다",
      narration: "원금 상환과 이자 지급의 날짜는 따로 볼 일이다. 연장한 몫과 당장 갚을 몫을 구별하면 현금이 얼마나 필요한지 알 수 있다.",
      mentions: ["원금 상환", "이자 지급"],
    },
  ],
};

export const POLICY_TO_FIRM: ShortExplainerSpec = {
  id: "ec-fx-policy",
  tag: "정책과 계약",
  question: "어디서 조건이 바뀔까?",
  scenes: [
    {
      label: "공급",
      title: "해외 자금의 조건이 변하는 경우",
      subtitle: "가능한 경로",
      diagram: compare("돈을 빌리자", "정책의 영향",
        ["정책 당국", "거래 규칙"], ["은행과 투자자", "자금 조달"],
        ["공급 조건", "비용에 영향"], ["회사에 제안", "금리와 만기"]),
      takeaway: "**정책 당국**의 결정은 은행과 투자자가 돈을 구하는 조건에 영향을 준다",
      narration: "정책 당국이 정한 거래 규칙과 조달 비용을 은행과 투자자가 살핀다. 회사에 어떤 통화로 얼마 동안 빌려줄지도 정해야 한다.",
      mentions: ["정책 당국", "은행과 투자자"],
    },
    {
      label: "지급",
      title: "원화 수입을 달러로 바꾼다",
      subtitle: "달러 차입 (가정)",
      diagram: compare("회사에 도착", "갚을 조건",
        ["수입", "원화로 벌어들임"], ["지급", "달러로 갚음"],
        ["환전", "적용 환율"], ["대출 이자", "계약 금리"]),
      takeaway: "**환전**에 드는 돈과 대출 이자를 따로 본다",
      narration: "들어온 돈으로 환전하고 대출 이자를 낸다. 회사 수입과 지급의 통화가 다르면 같은 금액을 빌려도 원화로 갚을 돈이 달라진다.",
      mentions: ["환전", "대출 이자"],
    },
    {
      label: "지출",
      title: "회사가 현금을 더 구해야 한다면",
      subtitle: "원금이 모자랄 때 (가정)",
      diagram: compare("지출을 정함", "회사 선택",
        ["설비투자", "당장 쓸까"], ["보유 자산", "언제 팔까"],
        ["계획을 미룸", "수요에 영향 가능"], ["일부 매각", "가격에 영향 가능"]),
      takeaway: "돈이 모자라면 **설비투자**를 미루거나 보유 자산을 팔 수 있다",
      narration: "여러 회사가 설비투자를 미루거나 보유 자산을 팔면 관련 수요나 가격이 달라질 수 있다. 정책이 실제 원인인지까지 확인한 것은 아니다.",
      mentions: ["설비투자", "보유 자산"],
    },
  ],
};

export const DATES: ShortExplainerSpec = {
  id: "ec-fx-dates",
  tag: "계약 날짜",
  question: "두 날짜가 같을까?",
  scenes: [
    {
      label: "만기",
      title: "원금을 갚는 날과 이자율이 바뀌는 날",
      subtitle: "원금 1억 달러 (가정)",
      diagram: compare("계약을 읽음", "날짜를 나눔",
        ["만기", "원금 지급"], ["금리 재설정", "이자율 변경"],
        ["다음 해", "원금 전액 만기"], ["연 4% → 6%", "변경일 확인"]),
      takeaway: "**만기**와 금리 재설정은 서로 다른 조건이다",
      narration: "만기는 원금을 갚아야 하는 날이다. 금리 재설정 날짜는 대출 이자율을 다시 정하는 날이다.",
      mentions: ["만기", "금리 재설정"],
    },
    {
      label: "고정금리",
      title: "시장금리가 올라도 계약을 읽어야 한다",
      subtitle: "두 가지 계약 (가정)",
      diagram: compare("시장금리 상승", "조건별 비교",
        ["고정금리", "계약 금리 유지"], ["재설정 조건", "정한 날에 변경"],
        ["기존 이자율", "당장 그대로"], ["새 이자율", "계약에 따름"]),
      takeaway: "**고정금리**라면 시장금리가 올라도 기존 이자율은 당장 바뀌지 않는다",
      narration: "고정금리와 재설정 조건은 구별해야 한다. 같은 시장 변화라도 새 이자율이 언제 적용되는지에 따라 지금 낼 이자가 다르다.",
      mentions: ["고정금리", "새 이자율"],
    },
    {
      label: "입금",
      title: "같은 날 달러 수입이 확실하다면",
      subtitle: "원금을 전부 갚는 경우 (가정)",
      diagram: compare("수출대금 확인", "만기 입금",
        ["국내 매출", "원화로 받음"], ["수출대금 수령", "1억 달러 확실"],
        ["1억 달러 필요", "환전을 거침"], ["원금 충당", "추가 환전 없음"]),
      takeaway: "**수출대금 수령**과 상환일이 맞으면 그 돈으로 원금을 갚는다",
      narration: "원화로만 버는 회사는 달러를 구해야 한다. 같은 날 수출대금 수령이 확실하면 그 1억 달러를 원금 충당에 쓸 수 있다.",
      mentions: ["수출대금 수령", "원금 충당"],
    },
  ],
};

export const CREDIT_SCOPE: ShortExplainerSpec = {
  id: "ec-credit-data",
  tag: "신용 통계",
  question: "합계에서 무엇이 빠질까?",
  scenes: [
    {
      label: "합계",
      title: "은행 대출과 국제채를 살핀다",
      subtitle: "BIS 글로벌 유동성 지표",
      diagram: compare("조달 규모", "통계 범위",
        ["은행 대출", "대출을 통해 차입"], ["국제채", "채권으로 차입"],
        ["비은행 차입자", "빌린 돈"], ["표시 통화", "외화 신용 확인"]),
      takeaway: "**은행 대출**과 국제채로 비은행 차입자가 빌린 돈을 본다",
      narration: "BIS 지표는 은행 대출과 국제채를 추적한다. 외화로 표시한 신용이 주요 관심 대상이므로 표시 통화를 확인한다.",
      mentions: ["은행 대출", "국제채"],
    },
    {
      label: "회사",
      title: "같은 1억 달러에서 출발한다",
      subtitle: "8000만 달러 연장 (가정)",
      diagram: compare("만기 원금", "개별 회사",
        ["빌린 돈", "1억 달러"], ["연장한 돈", "8000만 달러"],
        ["합계의 범위", "차입 규모"], ["직접 마련", "2000만 달러"]),
      takeaway: "**빌린 돈**과 지금 직접 마련할 돈은 다르다",
      narration: "빌린 돈에서 연장한 돈을 빼면 원금으로 2000만 달러가 필요하다. 차입 규모만 봐서는 이 차이를 알 수 없다.",
      mentions: ["빌린 돈", "연장한 돈"],
    },
    {
      label: "남는 위험",
      title: "같은 날 들어오는 돈을 더 확인한다",
      subtitle: "이자는 별도 (가정)",
      diagram: compare("원금 부족", "같은 차입액",
        ["원화 수입만", "240억 원 필요"], ["수출대금", "2000만 달러"],
        ["현금 200억 원", "40억 원 부족"], ["원금 충당", "같은 날 입금"]),
      takeaway: "**수출대금**으로 갚으려면 받을 날짜와 확실성도 확인한다",
      narration: "수출대금이 언제 들어오는지는 회사 장부에서 확인한다. 같은 날 2000만 달러를 확실히 받으면 원금 충당에 쓸 수 있다. 선도 계약도 따로 봐야 한다.",
      mentions: ["수출대금", "원금 충당"],
    },
  ],
};
