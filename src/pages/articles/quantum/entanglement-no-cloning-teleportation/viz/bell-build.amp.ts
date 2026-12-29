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
      { label: "시작", op: "00에서 시작", values: [1, 0, 0, 0], note: "00 칸의 진폭만 1이고 나머지는 0이다." },
      { label: "H 뒤", op: "첫 큐비트에 H", values: [H, 0, H, 0], note: "00과 10의 진폭이 약 0.71씩이다. 첫째만 반반이 되므로 여전히 두 상태의 곱이다." },
      { label: "CNOT 뒤", op: "첫 큐비트가 1이면 둘째를 뒤집음", values: [H, 0, 0, H], note: "10 칸의 진폭을 11 칸으로 옮긴다. ad − bc = ½이므로 두 큐비트가 얽힌 벨 상태다." },
    ],
  },
  {
    id: "s01",
    label: "시작 01",
    stages: [
      { label: "시작", op: "01에서 시작", values: [0, 1, 0, 0], note: "01 칸의 진폭만 1이다." },
      { label: "H 뒤", op: "첫 큐비트에 H", values: [0, H, 0, H], note: "01과 11의 진폭이 각각 약 0.71이다." },
      { label: "CNOT 뒤", op: "첫 큐비트가 1이면 둘째를 뒤집음", values: [0, H, H, 0], note: "11의 진폭을 10으로 옮기면 01과 10에만 진폭이 남는다. ad − bc = −½이다." },
    ],
  },
  {
    id: "s10",
    label: "시작 10",
    stages: [
      { label: "시작", op: "10에서 시작", values: [0, 0, 1, 0], note: "10 칸의 진폭만 1이다." },
      { label: "H 뒤", op: "첫 큐비트에 H", values: [H, 0, -H, 0], note: "첫째가 1이라 H를 걸면 00의 진폭은 약 0.71, 10의 진폭은 약 −0.71이 된다." },
      { label: "CNOT 뒤", op: "첫 큐비트가 1이면 둘째를 뒤집음", values: [H, 0, 0, -H], note: "−0.71을 11 칸으로 옮기면 00과 11의 진폭이 부호만 다른 벨 상태가 된다. ad − bc = −½이다." },
    ],
  },
  {
    id: "s11",
    label: "시작 11",
    stages: [
      { label: "시작", op: "11에서 시작", values: [0, 0, 0, 1], note: "11 칸의 진폭만 1이다." },
      { label: "H 뒤", op: "첫 큐비트에 H", values: [0, H, 0, -H], note: "반올림한 진폭은 01에서 +0.71, 11에서 −0.71이다." },
      { label: "CNOT 뒤", op: "첫 큐비트가 1이면 둘째를 뒤집음", values: [0, H, -H, 0], note: "−0.71을 10 칸으로 옮기면 01과 10의 진폭이 부호만 다른 벨 상태가 된다. ad − bc = ½이다." },
    ],
  },
];
