import type { AmplitudeVariant } from "@/components/viz/quantum/amplitude-step";

/**
 * 본문 대응: cnot-bell(3절). 두 큐비트 게이트가 네 칸의 진폭을 어떻게 옮기는지.
 * 칸 순서 00, 01, 10, 11(첫째=제어, 둘째=대상). 0.7071 = 1÷√2.
 */
const H = 0.7071;
export const CNOT_CELLS = ["00", "01", "10", "11"] as const;

export const CNOT_VARIANTS: readonly AmplitudeVariant[] = [
  {
    id: "bell",
    label: "CNOT: 벨 상태",
    stages: [
      { label: "시작", op: "둘 다 0", values: [1, 0, 0, 0], note: "진폭 전부가 00 칸에 있습니다." },
      { label: "H 뒤", op: "첫째에 H", values: [H, 0, H, 0], note: "00 칸과 10 칸이 0.71씩 나눠 가집니다. 첫째가 1인 칸이 생겼으니 CNOT이 움직일 칸이 생겼습니다." },
      { label: "CNOT 뒤", op: "10과 11 칸을 맞바꿈", values: [H, 0, 0, H], note: "10 칸의 0.71이 11 칸으로 갑니다. 00과 11에만 진폭이 남은 벨 상태입니다." },
    ],
  },
  {
    id: "cz",
    label: "CZ: 한 칸의 부호",
    stages: [
      { label: "시작", op: "네 칸이 모두 같음", values: [0.5, 0.5, 0.5, 0.5], note: "두 큐비트에 H를 건 상태입니다. 네 칸의 진폭이 모두 0.5입니다." },
      { label: "CZ 뒤", op: "11 칸의 부호만 뒤집음", values: [0.5, 0.5, 0.5, -0.5], note: "CZ는 칸을 옮기지 않고 11 칸에만 −1을 곱합니다. 어느 쪽이 제어인지 구별이 없는 대칭 게이트입니다." },
    ],
  },
];
