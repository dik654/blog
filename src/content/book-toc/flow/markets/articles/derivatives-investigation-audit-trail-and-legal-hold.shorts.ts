// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["5권 정산과 손실", "가격과 증빙", "주문 조사"], origin: { x: 222, y: 99 } },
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
  id: "fn-legal-hold",
  tag: "주문 조사",
  question: "0.5초에 무엇이 바뀌었을까?",
  scenes: [
    {
      label: "주문",
      title: "주문 수량은 언제 바뀌었을까?",
      subtitle: "4.2 · 주문 조사 (가정)",
      diagram: compare("주문 입력", ".100초", "수량 수정", ".350초", "주문 취소", ".600초"),
      takeaway: "주문 입력부터 주문 취소까지 0.5초가 걸렸다.",
      narration: "주문을 내고 수정하고 취소한 시각을 그보다 앞서 나눈 대화의 시각과 비교한다.",
      mentions: ["주문 입력", "주문 취소"],
    },
    {
      label: "신원",
      title: "누가 주문했을까?",
      subtitle: "4.2 · 주문 조사",
      diagram: compare("주문 기록", "계정 확인", "기기와 직원", "사용자 대조", "당시 대화", "지시 확인"),
      takeaway: "주문 기록과 당시 대화를 대조하려면 두 기록의 사용자를 확인해야 한다.",
      narration: "거래소와 회사 안에 흩어진 자료에서 누가 무엇을 지시했는지 찾으려면 무엇이 필요할까?",
      mentions: ["주문 기록", "당시 대화"],
    },
    {
      label: "간격",
      title: "대화와 경보는 언제였을까?",
      subtitle: "4.2 · 주문 조사 (가정)",
      diagram: compare("대화 후 주문", "10.100초", "주문 후 취소", "0.500초", "취소 후 경보", "299.4초"),
      takeaway: "대화 후 주문까지 10.100초라는 계산은 두 시계가 일치한다는 가정에 따른다.",
      narration: "각 시스템의 시계를 같은 기준에 맞췄다고 가정하고 사건 사이의 간격을 계산한다.",
      mentions: ["대화 후 주문", "10.100초"],
    },
    {
      label: "원본",
      title: "어떤 기록부터 맞출까?",
      subtitle: "4.2 · 주문 조사",
      diagram: compare("원본 사본", "추출 시각", "통신 자료", "시간 기준", "사용자 자료", "계정 대조"),
      takeaway: "통신 자료와 주문 기록을 같은 시간 기준으로 비교한다.",
      narration: "조사 결과를 다른 사람이 검토할 수 있도록 자료의 출처와 판단 근거를 남긴다.",
      mentions: ["통신 자료", "시간 기준"],
    },
    {
      label: "캡처",
      title: "화면에서 빠지는 정보는?",
      subtitle: "4.2 · 주문 조사",
      diagram: compare("원본 대화", "발신자와 시각", "화면 캡처", "속성 누락 가능", "변환 파일", "별도 보관"),
      takeaway: "화면 캡처만 있으면 수정 이력을 놓칠 수 있다.",
      narration: "원래 파일과 화면에 표시된 내용을 비교해 보자.",
      mentions: ["화면 캡처"],
    },
    {
      label: "보류",
      title: "모든 기록을 남겨야 할까?",
      subtitle: "4.2 · 주문 조사",
      diagram: compare("법적 보류", "대상 지정", "관련 계정", "삭제 중지", "대상 밖", "일반 일정"),
      takeaway: "법적 보류는 정해진 범위의 자료에만 적용한다.",
      narration: "사건의 순서, 원본의 속성, 자료를 계속 보관해야 하는 범위를 구분한다.",
      mentions: ["법적 보류"],
    },
    {
      label: "검토",
      title: "같은 과정을 다시 확인하려면?",
      subtitle: "4.2 · 주문 조사",
      diagram: compare("사건번호", "다섯 시각", "분석 사본", "검색어 기록", "제외한 자료", "판단과 승인"),
      takeaway: "다른 검토자가 사건번호로 원본과 판단 근거를 확인할 수 있어야 한다.",
      narration: "대화부터 경보까지 다섯 시각을 한 사건번호에 연결하고 검토자가 다시 확인할 수 있게 한다.",
      mentions: ["다섯 시각", "사건번호"],
    },
    {
      label: "미국",
      title: "제출할 자료의 형식은?",
      subtitle: "4.2 · 주문 조사",
      diagram: compare("CFTC 요청", "사건별 확인", "통신 기록", "메신저와 녹음", "원본 파일", "속성 보존"),
      takeaway: "CFTC 요청마다 대상과 형식을 따로 확인한다.",
      narration: "미국 상품선물거래위원회(CFTC)의 집행 매뉴얼에서 제출 자료의 종류와 형식을 확인한다.",
      mentions: ["CFTC 요청"],
    },
    {
      label: "규정",
      title: "EU에서 누가 무엇을 남길까?",
      subtitle: "4.2 · 주문 조사",
      diagram: compare("MiFIR", "제25조", "투자회사", "주문·거래 5년", "거래시설", "주문과 체결"),
      takeaway: "투자회사에 적용하는 5년을 다른 관할에 그대로 쓰지 않는다.",
      narration: "미국의 자료 제출 지침과 유럽연합의 주문 기록 보관 의무가 각각 누구에게 적용되는지 살핀다.",
      mentions: ["투자회사"],
    },
    {
      label: "판단",
      title: "취소 시각으로 의도를 알까?",
      subtitle: "4.2 · 주문 조사",
      diagram: compare("빠른 취소", "사건 순서", "시장 변화", "위험 관리 가능", "판단 근거", "반증과 호가"),
      takeaway: "빠른 취소만으로 주문 의도를 단정할 수 없다.",
      narration: "같은 시각에 일어난 행동도 시장 상황에 따라 다르게 해석할 수 있다.",
      mentions: ["빠른 취소"],
    },
  ],
};
