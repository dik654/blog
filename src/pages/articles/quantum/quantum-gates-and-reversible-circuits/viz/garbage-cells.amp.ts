import type { AmplitudeVariant } from "@/components/viz/quantum/amplitude-step";

/**
 * 본문 대응: reversible(4절) — 보조 줄 w를 비웠을 때와 비우지 않았을 때, 첫 큐비트에 H를 건 뒤의 네 칸.
 * 칸 순서 00, 01, 10, 11(첫 큐비트, w). 첫 큐비트가 0일 확률은 칸 00과 01의 제곱의 합.
 */
const H = 0.7071;
export const GARBAGE_CELLS = ["00", "01", "10", "11"] as const;

export const GARBAGE_VARIANTS: readonly AmplitudeVariant[] = [
  {
    id: "dirty",
    label: "w에 복사가 남음",
    stages: [
      { label: "복사해 둠", op: "w가 첫 큐비트를 복사해 가짐", values: [H, 0, 0, H], note: "첫 큐비트가 0이면 w도 0, 1이면 w도 1이라 w가 갈래를 기억하는 증인입니다." },
      { label: "H 뒤", op: "첫 큐비트에 H", values: [0.5, 0.5, 0.5, -0.5], note: "01 칸이 0으로 지워지지 않고 남습니다. 첫 큐비트가 0일 확률은 0.25 + 0.25 = 0.5로, 간섭이 반쯤 사라졌습니다." },
    ],
  },
  {
    id: "clean",
    label: "w를 비움",
    stages: [
      { label: "w가 0", op: "w는 0으로 되돌아옴", values: [H, 0, H, 0], note: "첫 큐비트만 (0.71, 0.71)이고 w는 0이라 갈래를 아는 곳이 없습니다." },
      { label: "H 뒤", op: "첫 큐비트에 H", values: [1, 0, 0, 0], note: "10 칸이 +0.71과 −0.71로 지워져 항상 0이 나옵니다. 앞 글의 H 두 번과 같은 결과입니다." },
    ],
  },
];
