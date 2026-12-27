// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["1권 돈과 청구권", "은행과 결제", "레포 거래"], origin: { x: 66, y: 173 } },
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
  id: "fn-repo",
  tag: "레포 거래",
  question: "국채로 하루 얼마를 빌릴까?",
  scenes: [
    {
      label: "국채",
      title: "국채를 오래 보유하고 싶은 회사",
      subtitle: "2.4 · 레포 거래 (가정)",
      diagram: compare("국채 100억 원", "오늘 지급", "필요한 것", "하루 쓸 현금", "되살 약속", "국채를 넘김"),
      takeaway: "**국채**를 되사기로 약속하고 오늘 필요한 돈을 마련한다.",
      narration: "회사는 국채 100억 원을 계속 갖고 싶지만 오늘은 현금이 필요하다. 증권을 넘기고 나중에 되살 가격을 약속한다.",
      mentions: ["국채 100억 원"],
    },
    {
      label: "날짜",
      title: "오늘과 만기에 현금의 방향이 바뀐다",
      subtitle: "2.4 · 레포 거래",
      diagram: compare("같은 회사", "두 날짜", "오늘", "증권을 넘김", "만기", "증권을 돌려받음"),
      takeaway: "**오늘** 받은 돈에 이자를 더해 만기에 돌려준다.",
      narration: "오늘은 회사가 증권을 주고 현금을 받는다. 만기에는 약속한 돈을 내고 동등한 증권을 받는다.",
      mentions: ["오늘", "만기"],
    },
    {
      label: "하루",
      title: "국채 시가에서 5%를 공제한다",
      subtitle: "2.4 · 레포 거래 (가정)",
      diagram: compare("국채 100억 원", "연 3.65%", "5% 공제", "95억 원 조달", "365일 기준", "하루 이자 95만"),
      takeaway: "처음 빌린 돈은 **95억 원**이고 하루 이자는 95만 원이다.",
      narration: "5% 공제 후 받은 금액에 연 3.65%를 적용한다. 하루 이자는 연간 이자를 365로 나눈 값이다.",
      mentions: ["연 3.65%", "5% 공제"],
    },
    {
      label: "계약",
      title: "받은 현금과 되살 값을 비교한다",
      subtitle: "2.4 · 레포 거래 (가정)",
      diagram: compare("시가 100억 원", "계약 금액", "오늘 조달", "95억 원", "내일 환매", "95억 95만 원"),
      takeaway: "내일 낼 돈은 **95억 원**에 하루 이자 95만 원을 더한 금액이다.",
      narration: "내일 환매할 가격과 오늘 조달한 돈을 구분한다. 가격 변동에 따라 담보를 더 낼 조건도 계약에 적는다.",
      mentions: ["오늘 조달", "95억 원"],
    },
    {
      label: "여유",
      title: "중간에 국채값이 떨어지면",
      subtitle: "2.4 · 레포 거래 (가정)",
      diagram: compare("현금 제공자", "대금 회수", "처음 남긴 여유", "5억 원", "매각하는 동안", "가격 하락 가능"),
      takeaway: "**5억 원**은 증권을 팔기까지 생길 손실에 대비한 여유다.",
      narration: "차입자가 갚지 못하면 현금 제공자는 증권을 팔아야 한다. 그사이 가격이 내리거나 매각 비용이 들 수 있다.",
      mentions: ["현금 제공자", "5억 원"],
    },
    {
      label: "이름",
      title: "같은 계약을 두 편에서 본다",
      subtitle: "2.4 · 레포 거래",
      diagram: compare("환매조건부매매", "거래 방향", "팔고 되사는 쪽", "레포", "사고 되파는 쪽", "역레포"),
      takeaway: "두 이름을 따로 세면 **같은 거래**가 두 번 잡힌다.",
      narration: "레포와 역레포는 보는 방향이 다르다. 처음 증권값에서 공제하는 비율을 헤어컷이라고 한다.",
      mentions: ["역레포", "레포"],
    },
    {
      label: "부족액",
      title: "국채값이 90억 원으로 내린다",
      subtitle: "2.4 · 레포 거래 (가정)",
      diagram: compare("갚을 돈 95억", "담보 90억 원", "헤어컷 5%", "인정 85.5억 원", "헤어컷 10%", "인정 81억 원"),
      takeaway: "**헤어컷 10%**라면 갚을 돈보다 14억 원 모자란다.",
      narration: "누적 이자를 생략했다. 헤어컷 5%에서는 현금 9.5억 원이 부족하다. 같은 인정률로 담보를 더 내면 10억 원이 필요하다.",
      mentions: ["헤어컷 10%", "헤어컷 5%"],
    },
    {
      label: "분모",
      title: "어떤 금액을 분모로 쓰는지 확인한다",
      subtitle: "2.4 · 레포 거래 (가정)",
      diagram: compare("시가 100억 원", "현금 95억 원", "5를 100으로", "헤어컷 5%", "100을 95로", "약 105.26%"),
      takeaway: "**헤어컷 5%**를 담보 비율 105%로 쓰면 분모가 달라진다.",
      narration: "현금 95억 원을 기준으로 증권값을 표시한 담보 비율은 약 105.26%다. 공제율은 시가를 기준으로 구한다.",
      mentions: ["약 105.26%", "현금 95억 원"],
    },
    {
      label: "중앙은행",
      title: "처음에 누가 현금을 주는지 찾는다",
      subtitle: "2.4 · 레포 거래",
      diagram: compare("중앙은행", "거래 첫날", "증권 매입", "준비금 공급", "증권 매각", "준비금 흡수"),
      takeaway: "**중앙은행**이 먼저 증권을 사면 일시적으로 자금을 공급한다.",
      narration: "증권 매입과 반대 방향인 증권 매각은 준비금을 흡수한다. 실제 대상과 만기는 공고로 확인해야 한다.",
      mentions: ["증권 매입", "증권 매각"],
    },
    {
      label: "만기",
      title: "내일 계약 연장을 거절당한다",
      subtitle: "2.4 · 레포 거래 (가정)",
      diagram: compare("환매 대금", "95억 95만 원", "원금", "95억 원", "정산 시 평가", "90억 원"),
      takeaway: "원금만 놓고도 **5억 원**이 모자란다.",
      narration: "환매와 연계한 매각이나 계약 종료 정산에서 90억 원만 인정된 경우다. 이미 넘긴 증권을 차입자가 마음대로 팔 수는 없다.",
      mentions: ["90억 원", "원금"],
    },
  ],
};
