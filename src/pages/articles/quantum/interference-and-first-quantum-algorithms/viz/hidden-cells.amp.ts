import type { AmplitudeVariant } from "@/components/viz/quantum/amplitude-step";

/**
 * 본문 대응: hidden-string(4절 계산 장부) — s=101을 한 번 물어 읽는 여덟 칸.
 * 칸 순서 000, 001, 010, 011, 100, 101, 110, 111. x와 s=101의 겹침(둘 다 1인 자리 수)이 홀수인 칸에 −1.
 * 0.3536 = 1÷(2√2). 마지막 H 줄 뒤에는 101 칸 하나에 진폭 1만 남는다.
 */
const A = 0.3536;
export const HIDDEN_CELLS = ["000", "001", "010", "011", "100", "101", "110", "111"] as const;

export const HIDDEN_VARIANTS: readonly AmplitudeVariant[] = [
  {
    id: "s101",
    label: "s = 101",
    stages: [
      { label: "H 줄", op: "큐비트 셋에 H", values: [A, A, A, A, A, A, A, A], note: "여덟 칸의 진폭이 모두 0.35입니다. 0.35² × 8 = 1입니다." },
      { label: "상자 한 번", op: "겹침이 홀수인 칸에 −1", values: [A, -A, A, -A, -A, A, -A, A], note: "001, 011, 100, 110 칸의 부호가 바뀝니다. 질문은 이 한 번이 전부이고 부호 무늬가 + − + − − + − +로 남습니다." },
      { label: "H 줄 뒤", op: "큐비트 셋에 H", values: [0, 0, 0, 0, 0, 1, 0, 0], note: "무늬가 큐비트별 상태의 곱으로 쪼개지므로 H가 칸마다의 간섭을 한꺼번에 풉니다. 101 칸 하나만 남아 재면 101이 나옵니다." },
    ],
  },
];
