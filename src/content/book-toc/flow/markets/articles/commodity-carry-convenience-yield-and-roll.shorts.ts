// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["2권 계약과 위험", "조건과 가격", "재고 편익"], origin: { x: 222, y: 99 } },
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
  id: "fn-oil",
  tag: "재고 편익",
  question: "선물이 왜 더 쌀까?",
  scenes: [
    {
      label: "재고",
      title: "지금 쓸 수 있을까?",
      subtitle: "4.2 · 재고 편익 (가정)",
      diagram: compare("원유 1,000배럴", "생산 일정", "창고 재고", "지금 사용", "석 달 뒤 인도", "오늘은 못 씀"),
      takeaway: "**창고 재고**는 오늘의 주문을 처리할 수 있다. 석 달 뒤 받을 원유로는 오늘 공장을 돌릴 수 없다.",
      narration: "오늘 원유가 떨어지면 공장이 멈춘다. 나중에 같은 양을 받을 계약으로 지금의 원유를 대신할 수 있을까?",
      mentions: ["창고 재고"],
    },
    {
      label: "창고",
      title: "보유하면 무엇이 들까?",
      subtitle: "4.2 · 재고 편익",
      diagram: compare("현물 매입", "재고 보유", "자금과 창고", "비용 발생", "생산 중단 방지", "편의수익"),
      takeaway: "**생산 중단 방지**처럼 재고를 들고 있어 얻는 운영상 편익을 편의수익이라 한다.",
      narration: "화면에 뜬 선물 가격을 이해하려면 창고에 원유를 확보해 두는 비용과 이점을 알아야 한다.",
      mentions: ["생산 중단 방지", "편의수익"],
    },
    {
      label: "계산",
      title: "한 배럴에 얼마일까?",
      subtitle: "4.2 · 재고 편익 (가정)",
      diagram: compare("현물 75달러", "석 달 보유", "비용 1.75달러", "76.75달러", "편익 2달러", "74.75달러"),
      takeaway: "현물 75달러에 비용 1.75달러를 더하고 편익 2달러를 빼면 **74.75달러**다.",
      narration: "석 달 동안 배럴당 자금비용 0.75달러와 보관비 1달러가 든다고 가정한다.",
      mentions: ["비용 1.75달러", "현물 75달러"],
    },
    {
      label: "교체",
      title: "3달러는 언제 잃을까?",
      subtitle: "4.2 · 재고 편익 (가정)",
      diagram: compare("계약 교체", "두 만기 비교", "가까운 75달러", "다음 78달러", "78에서 75로", "3달러 손실"),
      takeaway: "**계약 교체** 뒤 78달러짜리 새 선물이 현물 75달러로 내리면 배럴당 3달러를 잃는다.",
      narration: "두 만기의 가격 차이는 교체 즉시 내는 돈과 다르다. 현물 가격이 일정하고 선물이 현물에 수렴하는 가정이다.",
      mentions: ["계약 교체"],
    },
    {
      label: "인도",
      title: "원유는 제때 올까?",
      subtitle: "4.2 · 재고 편익",
      diagram: compare("원유 매입", "선물 매수", "가격 상승", "비용 일부 상쇄", "항만 폐쇄", "납품 지연"),
      takeaway: "**선물 매수**로 가격 상승에 대비해도 항만 폐쇄나 원유 등급 차이 때문에 필요한 물량이 늦을 수 있다.",
      narration: "원유 가격이 올라서 생긴 손실과 원유가 도착하지 않아 생긴 손실을 나눠 보자.",
      mentions: ["선물 매수", "가격 상승"],
    },
    {
      label: "곡선",
      title: "어느 만기가 비쌀까?",
      subtitle: "4.2 · 재고 편익",
      diagram: compare("선물곡선", "같은 날 호가", "먼 만기 고가", "콘탱고", "가까운 쪽 고가", "백워데이션"),
      takeaway: "가까운 쪽보다 먼 만기가 비싼 **콘탱고**와 반대인 백워데이션을 구분한다.",
      narration: "실물을 보유할 때 얻는 이점과 만기에 따라 달라지는 가격, 계약을 바꾼 뒤의 손익을 비교한다.",
      mentions: ["백워데이션", "콘탱고"],
    },
    {
      label: "경계",
      title: "언제 현물보다 싸질까?",
      subtitle: "4.2 · 재고 편익 (가정)",
      diagram: compare("비용 1.75", "편의수익 비교", "편의수익 1.75", "선물 75", "편의수익 2", "선물 74.75"),
      takeaway: "**편의수익 2**가 비용 1.75를 넘으면 석 달 선물이 현물보다 배럴당 0.25달러 싸다.",
      narration: "공급 차질로 재고가 귀해질 때의 예다. 계절과 생산 일정, 인도 가능한 재고도 봐야 한다.",
      mentions: ["비용 1.75", "편의수익 2"],
    },
    {
      label: "근거",
      title: "CME는 어떻게 설명할까?",
      subtitle: "4.2 · 재고 편익",
      diagram: compare("보유비용", "실물의 편익", "재고 넉넉", "보관비 영향", "재고 부족", "편의수익 증가"),
      takeaway: "재고 부족으로 **편의수익**이 커지면 가까운 쪽 가격이 더 높아질 수 있다.",
      narration: "선물 가격이 현물보다 얼마나 높거나 낮은지 비용과 편익을 기준으로 따져 보자.",
      mentions: ["재고 부족"],
    },
    {
      label: "규격",
      title: "어디에서 인도할까?",
      subtitle: "4.2 · 재고 편익",
      diagram: compare("WTI 선물", "만기 결제", "실물 인도", "쿠싱의 원유", "현금결제 계약", "지수 차액"),
      takeaway: "CME의 **WTI 선물**은 미국 쿠싱에서 원유를 인도하므로 인도 가능한 현물 가격과 연결된다.",
      narration: "실물 인도가 드물어도 선물 가격을 현물 가격과 가깝게 만드는 조건이 있다.",
      mentions: ["WTI 선물", "실물 인도"],
    },
    {
      label: "결과",
      title: "곡선이 수익을 보장할까?",
      subtitle: "4.2 · 재고 편익",
      diagram: compare("전체 손익", "항목 구분", "롤수익 유리", "교체 효과", "현물 급락", "총손실 가능"),
      takeaway: "**현물 급락**의 손실이 롤수익보다 클 수 있다. 담보 이자와 거래비용도 따로 본다.",
      narration: "선물 가격이 만기마다 어떻게 다른지 살핀 뒤 보유자가 실제로 얻을 손익을 따져 보자.",
      mentions: ["현물 급락"],
    },
  ],
};
