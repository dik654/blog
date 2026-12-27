// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["4권 계좌와 심사", "감시와 증거", "관련 계좌"], origin: { x: 222, y: 25 } },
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
  id: "fn-surv",
  tag: "관련 계좌",
  question: "두 계좌를 언제 합칠까?",
  scenes: [
    {
      label: "합산",
      title: "계좌가 둘이면 따로 셀까?",
      subtitle: "4.1 · 관련 계좌 (가정)",
      diagram: compare("두 계좌", "지배관계", "따로 볼 때", "400과 200", "공통 지배", "합계 600계약"),
      takeaway: "한 사람이 지배하는 **두 계좌**에 합산 규칙을 적용하면 총 600계약이다.",
      narration: "한 사람이 두 계좌로 선물 400계약과 200계약을 보유한다고 하자.",
      mentions: ["두 계좌"],
    },
    {
      label: "취소",
      title: "왜 주문을 취소했을까?",
      subtitle: "4.1 · 관련 계좌",
      diagram: compare("주문 취소", "처음 의도", "체결 의사", "상황 변화", "취소 목적", "스푸핑 조사"),
      takeaway: "**주문 취소** 기록만으로는 주문 당시의 의도를 알 수 없다.",
      narration: "한도 위반 여부를 따질 때와 주문 의도를 조사할 때 필요한 기록이 다르다.",
      mentions: ["주문 취소"],
    },
    {
      label: "초과분",
      title: "헤지 수량부터 빼도 될까?",
      subtitle: "4.1 · 관련 계좌 (가정)",
      diagram: compare("600계약", "한도 500", "단순 차이", "100 초과", "헤지 200", "예외 확인"),
      takeaway: "**600계약** 중 헤지용이라는 200계약을 바로 뺄 수는 없다.",
      narration: "계좌를 합산한 뒤에는 헤지 예외를 인정할 근거가 있는지 따로 확인한다.",
      mentions: ["600계약"],
    },
    {
      label: "경보",
      title: "경보가 울리면 뭘 볼까?",
      subtitle: "4.1 · 관련 계좌",
      diagram: compare("감시 경보", "주문 전후", "거래 기록", "정정과 취소", "시장 자료", "뉴스와 현물"),
      takeaway: "**감시 경보**가 울리면 거래 기록과 시장 자료를 시간순으로 비교한다.",
      narration: "거래소와 감독기관은 계좌별 주문 기록에 현물시장 자료를 더한다.",
      mentions: ["감시 경보", "거래 기록"],
    },
    {
      label: "원유",
      title: "정유사가 보유한 목적은?",
      subtitle: "4.1 · 관련 계좌",
      diagram: compare("큰 포지션", "원유 거래", "재고 위험", "헤지 검토", "물량 독점", "인도 차질"),
      takeaway: "**큰 포지션**이 다른 회사의 원유 인도에 미치는 영향도 확인한다.",
      narration: "같은 수량의 선물이라도 보유 목적과 시장에 미치는 영향이 다를 수 있다.",
      mentions: ["큰 포지션"],
    },
    {
      label: "규칙",
      title: "어떤 규칙을 적용할까?",
      subtitle: "4.1 · 관련 계좌",
      diagram: compare("보유 계약", "한도와 예외", "보유 한도", "최대 수량", "헤지 예외", "상업 위험"),
      takeaway: "**헤지 예외**는 실제 또는 예상 상업 위험을 줄일 때 조건부로 적용한다.",
      narration: "보유 수량을 제한하는 규칙과 그 예외, 위반 징후를 찾는 절차를 구분한다.",
      mentions: ["헤지 예외", "상업 위험"],
    },
    {
      label: "통제",
      title: "거래 전후에 뭘 확인할까?",
      subtitle: "4.1 · 관련 계좌 (가정)",
      diagram: compare("기존 600계약", "추가 주문", "주문 전", "예외 승인", "체결 후", "경보 조사"),
      takeaway: "**기존 600계약**과 새 주문에 적용할 한도와 예외를 확인한다.",
      narration: "주문 전에 확인한 계좌 관계와 헤지 서류는 거래 후 경보를 조사할 때도 쓰인다.",
      mentions: ["기존 600계약", "주문 전"],
    },
    {
      label: "기준",
      title: "현물월 한도는 얼마일까?",
      subtitle: "4.1 · 관련 계좌",
      diagram: compare("핵심 25종", "연결 계약", "추정 공급량", "25% 이하", "예시 100만", "최대 25만"),
      takeaway: "인도 가능한 **추정 공급량**이 100만 단위라면 한도는 25만 단위 이하다.",
      narration: "미국 상품선물거래위원회(CFTC)는 핵심 계약과 경제적으로 연결된 계약도 규정에 따라 한도에 포함한다.",
      mentions: ["추정 공급량"],
    },
    {
      label: "만기",
      title: "만기 때는 무엇을 살필까?",
      subtitle: "4.1 · 관련 계좌",
      diagram: compare("결제 방식", "가격 영향", "실물인도", "인도 가능량", "현금결제", "만기 가격"),
      takeaway: "**결제 방식**에 따라 인도 가능량이나 정산 기준 가격을 살핀다.",
      narration: "가격을 움직일 유인이 있는지 살피려면 만기에 계약을 어떻게 이행하는지 알아야 한다.",
      mentions: ["인도 가능량", "결제 방식"],
    },
    {
      label: "판정",
      title: "수익이 크면 조작일까?",
      subtitle: "4.1 · 관련 계좌",
      diagram: compare("큰 수익", "의도 확인", "경보 단계", "취소율", "조사 단계", "통신과 계좌"),
      takeaway: "**큰 수익**이나 높은 취소율만으로 시세조종을 단정할 수 없다.",
      narration: "수익이 크거나 취소가 잦다는 사실만으로 시세조종을 단정할 수 없다.",
      mentions: ["큰 수익", "취소율"],
    },
  ],
};
