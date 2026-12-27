// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["2권 계약과 위험", "보유와 정산", "일일정산"], origin: { x: 222, y: 99 } },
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
  id: "fn-ccp",
  tag: "일일정산",
  question: "왜 오늘 8이 필요할까?",
  scenes: [
    {
      label: "시점",
      title: "원재료를 살 회사가 선물을 산다",
      subtitle: "2.2 · 일일정산",
      diagram: compare("원재료 선물", "시점별 현금", "첫날 하락", "현금 유출", "만기 상승", "헤지 효과 가능"),
      takeaway: "**첫날 하락**하면 손실을 바로 정산한다. 만기에 헤지가 효과를 봐도 먼저 돈이 나간다.",
      narration: "원재료 가격이 올라서 생길 부담을 줄이려 계약을 맺은 경우다.",
      mentions: ["첫날 하락"],
    },
    {
      label: "장부",
      title: "한 주문에서 지급 의무를 찾는다",
      subtitle: "2.2 · 일일정산",
      diagram: compare("고객 주문", "거래소 체결", "중개사", "고객 담보 관리", "청산회원", "청산소에 지급"),
      takeaway: "**청산회원**은 양쪽의 거래 상대가 된 중앙청산소에 지급할 의무를 진다.",
      narration: "고객 주문을 전달한 중개사가 관리하는 담보와 회원이 맡긴 담보, 공동기금은 따로 기록한다.",
      mentions: ["청산소에 지급", "고객 주문"],
    },
    {
      label: "보충",
      title: "잔액 4는 기준 9보다 작다",
      subtitle: "2.2 · 일일정산 (가정)",
      diagram: compare("증거금 12", "백만 원 단위", "첫날 손실 8", "잔액 4", "8 추가 납부", "잔액 12 회복"),
      takeaway: "첫날 손실 8을 정산한 뒤 **잔액 4**를 처음 수준까지 채우려면 8을 더 내야 한다.",
      narration: "백만 원 단위다. 9는 추가 납부를 요구할 기준이다. 둘째 날 5의 이익이 나면 반대편에서 돈이 들어온다.",
      mentions: ["백만 원 단위", "첫날 손실 8"],
    },
    {
      label: "구분",
      title: "같은 계좌에서 서로 다른 돈이 오간다",
      subtitle: "2.2 · 일일정산",
      diagram: compare("선물 계약", "가격 변동", "변동증거금", "오늘 손익 지급", "개시증거금", "미래 손실 대비"),
      takeaway: "**개시증거금**은 계약을 정리하는 동안 더 생길 수 있는 손실에 대비한 담보다.",
      narration: "현재 가격과 진입 가격을 비교해 손익을 계산한다. 처음 맡긴 금액보다 더 큰 손실이 날 수 있다.",
      mentions: ["개시증거금"],
    },
    {
      label: "노출",
      title: "여러 날의 손실을 언제 받을까?",
      subtitle: "2.2 · 일일정산",
      diagram: compare("상대방의 손실", "정산 날짜", "만기까지 보류", "미수금 누적", "일일정산", "미수금 감소"),
      takeaway: "**일일정산**은 미수금을 줄인다. 대신 매일 현금이 필요해 여러 회원이 동시에 돈을 구할 수 있다.",
      narration: "신용위험을 누가 언제 지는지 바뀐다. 청산소에 계약이 모인다는 점도 따져야 한다.",
      mentions: ["일일정산"],
    },
    {
      label: "재원",
      title: "회원이 돈을 내지 못한다",
      subtitle: "2.2 · 일일정산",
      diagram: compare("회원 부도", "재원 순서", "부도 회원", "담보와 기금", "부족분", "규정대로 분담"),
      takeaway: "보통 **부도 회원**이 맡긴 증거금과 공동기금 부담분을 먼저 쓴다.",
      narration: "청산소의 자기자본 일부와 다른 회원의 공동 재원, 추가 부담이 뒤따를 수 있다. 순서는 규정에 달렸다.",
      mentions: ["부도 회원"],
    },
    {
      label: "처리",
      title: "계약 전후로 위험을 관리한다",
      subtitle: "2.2 · 일일정산",
      diagram: compare("회원의 거래", "계약 단계", "체결 전", "자격과 한도", "지급 실패", "이전·경매·헤지"),
      takeaway: "**체결 전**에는 회원 자격과 거래 한도를 살피고 지급 실패 때는 계약을 넘기거나 정리한다.",
      narration: "거래가 커지거나 변동성이 높아지면 체결 후에도 개시증거금 요구액이 달라질 수 있다.",
      mentions: ["지급 실패", "체결 전"],
    },
    {
      label: "감독",
      title: "CFTC가 설명한 두 증거금을 나눈다",
      subtitle: "2.2 · 일일정산 (가정)",
      diagram: compare("정산 계좌", "백만 원 단위", "첫날 −8", "시가 손실 지급", "처음 맡긴 12", "이행보증금"),
      takeaway: "**처음 맡긴 12**가 이행보증금이다. 첫날 −8은 가격 변화로 이미 난 손실을 낸 것이다.",
      narration: "모형의 신뢰수준이 높아도 실제 손실은 예상보다 클 수 있다. 스트레스 시험과 공동 재원이 필요하다.",
      mentions: ["처음 맡긴 12", "첫날 −8"],
    },
    {
      label: "제도",
      title: "미국 자료 두 건이 답하는 질문",
      subtitle: "2.2 · 일일정산",
      diagram: compare("청산 재원", "CFTC 자료", "2016 보고서", "사용 순서 예", "2013 규칙", "필요 규모"),
      takeaway: "**2013 규칙**은 특정 청산소가 미리 갖출 재원의 규모를 정한다. 사후 평가분담금은 뺀다.",
      narration: "2016 보고서는 부도 때 재원을 쓰는 순서를 예로 든다. 고객 재산의 분리와 지급 시한은 고객 약정도 확인한다.",
      mentions: ["2016 보고서", "2013 규칙"],
    },
    {
      label: "한계",
      title: "현금을 마련하려는 회원들이 동시에 판다",
      subtitle: "2.2 · 일일정산",
      diagram: compare("시장 급변", "증거금 인상", "회원의 매각", "가격 하락 압력", "청산소 집중", "실패 파급 확대"),
      takeaway: "**증거금 인상**이 자산 매각으로 이어져 가격이 더 내리면 필요한 담보가 다시 늘 수 있다.",
      narration: "청산소가 있어도 명목금액, 현재 노출, 각 증거금, 추가 납부 능력과 손실 분담 순서를 따져야 한다.",
      mentions: ["증거금 인상"],
    },
  ],
};
