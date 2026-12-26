import type { StepDef } from "@/components/ui/step-viz";

export const STEPS: StepDef[] = [
  {
    label: "단층 · 직선 하나",
    body: "직선 하나로는 XOR을 분류할 수 없다.\n선형 분리 가능한 문제만 해결할 수 있다.",
  },
  {
    label: "다층 · NAND + OR → AND",
    body: "1층에서는 NAND와 OR이 각각 입력을 처리한다.\n2층에서 AND로 결합하면 XOR이 된다.",
  },
  {
    label: "보편 근사 정리",
    body: "적절한 비선형 활성화 함수와 충분한 은닉 뉴런은 닫히고 유계인 입력 구간의 연속 함수를 근사할 수 있다. 학습 효율이나 일반화까지 자동으로 보장하지는 않는다.",
  },
];

export const NAND_C = "#6366f1";
export const OR_C = "#10b981";
export const AND_C = "#f59e0b";
