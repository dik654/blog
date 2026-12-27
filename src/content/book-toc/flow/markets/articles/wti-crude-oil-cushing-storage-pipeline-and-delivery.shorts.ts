// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["5권 정산과 손실", "인도와 기록", "원유 인도"], origin: { x: 222, y: 25 } },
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
  id: "fn-wti",
  tag: "원유 인도",
  question: "원유는 어떻게 인수할까?",
  scenes: [
    {
      label: "만기",
      title: "얼마에 무엇을 받을까?",
      subtitle: "6.1 · 원유 인도 (가정)",
      diagram: compare("WTI 1계약", "만기까지 보유", "1천 배럴", "배럴당 70달러", "원유 값", "7만 달러"),
      takeaway: "1천 배럴을 받을 탱크와 송유관 일정도 필요하다.",
      narration: "선물 한 계약이 만기를 맞으면 어느 탱크로 원유를 받을지도 정해야 한다.",
      mentions: ["1천 배럴"],
    },
    {
      label: "장부",
      title: "무엇을 먼저 맞출까?",
      subtitle: "6.1 · 원유 인도",
      diagram: compare("원유 규격", "수량과 품질", "쿠싱 시설", "송유관 일정", "정산가격", "증거금과 대금"),
      takeaway: "쿠싱 시설이 서로 연결되는지 확인하고 인도월 안에 일정을 잡는다.",
      narration: "한 계약에 필요한 수량, 설비, 일정, 대금을 네 장부에 나눠 적는다.",
      mentions: ["쿠싱 시설"],
    },
    {
      label: "이동비",
      title: "얼마가 더 들까?",
      subtitle: "6.1 · 원유 인도 (가정)",
      diagram: compare("1천 배럴", "7만 달러", "배럴당 0.12", "이동비 120", "달러 합계", "70,120"),
      takeaway: "이동비 120달러를 더하면 총 70,120달러가 든다.",
      narration: "원유 값에 시설 간 이전 비용을 더하면 두 항목에 드는 총액이 나온다.",
      mentions: ["이동비 120", "70,120"],
    },
    {
      label: "인도",
      title: "꼭 탱크를 바꿔야 할까?",
      subtitle: "6.1 · 원유 인도",
      diagram: compare("상대 배정", "시설 확인", "다른 탱크", "펌프로 이송", "같은 탱크", "소유권만 이전"),
      takeaway: "같은 탱크에서 소유권만 넘기려면 매도자가 동의하고 시설이 허용해야 한다.",
      narration: "청산소에서 상대를 배정받은 뒤 어떤 방식으로 원유를 넘길지 정한다.",
      mentions: ["같은 탱크"],
    },
    {
      label: "저장",
      title: "얼마나 더 받을 수 있을까?",
      subtitle: "6.1 · 원유 인도",
      diagram: compare("탱크 총용량", "설계상 한도", "바닥 물량", "운전 여유", "재고와 예약", "남은 공간"),
      takeaway: "바닥 물량과 운전 여유를 빼고 재고와 예약도 확인한다.",
      narration: "원유를 받을 날 탱크에 얼마나 여유가 있는지 살핀다.",
      mentions: ["재고와 예약", "바닥 물량"],
    },
    {
      label: "이름",
      title: "어디서 누가 넘길까?",
      subtitle: "6.1 · 원유 인도",
      diagram: compare("쿠싱 허브", "지정 연결점", "시설 간 이전", "원유를 이송", "인도 통지", "상대와 의무"),
      takeaway: "인도 통지를 받은 청산회원은 지정된 상대와 인도 절차를 밟는다.",
      narration: "거래소가 인도 장소와 인도 방법, 의사를 알리는 문서를 각각 어떻게 부르는지 알아본다.",
      mentions: ["인도 통지"],
    },
    {
      label: "규정 일정",
      title: "누가 언제 알릴까?",
      subtitle: "6.1 · 원유 인도",
      diagram: compare("거래 종료 T", "수량 확정", "T+1", "양쪽 의사 통지", "T+2 배정", "T+3 지시서"),
      takeaway: "T+1 영업일 뉴욕 오후 3시까지 양쪽 청산회원이 의사를 알린다.",
      narration: "앞서 가정한 원유 1천 배럴을 배럴당 70달러에 인수하는 절차를 날짜순으로 짚는다.",
      mentions: ["T+1"],
    },
    {
      label: "규정 지급",
      title: "증거금이 곧 대금일까?",
      subtitle: "6.1 · 원유 인도",
      diagram: compare("T+3", "전액 증거금", "인도월", "소유권 이전", "다음 달 20일", "대금 지급 원칙"),
      takeaway: "다음 달 20일이 주말이나 휴일이면 지급일을 조정한다.",
      narration: "거래소 규정에서 계약 크기와 인도 방법, 증거금과 대금 지급일을 확인한다.",
      mentions: ["다음 달 20일"],
    },
    {
      label: "통계",
      title: "어떤 수치를 비교할까?",
      subtitle: "6.1 · 원유 인도",
      diagram: compare("거래소 규정", "인도할 의무", "EIA 통계", "작업 가능 용량", "시설별 일정", "당일 인수량"),
      takeaway: "EIA 통계만으로 특정일에 예약할 수 있는 공간까지 알 수는 없다.",
      narration: "쿠싱에서 인도할 수 있는 계약이라도 시설마다 실제로 받을 여유는 다르다.",
      mentions: ["EIA 통계"],
    },
    {
      label: "추가 비용",
      title: "정유소까지 얼마가 들까?",
      subtitle: "6.1 · 원유 인도",
      diagram: compare("쿠싱 인수", "규격 충족", "정유소 위치", "지역 가격 차이", "운송 계약", "지연과 비용"),
      takeaway: "쿠싱 인수 뒤에도 정유소까지 수송할 물량과 일정을 따로 잡아야 한다.",
      narration: "쿠싱에서 원유를 받은 뒤 정유소까지 보내는 데도 돈과 시간이 든다.",
      mentions: ["쿠싱 인수"],
    },
  ],
};
