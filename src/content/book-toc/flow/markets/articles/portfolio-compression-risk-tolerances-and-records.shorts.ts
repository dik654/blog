// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["5권 정산과 손실", "계약 정리", "거래 압축"], origin: { x: 222, y: 25 } },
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
  id: "fn-comp",
  tag: "거래 압축",
  question: "순액이 0인데 무엇을 줄일까?",
  scenes: [
    {
      label: "순액",
      title: "왜 명목원금이 남을까?",
      subtitle: "2.1 · 거래 압축 (가정)",
      diagram: compare("스왑 세 건", "수취와 지급", "수취 100", "지급 60·40", "순액 0", "총 명목 200"),
      takeaway: "**순액 0**은 금리 노출이 상쇄됐다는 뜻이다. 계약의 명목원금은 남아 있다.",
      narration: "같은 현금흐름을 유지하면서 계약 수를 줄이는 예를 살핀다.",
      mentions: ["순액 0"],
    },
    {
      label: "합의",
      title: "계산만으로 계약이 끝날까?",
      subtitle: "2.1 · 거래 압축",
      diagram: compare("압축 후보", "허용오차", "조건 일치", "종료 검토", "조건 차이", "대체 검토"),
      takeaway: "**압축 후보**가 허용오차 안에 들면 각 당사자가 검토해 승인한다.",
      narration: "계산상 노출이 상쇄돼도 당사자가 합의해야 계약을 종료할 수 있다.",
      mentions: ["압축 후보", "허용오차"],
    },
    {
      label: "총액",
      title: "200을 어떻게 0으로 줄일까?",
      subtitle: "2.1 · 거래 압축 (가정)",
      diagram: compare("100−60−40", "순액 0", "종료 전", "총 명목 200", "합의해 종료", "총 명목 0"),
      takeaway: "조건이 같은 세 거래를 **합의해 종료**하면 순액은 그대로고 총 명목원금은 사라진다.",
      narration: "지급 방향과 명목원금을 제외한 나머지 조건이 같다고 하자.",
      mentions: ["합의해 종료"],
    },
    {
      label: "효력",
      title: "언제 계약이 바뀔까?",
      subtitle: "2.1 · 거래 압축",
      diagram: compare("거래 대조", "같은 기준 시각", "압축안 승인", "효력 시점 합의", "종료와 대체", "장부 갱신"),
      takeaway: "**종료와 대체**를 같은 효력 시점으로 기록하고 장부를 대조한다.",
      narration: "계산 결과가 실제 계약에 반영되는 과정을 따라간다.",
      mentions: ["종료와 대체"],
    },
    {
      label: "위험",
      title: "총액이 줄면 위험도 줄까?",
      subtitle: "2.1 · 거래 압축",
      diagram: compare("명목원금 감소", "위험 재검사", "금리 민감도", "헤지 영향", "지급 일정", "자금 영향"),
      takeaway: "**명목원금 감소**만으로는 압축 뒤 남은 위험을 알 수 없다.",
      narration: "계약 규모와 손실 가능성을 보여 주는 지표는 다르다.",
      mentions: ["명목원금 감소"],
    },
    {
      label: "오차",
      title: "어디까지 달라도 될까?",
      subtitle: "2.1 · 거래 압축",
      diagram: compare("참여자 합의", "위험 허용오차", "범위 안", "승인 검토", "범위 밖", "조합 재검토"),
      takeaway: "**위험 허용오차**는 각 참여자가 정한 가치와 민감도 변화의 한도다.",
      narration: "계약을 얼마나 줄일지와 위험을 얼마나 바꿔도 될지 따로 정한다.",
      mentions: ["위험 허용오차"],
    },
    {
      label: "기록",
      title: "세 계약을 닫으면 끝일까?",
      subtitle: "2.1 · 거래 압축",
      diagram: compare("세 거래 종료", "다섯 장부", "거래와 평가", "종료 반영", "담보·회계·보고", "사후 대조"),
      takeaway: "**다섯 장부** 중 하나라도 옛 거래가 남아 있으면 이중 계산이 생길 수 있다.",
      narration: "압축 전후로 거래와 평가, 담보, 회계, 보고 기록을 비교한다.",
      mentions: ["거래와 평가", "다섯 장부"],
    },
    {
      label: "규칙",
      title: "미국은 무엇을 확인할까?",
      subtitle: "2.1 · 거래 압축",
      diagram: compare("스왑 압축", "당사자 지위", "완전 상쇄", "종료와 기록", "일부 차이", "대체와 허용폭"),
      takeaway: "미국의 **스왑 압축** 의무는 회사 지위와 거래 관계에 따라 달라진다.",
      narration: "미국 상품선물거래위원회(CFTC)의 스왑 압축 규칙을 살핀다.",
      mentions: ["스왑 압축"],
    },
    {
      label: "통계",
      title: "12% 감소한 지표는 무엇일까?",
      subtitle: "2.1 · 거래 압축",
      diagram: compare("명목원금 잔액", "약 12% 감소", "2014년 말", "629조 달러", "2015년 6월", "553조 달러"),
      takeaway: "감소한 것은 **명목원금 잔액**이다. 실제 위험이 같은 비율로 줄었다는 뜻은 아니다.",
      narration: "국제결제은행(BIS)은 장외파생상품 잔액 변화와 실제 위험을 구분한다.",
      mentions: ["명목원금 잔액"],
    },
    {
      label: "남은 위험",
      title: "압축 뒤 무엇을 살필까?",
      subtitle: "2.1 · 거래 압축",
      diagram: compare("남은 계약", "거래상대방", "시장 급변", "증거금 수요", "기록 오류", "복구와 대사"),
      takeaway: "**남은 계약**의 신용과 유동성 위험, 압축 과정의 기록 오류를 함께 점검한다.",
      narration: "압축 뒤 남은 계약뿐 아니라 압축 과정 자체의 위험도 확인한다.",
      mentions: ["남은 계약", "기록 오류"],
    },
  ],
};
