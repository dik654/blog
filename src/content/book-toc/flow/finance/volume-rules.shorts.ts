import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { tradeDiagram } from "./trade-diagram.ts";

// 금융 › 4권 계좌와 심사 · 도입 뒤 1부 거래의 조건 → 2부 장부와 심사
const diagram = tradeDiagram([
  { label: "거래의 조건", before: "상계 조항", after: "효력 확인" },
  { label: "장부와 심사", before: "처리 기록", after: "부족액 10" },
], {
  path: ["금융", "4권 계좌와 심사"],
  origin: { x: 66, y: 173 },
});

export const FINANCE_RULES_FLOW_SHORT: ShortExplainerSpec = {
  id: "fi-rules",
  tag: "4권 계좌와 심사",
  question: "한 거래를 어디에서 확인할까?",
  scenes: [
    {
      label: "출발",
      title: "고객이 현금 100을 맡긴다",
      subtitle: "거래 한 건으로 보는 계좌와 심사",
      diagram: diagram(0, "어느 계정일까", [
        "고객의 돈", "증거금", "20", "나머지", "80",
      ]),
      takeaway: "**증거금**으로 쓴 20과 남은 80은 누구의 돈일까?",
      narration: "고객이 예치한 돈의 기록과 그 돈으로 맺은 계약의 기록을 구분한다. 계약을 함께 계산할 때 필요한 조건도 살핀다.",
      mentions: ["증거금"],
    },
    {
      label: "1부",
      title: "받을 돈과 낼 돈을 합친다",
      subtitle: "1부 · 거래의 조건 (가정)",
      diagram: diagram(1, "묶어 계산할까", [
        "같은 상대와 거래", "받을 금액", "12", "지급할 금액", "7과 2",
      ]),
      takeaway: "상계가 유효하면 **12**에서 7과 2를 뺀 3이 남는다.",
      narration: "세 계약을 같은 묶음으로 계산할 수 있는지부터 짚는다. 상대가 파산했을 때도 상계할 수 있는지는 계약서의 숫자만으로 알 수 없다.",
      mentions: ["12"],
    },
    {
      label: "2부",
      title: "손실 뒤 통지를 보냈을까?",
      subtitle: "2부 · 장부와 심사 (가정)",
      diagram: diagram(2, "책임을 확인한다", [
        "시장 손실 30", "남은 계좌자금", "70", "필요한 금액", "80",
      ]),
      takeaway: "계좌의 **부족액 10**과 고객이 통지를 받은 시점을 맞춰 본다.",
      narration: "100에서 30을 잃고 70이 남았다. 필요한 금액이 80인 상황에서 언제 누가 어떤 가격으로 주문을 처리했는지 조사한다.",
      mentions: ["부족액 10"],
    },
  ],
};
