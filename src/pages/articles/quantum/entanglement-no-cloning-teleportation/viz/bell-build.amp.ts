import type { AmplitudeVariant } from "@/components/viz/quantum/amplitude-step";

/**
 * 본문 대응: bell(5절) — 네 가지 시작 상태에서 H와 CNOT을 차례로 걸 때 네 칸이 바뀌는 모습.
 * 칸 순서 00, 01, 10, 11(첫 큐비트, 둘째 큐비트). 0.7071 = 1÷√2. 표의 ad − bc는 ½, −½, −½, ½.
 */
const H = 0.7071;
export const BELL_CELLS = ["00", "01", "10", "11"] as const;

export const BELL_BUILD_VARIANTS: readonly AmplitudeVariant[] = [
  {
    id: "s00",
    label: "시작 00",
    stages: [
      { label: "시작", op: "00에서 시작", values: [1, 0, 0, 0], note: "모든 진폭이 00 칸에 있는 곱 상태입니다." },
      { label: "H 뒤", op: "첫 큐비트에 H", values: [H, 0, H, 0], note: "첫 큐비트만 반반이 되어 00과 10이 0.71씩 나눠 가집니다. 아직 곱으로 쪼개집니다." },
      { label: "CNOT 뒤", op: "첫 큐비트가 1이면 둘째를 뒤집음", values: [H, 0, 0, H], note: "10 칸의 진폭이 11 칸으로 옮겨 갑니다. ad − bc = ½이라 쪼갤 수 없는 벨 상태입니다." },
    ],
  },
  {
    id: "s01",
    label: "시작 01",
    stages: [
      { label: "시작", op: "01에서 시작", values: [0, 1, 0, 0], note: "진폭이 01 칸 하나에 있습니다." },
      { label: "H 뒤", op: "첫 큐비트에 H", values: [0, H, 0, H], note: "01과 11 칸이 0.71씩 나눠 가집니다." },
      { label: "CNOT 뒤", op: "첫 큐비트가 1이면 둘째를 뒤집음", values: [0, H, H, 0], note: "11 칸이 10 칸으로 가서 01과 10에만 진폭이 있습니다. ad − bc = −½입니다." },
    ],
  },
  {
    id: "s10",
    label: "시작 10",
    stages: [
      { label: "시작", op: "10에서 시작", values: [0, 0, 1, 0], note: "진폭이 10 칸 하나에 있습니다." },
      { label: "H 뒤", op: "첫 큐비트에 H", values: [H, 0, -H, 0], note: "첫 큐비트가 1이었으므로 H가 부호를 붙여 10 칸이 −0.71이 됩니다." },
      { label: "CNOT 뒤", op: "첫 큐비트가 1이면 둘째를 뒤집음", values: [H, 0, 0, -H], note: "−0.71이 11 칸으로 옮겨 가 00과 11의 부호가 반대인 벨 상태가 됩니다. ad − bc = −½입니다." },
    ],
  },
  {
    id: "s11",
    label: "시작 11",
    stages: [
      { label: "시작", op: "11에서 시작", values: [0, 0, 0, 1], note: "진폭이 11 칸 하나에 있습니다." },
      { label: "H 뒤", op: "첫 큐비트에 H", values: [0, H, 0, -H], note: "01 칸이 +0.71, 11 칸이 −0.71입니다." },
      { label: "CNOT 뒤", op: "첫 큐비트가 1이면 둘째를 뒤집음", values: [0, H, -H, 0], note: "−0.71이 10 칸으로 옮겨 가 01과 10의 부호가 반대인 벨 상태가 됩니다. ad − bc = ½입니다." },
    ],
  },
];
