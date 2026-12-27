// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["5권 정산과 손실", "거래의 근거", "스왑션 호가"], origin: { x: 222, y: 25 } },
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
  id: "fn-cube",
  tag: "스왑션 호가",
  question: "10bp 차이가 옵션 값일까?",
  scenes: [
    {
      label: "좌표",
      title: "세 좌표로 무엇을 찾을까?",
      subtitle: "3.1 · 스왑션 호가 (가정)",
      diagram: compare("옵션 만기", "3개월", "스왑 기간", "10년", "행사가 차이", "+10bp"),
      takeaway: "옵션 만기와 스왑 기간이 같아도 행사가 차이에 따라 변동성이 다르다.",
      narration: "스왑션은 옵션 만기뿐 아니라 행사할 때 시작되는 스왑의 기간과 행사할 금리까지 정해야 한다.",
      mentions: ["행사가 차이", "옵션 만기"],
    },
    {
      label: "곡선",
      title: "금리곡선에서 얻는 값은?",
      subtitle: "3.1 · 스왑션 호가 (가정)",
      diagram: compare("금리곡선", "지급일별 계산", "선도금리", "4.00%", "연금계수", "8.5"),
      takeaway: "선도금리는 행사가와 비교하고 연금계수는 차이를 돈으로 바꿀 때 쓴다.",
      narration: "금리 차이를 돈으로 바꾸는 데 필요한 값과 앞으로 금리가 변할 폭을 구분하자.",
      mentions: ["선도금리", "연금계수"],
    },
    {
      label: "가치",
      title: "금리 차이를 돈으로 바꾸면?",
      subtitle: "3.1 · 스왑션 호가 (가정)",
      diagram: compare("행사가 차이", "10bp", "명목 1억 원", "차이 10만 원", "연금계수 8.5", "85만 원"),
      takeaway: "85만 원은 기초 스왑의 금리 차이를 돈으로 바꾼 값이다.",
      narration: "기초 스왑의 금리 차이를 먼저 금액으로 환산한 뒤 옵션의 가치와 비교한다.",
      mentions: ["85만 원"],
    },
    {
      label: "호가",
      title: "가격을 어떻게 검증할까?",
      subtitle: "3.1 · 스왑션 호가",
      diagram: compare("시장 호가", "모형 보정", "빈칸 보간", "가격과 민감도", "이튿날 호가", "손익 대조"),
      takeaway: "이튿날 호가와 손익을 비교해 보간과 모형의 가정을 검증한다.",
      narration: "시장 호가를 받을 때부터 이 거래를 장부에 적고 이튿날 손익을 검토할 때까지 무엇을 확인할까?",
      mentions: ["이튿날 호가", "시장 호가"],
    },
    {
      label: "단위",
      title: "70bp와 20%가 같을까?",
      subtitle: "3.1 · 스왑션 호가 (가정)",
      diagram: compare("선도금리 4%", "등가격 부근", "로그정규 20%", "정규 약 80bp", "정규 70bp", "약 17.5%"),
      takeaway: "정규 70bp는 로그정규로 약 17.5%다.",
      narration: "변동성 숫자를 비교하려면 금리 변화의 단위와 분포에 관한 가정부터 맞춰야 한다.",
      mentions: ["정규 70bp", "약 17.5%"],
    },
    {
      label: "자료",
      title: "언제 큐브를 쓸까?",
      subtitle: "3.1 · 스왑션 호가",
      diagram: compare("변동성 큐브", "세 좌표 확인", "실제 호가", "관측값 확인", "호가 없음", "보간값 검토"),
      takeaway: "변동성 큐브에 숫자가 있어도 직접 관측한 값인지 확인한다.",
      narration: "금액과 변동성의 분포 가정, 시장 호가를 읽는 위치를 구분한다.",
      mentions: ["변동성 큐브"],
    },
    {
      label: "가격",
      title: "지급 스왑션의 값은 얼마일까?",
      subtitle: "3.1 · 스왑션 호가 (가정)",
      diagram: compare("정규 70bp", "3개월 35bp", "금리 차이", "−10bp", "약 9.53bp", "약 81만 원"),
      takeaway: "정규 70bp를 가정해 만기까지의 변동을 반영한 프리미엄은 약 81만 원이다.",
      narration: "앞서 찾은 좌표에 맞는 변동성을 골라 금리곡선에서 얻은 값과 함께 가격식에 넣는다.",
      mentions: ["정규 70bp", "약 81만 원"],
    },
    {
      label: "기준",
      title: "CME 자료는 왜 −10bp일까?",
      subtitle: "3.1 · 스왑션 호가",
      diagram: compare("선도 4.00%", "행사가 4.10%", "행사가−선도", "+10bp", "선도−행사가", "−10bp"),
      takeaway: "CME의 자료 수집 단계는 선도−행사가로 차이를 표시했다.",
      narration: "시카고상품거래소(CME) 그룹이 공개한 청산 평가 절차에서는 어떤 자료를 함께 썼을까?",
      mentions: ["선도−행사가"],
    },
    {
      label: "축",
      title: "행사가 외에 어떤 축이 있을까?",
      subtitle: "3.1 · 스왑션 호가",
      diagram: compare("LSEG 큐브", "만기와 기간", "세 번째 축", "행사가·델타", "변동성", "두 호가 방식"),
      takeaway: "LSEG 큐브는 세 번째 축에 행사가 또는 델타를 쓴다.",
      narration: "런던증권거래소그룹(LSEG)의 자료를 열어 필요한 변동성을 어느 축에서 찾을지 확인한다.",
      mentions: ["LSEG 큐브", "세 번째 축"],
    },
    {
      label: "거래",
      title: "곡면의 가격에 거래할 수 있을까?",
      subtitle: "3.1 · 스왑션 호가",
      diagram: compare("먼 만기", "드문 호가", "보간과 외삽", "모형 의존", "실제 거래", "가격과 수량"),
      takeaway: "실제 거래에서는 매수·매도 가격 차이와 거래할 수량도 살핀다.",
      narration: "실제 호가가 드문 구간에는 보간과 외삽으로 구한 값이 많아진다.",
      mentions: ["보간과 외삽", "실제 거래"],
    },
  ],
};
