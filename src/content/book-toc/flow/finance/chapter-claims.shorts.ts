import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { tradeDiagram } from "./trade-diagram.ts";

// 1권 돈과 청구권 › 돈을 받을 권리 › 상품별 청구권 · 도입 뒤 4.1 지급 방향 → 4.2 ETF와 ETN → 4.3 손실 순서
const diagram = tradeDiagram([
  { label: "지급 방향", before: "1,000만 원", after: "받거나 갚는다" },
  { label: "ETF와 ETN", before: "순자산 1만 원", after: "100원 더 지급" },
  { label: "손실 순서", before: "손실 15억 원", after: "후순위부터 차감" },
], {
  path: ["1권 돈과 청구권", "돈을 받을 권리", "상품별 청구권"],
  origin: { x: 222, y: 99 },
});

export const FINANCE_CLAIMS_FLOW_SHORT: ShortExplainerSpec = {
  id: "fi-claims",
  tag: "4장 상품별 청구권",
  question: "판매 창구가 같으면 권리도 같을까?",
  scenes: [
    {
      label: "출발",
      title: "1,000만 원을 건넸다",
      subtitle: "본문의 예시로 보는 상품별 청구권",
      diagram: diagram(0, "약속을 읽는다", [
        "같은 1,000만 원", "예금", "갚을 돈", "운용 상품", "자산의 값",
      ]),
      takeaway: "**1,000만 원**을 누구에게 어떤 조건으로 받을까?",
      narration: "같은 금액을 내도 지급자와 원금이 달라지는 이유를 찾고, 대출을 묶었을 때 누가 먼저 손실을 받는지 본다.",
      mentions: ["1,000만 원"],
    },
    {
      label: "지급 방향",
      title: "맡긴 사람과 빌린 사람",
      subtitle: "4.1 · 지급 방향 (가정)",
      diagram: diagram(1, "누가 낼까", [
        "1,000만 원을 1년", "연 4% 예금", "1,040만 원 수령", "연 6% 대출", "1,060만 원 상환",
      ]),
      takeaway: "같은 **1,000만 원**이라도 받는 쪽이 바뀐다.",
      narration: "세금과 수수료를 제외하고 약속대로 지급한다고 하자. 1년 동안 연 4%로 맡기면 1,040만 원을 받는다. 연 6%로 빌려 만기에 한꺼번에 갚으면 1,060만 원을 낸다.",
      mentions: ["1,000만 원"],
    },
    {
      label: "ETF와 ETN",
      title: "자산의 값과 거래 가격",
      subtitle: "4.2 · ETF와 ETN (가정)",
      diagram: diagram(2, "무엇을 살까", [
        "ETF 한 좌", "순자산", "1만 원", "매수가", "1만 100원",
      ]),
      takeaway: "순자산보다 **100원** 더 냈다. ETN이라면 누가 갚을까?",
      narration: "ETF 한 좌의 순자산과 매수가가 100원 차이 난다. 순자산과 거래가격이 나중에 1만 1천 원으로 같아지면 처음 더 낸 만큼 수익이 준다. ETN은 발행사의 지급 약속이어서 발행사의 신용도 살핀다.",
      mentions: ["100원"],
    },
    {
      label: "손실 순서",
      title: "손실은 지급의 역순으로",
      subtitle: "4.3 · 손실 순서 (가정)",
      diagram: diagram(3, "누가 잃을까", [
        "총손실 15억 원", "후순위 손실", "10억 원", "중순위 손실", "5억 원",
      ]),
      takeaway: "원금 손실 **15억 원**은 후순위와 중순위가 나눠 받는다.",
      narration: "대출 100억 원을 선순위 70억, 중순위 20억, 후순위 10억으로 나눈다. 손실이 15억 원이면 마지막 두 몫에서 끝난다. 손실이 35억 원으로 커지면 선순위도 5억 원을 잃는다.",
      mentions: ["15억 원"],
    },
  ],
};
