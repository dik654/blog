import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { tradeDiagram } from "./trade-diagram.ts";

// 2권 계약과 위험 › 위험을 옮길 때 › 조건과 가격 · 도입 뒤 4.1 환헤지 → 4.2 재고 편익 → 4.3 지급 상한
const diagram = tradeDiagram([
  { label: "환헤지", before: "달러당 1,350원", after: "약 1,343원" },
  { label: "재고 편익", before: "현물 75달러", after: "74.75달러" },
  { label: "지급 상한", before: "할인채 92", after: "추가 지급 최대 20" },
], {
  path: ["2권 계약과 위험", "위험을 옮길 때", "조건과 가격"],
  origin: { x: 222, y: 99 },
});

export const FINANCE_BASIS_FLOW_SHORT: ShortExplainerSpec = {
  id: "fi-basis",
  tag: "4장 조건과 가격",
  question: "계약 금액은 무엇과 맞출까?",
  scenes: [
    {
      label: "출발",
      title: "달러가 들어오고 나간다",
      subtitle: "본문의 예시로 보는 조건과 가격",
      diagram: diagram(0, "남은 달러", [
        "같은 날의 거래", "매출", "100만 달러", "원가", "20만 달러",
      ]),
      takeaway: "같은 날 쓸 **20만 달러**는 매출에서 먼저 뺀다.",
      narration: "외화를 받는 날, 원자재 재고, 지급액에 상한을 둔 계약에서 조건 하나가 값을 어떻게 바꾸는지 살핀다.",
      mentions: ["20만 달러"],
    },
    {
      label: "환헤지",
      title: "받고 낼 달러부터 맞춘다",
      subtitle: "4.1 · 환헤지 (가정)",
      diagram: diagram(1, "석 달 뒤 팔 때", [
        "달러 매출 100만", "같은 날 쓸 돈", "20만 달러", "남을 돈", "80만 달러",
      ]),
      takeaway: "남는 80만 달러에 석 달 선도환율 **약 1,343원**을 쓴다.",
      narration: "100만 달러에서 같은 날 지급할 20만 달러를 뺀다. 현물환율 1,350원에 원화 금리 3%와 달러 금리 5%를 석 달간 적용한 단순 선도환율은 약 1,343원이다.",
      mentions: ["약 1,343원"],
    },
    {
      label: "재고 편익",
      title: "물건을 들고 있을 때의 편익",
      subtitle: "4.2 · 재고 편익 (가정)",
      diagram: diagram(2, "재고를 둔다", [
        "현물 75달러", "보유 비용", "1.75달러", "재고 편익", "2달러",
      ]),
      takeaway: "보유 비용을 더하고 편익을 빼면 **74.75달러**다.",
      narration: "현물 75달러에 조달과 보관 비용 1.75달러를 더한다. 재고가 있어 당장 쓸 수 있는 편익을 2달러로 놓고 빼면 선물 이론값은 74.75달러다. 가격 전망과는 구분한다.",
      mentions: ["74.75달러"],
    },
    {
      label: "지급 상한",
      title: "지수가 120을 넘으면",
      subtitle: "4.3 · 지급 상한 (가정)",
      diagram: diagram(3, "상한에 닿는다", [
        "옵션 예산 8", "지수 110", "10 추가", "지수 130", "20 추가",
      ]),
      takeaway: "지수가 130이 돼도 **추가 지급**은 20에서 멈춘다.",
      narration: "할인채 92가 만기 100이 되고 나머지 8로 100부터 120까지 상승분을 받는 옵션 조합을 샀다. 지수가 110이면 10, 130이면 상한 때문에 20을 더 받는다.",
      mentions: ["추가 지급"],
    },
  ],
};
