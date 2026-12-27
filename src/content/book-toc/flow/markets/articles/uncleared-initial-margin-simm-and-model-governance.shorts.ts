// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["4권 계좌와 심사", "담보와 심사", "개시증거금"], origin: { x: 222, y: 25 } },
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
  id: "fn-simm",
  tag: "개시증거금",
  question: "민감도 6과 4가 왜 8일까?",
  scenes: [
    {
      label: "현재와 미래",
      title: "부도 뒤에도 손실이 날까?",
      subtitle: "5.1 · 개시증거금 (가정)",
      diagram: compare("평가손실 2.5", "오늘의 노출", "변동증거금", "현재 손실", "개시증거금", "추가 손실"),
      takeaway: "**개시증거금**은 부도 뒤 계약을 정리하는 동안의 추가 손실에 대비한다.",
      narration: "오늘까지의 시장가치 변화와 앞으로 더 생길 수 있는 손실을 구분한다.",
      mentions: ["개시증거금", "추가 손실"],
    },
    {
      label: "범위",
      title: "무엇을 먼저 정할까?",
      subtitle: "5.1 · 개시증거금",
      diagram: compare("비청산 거래", "관할과 대상", "계산 방법", "요율표·모형", "적격 담보", "분리 보관"),
      takeaway: "**비청산 거래**에 적용할 규칙을 정한 뒤 금액과 보관 방식을 확인한다.",
      narration: "적용 대상과 계산법, 담보 보관 방식과 모형 검증 절차를 살핀다.",
      mentions: ["비청산 거래"],
    },
    {
      label: "상관",
      title: "둘을 더하면 얼마일까?",
      subtitle: "5.1 · 개시증거금 (가정)",
      diagram: compare("민감도 6과 4", "상관계수", "상관 1", "단순 합 10", "상관 0.25", "합산값 8"),
      takeaway: "**상관 0.25**일 때는 제곱의 합 52에 교차항 12를 더해 제곱근 8을 얻는다.",
      narration: "두 위험요인이 얼마나 비슷하게 움직이는지에 따라 전체 위험이 어떻게 달라지는지 계산한다.",
      mentions: ["상관 0.25"],
    },
    {
      label: "보관",
      title: "서로 낸 담보를 뺄 수 있을까?",
      subtitle: "5.1 · 개시증거금 (가정)",
      diagram: compare("개시증거금", "양방향", "A가 낸 8", "따로 보관", "B가 낸 8", "따로 보관"),
      takeaway: "**개시증거금**은 두 회사가 각각 8씩 맡기며 서로 상계하지 않는다.",
      narration: "변동증거금(VM)과 개시증거금(IM)은 목적과 지급 방향, 보관 방식이 다르다.",
      mentions: ["개시증거금"],
    },
    {
      label: "대조",
      title: "왜 계산이 다를까?",
      subtitle: "5.1 · 개시증거금",
      diagram: compare("같은 모형", "입력 자료", "거래 누락", "대상 차이", "환율 차이", "환산액 차이"),
      takeaway: "**같은 모형**을 써도 거래 목록이나 환율이 다르면 금액이 달라진다.",
      narration: "업계가 계산법을 공유해도 입력 자료는 회사가 직접 대조해야 한다.",
      mentions: ["같은 모형", "입력 자료"],
    },
    {
      label: "통제",
      title: "무엇을 계속 점검할까?",
      subtitle: "5.1 · 개시증거금",
      diagram: compare("잠재 노출", "추가 손실", "양방향 담보", "상대방 부도", "SIMM 관리", "검증과 승인"),
      takeaway: "**SIMM 관리**에는 모형 검증과 변경 승인도 포함된다.",
      narration: "담보로 줄이려는 위험과 두 회사가 맡을 일을 나눠 본다.",
      mentions: ["SIMM 관리"],
    },
    {
      label: "운영",
      title: "담보를 맡기면 끝일까?",
      subtitle: "5.1 · 개시증거금",
      diagram: compare("하루치 계산", "상대와 대조", "합의한 금액", "수탁 결제", "실제 손익", "예측과 비교"),
      takeaway: "**실제 손익**과 모형의 예측을 비교해 보정이 필요한지 살핀다.",
      narration: "하루치 금액을 맞춘 뒤에도 모형이 실제 손실을 잘 반영하는지 확인해야 한다.",
      mentions: ["실제 손익"],
    },
    {
      label: "기준",
      title: "어느 기간의 손실을 볼까?",
      subtitle: "5.1 · 개시증거금",
      diagram: compare("매일 VM 교환", "잠재 노출", "측정 기간", "10일", "한쪽 꼬리", "99%"),
      takeaway: "**매일 VM 교환**을 전제로 10일간의 불리한 변화를 한쪽 99% 수준에서 본다.",
      narration: "국제 기준이 정한 측정 조건과 교육용 예시의 차이를 살핀다.",
      mentions: ["매일 VM 교환", "10일"],
    },
    {
      label: "제도 적용",
      title: "새 버전은 언제 적용했을까?",
      subtitle: "5.1 · 개시증거금",
      diagram: compare("2.8+2512", "2026년", "6월 공개", "7월 11일 적용", "9월 지침", "반기마다 보정"),
      takeaway: "**9월 지침**에는 적어도 반기마다 다시 보정한다는 원칙을 반영했다.",
      narration: "업계 표준을 갱신하는 일과 개별 회사가 사용 승인을 받는 일은 별개다.",
      mentions: ["9월 지침"],
    },
    {
      label: "유동성",
      title: "담보로 맡긴 8은 쓸 수 있을까?",
      subtitle: "5.1 · 개시증거금 (가정)",
      diagram: compare("담보 8", "분리 보관", "상대방 부도", "무담보액 감소", "평상시", "가용 자금 감소"),
      takeaway: "**담보 8**을 맡기면 신용 위험은 줄지만 평소 쓸 자금도 줄어든다.",
      narration: "신용 위험을 줄이려는 담보가 현금 조달에 어떤 부담을 주는지 확인한다.",
      mentions: ["담보 8"],
    },
  ],
};
