// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["5권 정산과 손실", "가격과 증빙", "두 세무 장부"], origin: { x: 66, y: 99 } },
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
  id: "fn-book",
  tag: "두 세무 장부",
  question: "이익 10을 어떻게 기록할까?",
  scenes: [
    {
      label: "납세자",
      title: "두 사례에서 무엇이 다를까?",
      subtitle: "4.3 · 두 세무 장부 (가정)",
      diagram: compare("파생 이익", "각각 10", "미국 개인", "적격 계약", "영국 법인", "회계 손익"),
      takeaway: "미국 개인과 영국 법인은 같은 금액에서도 서로 다른 자료를 확인한다.",
      narration: "세율을 적용하기 전에 납세자가 누구이며 어떤 계약에서 이익을 얻었는지 살핀다.",
      mentions: ["미국 개인", "영국 법인"],
    },
    {
      label: "분류",
      title: "무엇을 먼저 확인할까?",
      subtitle: "4.3 · 두 세무 장부",
      diagram: compare("계약과 목적", "납세자 구분", "연말 보유", "평가 규칙", "헤지 거래", "식별 시점"),
      takeaway: "헤지 거래의 식별 시점에 따라 적용할 예외가 달라질 수 있다.",
      narration: "연말까지 보유한 계약과 헤지 거래가 두 사례에서 어떤 기록으로 남는지 비교한다.",
      mentions: ["헤지 거래", "식별 시점"],
    },
    {
      label: "계산",
      title: "이익 10을 나눈다면?",
      subtitle: "4.3 · 두 세무 장부 (가정)",
      diagram: compare("미국 개인", "순이익 10", "장기 60%", "이익 6", "단기 40%", "이익 4"),
      takeaway: "적격 계약의 순이익 10을 일반적인 비율로 나눴다.",
      narration: "이익은 같지만 장기와 단기로 나누는 경우와 회계 손익을 검토하는 경우로 갈린다.",
      mentions: ["순이익 10"],
    },
    {
      label: "신고",
      title: "장부를 어떻게 대조할까?",
      subtitle: "4.3 · 두 세무 장부",
      diagram: compare("거래 손익", "계약 식별자", "미국 개인", "장기와 단기", "영국 법인", "회계와 조정"),
      takeaway: "계약 식별자로 신고 자료에서 원장까지 거슬러 확인한다.",
      narration: "거래 손익에서 신고 자료까지 어떤 단계를 거치는지 따라가 보자.",
      mentions: ["계약 식별자", "거래 손익"],
    },
    {
      label: "시점",
      title: "손익이 서로 다른 해에 잡히면?",
      subtitle: "4.3 · 두 세무 장부 (가정)",
      diagram: compare("재고 손실", "−10", "선물 이익", "+10", "총손익 0", "연도별 차이"),
      takeaway: "총손익 0을 연도별로 나눠 기록할 때는 인식 시점도 봐야 한다.",
      narration: "재고에서 난 손실과 선물에서 얻은 이익이 서로 다른 해의 장부에 들어갈 수 있다.",
      mentions: ["총손익 0"],
    },
    {
      label: "헤지",
      title: "회계 지정만으로 충분할까?",
      subtitle: "4.3 · 두 세무 장부",
      diagram: compare("위험 상쇄", "경제적 헤지", "회계 지정", "회계 기준", "세법상 식별", "방식과 시점"),
      takeaway: "회계 지정과 세법상 식별은 각각의 요건을 따진다.",
      narration: "두 사례에서 확인한 금액과 계약 목적을 어떤 기록으로 남겨야 할까?",
      mentions: ["세법상 식별", "회계 지정"],
    },
    {
      label: "근거",
      title: "이익 10을 어디까지 추적할까?",
      subtitle: "4.3 · 두 세무 장부 (가정)",
      diagram: compare("계약 원문", "이익 10", "미국 사례", "평가와 식별", "영국 사례", "원장과 조정"),
      takeaway: "계약 원문에 납세자와 목적, 관할, 시점을 연결해 둔다.",
      narration: "같은 금액이라도 계산 근거를 되짚어 보면 필요한 자료가 다르다.",
      mentions: ["계약 원문"],
    },
    {
      label: "기준",
      title: "미국 양식에는 어떻게 적힐까?",
      subtitle: "4.3 · 두 세무 장부",
      diagram: compare("2025년", "Form 6781", "적격 계약", "60%·40%", "헤지 식별", "예외 확인"),
      takeaway: "Form 6781에서 적격 계약의 일반 규칙과 예외를 구분한다.",
      narration: "미국 사례에서 구한 6과 4가 국세청(IRS) 양식의 어느 칸에 해당하는지 확인한다.",
      mentions: ["Form 6781", "적격 계약"],
    },
    {
      label: "영국",
      title: "회계이익 10은 세액일까?",
      subtitle: "4.3 · 두 세무 장부 (가정)",
      diagram: compare("영국 법인", "회계이익 10", "파생계약 규정", "범위 확인", "세법 조정", "금액 별도"),
      takeaway: "영국 법인의 회계이익 10은 세법상 조정 전 금액이다.",
      narration: "영국 국세청(HMRC)의 지침에서 법인의 회계 손익이 세금 계산에 어떻게 쓰이는지 살핀다.",
      mentions: ["회계이익 10", "영국 법인"],
    },
    {
      label: "한계",
      title: "신고 때 더 살필 조건은?",
      subtitle: "4.3 · 두 세무 장부",
      diagram: compare("국경 간 거래", "관할 확인", "납세자 지위", "조약 적용", "거래연도", "양식 확인"),
      takeaway: "거래연도와 납세자 지위에 맞는 법령과 조약을 확인해야 한다.",
      narration: "이 비교에는 실제 신고액을 정하는 데 필요한 어떤 정보가 빠져 있을까?",
      mentions: ["납세자 지위", "거래연도"],
    },
  ],
};
