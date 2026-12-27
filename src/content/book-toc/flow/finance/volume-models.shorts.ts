import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { tradeDiagram } from "./trade-diagram.ts";

// 금융 › 3권 모형과 가격 · 도입 뒤 1부 시장 자료 읽기 → 2부 모형과 오차
const diagram = tradeDiagram([
  { label: "시장 자료 읽기", before: "가격 자료", after: "기울기 0.8" },
  { label: "모형과 오차", before: "앞으로의 가격", after: "경로별 지급" },
], {
  path: ["금융", "3권 모형과 가격"],
  origin: { x: 66, y: 99 },
});

export const FINANCE_MODELS_FLOW_SHORT: ShortExplainerSpec = {
  id: "fi-models",
  tag: "3권 모형과 가격",
  question: "가격을 계산할 때 무엇을 가정할까?",
  scenes: [
    {
      label: "출발",
      title: "금액만 보고 계약 수를 정했다",
      subtitle: "거래 한 건으로 보는 모형과 가격",
      diagram: diagram(0, "거래 단위", [
        "지금의 금액", "현물", "1억 원", "선물 한 계약", "250만 원",
      ]),
      takeaway: "**선물 한 계약**은 현물 금액의 40분의 1이다. 위험도 그럴까?",
      narration: "현물과 선물이 같은 폭으로 움직인다면 금액으로 맞출 수 있다. 두 가격이 실제로 어떻게 움직였는지 자료로 확인해 보자.",
      mentions: ["선물 한 계약"],
    },
    {
      label: "1부",
      title: "기울기를 넣어 수량을 조정한다",
      subtitle: "1부 · 시장 자료 읽기 (가정)",
      diagram: diagram(1, "함께 움직인 폭", [
        "현물과 선물", "금액 기준", "40계약", "기울기 반영", "32계약",
      ]),
      takeaway: "**40계약**을 32계약으로 바꾼 근거는 두 가격이 움직인 기록이다.",
      narration: "선물 가격 변화에 대한 현물 가격 변화의 기울기를 0.8로 추정했다. 이 관계가 유지된다고 놓으면 필요한 계약 수는 40에 0.8을 곱한 32다.",
      mentions: ["40계약"],
    },
    {
      label: "2부",
      title: "미래 가격을 여러 번 그린다",
      subtitle: "2부 · 모형과 오차 (가정)",
      diagram: diagram(2, "얼마를 받을까", [
        "네 경로의 지급", "첫 쌍", "5와 0", "둘째 쌍", "10과 0",
      ]),
      takeaway: "**네 경로의 지급**을 더해 나누면 평균 3.75다.",
      narration: "모형이 그린 경로에 따라 받을 금액이 다르다. 네 값을 평균 낸 뒤에도 지급일에 맞춰 할인하고 표본에서 생기는 오차를 살펴야 한다.",
      mentions: ["네 경로의 지급"],
    },
  ],
};
