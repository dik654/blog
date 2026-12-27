import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { tradeDiagram } from "./trade-diagram.ts";

// 4권 계좌와 심사 › 거래의 조건 › 청산과 상계 · 도입 뒤 2.1 청산과 보고 → 2.2 상계의 효력
const diagram = tradeDiagram([
  { label: "청산과 보고", before: "계약 100건", after: "청산 60건" },
  { label: "상계의 효력", before: "+12·−7·−2", after: "조건부 순액 3" },
], {
  path: ["4권 계좌와 심사", "거래의 조건", "청산과 상계"],
  origin: { x: 222, y: 99 },
});

export const FINANCE_NET_FLOW_SHORT: ShortExplainerSpec = {
  id: "fi-net",
  tag: "2장 청산과 상계",
  question: "같은 거래를 어떻게 셀까?",
  scenes: [
    {
      label: "출발",
      title: "계약 100건을 나란히 놓는다",
      subtitle: "본문의 예시로 보는 청산과 상계",
      diagram: diagram(0, "분류 기준", [
        "장외 계약 100건", "중앙청산", "60건", "양자 계약", "40건",
      ]),
      takeaway: "중앙청산을 거치지 않은 **40건**도 보고 대상일 수 있다.",
      narration: "같은 계약을 청산할 때와 보고할 때 따로 세고, 여러 채권과 채무를 합쳐 계산할 수 있는 조건을 확인한다.",
      mentions: ["40건"],
    },
    {
      label: "청산과 보고",
      title: "60건과 100건이 모두 맞다",
      subtitle: "2.1 · 청산과 보고 (가정)",
      diagram: diagram(1, "두 번 분류한다", [
        "양자 계약 40건", "중앙청산", "60건", "거래 보고", "100건",
      ]),
      takeaway: "비청산 40건도 보고하면 **거래 보고**는 100건이다.",
      narration: "100건 중 60건이 중앙청산을 거치고 40건은 양자 계약으로 남는다. 본문처럼 두 종류를 모두 보고하는 사례라면 청산과 보고의 건수가 달라진다.",
      mentions: ["거래 보고"],
    },
    {
      label: "상계의 효력",
      title: "상계가 인정되지 않는다면",
      subtitle: "2.2 · 상계의 효력 (가정)",
      diagram: diagram(2, "권리를 확인한다", [
        "같은 계약 세 건", "상계가 될 때", "순액 3", "별도 청구", "받을 돈 12",
      ]),
      takeaway: "합은 3이지만 **받을 돈 12**를 따로 봐야 할 수도 있다.",
      narration: "받을 12에서 지급할 7과 2를 빼면 3이다. 계약서의 상계 조항이 파산 때도 효력이 있는지 확인해야 이 계산을 그대로 쓸 수 있다. 계약별 청구와 지급이 갈리는 경우도 비교한다.",
      mentions: ["받을 돈 12"],
    },
  ],
};
