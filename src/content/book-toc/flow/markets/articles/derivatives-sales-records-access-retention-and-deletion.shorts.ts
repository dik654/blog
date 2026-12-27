// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["5권 정산과 손실", "거래의 근거", "판매 기록"], origin: { x: 222, y: 99 } },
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
  id: "fn-rec",
  tag: "판매 기록",
  question: "녹취가 끝나고 주문하기까지는?",
  scenes: [
    {
      label: "녹취",
      title: "18분 녹취에 무엇이 빠질까?",
      subtitle: "3.2 · 판매 기록 (가정)",
      diagram: compare("설명 녹취", "18분", "고객 정보", "판단 근거", "주문 화면", "주문 조건"),
      takeaway: "설명 녹취만 남으면 판단 근거와 주문 조건을 확인하기 어렵다.",
      narration: "상담 내용을 녹음한 파일 외에 판매 당시의 판단을 확인하려면 어떤 자료가 필요할까?",
      mentions: ["설명 녹취", "판단 근거"],
    },
    {
      label: "기록",
      title: "어떤 자료를 함께 남길까?",
      subtitle: "3.2 · 판매 기록",
      diagram: compare("고객 정보", "판단 근거", "통신과 거래", "상담과 체결", "보존 근거", "기간과 접근자"),
      takeaway: "고객 정보부터 체결 기록까지 누가 보며 언제까지 보관할지 정한다.",
      narration: "어떤 정보를 남겨야 할지 정할 때는 열람 권한을 줄 사람도 가려야 한다.",
      mentions: ["고객 정보"],
    },
    {
      label: "시각",
      title: "주문 직전 2분에는?",
      subtitle: "3.2 · 판매 기록 (가정)",
      diagram: compare("14시 10분", "정보 확인", "14시 30분", "녹취 끝", "14시 32분", "주문 접수"),
      takeaway: "녹취 끝부터 주문 접수까지 2분 사이에 바뀐 내용도 남긴다.",
      narration: "고객 정보를 확인한 시각과 주문을 받은 시각을 놓고 그 사이에 어떤 일이 있었는지 짚어 보자.",
      mentions: ["주문 접수", "녹취 끝"],
    },
    {
      label: "관리",
      title: "판매가 끝나면 자료는?",
      subtitle: "3.2 · 판매 기록",
      diagram: compare("고객 입력", "판매 판단", "열람 요청", "제공 범위", "보존 종료", "보류 사유 확인"),
      takeaway: "보존 종료 뒤에도 파기를 미룰 법적 사유가 있는지 살핀다.",
      narration: "판매 뒤에 고객이 상담 자료를 요청하면 담당자는 어디서 무엇을 찾아야 할까?",
      mentions: ["보존 종료"],
    },
    {
      label: "기간",
      title: "오래 둘수록 좋을까?",
      subtitle: "3.2 · 판매 기록",
      diagram: compare("판매 기록", "기간 설정", "이른 삭제", "증거 누락", "장기 보관", "유출 피해"),
      takeaway: "판매 기록을 보관할 근거만으로 마케팅에 쓸 권한이 생기지는 않는다.",
      narration: "자료를 너무 일찍 지울 때와 필요 이상으로 오래 보관할 때의 위험을 비교한다.",
      mentions: ["판매 기록"],
    },
    {
      label: "판본",
      title: "나중에 어느 판을 찾을까?",
      subtitle: "3.2 · 판매 기록 (가정)",
      diagram: compare("제공한 문서", "설명서 3판", "최신 4판", "당시 내용 불명", "사건번호", "3판 확인"),
      takeaway: "사건번호로 당시에 쓴 설명서 3판을 찾을 수 있어야 한다.",
      narration: "판매 경위를 밝힐 근거를 남기면서 고객 정보를 지키려면 어떤 절차가 필요할까?",
      mentions: ["설명서 3판", "사건번호"],
    },
    {
      label: "열람",
      title: "사본을 줄 때 남길 기록은?",
      subtitle: "3.2 · 판매 기록",
      diagram: compare("열람 요청", "본인 확인", "관련 자료", "제공 범위", "제공한 사본", "처리 이력"),
      takeaway: "제공한 사본과 처리 이력도 별도 근거에 따라 보존한다.",
      narration: "판매 때 한 묶음으로 남긴 기록을 고객이 분쟁을 해결하려고 요청하는 상황을 보자.",
      mentions: ["제공한 사본", "처리 이력"],
    },
    {
      label: "규정",
      title: "10일은 어떤 기한일까?",
      subtitle: "3.2 · 판매 기록",
      diagram: compare("열람 요청", "요구받은 날", "법률상 범위", "10일 이내", "실제 기간", "시행령 확인"),
      takeaway: "법률상 범위 안에서 실제 기간은 시행령이 정한다.",
      narration: "판매 자료를 보존하는 기간과 열람 요청에 응해야 하는 기간은 다르다.",
      mentions: ["법률상 범위", "열람 요청"],
    },
    {
      label: "제도",
      title: "녹취 뒤 무엇을 확인할까?",
      subtitle: "3.2 · 판매 기록",
      diagram: compare("도입 안내", "고난도 상품", "녹취 후 숙려", "2영업일 이상", "숙려 뒤", "의사 재확인"),
      takeaway: "도입 안내는 숙려 뒤 청약 의사를 다시 확인하도록 설명한다.",
      narration: "금융위원회의 제도 도입 안내에서 녹취한 뒤 고객의 뜻을 다시 확인하는 절차를 살핀다.",
      mentions: ["도입 안내", "숙려 뒤"],
    },
    {
      label: "한계",
      title: "녹음으로 알 수 없는 것은?",
      subtitle: "3.2 · 판매 기록",
      diagram: compare("상담 녹취", "발언 확인", "이해 여부", "질문과 답변", "손실 감당력", "고객 자료"),
      takeaway: "상담 녹취만으로 이해 여부나 손실 감당력을 단정할 수 없다.",
      narration: "기록에서 바로 확인할 수 있는 사실과 다른 자료를 더 살펴야 판단할 수 있는 일을 구분한다.",
      mentions: ["손실 감당력", "상담 녹취"],
    },
  ],
};
