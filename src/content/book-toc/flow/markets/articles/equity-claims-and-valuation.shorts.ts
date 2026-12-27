// 장면 1 overview, 장면 2 residual-claim, 장면 3 leverage, 장면 4 ddm, 장면 5 multiples, 장면 6 boundary
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["1권 돈과 청구권", "채권과 주식", "주주 몫"], origin: { x: 222, y: 99 } },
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
  id: "fn-share",
  tag: "주주 몫",
  question: "주주에게는 얼마가 남을까?",
  scenes: [
    {
      label: "순위",
      title: "먼저 받을 몫은 60억 원으로 고정한다",
      subtitle: "3.2 · 주주 몫 (가정)",
      diagram: compare("회사 가치", "선순위 60억 원", "100억 원", "주주 40억 원", "75억 원", "주주 15억 원"),
      takeaway: "회사 가치가 줄면 **주주**가 받을 돈부터 줄어든다.",
      narration: "먼저 줄 60억 원을 빼면 회사 가치가 100억 원일 때 주주 몫은 40억 원이고 75억 원일 때는 15억 원이다.",
      mentions: ["100억 원", "회사 가치"],
    },
    {
      label: "한도",
      title: "회사 가치가 빚보다 작아진다면",
      subtitle: "3.2 · 주주 몫 (가정)",
      diagram: compare("회사 40억 원", "빚 60억 원", "선순위", "40억 원 회수", "보통주", "남는 돈 0"),
      takeaway: "**보통주** 주주는 투자액을 잃어도 회사 빚을 개인 재산으로 메우지 않는다.",
      narration: "선순위가 40억 원을 가져가면 주주 몫은 0이다. 잔여청구권과 유한책임을 함께 봐야 한다.",
      mentions: ["선순위", "보통주"],
    },
    {
      label: "차입",
      title: "자산 100억 원의 절반을 빌린다",
      subtitle: "3.2 · 주주 몫 (가정)",
      diagram: compare("차입 금리 5%", "자기자본 50억", "자산수익률 8%", "주주 수익률 11%", "자산수익률 3%", "주주 수익률 1%"),
      takeaway: "이자를 먼저 내므로 **자산수익률 8%**와 3%에서 효과가 반대다.",
      narration: "세금과 파산 비용을 빼고 차입 금리 5%를 고정했다. 이자 2.5억 원을 내고 5.5억 원이 남으면 주주 수익률 11%, 0.5억 원이면 1%다.",
      mentions: ["주주 수익률 11%", "차입 금리 5%"],
    },
    {
      label: "배당",
      title: "내년 배당은 1,000원으로 둔다",
      subtitle: "3.2 · 주주 몫 (가정)",
      diagram: compare("요구 수익률 8%", "일정 성장 가정", "성장률 3%", "20,000원", "성장률 4%", "25,000원"),
      takeaway: "**성장률 4%**를 쓰면 주당 평가액이 25% 커진다.",
      narration: "요구 수익률 8%에서 성장률을 뺀 값으로 배당을 나눈다. 요구 수익률이 성장률보다 커야 한다.",
      mentions: ["요구 수익률 8%", "성장률 4%"],
    },
    {
      label: "배수",
      title: "이익의 30배에 거래된다면",
      subtitle: "3.2 · 주주 몫 (가정)",
      diagram: compare("주가 배수 30", "현재 이익 기준", "배당성향 고정", "수익률 가정", "식에서 역산", "성장률 확인"),
      takeaway: "**배당성향**과 요구 수익률에 따라 가격을 설명하는 성장률이 달라진다.",
      narration: "배당성향을 고정하고 이익을 어느 시점에 측정했는지 맞춘다. 비교 대상의 가격 자체가 높으면 그 영향도 따라온다.",
      mentions: ["이익", "배당성향"],
    },
    {
      label: "위험",
      title: "회사 전체 이익이 같아도 주식 수가 늘면",
      subtitle: "3.2 · 주주 몫",
      diagram: compare("신주 발행", "이익 고정", "주식 수", "증가", "한 주의 몫", "감소"),
      takeaway: "**한 주의 몫**을 계산해도 위험에 대한 보상은 따로 추정해야 한다.",
      narration: "주식 수가 늘어날 가능성을 반영해 배당을 추정한다. 여러 주식에 나눠도 남는 위험에는 얼마를 요구할까?",
      mentions: ["한 주의 몫", "주식 수"],
    },
  ],
};
