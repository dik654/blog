import type { AmplitudeVariant } from "@/components/viz/quantum/amplitude-step";

/**
 * 본문 대응: simon(5절 계산 장부) — s=11인 2비트 Simon. 보조 줄을 잰 뒤 남은 입력 두 칸에 H 줄을 걸 때의 네 칸.
 * 칸 순서 00, 01, 10, 11. 0.7071 = 1÷√2.
 */
const H = 0.7071;
export const SIMON_CELLS = ["00", "01", "10", "11"] as const;

export const SIMON_VARIANTS: readonly AmplitudeVariant[] = [
  {
    id: "a",
    label: "보조 줄이 a",
    stages: [
      { label: "재고 난 뒤", op: "입력이 {00, 11}로 좁혀짐", values: [H, 0, 0, H], note: "같은 f 값을 내는 입력 둘만 남습니다. 어느 쪽이 남을지는 무작위입니다." },
      { label: "H 줄 뒤", op: "입력에 H 줄", values: [H, 0, 0, H], note: "01과 10 칸이 +0.35와 −0.35로 지워지고 00과 11만 남습니다. 둘 다 s=11과 겹침이 짝수입니다." },
    ],
  },
  {
    id: "b",
    label: "보조 줄이 b",
    stages: [
      { label: "재고 난 뒤", op: "입력이 {01, 10}로 좁혀짐", values: [0, H, H, 0], note: "이번에는 다른 입력 둘이 남습니다." },
      { label: "H 줄 뒤", op: "입력에 H 줄", values: [H, 0, 0, -H], note: "이번에도 01과 10이 지워져 00과 11만 남습니다. 11 칸의 부호가 −여도 확률은 같습니다." },
    ],
  },
];
