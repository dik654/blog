// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["2권 계약과 위험", "계약별 지급", "금리 스왑"], origin: { x: 66, y: 173 } },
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
  id: "fn-swap",
  tag: "금리 스왑",
  question: "10억 원이 다 오갈까?",
  scenes: [
    {
      label: "설비",
      title: "대출을 받은 뒤에 이자가 바뀐다",
      subtitle: "1.4 · 금리 스왑",
      diagram: compare("공장 설비", "금리 변화", "대출만 유지", "이자 변동", "스왑을 결합", "고정 부담 가능"),
      takeaway: "설비 대출만 유지하면 이자가 바뀐다. **스왑을 결합**해 변동 이자를 상쇄할 수 있다.",
      narration: "기준금리와 기간, 원금 등이 맞고 두 계약이 이행된다는 가정이다.",
      mentions: ["대출만 유지", "스왑을 결합"],
    },
    {
      label: "방향",
      title: "세 당사자의 돈을 연결한다",
      subtitle: "1.4 · 금리 스왑",
      diagram: compare("회사", "변동 이자", "대출 계약", "은행에 지급", "스왑 계약", "상대에게서 수취"),
      takeaway: "회사가 은행에 내는 **변동 이자**를 다른 계약에서 받으면 회사가 낼 고정 이자만 남는다.",
      narration: "두 계약이 다르므로 한쪽에서 돈이 늦게 들어와도 다른 쪽에는 제때 내야 할 수 있다.",
      mentions: ["변동 이자", "회사"],
    },
    {
      label: "차액",
      title: "10억 원을 기준으로 1년 이자를 계산한다",
      subtitle: "1.4 · 금리 스왑 (가정)",
      diagram: compare("회사 스왑", "이자 차액", "변동 6% 수취", "6000만 원", "고정 4% 지급", "4000만 원"),
      takeaway: "회사가 스왑에서 **6000만 원**을 받고 4000만 원을 내면 연간 차액 2000만 원이 들어온다.",
      narration: "은행에는 6000만 원을 낸다. 가산금리가 없고 기간과 날짜가 일치하는 경우다.",
      mentions: ["6000만 원", "4000만 원"],
    },
    {
      label: "어긋남",
      title: "대출 이자율에 가산금리가 있다",
      subtitle: "1.4 · 금리 스왑 (가정)",
      diagram: compare("대출 6%", "스왑 기준 5%", "고정 4%", "약속한 부담", "가산 1%", "별도로 부담"),
      takeaway: "대출 6%에서 스왑 기준 5%를 상쇄해도 **가산 1%**는 회사가 더 부담한다.",
      narration: "고정 4%에 더해 신용 때문에 붙는 비용이다. 날짜가 달라도 차이가 남을 수 있다.",
      mentions: ["스왑 기준 5%", "대출 6%"],
    },
    {
      label: "원금",
      title: "기존 설비를 그대로 둔다",
      subtitle: "1.4 · 금리 스왑 (가정)",
      diagram: compare("설비 10억 원", "필요한 것", "이자만 고정", "대출 유지", "외화 원금 필요", "원금 교환 가능"),
      takeaway: "이자만 고정하면 **대출 유지**가 가능하고 외화 원금이 필요하면 원금을 교환할 수도 있다.",
      narration: "원금을 실제로 주고받는지는 계약 조건으로 정한다.",
      mentions: ["이자만 고정", "대출 유지"],
    },
    {
      label: "계약",
      title: "스왑마다 지급 조건이 다르다",
      subtitle: "1.4 · 금리 스왑",
      diagram: compare("스왑", "지급 기준", "금리 스왑", "이자율", "신용부도스왑", "신용 사건"),
      takeaway: "금리 스왑은 **이자율**로 지급액을 구한다. 신용부도스왑은 계약에 정한 신용 사건이 중요하다.",
      narration: "명목원금은 지급액의 계산 기준이다. 오늘 계약을 대체할 때의 가치와 구별한다.",
      mentions: ["신용부도스왑", "금리 스왑"],
    },
    {
      label: "변동",
      title: "기준금리가 6%에서 2%로 내리면",
      subtitle: "1.4 · 금리 스왑 (가정)",
      diagram: compare("회사 순지출", "합계 4000만 원", "은행 6000만 원", "스왑 2000만 수취", "은행 2000만 원", "스왑 2000만 지급"),
      takeaway: "은행에 덜 내도 스왑 차액을 받다가 내게 되므로 두 경우의 **회사 순지출**은 4000만 원으로 같다.",
      narration: "10억 원을 기준으로 이율을 맞춘 두 계약에 가산금리는 없다고 가정한다.",
      mentions: ["회사 순지출"],
    },
    {
      label: "정의",
      title: "고정 지급액의 계산 기준",
      subtitle: "1.4 · 금리 스왑 (가정)",
      diagram: compare("명목원금 10억 원", "고정 연 4%", "1년 지급액", "4000만 원", "분기 지급액", "기간 비율 반영"),
      takeaway: "**1년 지급액**은 4000만 원이다. 분기라면 연이율에 실제 기간 비율을 곱한다.",
      narration: "이 예의 금리를 현재 시장 수준으로 읽으면 안 된다. 실제 계약서의 기준금리와 대체 조항을 확인한다.",
      mentions: ["4000만 원", "1년 지급액"],
    },
    {
      label: "신용",
      title: "채권 10억 원에서 부도가 났다",
      subtitle: "1.4 · 금리 스왑 (가정)",
      diagram: compare("회수율 40%", "계약 이행 가정", "채권에서 회수", "4억 원", "CDS로 보상", "6억 원"),
      takeaway: "채권에서 **4억 원**을 회수하면 남은 6억 원은 신용 사건과 결제 조건에 맞을 때 보상받을 수 있다.",
      narration: "보호 매도자가 약속을 지켜야 한다. 정기 지급액은 따로 계산한다.",
      mentions: ["4억 원", "6억 원"],
    },
    {
      label: "노출",
      title: "오늘 계약을 다시 맺는다면",
      subtitle: "1.4 · 금리 스왑 (가정)",
      diagram: compare("계약의 가치", "오늘의 시가", "10억 원", "이자 계산 기준", "2000만 원", "당기 차액"),
      takeaway: "남은 돈의 현재가치로 구한 **오늘의 시가**는 10억 원이나 당기에 받을 2000만 원과 구별한다.",
      narration: "대출자와 보호 매도자가 함께 부도날 위험, 담보 처분과 상계의 법적 효력도 따로 살핀다.",
      mentions: ["2000만 원", "오늘의 시가"],
    },
  ],
};
