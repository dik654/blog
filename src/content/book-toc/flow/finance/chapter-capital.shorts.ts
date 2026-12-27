import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { tradeDiagram } from "./trade-diagram.ts";

// 5권 정산과 손실 › 만기와 손실 › 손실과 자본 · 도입 뒤 7.1 위험 분산 → 7.2 손실 흡수 → 7.3 담보 부족
const diagram = tradeDiagram([
  { label: "위험 분산", before: "두 자산 반씩", after: "변동성 약 14.1%" },
  { label: "손실 흡수", before: "자산 100", after: "자본 8" },
  { label: "담보 부족", before: "빚 80억 원", after: "내 몫 10억 원" },
], {
  path: ["5권 정산과 손실", "만기와 손실", "손실과 자본"],
  origin: { x: 222, y: 99 },
});

export const FINANCE_CAPITAL_FLOW_SHORT: ShortExplainerSpec = {
  id: "fi-capital",
  tag: "7장 손실과 자본",
  question: "손실을 견딜 돈은 어디에 있을까?",
  scenes: [
    {
      label: "출발",
      title: "자산 100과 빚 92를 적는다",
      subtitle: "본문의 예시로 보는 손실과 자본",
      diagram: diagram(0, "먼저 줄어들 몫", [
        "은행의 장부", "자산", "100", "부채", "92",
      ]),
      takeaway: "**자산**의 값이 떨어지면 누가 먼저 손실을 받을까?",
      narration: "위험이 함께 움직이는 정도, 은행이 손실을 먼저 떠안는 여력, 당장 쓸 수 있는 현금이 부족할 때 생기는 문제를 잇는다.",
      mentions: ["자산"],
    },
    {
      label: "위험 분산",
      title: "두 자산에 반씩 나눈다",
      subtitle: "7.1 · 위험 분산 (가정)",
      diagram: diagram(1, "같이 움직일까", [
        "각각 변동성 20%", "상관 1", "20%", "상관 0", "약 14.1%",
      ]),
      takeaway: "**상관 0**이면 약 14.1%, 상관 1이면 20%다.",
      narration: "변동성이 20%인 두 자산을 반씩 담는다. 상관이 1이면 합친 변동성도 20%다. 상관이 0일 때 줄어든 폭이 위기 때도 그대로 남는다는 보장은 없다.",
      mentions: ["상관 0"],
    },
    {
      label: "손실 흡수",
      title: "자산에서 빚을 뺀다",
      subtitle: "7.2 · 손실 흡수 (가정)",
      diagram: diagram(2, "손실을 누가 받나", [
        "은행의 장부", "자산", "100", "부채", "92",
      ]),
      takeaway: "먼저 손실을 떠안을 **자본 8**은 따로 둔 현금과 다르다.",
      narration: "자산 100에서 부채 92를 빼면 자본은 8이다. 자산 가치가 떨어지면 이 몫이 먼저 줄어든다. 같은 자본을 두고도 자산의 위험과 당장 쓸 수 있는 돈은 다를 수 있다.",
      mentions: ["자본 8"],
    },
    {
      label: "담보 부족",
      title: "자산이 10억 원 줄었다",
      subtitle: "7.3 · 담보 부족 (가정)",
      diagram: diagram(3, "얼마가 남을까", [
        "빚 80억 원", "자산 100억 원", "내 몫 20억 원", "자산 90억 원", "내 몫 10억 원",
      ]),
      takeaway: "**빚 80억 원**이 그대로면 자기 몫은 절반으로 줄어든다.",
      narration: "자산이 100억 원에서 90억 원으로 내리면 빚을 갚고 남을 몫은 20억 원에서 10억 원으로 줄어든다. 담보가 부족하다면 나중의 가격 회복보다 현금을 마련할 시점이 먼저 올 수 있다.",
      mentions: ["빚 80억 원"],
    },
  ],
};
