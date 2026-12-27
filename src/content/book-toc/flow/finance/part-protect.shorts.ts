import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { tradeDiagram } from "./trade-diagram.ts";

// 금융 › 2권 계약과 위험 › 위험을 옮길 때 · 도입 뒤 3장 지급과 헤지 → 4장 조건과 가격 → 5장 부도와 손실
const diagram = tradeDiagram([
  { label: "지급과 헤지", before: "원래 노출", after: "의무 두 배" },
  { label: "조건과 가격", before: "달러 매출", after: "80만 달러 남음" },
  { label: "부도와 손실", before: "상대의 부도", after: "담보 뒤 0.5" },
], {
  path: ["금융", "2권 계약과 위험", "위험을 옮길 때"],
  origin: { x: 222, y: 99 },
});

export const FINANCE_PROTECT_FLOW_SHORT: ShortExplainerSpec = {
  id: "fi-protect",
  tag: "2부 위험을 옮길 때",
  question: "위험을 덜려면 무엇을 맞출까?",
  scenes: [
    {
      label: "출발",
      title: "달러로 팔고 달러로 산다",
      subtitle: "거래 한 건으로 보는 위험을 옮길 때",
      diagram: diagram(0, "지급일 확인", [
        "같은 날의 달러", "수입", "100만 달러", "지출", "20만 달러",
      ]),
      takeaway: "같은 날 쓸 **20만 달러**까지 환율을 고정할 필요가 있을까?",
      narration: "같은 통화로 받을 돈과 지급할 돈을 먼저 대조한다. 추가 계약을 맺은 뒤에도 남는 가격 차이와 상대방의 부도 가능성을 함께 살핀다.",
      mentions: ["20만 달러"],
    },
    {
      label: "3장",
      title: "의무가 매출을 넘는다면",
      subtitle: "3장 · 지급과 헤지 (가정)",
      diagram: diagram(1, "규모를 맞춘다", [
        "월별 금액", "매출", "1억 달러", "계약 의무", "2억 달러",
      ]),
      takeaway: "**계약 의무**가 매출의 두 배까지 커지는 경우를 찾는다.",
      narration: "매월 1억 달러를 받을 회사가 조건에 따라 2억 달러를 지급해야 하는 계약을 맺었다고 하자. 남는 위험은 계약이 적용되는 상황과 고객에게 설명한 기록을 함께 봐야 한다.",
      mentions: ["계약 의무"],
    },
    {
      label: "4장",
      title: "앞서 계산한 매출로 돌아간다",
      subtitle: "4장 · 조건과 가격 (가정)",
      diagram: diagram(2, "원가를 뺀다", [
        "석 달 뒤", "매출", "100만 달러", "지출", "20만 달러",
      ]),
      takeaway: "들어오는 돈에서 지출을 빼고 **80만 달러**만 따로 본다.",
      narration: "매출 100만 달러 중 20만 달러는 달러 원가와 상쇄된다. 남는 금액을 원화로 바꿀 날에 맞춰 선도환율을 계산한다.",
      mentions: ["80만 달러"],
    },
    {
      label: "5장",
      title: "받을 돈을 다 받지 못하면",
      subtitle: "5장 · 부도와 손실 (가정)",
      diagram: diagram(3, "얼마가 남을까", [
        "상계가 유효할 때", "순노출", "2", "쓸 수 있는 담보", "1.5",
      ]),
      takeaway: "**순노출**에서 담보를 빼면 0.5가 남는다.",
      narration: "상계가 인정되고 1.5의 담보를 실제로 쓸 수 있다고 하자. 순노출이 2이면 상대방의 부도에 노출된 나머지는 0.5다.",
      mentions: ["순노출"],
    },
  ],
};
