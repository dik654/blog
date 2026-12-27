// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["5권 정산과 손실", "인도와 기록", "금속 출고"], origin: { x: 222, y: 99 } },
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
  id: "fn-zinc",
  tag: "금속 출고",
  question: "아연은 언제 창고를 나설까?",
  scenes: [
    {
      label: "계약",
      title: "한 로트의 가치는?",
      subtitle: "6.2 · 금속 출고 (가정)",
      diagram: compare("아연 25톤", "톤당 2,800", "7만 달러", "대금 지급", "전자 증서", "아연은 창고에"),
      takeaway: "전자 증서를 넘겨도 금속은 아직 창고에 있다.",
      narration: "금속 가격을 알면 한 계약의 가치는 계산할 수 있다. 인도하려면 창고의 증서도 필요하다.",
      mentions: ["전자 증서"],
    },
    {
      label: "검사",
      title: "증서에 무엇을 적을까?",
      subtitle: "6.2 · 금속 출고",
      diagram: compare("승인 브랜드", "순도와 형태", "승인 창고", "로트별 무게", "증서 발행", "보관료 발생"),
      takeaway: "승인 창고가 로트별 무게를 확인하고 전자 증서를 발행한다.",
      narration: "같은 아연 25톤이 선물 계약의 대상이자 창고가 관리할 물량이다.",
      mentions: ["로트별 무게", "승인 창고"],
    },
    {
      label: "요금",
      title: "꺼내는 비용은 얼마일까?",
      subtitle: "6.2 · 금속 출고 (가정)",
      diagram: compare("25.3톤", "20일 보관", "보관료 253", "출고비 1,265", "비용 합계", "1,518달러"),
      takeaway: "보관료 253달러와 출고비 1,265달러는 금속 값에 포함되지 않는다.",
      narration: "한 로트의 실제 무게로 금속 가격과 보관료, 트럭에 싣는 비용을 각각 계산한다.",
      mentions: ["출고비 1,265", "보관료 253"],
    },
    {
      label: "실물",
      title: "금속은 언제 움직일까?",
      subtitle: "6.2 · 금속 출고",
      diagram: compare("제련소", "승인 창고", "증서 이전", "금속은 그대로", "취소 후 예약", "트럭에 적재"),
      takeaway: "증서 이전 뒤에도 창고에 남은 금속을 꺼내려면 차량부터 준비해야 한다.",
      narration: "금속과 전자 증서가 각각 어디에 있는지 따라간다.",
      mentions: ["증서 이전"],
    },
    {
      label: "납기",
      title: "같은 값에 도착할까?",
      subtitle: "6.2 · 금속 출고",
      diagram: compare("증서 인수", "창고의 아연", "출고 대기", "보관료 추가", "운송 일정", "공장 도착 비용"),
      takeaway: "출고 대기가 길면 공장 도착 비용이 현물 시세와 크게 벌어질 수 있다.",
      narration: "대금을 치른 뒤 공장에 도착할 때까지 시간이 걸리고 비용도 든다.",
      mentions: ["공장 도착 비용", "출고 대기"],
    },
    {
      label: "용어",
      title: "어떤 권리를 취소할까?",
      subtitle: "6.2 · 금속 출고",
      diagram: compare("워런트", "로트의 권리", "워런트 취소", "증서 유통 종료", "출고 장부", "운송비와 구별"),
      takeaway: "워런트 취소 뒤 트럭에 싣는 비용과 보관료를 출고 장부에 적는다.",
      narration: "전자 증서와 물류 절차를 구분하면 비용이 언제 생기는지 알 수 있다.",
      mentions: ["워런트 취소", "출고 장부"],
    },
    {
      label: "합계",
      title: "무엇을 따로 계산할까?",
      subtitle: "6.2 · 금속 출고 (가정)",
      diagram: compare("25.3톤", "톤당 2,800", "금속 값", "70,840달러", "20일 뒤 출고", "1,518달러"),
      takeaway: "금속 값과 별도로 보관과 출고에 1,518달러를 쓴다.",
      narration: "앞서 가정한 무게와 요금을 적용해 창고에 들어갈 때부터 출고까지 순서대로 계산한다.",
      mentions: ["1,518달러", "금속 값"],
    },
    {
      label: "규정 품질",
      title: "무게만 맞으면 될까?",
      subtitle: "6.2 · 금속 출고",
      diagram: compare("순도 하한", "99.995%", "워런트 25톤", "오차 ±2%", "승인 브랜드", "승인 창고"),
      takeaway: "승인 브랜드와 승인 창고 요건도 모두 맞아야 한다.",
      narration: "사례의 아연을 거래소의 현행 상품 규격과 비교한다.",
      mentions: ["승인 브랜드", "승인 창고"],
    },
    {
      label: "규정 기록",
      title: "창고는 무엇을 남길까?",
      subtitle: "6.2 · 금속 출고",
      diagram: compare("2021년부터", "전자 관리", "취소 기록", "출고 예약", "보관 일수", "일별 보관료"),
      takeaway: "취소 기록을 보존하고 출고 예약과 보관료도 관리한다.",
      narration: "창고 계약을 보면 권리 이전과 실제 출고 사이에 창고가 어떤 일을 맡는지 알 수 있다.",
      mentions: ["취소 기록", "출고 예약"],
    },
    {
      label: "공장",
      title: "도착하면 쓸 수 있을까?",
      subtitle: "6.2 · 금속 출고",
      diagram: compare("표준 순도", "계약 충족", "합금 조성", "덩어리 크기", "공장 거리", "운임과 납기"),
      takeaway: "표준 순도를 충족해도 공장마다 가공할 수 있는 아연의 형태가 다르다.",
      narration: "공장까지 운송할 때는 계약 규격에 없는 조건도 따져야 한다.",
      mentions: ["표준 순도"],
    },
  ],
};
