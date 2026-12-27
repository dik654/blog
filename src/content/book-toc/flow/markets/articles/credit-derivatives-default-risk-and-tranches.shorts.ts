// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["2권 계약과 위험", "부도와 손실", "신용 보호"], origin: { x: 222, y: 25 } },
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
  id: "fn-cds",
  tag: "신용 보호",
  question: "1억 원에서 얼마를 받을까?",
  scenes: [
    {
      label: "계약",
      title: "회사채를 그대로 둔다면?",
      subtitle: "5.1 · 신용 보호 (가정)",
      diagram: compare("회사채 1억 원", "은행이 보유", "평소", "프리미엄 지급", "신용사건", "보전금 수취"),
      takeaway: "은행은 회사채 1억 원을 보유한 채 프리미엄을 낸다. **신용사건** 때 계약 조건에 따라 보전금을 받는다.",
      narration: "은행이 보유한 1억 원짜리 회사채에서 나오는 돈과 신용보호 계약에서 나오는 돈을 따로 기록하자.",
      mentions: ["회사채 1억 원", "은행이 보유"],
    },
    {
      label: "결제",
      title: "부실채권을 넘겨야 할까?",
      subtitle: "5.1 · 신용 보호",
      diagram: compare("보호매수자", "결제 방식", "현물결제", "채권 주고 액면", "현금결제", "차액만 수취"),
      takeaway: "**현물결제** 때는 인도할 수 있는 채권을 건넨다. 현금결제 때는 액면과 회수 가치의 차액을 받는다.",
      narration: "회사가 빚을 못 갚으면 누가 은행에 어떤 방식으로 돈을 줄까?",
      mentions: ["현물결제", "현금결제"],
    },
    {
      label: "금액",
      title: "얼마를 내고 받을까?",
      subtitle: "5.1 · 신용 보호 (가정)",
      diagram: compare("명목 1억 원", "한 해 가정", "스프레드 2%", "연 200만 원", "회수율 40%", "6,000만 원"),
      takeaway: "**회수율 40%**면 액면의 60%인 6,000만 원이 보호 지급액이다. 연 프리미엄은 200만 원이다.",
      narration: "부도 강도는 단순 모형에서 연 2%를 손실률 60%로 나눈 약 3.33%다.",
      mentions: ["6,000만 원", "회수율 40%"],
    },
    {
      label: "구간",
      title: "먼저 얼마를 잃을까?",
      subtitle: "5.1 · 신용 보호 (가정)",
      diagram: compare("지수 1억 원", "누적손실", "0~3%", "첫 300만 원", "3~7%", "다음 400만 원"),
      takeaway: "**지수 1억 원**에서 0~3%가 먼저 300만 원까지 부담하고 3~7%가 다음 400만 원까지 부담한다.",
      narration: "여러 회사가 낸 손실을 한데 모으면 어느 구간부터 줄어들까?",
      mentions: ["다음 400만 원", "지수 1억 원"],
    },
    {
      label: "집중",
      title: "평균 손실이 같다면?",
      subtitle: "5.1 · 신용 보호 (가정)",
      diagram: compare("평균 400만 원", "열 가지 상황", "각각 400만 원", "선순위 0", "한 번 4천만 원", "평균 330만 원"),
      takeaway: "열 가지 상황 중 하나에서만 큰 손실이 나면 **선순위** 구간의 기대손실도 커질 수 있다.",
      narration: "각 상황의 확률이 같다. 7%를 넘는 구간의 기대손실은 첫 경우 0, 두 번째 경우 330만 원이다.",
      mentions: ["열 가지 상황"],
    },
    {
      label: "개념",
      title: "어떤 비율을 쓸까?",
      subtitle: "5.1 · 신용 보호",
      diagram: compare("신용보호", "계산 시점", "스프레드", "정기 프리미엄", "회수율", "남은 가치"),
      takeaway: "**스프레드**는 보호의 대가를 구할 때 쓴다. 회수율로 손실을 구한 뒤 트랜치별로 나눈다.",
      narration: "정기적으로 내는 돈과 부도 뒤 남는 몫, 누적손실을 나누는 순서를 연결해 보자.",
      mentions: ["스프레드", "회수율"],
    },
    {
      label: "경매",
      title: "최종가격 40의 뜻은?",
      subtitle: "5.1 · 신용 보호 (가정)",
      diagram: compare("현금결제", "액면 100", "최종가격 40", "회수 40%", "남은 차액", "손실 60%"),
      takeaway: "신용사건을 인정하고 경매에서 **최종가격 40**이 나오면 현금결제 손실률은 60%다.",
      narration: "기업이 어렵다는 소식이 나왔다고 곧바로 돈을 주는 계약은 아니다. 정산까지 어떤 과정을 거칠까?",
      mentions: ["최종가격 40", "현금결제"],
    },
    {
      label: "판단",
      title: "회사가 어렵기만 해도 될까?",
      subtitle: "5.1 · 신용 보호",
      diagram: compare("ISDA 자료", "계약 정의", "신용사건 판단", "해당 여부", "결제 절차", "경매와 인도"),
      takeaway: "**신용사건 판단**은 계약에서 정한 기준에 따른다. 일반적인 경영난이 곧 지급 사유가 되지는 않는다.",
      narration: "같은 사건과 채무를 두고 당사자마다 판단이 엇갈리면 결제 금액도 달라질 수 있다.",
      mentions: ["신용사건 판단"],
    },
    {
      label: "상관",
      title: "선순위도 잃을 수 있을까?",
      subtitle: "5.1 · 신용 보호",
      diagram: compare("BIS 자료", "지수 트랜치", "첫 손실 구간", "작은 손실 부담", "선순위", "공동 충격 위험"),
      takeaway: "**첫 손실 구간**은 작은 손실도 부담한다. 여러 기업이 동시에 무너지면 선순위도 손실을 볼 수 있다.",
      narration: "누적손실의 평균이 같아도 어느 구간에 손실이 집중되는지에 따라 계약의 위험은 달라진다.",
      mentions: ["첫 손실 구간", "선순위"],
    },
    {
      label: "잔여",
      title: "채권과 보호가 어긋난다면?",
      subtitle: "5.1 · 신용 보호",
      diagram: compare("실제 채권", "CDS 비교", "기준채무 차이", "가격차 변동", "공동부도", "보전금 미수"),
      takeaway: "실제 채권과 기준채무가 다르면 가격 차이가 바뀐다. **공동부도** 때는 보호금을 받지 못할 수 있다.",
      narration: "채권과 계약의 차이부터 보호를 제공한 쪽의 지급 능력까지 확인한다.",
      mentions: ["실제 채권", "공동부도"],
    },
  ],
};
