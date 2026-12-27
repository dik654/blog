import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { tradeDiagram } from "./trade-diagram.ts";

// 2권 계약과 위험 › 약속과 정산 › 보유와 정산 · 도입 뒤 2.1 보유 비용 → 2.2 일일정산
const diagram = tradeDiagram([
  { label: "보유 비용", before: "현물 100", after: "비용 뺀 차이 5" },
  { label: "일일정산", before: "증거금 12", after: "정산 뒤 잔액 4" },
], {
  path: ["2권 계약과 위험", "약속과 정산", "보유와 정산"],
  origin: { x: 222, y: 99 },
});

export const FINANCE_DAILY_FLOW_SHORT: ShortExplainerSpec = {
  id: "fi-daily",
  tag: "2장 보유와 정산",
  question: "만기 전에도 돈이 필요할까?",
  scenes: [
    {
      label: "출발",
      title: "선물을 산 날부터 만기까지",
      subtitle: "본문의 예시로 보는 보유와 정산",
      diagram: diagram(0, "지급 시점", [
        "두 장부", "보유 비용", "만기 가격", "일일정산", "오늘 낼 돈",
      ]),
      takeaway: "만기에 남을 돈을 계산해도 **오늘 낼 돈**이 따로 생길 수 있다.",
      narration: "현물을 사서 들고 있을 때 드는 비용으로 선물 가격을 살피고 정산일에 필요한 현금을 계산한다.",
      mentions: ["오늘 낼 돈"],
    },
    {
      label: "보유 비용",
      title: "1년 뒤 108에 넘긴다",
      subtitle: "2.1 · 보유 비용 (가정)",
      diagram: diagram(1, "조달비를 뺀다", [
        "중간 배당 2", "매도대금", "108", "원리금", "105",
      ]),
      takeaway: "**108**에 팔고 배당 2를 더해 105를 갚으면 5가 남는다.",
      narration: "100을 빌려 현물을 사고 1년 뒤 108에 팔기로 한다. 배당은 2, 갚을 돈은 105다. 이 예는 조달과 거래에 제약이 없다고 둔다. 차입 비용이나 거래 조건이 달라지면 차이도 달라진다.",
      mentions: ["108"],
    },
    {
      label: "일일정산",
      title: "만기보다 먼저 오는 손실",
      subtitle: "2.2 · 일일정산 (가정)",
      diagram: diagram(2, "오늘 낼 돈", [
        "하루 손실 8", "정산 전", "12", "정산 뒤", "4",
      ]),
      takeaway: "**하루 손실 8**을 빼면 담보로 남은 돈은 4다.",
      narration: "첫날 손실 8을 빼니 잔액 4가 유지 기준 9보다 작다. 처음 맡긴 증거금 12로 돌아가려면 8을 더 내야 한다. 나중에 가격이 오르더라도 오늘 필요한 돈은 따로 마련해야 한다.",
      mentions: ["하루 손실 8"],
    },
  ],
};
