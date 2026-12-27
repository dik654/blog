import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { tradeDiagram } from "./trade-diagram.ts";

// 2권 계약과 위험 › 위험을 옮길 때 › 부도와 손실 · 도입 뒤 5.1 신용 보호 → 5.2 담보 차감 → 5.3 꼬리 손실
const diagram = tradeDiagram([
  { label: "신용 보호", before: "액면 1억 원", after: "지급 6,000만 원" },
  { label: "담보 차감", before: "순노출 2", after: "남은 노출 0.5" },
  { label: "꼬리 손실", before: "손실 열 건", after: "문턱 4와 평균 8" },
], {
  path: ["2권 계약과 위험", "위험을 옮길 때", "부도와 손실"],
  origin: { x: 66, y: 99 },
});

export const FINANCE_LOSS_FLOW_SHORT: ShortExplainerSpec = {
  id: "fi-loss",
  tag: "5장 부도와 손실",
  question: "큰 손실은 누가 떠안을까?",
  scenes: [
    {
      label: "출발",
      title: "약속한 돈을 다 받지 못한다면",
      subtitle: "본문의 예시로 보는 부도와 손실",
      diagram: diagram(0, "손실을 나눈다", [
        "부도가 난 뒤", "회수한 몫", "받은 돈", "모자란 몫", "손실",
      ]),
      takeaway: "얼마를 회수했고 **모자란 몫**은 누가 메울까?",
      narration: "부도 때 받을 돈, 담보를 빼고 남은 노출, 손실이 큰 날에 잃는 금액을 차례로 계산한다.",
      mentions: ["모자란 몫"],
    },
    {
      label: "신용 보호",
      title: "계약의 신용사건이 생기면",
      subtitle: "5.1 · 신용 보호 (가정)",
      diagram: diagram(1, "회수액을 뺀다", [
        "회수율 40%", "회수액", "4,000만 원", "보호 지급액", "6,000만 원",
      ]),
      takeaway: "회수율이 40%이면 **6,000만 원**을 지급한다.",
      narration: "액면 1억 원에 연 2%의 보호료를 낸다. 계약이 정한 신용사건이 발생해 회수 가격이 액면의 40%로 정해지면 나머지 60%를 보호 계약에서 받는다.",
      mentions: ["6,000만 원"],
    },
    {
      label: "담보 차감",
      title: "부도 때 받을 돈은 얼마일까",
      subtitle: "5.2 · 담보 차감 (가정)",
      diagram: diagram(2, "담보를 뺀다", [
        "같은 상계 묶음", "상계한 뒤", "2", "담보 인정액", "1.5",
      ]),
      takeaway: "인정된 담보 1.5를 빼면 **남은 노출**은 0.5다.",
      narration: "같은 상대에게 받을 5와 4에서 줄 2와 5를 빼면 2다. 상계가 유효하고 담보 1.5를 바로 쓸 수 있으면 0.5가 남는다. 상계와 담보의 조건에 따라 이 금액도 달라진다.",
      mentions: ["남은 노출"],
    },
    {
      label: "꼬리 손실",
      title: "문턱을 넘은 두 건을 꺼낸다",
      subtitle: "5.3 · 꼬리 손실 (가정)",
      diagram: diagram(3, "큰 손실을 본다", [
        "80% 기준", "작은 여덟 건", "4 이하", "큰 두 건", "6과 10",
      ]),
      takeaway: "손실이 4를 넘은 두 건은 **평균 8**이다.",
      narration: "열 건 중 여덟 건의 손실이 4 이하다. 이 표본에서 80% 기준의 위험값은 4지만 나머지 두 건은 6과 10이다. 그 평균 8은 문턱을 넘어선 뒤 손실의 크기를 보여 준다.",
      mentions: ["평균 8"],
    },
  ],
};
