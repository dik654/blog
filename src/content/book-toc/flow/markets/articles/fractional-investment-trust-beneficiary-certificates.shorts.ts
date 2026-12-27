// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["5권 정산과 손실", "가격과 증빙", "신탁 수익"], origin: { x: 66, y: 173 } },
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
  id: "fn-rent",
  tag: "신탁 수익",
  question: "한 좌에 얼마를 배분할까?",
  scenes: [
    {
      label: "임대료",
      title: "감정가로 배분액을 알 수 있을까?",
      subtitle: "4.4 · 신탁 수익 (가정)",
      diagram: compare("건물 감정가", "10억 원", "한 해 임대료", "1억 원", "비용을 뺀 돈", "8,500만 원"),
      takeaway: "건물 감정가보다 임대료와 비용을 알아야 배분액을 계산할 수 있다.",
      narration: "앱에 표시된 가격과 투자자가 실제로 받을 돈은 어떻게 다를까?",
      mentions: ["건물 감정가"],
    },
    {
      label: "신탁",
      title: "누가 무엇을 기록할까?",
      subtitle: "4.4 · 신탁 수익",
      diagram: compare("원자산", "임대료", "수탁자", "자산과 현금", "발행회사", "권리와 설명서"),
      takeaway: "수탁자가 자산과 현금을 관리하고 수익자의 권리를 장부에 적는다.",
      narration: "건물이 임대료를 벌어들여도 투자자가 이를 받으려면 계약상 권리와 기록이 필요하다.",
      mentions: ["자산과 현금", "임대료"],
    },
    {
      label: "배분",
      title: "1,000좌로 나누면?",
      subtitle: "4.4 · 신탁 수익 (가정)",
      diagram: compare("배분할 현금", "8,500만 원", "동일한 권리", "1,000좌", "한 좌의 몫", "8만 5천 원"),
      takeaway: "동일한 권리의 1,000좌에 똑같이 나누면 좌당 8만 5천 원이다.",
      narration: "임대수입과 비용을 이용해 나눌 수 있는 현금을 계산해 보자.",
      mentions: ["8만 5천 원", "동일한 권리"],
    },
    {
      label: "권리",
      title: "증권을 팔면 누가 돈을 낼까?",
      subtitle: "4.4 · 신탁 수익",
      diagram: compare("임차인", "운영 계좌", "수익자", "배분받을 권리", "유통시장", "권리 매매"),
      takeaway: "유통시장에서는 수익증권을 거래하고 임차인은 임대료를 낸다.",
      narration: "월세에서 비용을 지급한 뒤 남은 돈은 누가 어떤 기준으로 받을까?",
      mentions: ["유통시장", "임차인"],
    },
    {
      label: "계약",
      title: "어떤 권리를 샀을까?",
      subtitle: "4.4 · 신탁 수익",
      diagram: compare("부동산 조각", "계약 확인", "등기 지분", "직접 소유", "신탁 수익권", "현금 청구"),
      takeaway: "신탁 수익권과 건물의 등기 지분은 권리의 내용이 다르다.",
      narration: "건물을 직접 소유하는 경우와 증권에 따라 현금을 청구할 권리를 얻는 경우를 구분한다.",
      mentions: ["신탁 수익권", "등기 지분"],
    },
    {
      label: "업무",
      title: "누가 시장을 운영할까?",
      subtitle: "4.4 · 신탁 수익",
      diagram: compare("투자자 권리", "증권성 판단", "발행회사", "투자금 수령", "시장 운영자", "기존 권리 거래"),
      takeaway: "발행회사와 시장 운영자가 각각 어떤 책임을 지는지 구분한다.",
      narration: "부동산을 신탁하고 그 수익권을 증권으로 만든 사례에서 발행회사와 유통시장의 역할을 살핀다.",
      mentions: ["시장 운영자", "발행회사"],
    },
    {
      label: "대조",
      title: "지급 전에 대조할 자료는?",
      subtitle: "4.4 · 신탁 수익 (가정)",
      diagram: compare("입금과 비용", "8,500만 원", "기준일 좌수", "1,000좌", "명부 대조", "8만 5천 원"),
      takeaway: "기준일 좌수와 권리자를 확인하고 배분액을 지급한다.",
      narration: "좌당 배분액이 계산과 일치하는지 보려면 어떤 자료를 대조해야 할까?",
      mentions: ["기준일 좌수"],
    },
    {
      label: "기준",
      title: "공동구매는 모두 증권일까?",
      subtitle: "4.4 · 신탁 수익",
      diagram: compare("2022년 지침", "권리의 실질", "사업 운영", "수익 의존도", "증권 해당", "규제 확인"),
      takeaway: "2022년 지침은 계약과 사업 구조를 사안별로 살피도록 한다.",
      narration: "상품을 부르는 이름만 보고 증권인지 판단할 수 없는 이유를 제도에서 찾아보자.",
      mentions: ["2022년 지침"],
    },
    {
      label: "제도",
      title: "예비인가의 범위는 어디까지일까?",
      subtitle: "4.4 · 신탁 수익",
      diagram: compare("2026년 2월", "예비인가", "신탁 수익증권", "중개 대상", "투자계약증권", "범위 밖"),
      takeaway: "당시 예비인가의 범위에 투자계약증권은 들어가지 않았다.",
      narration: "금융위원회가 발표한 예비인가의 범위와 법 시행 뒤의 유통 계획을 구분한다.",
      mentions: ["투자계약증권", "예비인가"],
    },
    {
      label: "공실",
      title: "배분할 돈이 줄면?",
      subtitle: "4.4 · 신탁 수익 (가정)",
      diagram: compare("공실 증가", "수입 감소", "배분할 현금", "5,000만 원", "좌당 금액", "5만 원"),
      takeaway: "공실 증가로 나눌 돈이 줄면 감정가가 같아도 좌당 금액은 줄어든다.",
      narration: "권리를 지키는 제도가 있어도 임대수입과 매도 가격은 달라질 수 있다.",
      mentions: ["공실 증가", "좌당 금액"],
    },
  ],
};
