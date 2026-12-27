// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["1권 돈과 청구권", "상품별 청구권", "손실 순서"], origin: { x: 66, y: 99 } },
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
  id: "fn-loss",
  tag: "손실 순서",
  question: "손실은 누가 먼저 떠안을까?",
  scenes: [
    {
      label: "시점",
      title: "은행이 기다리던 돈을 바꾼다",
      subtitle: "4.3 · 손실 순서",
      diagram: compare("대출 상환금", "돈이 오는 때", "은행", "지금 매각 대금", "투자자", "나중에 상환금"),
      takeaway: "은행은 대출을 팔아 **지금 매각 대금**을 받고 투자자는 대출이 상환될 때 돈을 받는다.",
      narration: "투자자가 돈을 받으려면 은행에서 돈을 빌린 사람이 실제로 갚아야 한다.",
      mentions: ["지금 매각 대금", "투자자"],
    },
    {
      label: "이전",
      title: "돈을 받을 권리를 사고판다",
      subtitle: "4.3 · 손실 순서",
      diagram: compare("별도 기구", "거래 방향", "상환받을 권리", "은행에서 기구로", "자산 매입 대금", "기구에서 은행으로"),
      takeaway: "별도 기구가 투자자에게 증권을 팔아 받은 돈으로 은행에 **자산 매입 대금**을 지급한다.",
      narration: "원리금을 걷는 창구는 은행으로 남을 수 있다.",
      mentions: ["자산 매입 대금", "별도 기구"],
    },
    {
      label: "원금",
      title: "100억 원을 70·20·10으로 나눈다",
      subtitle: "4.3 · 손실 순서 (가정)",
      diagram: compare("8억 원 손실", "남은 원금", "앞의 70억·20억", "그대로 유지", "마지막 10억 원", "2억 원"),
      takeaway: "마지막 10억 원에서 **8억 원 손실**을 떠안아 2억 원만 남는다.",
      narration: "이자와 수수료, 지급 시점은 생략하고 최종 원금만 본다.",
      mentions: ["마지막 10억 원", "8억 원 손실"],
    },
    {
      label: "조건",
      title: "권리를 옮겨도 순서를 확인해야 한다",
      subtitle: "4.3 · 손실 순서",
      diagram: compare("대출 계약", "확인할 조항", "권리 이전", "누구 재산인가?", "지급 순서", "누가 먼저 받나?"),
      takeaway: "대출이 누구 재산인지 확인한 뒤 **지급 순서**에 따라 돈을 나눈다.",
      narration: "뒤 순위에 지급할 돈을 멈추고 앞 순위 원금을 먼저 갚는 조건이 있을 수 있다.",
      mentions: ["지급 순서"],
    },
    {
      label: "대가",
      title: "먼저 잃는 대가로 무엇을 원할까?",
      subtitle: "4.3 · 손실 순서",
      diagram: compare("투자자", "기대 수익", "먼저 받는 쪽", "낮아도 수용 가능", "먼저 잃는 쪽", "더 높은 수익 요구"),
      takeaway: "먼저 잃는 쪽은 손실을 감수하는 대가로 더 높은 **기대 수익**을 요구한다.",
      narration: "대출을 내준 쪽도 위험을 일부 지는지에 따라 심사할 유인이 달라진다.",
      mentions: ["먼저 잃는 쪽", "기대 수익"],
    },
    {
      label: "순위",
      title: "현금을 나눌 때와 손실을 나눌 때",
      subtitle: "4.3 · 손실 순서",
      diagram: compare("트랜치", "먼저 오는 순위", "지급할 돈", "선순위부터", "부족한 원금", "후순위부터"),
      takeaway: "같은 트랜치라도 지급은 **선순위부터**, 원금 손실은 **후순위부터** 돌아간다.",
      narration: "계약에서 현금을 나눌 순서를 정한 것을 워터폴이라고 부른다.",
      mentions: ["선순위부터", "후순위부터"],
    },
    {
      label: "손실",
      title: "원금 15억 원을 잃으면",
      subtitle: "4.3 · 손실 순서 (가정)",
      diagram: compare("원금 손실", "15억 원 분담", "후순위 10억 원", "전액 손실", "중순위 20억 원", "5억 원 손실"),
      takeaway: "후순위 10억 원이 모두 사라지면 중순위가 남은 **5억 원 손실**을 떠안는다.",
      narration: "중순위는 15억 원, 선순위는 70억 원을 회수한다. 합하면 85억 원이다.",
      mentions: ["후순위 10억 원", "5억 원 손실"],
    },
    {
      label: "합계",
      title: "35억 원을 잃으면 선순위도 줄어든다",
      subtitle: "4.3 · 손실 순서 (가정)",
      diagram: compare("35억 원 손실", "순위별 손실", "후순위·중순위", "10억·20억 원", "선순위", "5억 원"),
      takeaway: "뒤의 두 순위가 30억 원을 잃고 **선순위**도 5억 원을 잃는다. 전체 손실은 35억 원이다.",
      narration: "IMF의 설명에 가정한 금액을 넣었다. 보증이나 초과 담보가 있다면 부담 주체를 더 살핀다.",
      mentions: ["5억 원", "선순위"],
    },
    {
      label: "보유",
      title: "위험을 어디에 남겼을까?",
      subtitle: "4.3 · 손실 순서 (가정)",
      diagram: compare("5억 원 보유", "손실 부담", "각 순위 5%", "세 순위에 분산", "후순위에만", "첫 손실에 노출"),
      takeaway: "각 순위 5%와 **후순위에만** 5억 원을 남긴 경우의 위험은 다르다.",
      narration: "EU의 보유 방식 중 하나를 예로 들었다. 일부 위험을 보유해도 전액을 보장하지 않는다.",
      mentions: ["각 순위 5%", "후순위에만"],
    },
    {
      label: "동시 부도",
      title: "대출을 100개 모았을 때",
      subtitle: "4.3 · 손실 순서 (가정)",
      diagram: compare("100개 대출", "부도의 원인", "산업·지역 분산", "별개 충격 가능", "같은 집값과 고용", "동시 부도 가능"),
      takeaway: "같은 집값과 고용에 기대는 **100개 대출**은 한꺼번에 부실해질 수 있다.",
      narration: "평균 부도율만으로 30억 원이 넘는 손실이 생길지 판단하기는 어렵다.",
      mentions: ["같은 집값과 고용", "100개 대출"],
    },
  ],
};
