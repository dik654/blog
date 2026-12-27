import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { tradeDiagram } from "./trade-diagram.ts";

// 금융 › 3권 모형과 가격 › 시장 자료 읽기 · 도입 뒤 1장 가격과 민감도 → 2장 할인과 검증
const diagram = tradeDiagram([
  { label: "가격과 민감도", before: "계약 40개", after: "계약 32개" },
  { label: "할인과 검증", before: "실제 손익", after: "예외 7번" },
], {
  path: ["금융", "3권 모형과 가격", "시장 자료 읽기"],
  origin: { x: 222, y: 25 },
});

export const FINANCE_ESTIMATE_FLOW_SHORT: ShortExplainerSpec = {
  id: "fi-estimate",
  tag: "1부 시장 자료 읽기",
  question: "어떤 가격을 기준으로 삼을까?",
  scenes: [
    {
      label: "출발",
      title: "두 금액을 나눠 계약 수를 구한다",
      subtitle: "거래 한 건으로 보는 시장 자료 읽기",
      diagram: diagram(0, "위험의 단위", [
        "두 거래", "현물", "1억 원", "선물 한 계약", "250만 원",
      ]),
      takeaway: "**현물** 금액은 선물 40계약과 같다. 가격 변화도 같을까?",
      narration: "시장 가격에서 거래 단위와 두 가격의 관계를 확인하고, 계산 결과와 실제 손익이 어긋날 때 원인을 찾는다.",
      mentions: ["현물"],
    },
    {
      label: "1장",
      title: "금액을 그대로 맞추지 않는 이유",
      subtitle: "1장 · 가격과 민감도 (가정)",
      diagram: diagram(1, "함께 움직인 폭", [
        "현물과 선물 0.8", "조정 전", "40계약", "조정 뒤", "32계약",
      ]),
      takeaway: "**40계약**에 두 가격의 기울기 0.8을 곱한다.",
      narration: "같은 기간의 현물과 선물 변화로 구한 기울기가 0.8이다. 두 가격의 관계가 유지된다고 보고 32계약을 계산했다.",
      mentions: ["40계약"],
    },
    {
      label: "2장",
      title: "모형이 놓친 날을 모은다",
      subtitle: "2장 · 할인과 검증 (가정)",
      diagram: diagram(2, "예상을 검증한다", [
        "본문의 검증표", "관찰 기간", "250일", "문턱 초과", "7번",
      ]),
      takeaway: "**250일** 동안 예외가 7번 생겼다면 어떤 날이었을까?",
      narration: "예외가 난 거래의 가격 자료와 손익 계산부터 대조한다. 예외가 생긴 이유가 자료인지 모형인지 구분해야 무엇을 고칠지 알 수 있다.",
      mentions: ["250일"],
    },
  ],
};
