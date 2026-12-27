// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["3권 모형과 가격", "할인과 검증", "사후 검증"], origin: { x: 66, y: 99 } },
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
  id: "fn-test",
  tag: "사후 검증",
  question: "예외가 적으면 정확할까?",
  scenes: [
    {
      label: "열흘",
      title: "어느 날 손실이 기준을 넘었나?",
      subtitle: "2.3 · 사후 검증 (가정)",
      diagram: compare("비교 기준 5", "열흘의 손실", "기준 초과", "6과 7과 8", "예외 세 건", "원인 조사"),
      takeaway: "**예외 세 건**은 열흘의 기록이다. 이 숫자를 250일 표에 바로 넣을 수는 없다.",
      narration: "전날 모형이 내놓은 손실 기준을 다음 날 실제로 얼마나 자주 넘었는지 세어 보자.",
      mentions: ["예외 세 건"],
    },
    {
      label: "손익",
      title: "어떤 손익과 비교할까?",
      subtitle: "2.3 · 사후 검증",
      diagram: compare("어제 장부", "오늘 시장가격", "포지션 유지", "가상 손익", "장중 거래 포함", "실제 손익"),
      takeaway: "**가상 손익**에는 오늘 새로 한 거래가 없다. 위험모형이 설명한 손익도 따로 구한다.",
      narration: "오늘 새로 한 거래를 넣는지, 시장의 어떤 변화를 반영하는지에 따라 같은 날의 손익도 달라진다.",
      mentions: ["가상 손익"],
    },
    {
      label: "승수",
      title: "예외 7번이면 어느 구간일까?",
      subtitle: "2.3 · 사후 검증",
      diagram: compare("은행 전체", "250일과 99%", "예외 7번", "황색 구간", "연동 승수", "1.83"),
      takeaway: "**예외 7번**이면 바젤 백테스트 표의 황색 구간에 속한다. 원인을 더 살펴야 한다.",
      narration: "은행 전체의 하루 위험가치(VaR)를 신뢰수준 99%에서 검증하는 바젤 기준을 보자.",
      mentions: ["은행 전체", "예외 7번"],
    },
    {
      label: "헤지",
      title: "왜 한쪽에서만 예외가 될까?",
      subtitle: "2.3 · 사후 검증 (가정)",
      diagram: compare("손실 기준 5", "가상 손실 6", "장중 이익 2", "실제 손실 4", "예외 발생", "가상 손익만"),
      takeaway: "**가상 손실 6**은 기준을 넘는다. 장중 이익을 반영한 실제 손실 4는 넘지 않는다.",
      narration: "장중에 위험을 줄인 거래에서 이익이 나면 전날 장부에서 생긴 손실의 일부가 상쇄된다.",
      mentions: ["가상 손실 6", "실제 손실 4"],
    },
    {
      label: "원인",
      title: "예외가 적으면 안심할까?",
      subtitle: "2.3 · 사후 검증",
      diagram: compare("예외 횟수", "손실 기준", "너무 높은 기준", "예외 감소", "일부 거래 집중", "위험요인 검토"),
      takeaway: "**예외 감소**가 모형 개선을 뜻하지는 않는다. 어느 장부에서 예외가 반복됐는지도 살핀다.",
      narration: "손실이 드물게 커지는 경우를 찾는 일과 평소의 손익을 설명하는 일은 별개다.",
      mentions: ["예외 감소"],
    },
    {
      label: "검사",
      title: "손익이 함께 움직일까?",
      subtitle: "2.3 · 사후 검증",
      diagram: compare("가상 손익", "위험이론 손익", "순위 상관", "움직임 비교", "경험분포", "최대 차이"),
      takeaway: "**순위 상관**과 두 분포의 차이를 쓰는 손익 귀속 검사는 백테스트와 다른 정보를 준다.",
      narration: "예외 횟수와 손익의 차이를 각각 살핀 뒤 모형을 독립적으로 검토한다.",
      mentions: ["순위 상관"],
    },
    {
      label: "조치",
      title: "문제가 어디서 생겼을까?",
      subtitle: "2.3 · 사후 검증",
      diagram: compare("예외 재현", "같은 날과 장부", "위험요인 누락", "모형 수정", "자료 부족", "별도 한도"),
      takeaway: "**예외 재현** 뒤에는 변경 전후의 독립 검증 결과와 승인, 시행일도 남긴다.",
      narration: "거래데스크와 날짜를 고정하고 예외가 생긴 과정을 재현한다.",
      mentions: ["예외 재현"],
    },
    {
      label: "바젤",
      title: "두 검사의 결과를 더할까?",
      subtitle: "2.3 · 사후 검증",
      diagram: compare("최근 250일", "손익 비교", "은행 백테스트", "큰 예외 횟수", "데스크 귀속 검사", "순위와 분포"),
      takeaway: "**은행 백테스트**는 실제 손익과 가상 손익에서 예외를 따로 세어 더 큰 쪽을 쓴다.",
      narration: "열흘 예제와 감독 기준을 구분하고, 거래데스크에서 하는 손익 귀속 검사와도 비교한다.",
      mentions: ["은행 백테스트"],
    },
    {
      label: "지침",
      title: "검증자가 무엇을 할 수 있을까?",
      subtitle: "2.3 · 사후 검증",
      diagram: compare("미국 2026년", "모형위험 지침", "독립 검토", "변경 요구", "승인 뒤", "성능 감시"),
      takeaway: "**독립 검토**가 효과를 내려면 전문성과 객관성, 변경을 이끌 권한이 있어야 한다.",
      narration: "모형을 개발할 때부터 실제 업무에 사용하고 성능을 지켜볼 때까지 검토가 이어진다.",
      mentions: ["독립 검토"],
    },
    {
      label: "한계",
      title: "통과한 뒤에도 살펴야 할까?",
      subtitle: "2.3 · 사후 검증",
      diagram: compare("검사 통과", "표본 한계", "평온한 시장", "위험 과소평가", "시장 변화", "예외 집중"),
      takeaway: "**검사 통과** 뒤에도 사용처가 달라졌거나 자료가 오래됐는지 확인한다.",
      narration: "표본이 달라지거나 시장 상황이 바뀌면 같은 모형에서도 예외가 다른 양상으로 나타날 수 있다.",
      mentions: ["검사 통과"],
    },
  ],
};
