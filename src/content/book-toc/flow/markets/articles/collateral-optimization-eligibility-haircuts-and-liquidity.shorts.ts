// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["5권 정산과 손실", "계약 정리", "담보 선택"], origin: { x: 222, y: 99 } },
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
  id: "fn-hair",
  tag: "담보 선택",
  question: "어떤 조합으로 10을 채울까?",
  scenes: [
    {
      label: "시장가",
      title: "얼마를 담보로 맡길까?",
      subtitle: "2.2 · 담보 선택 (가정)",
      diagram: compare("인정 가치 10", "할인율", "A는 5%", "약 10.53", "B는 15%", "약 11.76"),
      takeaway: "같은 **인정 가치 10**이라도 할인율이 높은 B의 시장가가 더 커야 한다.",
      narration: "현금이나 채권을 담보로 맡길 때는 다른 곳에 쓰지 못해 드는 비용도 고려한다.",
      mentions: ["인정 가치 10", "할인율"],
    },
    {
      label: "장부",
      title: "바로 쓸 수 있는 자산일까?",
      subtitle: "2.2 · 담보 선택",
      diagram: compare("필요한 담보", "지급 시한", "자산 위치", "이체 시간", "소유권", "다른 용도"),
      takeaway: "**필요한 담보**를 제때 내기 위해 자산 위치와 처분 권한을 확인한다.",
      narration: "같은 금액을 맡기더라도 어떤 자산을 어느 계좌에서 가져오는지에 따라 결과가 달라진다.",
      mentions: ["필요한 담보", "자산 위치"],
    },
    {
      label: "비용",
      title: "시장가가 크면 비용도 클까?",
      subtitle: "2.2 · 담보 선택 (가정)",
      diagram: compare("연 기회비용", "시장가에 곱함", "A는 2%", "약 0.21", "B는 0.5%", "약 0.06"),
      takeaway: "**연 기회비용**을 비교하면 시장가가 더 필요한 B가 오히려 싸다.",
      narration: "계약에서 요구하는 담보 가치를 채우려면 시장가로 얼마가 필요한지 거꾸로 계산한다.",
      mentions: ["연 기회비용"],
    },
    {
      label: "적격성",
      title: "후보를 어떻게 좁힐까?",
      subtitle: "2.2 · 담보 선택",
      diagram: compare("보유 자산", "계약 기준", "조건 미충족", "후보 제외", "조건 충족", "비용 비교"),
      takeaway: "**조건 충족** 여부를 먼저 보고 이동과 교체 비용도 더한다.",
      narration: "결제를 지시하기 전에 상대방이 담보로 받을 수 있는 자산부터 추린다.",
      mentions: ["조건 충족"],
    },
    {
      label: "여유",
      title: "현금을 다 맡겨도 될까?",
      subtitle: "2.2 · 담보 선택",
      diagram: compare("오늘 담보", "남은 자금", "현금 전부 사용", "지급 여력 감소", "국채 전부 사용", "조달 여력 감소"),
      takeaway: "**오늘 담보**를 낸 뒤에도 다음 날 증거금과 영업 대금을 지급할 수 있어야 한다.",
      narration: "오늘 담보로 내고 남은 현금이 다음 날 지급에도 충분한지 살핀다.",
      mentions: ["오늘 담보"],
    },
    {
      label: "기준",
      title: "무엇을 줄이고 남길까?",
      subtitle: "2.2 · 담보 선택",
      diagram: compare("배정 목표", "비용 절감", "적격성", "가능한 조합", "유동성 완충", "현금 여유"),
      takeaway: "**유동성 완충**을 확보하면서 전체 비용이 가장 낮은 조합을 찾는다.",
      narration: "비용을 어디까지 낮출 수 있는지는 계약 조건과 필요한 유동성에 달려 있다.",
      mentions: ["유동성 완충"],
    },
    {
      label: "배정",
      title: "B의 한도가 5라면?",
      subtitle: "2.2 · 담보 선택 (가정)",
      diagram: compare("인정 가치 10", "집중 한도", "B로 5", "시장가 약 5.88", "A로 5", "시장가 약 5.26"),
      takeaway: "**B로 5**를 채우고 나머지는 A로 채운다. 시장가는 반올림한 값이다.",
      narration: "비용이 낮은 채권에 집중 한도를 적용해 두 자산의 배정액을 구한다.",
      mentions: ["집중 한도", "B로 5"],
    },
    {
      label: "신용",
      title: "언제 담보가 약해질까?",
      subtitle: "2.2 · 담보 선택",
      diagram: compare("상대방 신용", "담보 가치", "동반 하락", "보호 감소", "집중 한도", "과도한 편중 방지"),
      takeaway: "**동반 하락** 위험이 크면 가격이 낮아도 좋은 담보가 되기 어렵다.",
      narration: "바젤은행감독위원회(BCBS)와 국제증권감독기구(IOSCO)의 비청산 증거금 원칙을 살핀다.",
      mentions: ["동반 하락"],
    },
    {
      label: "운영",
      title: "결제에 실패하면 어떻게 할까?",
      subtitle: "2.2 · 담보 선택",
      diagram: compare("배정 결과", "위치와 승인", "결제 가능", "도착 확인", "결제 실패", "대체 자산"),
      takeaway: "**결제 실패** 때는 대체 자산으로 다시 지시하고 추가 비용도 반영한다.",
      narration: "국제스왑파생상품협회(ISDA)의 운영 지침에 따라 자산을 실제로 옮길 수 있는지 확인한다.",
      mentions: ["결제 실패", "대체 자산"],
    },
    {
      label: "시장",
      title: "여러 회사가 함께 찾으면?",
      subtitle: "2.2 · 담보 선택",
      diagram: compare("같은 우량자산", "수요 증가", "자산 매각", "비용 상승", "현금 조달", "금리 상승"),
      takeaway: "여러 회사가 **같은 우량자산**을 찾으면 시장 전체의 유동성 위험이 커질 수 있다.",
      narration: "결제와 소유권에 문제가 생기거나 시장이 급변하면 배정 계획을 다시 세워야 한다.",
      mentions: ["같은 우량자산"],
    },
  ],
};
