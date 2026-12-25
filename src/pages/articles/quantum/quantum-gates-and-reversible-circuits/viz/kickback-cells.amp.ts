import type { AmplitudeVariant } from "@/components/viz/quantum/amplitude-step";

/**
 * 본문 대응: phase-kickback(5절 계산 장부) — 입력 (0.71, 0.71), 보조 (0.71, −0.71), f(x)=x에 CNOT 한 번.
 * 칸 순서 00, 01, 10, 11(입력, 보조). 입력 줄의 1 칸 두 개(10, 11) 부호가 함께 뒤집혀 입력의 부호로 읽힌다.
 */
export const KICKBACK_CELLS = ["00", "01", "10", "11"] as const;

export const KICKBACK_VARIANTS: readonly AmplitudeVariant[] = [
  {
    id: "kickback",
    label: "CNOT 한 번",
    stages: [
      { label: "시작", op: "입력 +, 보조 −", values: [0.5, -0.5, 0.5, -0.5], note: "보조 줄의 −가 입력 0 쪽(00, 01)에도 입력 1 쪽(10, 11)에도 똑같이 붙어 있어 칸마다 부호가 번갈아 놓입니다." },
      { label: "CNOT 뒤", op: "f(x)=x, 10과 11을 맞바꿈", values: [0.5, -0.5, -0.5, 0.5], note: "입력 1 쪽 두 칸의 부호가 함께 뒤집힙니다. 보조 줄은 (0.71, −0.71) 그대로이고 입력의 1 칸에만 −1이 곱해진 것, 곧 입력에 Z를 건 것과 같습니다." },
    ],
  },
];
