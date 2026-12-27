// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["5권 정산과 손실", "인도와 기록", "축산 정산"], origin: { x: 66, y: 99 } },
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
  id: "fn-cows",
  tag: "축산 정산",
  question: "소를 넘길까, 차액을 받을까?",
  scenes: [
    {
      label: "규정 단위",
      title: "만기에 무엇을 줄까?",
      subtitle: "6.3 · 축산 정산",
      diagram: compare("생우", "4만 파운드", "비육우", "5만 파운드", "실물인도", "지수 현금정산"),
      takeaway: "생우는 실물인도, 비육우는 지수 현금정산 계약이다.",
      narration: "소 가격을 헤지하는 선물 두 종목을 만기까지 보유하면 각각 무엇을 주고받을까?",
      mentions: ["지수 현금정산", "실물인도"],
    },
    {
      label: "정보",
      title: "어떤 자료를 쓸까?",
      subtitle: "6.3 · 축산 정산",
      diagram: compare("생우 등급", "시설과 계량", "적격 거래", "지역과 무게", "수율 조정", "지수 산출"),
      takeaway: "생우 등급은 실제 소로 판정하고 지수는 적격 거래 자료로 계산한다.",
      narration: "실물을 넘길 때 필요한 정보와 현금으로 정산할 때 필요한 자료를 비교한다.",
      mentions: ["생우 등급", "적격 거래"],
    },
    {
      label: "손익",
      title: "가격 차이는 얼마일까?",
      subtitle: "6.3 · 축산 정산 (가정)",
      diagram: compare("수율 62%", "기준 63%", "1,397달러", "생우 감액", "지수 차 5센트", "2,500달러"),
      takeaway: "생우 감액은 약 1,397달러다. 비육우 매수 이익은 2,500달러다.",
      narration: "생우의 인도 대금 조정액과 비육우 선물의 매수 손익을 달러로 계산한다.",
      mentions: ["1,397달러", "2,500달러"],
    },
    {
      label: "만기",
      title: "상대에게 소를 넘길까?",
      subtitle: "6.3 · 축산 정산",
      diagram: compare("인도증서", "승인 시설", "등급과 수율", "조정액 반영", "현물지수", "현금정산"),
      takeaway: "생우는 등급과 수율을 살피고 비육우 선물은 현물지수를 쓴다.",
      narration: "만기에 한쪽은 실제 소를 인도하고 다른 쪽은 지수로 차액을 정산한다.",
      mentions: ["등급과 수율", "현물지수"],
    },
    {
      label: "출하",
      title: "일정이 늦어지면?",
      subtitle: "6.3 · 축산 정산",
      diagram: compare("출하 지연", "사료비와 증체", "배송 일정", "동물 복지", "지수 정산", "지역 가격 차이"),
      takeaway: "지수 정산으로 배송 부담을 덜어도 지역 가격 차이는 남는다.",
      narration: "사료비와 출하 시기가 달라지면 표준 규격을 맞추는 일도 달라진다.",
      mentions: ["지역 가격 차이", "지수 정산"],
    },
    {
      label: "용어",
      title: "무엇을 기준으로 삼을까?",
      subtitle: "6.3 · 축산 정산",
      diagram: compare("기준 인도 단위", "무게와 품질", "수율 조정", "도체 비중", "지수 정산", "계약가와 차이"),
      takeaway: "수율 조정에는 도체 비중을 쓰고 지수 정산에는 가격 차이를 쓴다.",
      narration: "실물을 넘길 때의 기준과 지수를 적용할 때의 기준을 구분한다.",
      mentions: ["수율 조정", "도체 비중"],
    },
    {
      label: "베이시스",
      title: "지수와 농가 값이 같을까?",
      subtitle: "6.3 · 축산 정산 (가정)",
      diagram: compare("매수가 2.20", "지수 2.25", "5만 파운드", "이익 2,500", "농가 값 2.23", "지수보다 낮음"),
      takeaway: "농가 값 2.23은 지수보다 파운드당 0.02달러 낮다.",
      narration: "앞서 구한 조정액과 정산 손익을 각 계약의 장부에 적는다.",
      mentions: ["농가 값 2.23"],
    },
    {
      label: "규정 수율",
      title: "어떤 수율을 쓸까?",
      subtitle: "6.3 · 축산 정산",
      diagram: compare("기준 63%", "4만 파운드", "생체 등급", "추정 60% 이상", "도체 등급", "실제 평균 수율"),
      takeaway: "생체 등급에는 추정 수율을, 도체 등급에는 실제 평균 수율을 쓴다.",
      narration: "도체 수율을 어떻게 적용하는지 2026년에 시행 중인 규칙과 대조한다.",
      mentions: ["실제 평균 수율", "생체 등급"],
    },
    {
      label: "상품",
      title: "돈육은 어떻게 정산할까?",
      subtitle: "6.3 · 축산 정산",
      diagram: compare("생우", "실제 인도", "비육우", "현물지수", "돈육", "별도 지수"),
      takeaway: "비육우와 돈육은 각각의 현물지수로 현금정산한다.",
      narration: "기초가 되는 현물의 유통 과정이 달라지면 만기 정산 방식도 달라진다.",
      mentions: ["현물지수", "비육우"],
    },
    {
      label: "농가",
      title: "어떤 위험이 남을까?",
      subtitle: "6.3 · 축산 정산",
      diagram: compare("등급 차이", "정산액 조정", "지역 가격", "베이시스", "사료비와 질병", "출하량 변동"),
      takeaway: "지역 가격과 생산 여건이 달라지면 헤지한 뒤에도 손익이 달라진다.",
      narration: "농가가 선물로 가격 변동에 대비해도 생산 여건과 지역별 가격 차이는 남는다.",
      mentions: ["지역 가격"],
    },
  ],
};
