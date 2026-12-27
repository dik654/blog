// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["1권 돈과 청구권", "상품별 청구권", "지급 방향"], origin: { x: 222, y: 25 } },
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
  id: "fn-product-rights",
  tag: "지급 방향",
  question: "누가 누구에게 돈을 줄까?",
  scenes: [
    {
      label: "창구",
      title: "같은 창구에 맡긴 돈의 출처",
      subtitle: "4.1 · 지급 방향",
      diagram: compare("은행 창구", "받을 돈", "예금", "은행이 갚음", "펀드", "운용 결과"),
      takeaway: "같은 은행 창구에서 가입해도 **펀드**로 받을 돈은 운용 결과에 따라 달라진다.",
      narration: "예금 계약을 맺은 은행은 원리금을 갚을 의무가 있다.",
      mentions: ["은행 창구", "운용 결과"],
    },
    {
      label: "지급자",
      title: "증권을 판 곳과 갚는 곳",
      subtitle: "4.1 · 지급 방향",
      diagram: compare("증권 한 건", "누구의 의무?", "판매사", "상품 소개", "발행자", "약정액 지급"),
      takeaway: "증권을 소개한 판매사와 돈을 갚을 **발행자**가 다를 수 있다.",
      narration: "판매사에 수수료를 내더라도 약정액 지급 의무가 누구에게 있는지 별도로 확인한다.",
      mentions: ["약정액 지급", "판매사"],
    },
    {
      label: "방향",
      title: "1년 뒤에 돈이 오가는 방향",
      subtitle: "4.1 · 지급 방향 (가정)",
      diagram: compare("1000만 원", "1년 뒤", "예금 연 4%", "1040만 원 받음", "대출 연 6%", "1060만 원 냄"),
      takeaway: "1000만 원을 맡겼다면 **1040만 원**을 받고 빌렸다면 **1060만 원**을 낸다.",
      narration: "약속대로 만기에 한꺼번에 주고받는다고 본다. 세금과 수수료, 월별 날짜 차이는 뺐다.",
      mentions: ["1000만 원"],
    },
    {
      label: "시점",
      title: "계약을 언제 끝낼까?",
      subtitle: "4.1 · 지급 방향",
      diagram: compare("계약서", "지급 시점", "만기", "약정 조건", "중도 해지", "해지액과 비용"),
      takeaway: "계약서에서 **중도 해지** 때 받을 금액과 비용을 따로 찾는다.",
      narration: "만기까지 기다려야 적용되는 약정 조건이 있을 수 있다.",
      mentions: ["약정 조건", "중도 해지"],
    },
    {
      label: "시기",
      title: "언제 쓸 돈일까?",
      subtitle: "4.1 · 지급 방향",
      diagram: compare("필요한 돈", "시기", "다음 달 생활비", "제때 인출", "사고 비용", "위험 분담"),
      takeaway: "다음 달 생활비는 **제때 인출**할 수 있어야 한다. 사고 비용은 발생 시점부터 불확실하다.",
      narration: "여럿이 위험을 나눠 부담하는 계약에는 사고로 인정할 조건이 붙는다.",
      mentions: ["다음 달 생활비", "제때 인출"],
    },
    {
      label: "연금",
      title: "퇴직 후 받을 금액의 기준",
      subtitle: "4.1 · 지급 방향",
      diagram: compare("퇴직연금", "급여의 기준", "확정급여", "급여 산식", "확정기여", "적립·운용 결과"),
      takeaway: "확정급여는 **급여 산식**을 약속하고 확정기여는 적립액과 운용 결과에 따라 급여가 달라진다.",
      narration: "연금 계좌 안에 어떤 상품을 담았는지도 구별한다.",
      mentions: ["급여 산식", "확정급여"],
    },
    {
      label: "총이자",
      title: "1000만 원을 1년 빌린 이자",
      subtitle: "4.1 · 지급 방향 (가정)",
      diagram: compare("연 6% 대출", "총이자", "만기에 갚기", "60만 원", "원금균등 상환", "32만5000원"),
      takeaway: "만기에 갚으면 **60만 원**이다. 원금을 매달 같은 액수로 갚으면 **32만5000원**이다.",
      narration: "월 0.5%로 계산하면 원금균등 상환에서는 달마다 이자가 붙는 잔액이 줄어든다.",
      mentions: ["32만5000원", "원금균등 상환"],
    },
    {
      label: "조건",
      title: "같은 증권도 팔 때가 다르다",
      subtitle: "4.1 · 지급 방향 (가정)",
      diagram: compare("원금 지급 약속", "발행자 신용", "만기 이행", "1000만 원", "중도상환 예시", "960만 원"),
      takeaway: "만기에 **1000만 원**을 약속한 증권이라도 중도상환 때 **960만 원**으로 평가될 수 있다.",
      narration: "중도상환액은 가정이다. 발행자에게 지급할 능력이 있는지도 살펴야 한다.",
      mentions: ["1000만 원", "960만 원"],
    },
    {
      label: "제도",
      title: "한국의 일반 예금보호 한도",
      subtitle: "4.1 · 지급 방향",
      diagram: compare("원금과 이자", "같은 회사 1인", "1억300만 원", "한도 1억 원", "한도 초과", "300만 원"),
      takeaway: "2025년 9월 1일부터 한 회사에서 일반 보호 대상 예금에 **1억 원** 한도를 적용하면 300만 원이 넘는다.",
      narration: "한 사람의 원금 9900만 원과 소정의 이자 400만 원을 합한 경우다.",
      mentions: ["300만 원"],
    },
    {
      label: "재원",
      title: "상품에서 나온 돈의 출처",
      subtitle: "4.1 · 지급 방향 (가정)",
      diagram: compare("수익과 손실", "보유 자산", "리츠 임대료 100", "지출 뒤 25", "MMF 1000만 원", "손실 뒤 995만 원"),
      takeaway: "리츠는 임대료에서 지출을 빼고, **MMF**는 보유 자산의 손실도 반영한다.",
      narration: "리츠에서 현금 25가 남는 계산과 펀드 지분이 995만 원으로 줄어드는 예는 별개다.",
      mentions: ["보유 자산"],
    },
  ],
};
