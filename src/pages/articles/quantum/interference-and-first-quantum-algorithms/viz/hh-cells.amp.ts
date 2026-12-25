import type { AmplitudeVariant } from "@/components/viz/quantum/amplitude-step";

/**
 * 본문 대응: overview(1절 계산 장부) — 0에서 시작해 H, (끼우는 것), H를 걸 때 두 칸의 진폭.
 * 칸 순서 0, 1. 0.7071 = 1÷√2. 중간 측정은 0이 나온 경우만 그렸다(1이 나와도 H 뒤는 같은 반반).
 */
const H = 0.7071;
export const HH_CELLS = ["0", "1"] as const;

export const HH_VARIANTS: readonly AmplitudeVariant[] = [
  {
    id: "plain",
    label: "아무것도 안 끼움",
    stages: [
      { label: "시작", op: "0에서 시작", values: [1, 0], note: "진폭은 0 칸에만 있습니다." },
      { label: "H 뒤", op: "첫 H", values: [H, H], note: "두 칸이 같은 부호로 반반이 됩니다." },
      { label: "H 뒤", op: "둘째 H", values: [1, 0], note: "끝 1로 가는 두 길이 +0.5와 −0.5라 지워지고, 끝 0으로 가는 길은 +0.5 + 0.5 = 1이 됩니다." },
    ],
  },
  {
    id: "z",
    label: "Z를 끼움",
    stages: [
      { label: "시작", op: "0에서 시작", values: [1, 0], note: "진폭은 0 칸에만 있습니다." },
      { label: "H 뒤", op: "첫 H", values: [H, H], note: "두 칸이 같은 부호로 반반입니다." },
      { label: "Z 뒤", op: "1 칸의 부호만 뒤집음", values: [H, -H], note: "확률은 그대로 반반이지만 1 칸이 −0.71이 되었습니다." },
      { label: "H 뒤", op: "둘째 H", values: [0, 1], note: "이번에는 끝 0으로 가는 길이 +0.5와 −0.5라 지워지고 항상 1이 나옵니다." },
    ],
  },
  {
    id: "measure",
    label: "중간에 측정",
    stages: [
      { label: "시작", op: "0에서 시작", values: [1, 0], note: "진폭은 0 칸에만 있습니다." },
      { label: "H 뒤", op: "첫 H", values: [H, H], note: "반반 상태입니다." },
      { label: "측정", op: "재서 0이 나옴", values: [1, 0], note: "재면 진폭 하나만 남습니다. 어느 길인지 확인했으니 두 길이 다시 합쳐질 기회가 사라집니다." },
      { label: "H 뒤", op: "둘째 H", values: [H, H], note: "다시 반반입니다. 중간에 1이 나왔어도 (0.71, −0.71)로 확률은 같은 반반입니다." },
    ],
  },
];
