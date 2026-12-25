import type { AmplitudeVariant } from "@/components/viz/quantum/amplitude-step";

/**
 * 본문 대응: deutsch(3절 표) — f가 네 가지일 때 판정 회로 뒤와 마지막 H 뒤의 입력 두 칸.
 * 칸 순서 0, 1. 판정 회로는 입력 0 칸에 (−1)^f(0), 1 칸에 (−1)^f(1)을 곱한다.
 */
const H = 0.7071;
export const ORACLE_CELLS = ["0", "1"] as const;

const START = { label: "H 뒤", op: "입력에 H", values: [H, H], note: "입력 줄은 반반, 보조 줄은 마이너스 상태입니다." } as const;

export const ORACLE_VARIANTS: readonly AmplitudeVariant[] = [
  {
    id: "f0",
    label: "f = 0 (상수)",
    stages: [
      START,
      { label: "판정 뒤", op: "f(0)=0, f(1)=0 → 부호 둘 다 +", values: [H, H], note: "아무 칸도 뒤집지 않습니다." },
      { label: "H 뒤", op: "마지막 H", values: [1, 0], note: "두 부호가 같아 0 칸으로 모여 0이 나옵니다." },
    ],
  },
  {
    id: "f1",
    label: "f = 1 (상수)",
    stages: [
      START,
      { label: "판정 뒤", op: "f(0)=1, f(1)=1 → 부호 둘 다 −", values: [-H, -H], note: "두 칸이 함께 −가 됩니다. 전체에 곱한 −1이라 어떤 측정에도 보이지 않습니다." },
      { label: "H 뒤", op: "마지막 H", values: [-1, 0], note: "0 칸으로 모이고 전체 부호만 −입니다. 측정은 0입니다." },
    ],
  },
  {
    id: "fx",
    label: "f = x (균형)",
    stages: [
      START,
      { label: "판정 뒤", op: "f(0)=0, f(1)=1 → 1 칸만 −", values: [H, -H], note: "두 칸의 부호가 갈립니다." },
      { label: "H 뒤", op: "마지막 H", values: [0, 1], note: "0 칸이 +0.5와 −0.5로 지워지고 1 칸으로 모여 1이 나옵니다." },
    ],
  },
  {
    id: "f1x",
    label: "f = 1−x (균형)",
    stages: [
      START,
      { label: "판정 뒤", op: "f(0)=1, f(1)=0 → 0 칸만 −", values: [-H, H], note: "이번에는 0 칸이 뒤집혔습니다." },
      { label: "H 뒤", op: "마지막 H", values: [0, -1], note: "역시 1 칸으로 모이고 전체 부호만 −입니다. 측정은 1입니다." },
    ],
  },
];
