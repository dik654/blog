// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 회사에서 처리한 거래별 기록을 비교한다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["5권 정산과 손실", "인도와 기록", "거래 기록"], origin: { x: 66, y: 173 } },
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
  id: "fn-sgrec",
  tag: "거래 기록",
  question: "무슨 기록을 언제까지 둘까?",
  scenes: [
    {
      label: "민원",
      title: "각각 무엇을 기록할까?",
      subtitle: "6.4 · 거래 기록 (가정)",
      diagram: compare("개인 청구", "2만4천 달러", "별도 지정 계약", "보존할 장부", "회사 거래 묶음", "GST 신고액"),
      takeaway: "개인 청구와 회사 거래 묶음의 신고액은 따로 계산한다.",
      narration: "싱가포르 금융회사 한 곳에서 고객 민원, 별도 계약의 보존 의무, 세무 신고를 각각 살펴본다.",
      mentions: ["회사 거래 묶음", "개인 청구"],
    },
    {
      label: "주문",
      title: "무엇을 근거로 삼을까?",
      subtitle: "6.4 · 거래 기록",
      diagram: compare("주문과 확인서", "체결 내용", "민원과 답변", "외부 신청 기한", "실현손익", "면세 공급가액"),
      takeaway: "민원과 답변은 분쟁조정에, 실현손익은 회사의 세무 신고에 쓴다.",
      narration: "한 회사에서 여러 거래를 처리할 때 어떤 자료를 남기는지 구분한다.",
      mentions: ["민원과 답변", "실현손익"],
    },
    {
      label: "두 날짜",
      title: "기한은 언제부터 셀까?",
      subtitle: "6.4 · 거래 기록 (가정)",
      diagram: compare("1월 15일", "최종 답변 수령", "7월 15일", "민원 기준일", "별도 1월 31일", "5년간 보존"),
      takeaway: "7월 15일은 민원 기준일이다. 별도 계약은 종료일부터 적어도 5년간 보존한다.",
      narration: "금융회사의 최종 답변을 받은 날과 보존 대상 계약이 끝난 날부터 각각 기한을 계산한다.",
      mentions: ["7월 15일", "민원 기준일"],
    },
    {
      label: "식별자",
      title: "어떤 자료가 연결될까?",
      subtitle: "6.4 · 거래 기록",
      diagram: compare("거래 ID", "주문과 확인서", "민원 ID", "통화와 이메일", "별도 계약 ID", "계약 종료일"),
      takeaway: "민원 ID로 고객 연락을 찾고 별도 계약 ID로 보존할 기록을 찾는다.",
      narration: "거래마다 식별자를 붙이고 그 거래에 필요한 자료를 찾아 연결한다.",
      mentions: ["별도 계약 ID", "민원 ID"],
    },
    {
      label: "파기",
      title: "정산하면 지워도 될까?",
      subtitle: "6.4 · 거래 기록",
      diagram: compare("대금 지급", "증거 보존", "분쟁 진행", "파기 보류", "보류 해제", "근거 재확인"),
      takeaway: "분쟁 진행 중에는 파기 보류가 필요한지 확인한다.",
      narration: "대금 정산일과 관련 자료를 마지막으로 써야 할 날은 다를 수 있다.",
      mentions: ["분쟁 진행", "파기 보류"],
    },
    {
      label: "구분",
      title: "기간과 금액을 어떻게 나눌까?",
      subtitle: "6.4 · 거래 기록",
      diagram: compare("보존기간", "최소한의 기간", "신청 기간", "외부 구제", "면세 공급", "신고할 금액"),
      takeaway: "면세 공급도 회사는 신고할 금액을 장부에 남긴다.",
      narration: "민원과 보존은 기한을 따지고 세무 신고는 공급 성격과 금액을 따진다.",
      mentions: ["신고할 금액", "면세 공급"],
    },
    {
      label: "금액",
      title: "두 금액을 합칠까?",
      subtitle: "6.4 · 거래 기록 (가정)",
      diagram: compare("고객 청구", "2만4천 달러", "스왑 순실현이익", "3만 달러", "GST 장부", "3만 달러"),
      takeaway: "고객 청구와 별도로 스왑 순실현이익 3만 달러를 GST 장부에 기록한다.",
      narration: "고객이 제출할 자료와 회사가 보존하거나 신고할 자료를 나눠 본다.",
      mentions: ["스왑 순실현이익", "GST 장부"],
    },
    {
      label: "보존",
      title: "언제까지 보관할까?",
      subtitle: "6.4 · 거래 기록 (가정)",
      diagram: compare("별도 지정 계약", "면제 여부 확인", "2026년 1월 말", "계약 종료", "2031년 1월 말", "최소 보존일"),
      takeaway: "2031년 1월 말이 지나도 법적 보류가 남았는지 살핀다.",
      narration: "사례에서 보존 기준일이 2031년인 이유를 법령과 대조한다.",
      mentions: ["2031년 1월 말"],
    },
    {
      label: "규정 차이",
      title: "고객과 회사가 보는 기준은?",
      subtitle: "6.4 · 거래 기록",
      diagram: compare("최종 답변 수령", "6개월 안 신청", "심판 한도", "원칙상 15만", "GST 신고", "종류별 손익"),
      takeaway: "심판 한도와 GST 신고액은 서로 다른 기준으로 정한다.",
      narration: "고객의 구제 신청과 회사의 세무 신고는 대상과 판단 기준이 다르다.",
      mentions: ["GST 신고", "심판 한도"],
    },
    {
      label: "적용 범위",
      title: "어떤 예외를 살필까?",
      subtitle: "6.4 · 거래 기록",
      diagram: compare("고객의 지위", "신청 자격", "계약과 당사자", "규정 적용 여부", "공급의 성격", "세목별 판단"),
      takeaway: "계약과 당사자를 확인하고 법인소득세는 GST와 별도로 검토한다.",
      narration: "회사와 고객의 지위, 상품과 계약 조건에 따라 적용 범위가 달라진다.",
      mentions: ["계약과 당사자", "고객의 지위"],
    },
  ],
};
