import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { tradeDiagram } from "./trade-diagram.ts";

// 금융 › 2권 계약과 위험 · 도입 뒤 1부 약속과 정산 → 2부 위험을 옮길 때
const diagram = tradeDiagram([
  { label: "약속과 정산", before: "톤당 30만 원", after: "차액 5만 원" },
  { label: "위험을 옮길 때", before: "실제 필요한 양", after: "남은 몫만 계산" },
], {
  path: ["금융", "2권 계약과 위험"],
  origin: { x: 222, y: 99 },
});

export const FINANCE_TRANSFER_FLOW_SHORT: ShortExplainerSpec = {
  id: "fi-transfer",
  tag: "2권 계약과 위험",
  question: "위험이 옮겨 간 곳은 어디일까?",
  scenes: [
    {
      label: "출발",
      title: "제빵업자와 농가가 약속한다",
      subtitle: "거래 한 건으로 보는 계약과 위험",
      diagram: diagram(0, "밀 100톤", [
        "석 달 뒤", "제빵업자", "살 사람", "농가", "팔 사람",
      ]),
      takeaway: "**밀 100톤**을 주고받을 때 두 사람은 다른 방향의 위험을 진다.",
      narration: "밀값이 오르면 살 사람의 부담이 커진다. 내리면 파는 사람이 예상한 돈을 못 받을 수 있다. 두 사람이 톤당 30만 원으로 정해 두면 어떻게 될까?",
      mentions: ["밀 100톤"],
    },
    {
      label: "1부",
      title: "35만 원이 되면 누가 낼까?",
      subtitle: "1부 · 약속과 정산 (가정)",
      diagram: diagram(1, "누가 누구에게", [
        "차액으로 정산", "제빵업자", "5만 원 받음", "농가", "5만 원 냄",
      ]),
      takeaway: "밀값이 오르면 제빵업자가 **5만 원**을 받고 농가가 낸다.",
      narration: "톤당 30만 원을 약속했는데 만기에 35만 원이 됐다. 차액만 정산하면 제빵업자는 농가에서 5만 원을 받아 시장에서 같은 밀을 살 때의 추가 비용을 메운다.",
      mentions: ["5만 원"],
    },
    {
      label: "2부",
      title: "다른 거래와 겹치는 위험",
      subtitle: "2부 · 위험을 옮길 때 (가정)",
      diagram: diagram(2, "먼저 맞출 것", [
        "달러 매출 100만", "원가로 지급", "20만 달러", "남는 몫", "80만 달러",
      ]),
      takeaway: "달러 매출 중 **80만 달러**만 원화로 바꾼다면 어떨까?",
      narration: "같은 날 달러로 지급할 원가가 20만 달러다. 달러로 들어오고 나갈 돈을 먼저 맞춘 뒤 남은 달러 금액에 대한 계약을 살핀다.",
      mentions: ["80만 달러"],
    },
  ],
};
