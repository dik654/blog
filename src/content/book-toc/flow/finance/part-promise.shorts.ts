import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { tradeDiagram } from "./trade-diagram.ts";

// 금융 › 2권 계약과 위험 › 약속과 정산 · 도입 뒤 1장 계약별 지급 → 2장 보유와 정산
const diagram = tradeDiagram([
  { label: "계약별 지급", before: "가격 약속", after: "톤당 차이 5만 원" },
  { label: "보유와 정산", before: "매일 정산", after: "잔액 4" },
], {
  path: ["금융", "2권 계약과 위험", "약속과 정산"],
  origin: { x: 222, y: 25 },
});

export const FINANCE_PROMISE_FLOW_SHORT: ShortExplainerSpec = {
  id: "fi-promise",
  tag: "1부 약속과 정산",
  question: "언제 얼마를 정산할까?",
  scenes: [
    {
      label: "출발",
      title: "밀값을 정한 날과 사는 날",
      subtitle: "거래 한 건으로 보는 약속과 정산",
      diagram: diagram(0, "계약 기간", [
        "밀 100톤", "오늘", "가격 약정", "석 달 뒤", "구매와 정산",
      ]),
      takeaway: "**오늘** 가격을 정해 두면 석 달 뒤 시장에서 무엇이 달라질까?",
      narration: "밀을 사는 계약을 먼저 살핀다. 만기 지급을 정하는 일과 그 전에 현금이 오가는 일도 나눠 본다.",
      mentions: ["오늘"],
    },
    {
      label: "1장",
      title: "밀값이 약정보다 오르면",
      subtitle: "1장 · 계약별 지급 (가정)",
      diagram: diagram(1, "누가 받을까", [
        "한 톤의 값", "계약", "30만 원", "만기 시장", "35만 원",
      ]),
      takeaway: "가격이 오르면 사는 쪽이 **5만 원**을 받는다.",
      narration: "밀 한 톤을 30만 원에 사기로 했는데 시장에서는 35만 원이 됐다. 차액으로 정리하는 예에서 5만 원을 받으면 같은 밀을 사는 부담은 약정한 금액으로 돌아온다.",
      mentions: ["5만 원"],
    },
    {
      label: "2장",
      title: "하루 만에 현금이 빠져나간다",
      subtitle: "2장 · 보유와 정산 (가정)",
      diagram: diagram(2, "오늘 잃은 돈", [
        "증거금 장부", "처음", "12", "손실", "8",
      ]),
      takeaway: "처음 12에서 손실 8을 빼면 **잔액 4**가 남는다.",
      narration: "만기까지 기다리지 않고 손익을 날마다 옮기는 계약이다. 잔액이 필요한 기준보다 낮으면 추가로 돈을 낼 수 있어야 한다.",
      mentions: ["잔액 4"],
    },
  ],
};
