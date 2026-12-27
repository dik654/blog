// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["4권 계좌와 심사", "감시와 증거", "민원 증거"], origin: { x: 66, y: 99 } },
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
  id: "fn-case",
  tag: "민원 증거",
  question: "부족액 10은 누구 책임일까?",
  scenes: [
    {
      label: "손실",
      title: "청산 전에 무슨 일이 있었을까?",
      subtitle: "4.3 · 민원 증거 (가정)",
      diagram: compare("자금 100", "손실 30", "잔액 70", "필요액 80", "부족액 10", "약관 확인"),
      takeaway: "**부족액 10**은 약관을 살펴볼 이유다. 책임은 별도로 판단한다.",
      narration: "강제청산 분쟁에서는 손실과 함께 그때 적용한 가격, 고객이 받은 설명과 통지 내용을 살핀다.",
      mentions: ["부족액 10"],
    },
    {
      label: "기록",
      title: "어디에 어떤 기록이 남을까?",
      subtitle: "4.3 · 민원 증거",
      diagram: compare("민원 기록", "고객 주장", "판매와 체결", "설명과 호가", "증거금 기록", "통지 시각"),
      takeaway: "**민원 기록**을 판매·체결·증거금 기록과 대조한다.",
      narration: "기록마다 확인할 수 있는 사실이 다르다.",
      mentions: ["증거금 기록", "민원 기록"],
    },
    {
      label: "차액",
      title: "10이 부족한 이유는?",
      subtitle: "4.3 · 민원 증거 (가정)",
      diagram: compare("자금 70", "필요액 80", "잔액 차이", "70−80", "계산값 −10", "부족액 10"),
      takeaway: "**계산값 −10**은 부족액이 10이라는 뜻이다.",
      narration: "부족액을 계산한 다음에는 약관에 정한 조건과 실제 체결 내역을 비교한다.",
      mentions: ["계산값 −10"],
    },
    {
      label: "순서",
      title: "알림이 청산보다 빨랐을까?",
      subtitle: "4.3 · 민원 증거",
      diagram: compare("사건 기록", "표준시간대", "통지 먼저", "수신 확인", "청산 먼저", "약관 확인"),
      takeaway: "**사건 기록**의 표준시간대를 맞춰 통지와 청산 순서를 비교한다.",
      narration: "각 시스템의 기록과 녹취를 사건이 일어난 순서대로 맞춰 본다.",
      mentions: ["사건 기록", "표준시간대"],
    },
    {
      label: "원인",
      title: "어느 단계에 문제가 있을까?",
      subtitle: "4.3 · 민원 증거",
      diagram: compare("분쟁 원인", "구제 방법", "가격 오류", "체결 검토", "설명 부족", "판매 검토"),
      takeaway: "**가격 오류**와 설명 부족은 원인도 필요한 조치도 다르다.",
      narration: "원인에 따라 보상과 재발 방지 조치가 달라진다.",
      mentions: ["가격 오류", "설명 부족"],
    },
    {
      label: "구제",
      title: "어떻게 이의를 제기할까?",
      subtitle: "4.3 · 민원 증거",
      diagram: compare("회사 민원", "최종 답변", "증거 자료", "원본 보존", "외부 구제", "관할과 기한"),
      takeaway: "**외부 구제**에 앞서 계약을 관할하는 기관과 신청 기한을 확인한다.",
      narration: "사실을 입증하는 자료와 사건을 처리할 기관을 구분한다.",
      mentions: ["외부 구제"],
    },
    {
      label: "답변",
      title: "같은 문제가 반복됐다면?",
      subtitle: "4.3 · 민원 증거 (가정)",
      diagram: compare("부족액 10", "독립 조사", "고객 답변", "보상 근거", "반복 원인", "시스템 개선"),
      takeaway: "**고객 답변**과 재발 방지 조치의 근거는 같은 조사 결과다.",
      narration: "같은 조사 결과를 바탕으로 고객에게 답하고 내부 절차를 개선한다.",
      mentions: ["고객 답변"],
    },
    {
      label: "영국",
      title: "가격은 어디서 왔을까?",
      subtitle: "4.3 · 민원 증거",
      diagram: compare("영국 민원", "주장별 자료", "체결 가격", "거래소 호가", "헤지 내역", "회사 거래"),
      takeaway: "**체결 가격**이 쟁점이면 거래소 호가와 회사의 헤지 내역도 살필 수 있다.",
      narration: "가격에 관한 다툼이 생기면 호가를 어디서 받았는지까지 확인할 수 있어야 한다.",
      mentions: ["거래소 호가", "체결 가격"],
    },
    {
      label: "교육 과정",
      title: "국내에서 무엇을 배울까?",
      subtitle: "4.3 · 민원 증거",
      diagram: compare("국내 교육", "분쟁조정", "수업 2시간", "절차와 사례", "국내 사건", "관할 확인"),
      takeaway: "**수업 2시간**에 배우는 절차를 실제로 쓰려면 관할을 확인해야 한다.",
      narration: "상품을 설명하는 능력과 고객의 이의를 조사하는 능력은 별개다.",
      mentions: ["수업 2시간"],
    },
    {
      label: "판단",
      title: "서명하면 책임이 사라질까?",
      subtitle: "4.3 · 민원 증거",
      diagram: compare("고객 서명", "설명 기록", "시장 손실", "체결 기록", "빠진 자료", "판단에 영향"),
      takeaway: "**고객 서명**과 손실 외에도 실제 설명과 체결 과정을 확인한다.",
      narration: "관찰한 사실과 판단 근거를 구분하고 빠진 자료도 표시한다.",
      mentions: ["고객 서명", "빠진 자료"],
    },
  ],
};
