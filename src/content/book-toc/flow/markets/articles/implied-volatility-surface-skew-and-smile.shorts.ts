// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["3권 모형과 가격", "가격과 민감도", "변동성 차이"], origin: { x: 66, y: 99 } },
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
  id: "fn-skew",
  tag: "변동성 차이",
  question: "풋과 콜은 왜 다를까?",
  scenes: [
    {
      label: "호가",
      title: "어느 쪽 변동성이 높을까?",
      subtitle: "1.3 · 변동성 차이 (가정)",
      diagram: compare("한 달 만기", "주가 100", "90 풋", "30%", "110 콜", "24%"),
      takeaway: "행사가 100의 변동성은 20%다. **90 풋**과 110 콜 모두 그보다 높다.",
      narration: "같은 주식에 대한 한 달 만기 옵션이라도 행사가에 따라 시장가격이 반영한 변동성은 다를 수 있다.",
      mentions: ["한 달 만기", "110 콜"],
    },
    {
      label: "역산",
      title: "표면 위의 한 점은 무엇일까?",
      subtitle: "1.3 · 변동성 차이",
      diagram: compare("옵션 호가", "입력 고정", "변동성 조절", "가격 일치", "행사가와 만기", "표면의 한 점"),
      takeaway: "**가격 일치**에 필요한 변동성이 내재변동성이다. 과거 수익률로 잰 값과는 다르다.",
      narration: "다른 입력은 그대로 두고 변동성만 바꿔 모형 가격을 호가에 맞춘다.",
      mentions: ["가격 일치"],
    },
    {
      label: "차이",
      title: "두 점의 차이는 얼마일까?",
      subtitle: "1.3 · 변동성 차이 (가정)",
      diagram: compare("한 달 만기", "델타 절댓값", "콜과 풋", "24%와 30%", "콜에서 풋 차감", "−6%포인트"),
      takeaway: "**−6%포인트**는 풋 쪽 변동성이 더 높다는 뜻이다. 주가 하락을 예고하는 수치는 아니다.",
      narration: "같은 만기에 델타의 절댓값이 비슷한 두 옵션을 골랐다고 가정한다.",
      mentions: ["−6%포인트"],
    },
    {
      label: "만기",
      title: "만기가 길어지면 어떻게 될까?",
      subtitle: "1.3 · 변동성 차이 (가정)",
      diagram: compare("중앙 변동성", "한 달 20%", "세 달", "22%", "여섯 달", "24%"),
      takeaway: "이 예에서 **중앙 변동성**은 만기가 길수록 높다. 만기별로 행사가에 따른 곡선도 달라진다.",
      narration: "표면에서 가로로 움직일 때는 행사가가, 세로로 움직일 때는 만기가 달라진다.",
      mentions: ["중앙 변동성"],
    },
    {
      label: "위험",
      title: "중앙이 그대로면 괜찮을까?",
      subtitle: "1.3 · 변동성 차이 (가정)",
      diagram: compare("90 풋 매도", "110 콜 매수", "중앙과 콜", "변동성 유지", "풋 쪽 변동성", "3%포인트 상승"),
      takeaway: "풋 쪽만 변동성이 오르면 **90 풋 매도**에서 손실이 날 수 있다. 중앙만 보면 놓치는 손실이다.",
      narration: "낮은 행사가의 풋을 팔고 높은 행사가의 콜을 샀다고 가정하자. 중앙의 변동성이 움직이지 않아도 손익이 달라질 수 있다.",
      mentions: ["90 풋 매도"],
    },
    {
      label: "모양",
      title: "스큐와 미소가 함께 보일까?",
      subtitle: "1.3 · 변동성 차이 (가정)",
      diagram: compare("중앙 20%", "양쪽 끝 비교", "두 끝이 높음", "미소", "왼쪽이 더 높음", "하락 쪽 스큐"),
      takeaway: "**미소**와 스큐가 함께 나타날 수 있다. 양쪽 모두 중앙보다 높고 풋 쪽이 콜보다 높은 예다.",
      narration: "같은 만기의 곡선에서 양쪽 끝이 얼마나 높은지, 어느 쪽이 더 높은지 비교해 보자.",
      mentions: ["미소"],
    },
    {
      label: "보간",
      title: "빈칸은 어떻게 채울까?",
      subtitle: "1.3 · 변동성 차이",
      diagram: compare("시장 호가", "이상값 확인", "거래 드문 곳", "주변 값 보간", "가격 재계산", "호가와 비교"),
      takeaway: "**가격 재계산** 뒤에는 호가와의 차이, 행사가와 만기별 가격이 무차익 조건에 맞는지도 본다.",
      narration: "표면을 매끄럽게 이은 뒤에도 원래 호가와 어긋나는 곳이 남을 수 있다.",
      mentions: ["가격 재계산"],
    },
    {
      label: "지표",
      title: "두 점만으로 충분할까?",
      subtitle: "1.3 · 변동성 차이",
      diagram: compare("CME 사례", "사용한 호가", "위험반전", "두 점 비교", "CVOL 스큐", "전체 행사가"),
      takeaway: "**위험반전**은 비교할 두 점을 고른다. 그 밖의 호가가 달라진 사실은 놓칠 수 있다.",
      narration: "−6 변동성포인트라는 수치에서 어떤 정보가 빠졌을까?",
      mentions: ["위험반전"],
    },
    {
      label: "보정",
      title: "다른 표면을 빌려 쓰면?",
      subtitle: "1.3 · 변동성 차이",
      diagram: compare("내부모형", "변동성 표면", "새 자료와 거래", "주기적 재보정", "대용 위험요인", "차이 반영"),
      takeaway: "다른 종목의 **대용 위험요인**을 쓸 때는 바젤 지침에 따라 둘 사이의 차이도 위험으로 반영한다.",
      narration: "은행이 다른 종목의 변동성 자료를 대신 썼다면 그 차이도 위험요인에 포함해야 한다.",
      mentions: ["대용 위험요인"],
    },
    {
      label: "한계",
      title: "주가 하락을 예측할 수 있을까?",
      subtitle: "1.3 · 변동성 차이",
      diagram: compare("풋 변동성", "가격에 담긴 것", "보험 수요", "위험프리미엄", "실제 하락 확률", "별도 추정"),
      takeaway: "**풋 변동성**에는 수급과 거래 제약도 반영된다. 이 값만으로 실제 하락 확률과 크기를 나눌 수 없다.",
      narration: "풋 가격에는 큰 하락을 걱정하는 수요와 위험을 떠안는 대가가 함께 반영된다.",
      mentions: ["실제 하락 확률", "풋 변동성"],
    },
  ],
};
