import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { tradeDiagram } from "./trade-diagram.ts";

// 1권 돈과 청구권 › 돈을 받을 권리 › 채권과 주식 · 도입 뒤 3.1 채권 가격 → 3.2 주주 몫
const diagram = tradeDiagram([
  { label: "채권 가격", before: "3·3·103만 원", after: "약 94만 5천 원" },
  { label: "주주 몫", before: "자산수익률 8%", after: "주주 수익률 11%" },
], {
  path: ["1권 돈과 청구권", "돈을 받을 권리", "채권과 주식"],
  origin: { x: 222, y: 25 },
});

export const FINANCE_VALUE_FLOW_SHORT: ShortExplainerSpec = {
  id: "fi-value",
  tag: "3장 채권과 주식",
  question: "채권과 주식의 몫은 어떻게 다를까?",
  scenes: [
    {
      label: "출발",
      title: "회사가 번 돈을 나눈다",
      subtitle: "본문의 예시로 보는 채권과 주식",
      diagram: diagram(0, "지급 순서", [
        "회사가 벌어 온 돈", "채권자", "약정한 금액", "주주", "남는 몫",
      ]),
      takeaway: "**채권자**에게 약속한 돈을 준 뒤 주주에게 얼마가 남을까?",
      narration: "이자와 원금을 약속한 채권의 값과 회사에 남은 몫을 받는 주식의 값을 나란히 계산한다.",
      mentions: ["채권자"],
    },
    {
      label: "채권 가격",
      title: "같은 채권을 두 금리로 본다",
      subtitle: "3.1 · 채권 가격 (가정)",
      diagram: diagram(1, "오늘 값으로", [
        "3년 만기", "할인율 3%", "100만 원", "할인율 5%", "약 94만 5천 원",
      ]),
      takeaway: "약속한 지급이 같아도 **할인율 5%**로 보면 값이 낮다.",
      narration: "액면 100만 원, 표면금리 연 3%인 채권은 해마다 3만 원을 주고 마지막에는 원금도 준다. 이 세 금액을 같은 연 5%로 할인하면 약 94만 5천 원이다.",
      mentions: ["할인율 5%"],
    },
    {
      label: "주주 몫",
      title: "빚만큼 내 돈을 넣었다면",
      subtitle: "3.2 · 주주 몫 (가정)",
      diagram: diagram(2, "이자를 뺀다", [
        "차입 금리 5%", "자산수익률 8%", "주주 몫 11%", "자산수익률 3%", "주주 몫 1%",
      ]),
      takeaway: "빚과 자기자본이 같으면 **주주 몫**의 변동이 커진다.",
      narration: "부채와 자기자본을 같은 금액으로 두고 차입 금리를 5%로 고정한다. 자산수익률이 8%에서 3%로 바뀌면 자기자본수익률은 11%에서 1%로 떨어진다.",
      mentions: ["주주 몫"],
    },
  ],
};
