import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { tradeDiagram } from "./trade-diagram.ts";

// 3권 모형과 가격 › 시장 자료 읽기 › 할인과 검증 · 도입 뒤 2.1 할인계수 → 2.2 조달 비용 → 2.3 사후 검증
const diagram = tradeDiagram([
  { label: "할인계수", before: "1년 0.96", after: "2년 약 0.9067" },
  { label: "조달 비용", before: "증거금 5", after: "1년 비용 0.1" },
  { label: "사후 검증", before: "250일 자료", after: "예외 7번" },
], {
  path: ["3권 모형과 가격", "시장 자료 읽기", "할인과 검증"],
  origin: { x: 222, y: 99 },
});

export const FINANCE_CHECK_FLOW_SHORT: ShortExplainerSpec = {
  id: "fi-check",
  tag: "2장 할인과 검증",
  question: "계산한 가격은 무엇으로 확인할까?",
  scenes: [
    {
      label: "출발",
      title: "가격표에서 가정을 꺼낸다",
      subtitle: "본문의 예시로 보는 할인과 검증",
      diagram: diagram(0, "값을 되짚는다", [
        "계산과 대조", "할인 전", "지급할 금액", "할인 뒤", "오늘 값",
      ]),
      takeaway: "시장 가격에서 **오늘 값**을 만드는 계수를 거꾸로 구한다.",
      narration: "지급일에 맞는 할인계수와 증거금을 조달하는 비용을 구한다. 실제 손실이 예상 범위를 벗어난 날도 조사한다.",
      mentions: ["오늘 값"],
    },
    {
      label: "할인계수",
      title: "두 번째 할인계수를 찾는다",
      subtitle: "2.1 · 할인계수 (본문 사례)",
      diagram: diagram(1, "첫 지급을 뺀다", [
        "채권 가격 100", "1년 뒤", "5 지급", "2년 뒤", "105 지급",
      ]),
      takeaway: "첫 지급의 오늘 값을 빼면 2년 계수는 **약 0.9067**이다.",
      narration: "1년 뒤 받을 5에 할인계수 0.96을 곱한다. 가격 100에서 그만큼 빼고 2년 뒤 받을 105로 나누면 2년 할인계수가 나온다.",
      mentions: ["약 0.9067"],
    },
    {
      label: "조달 비용",
      title: "따로 맡겨 둔 돈의 비용",
      subtitle: "2.2 · 조달 비용 (본문 사례)",
      diagram: diagram(2, "자금을 묶는다", [
        "1년간 조달", "개시증거금", "5", "조달 금리 차", "연 2%",
      ]),
      takeaway: "5를 연 2% 차이로 조달하면 **1년 비용**은 0.1이다.",
      narration: "개시증거금 5를 따로 둬야 할 때 조달 금리 차이를 연 2%로 놓는다. 1년 동안 금액이 같다고 단순화했다. 실제 비용을 계산하려면 미래의 증거금과 조달 조건이 필요하다.",
      mentions: ["1년 비용"],
    },
    {
      label: "사후 검증",
      title: "예상 손실을 넘긴 날",
      subtitle: "2.3 · 사후 검증 (본문 사례)",
      diagram: diagram(3, "이유를 찾는다", [
        "원문의 비교표", "관찰 기간", "250일", "예외 횟수", "7번",
      ]),
      takeaway: "**예외 7번**은 이유를 조사할 단서가 된다.",
      narration: "본문이 인용한 250일 표에서 예외 7번은 중간 구간에 든다. 횟수만 보고 모형 오류로 단정하기보다 거래 내역과 손익 자료, 모형과 처리 과정을 맞춰 본다.",
      mentions: ["예외 7번"],
    },
  ],
};
