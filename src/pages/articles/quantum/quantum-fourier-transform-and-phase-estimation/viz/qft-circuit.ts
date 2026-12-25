/**
 * 본문 대응: circuit(4절) — 3큐비트 QFT 회로의 게이트 여섯 개와, 입력 x의 비트에 따른 각 줄의 바늘 각도.
 * 줄 1이 입력의 높은 자리(값 4), 줄 3이 낮은 자리(값 1)이다. 마지막의 큐비트 순서 뒤집기(SWAP)는 그리지 않고 글로 적는다.
 */
export interface QftGate {
  /** 게이트가 놓이는 가로 칸(0부터) */
  column: number;
  /** 게이트가 걸리는 줄(0, 1, 2) */
  target: number;
  /** 조건부 회전이면 제어 줄 */
  control?: number;
  /** 상자에 쓰는 글 */
  text: string;
  /** 단계 버튼 이름 */
  label: string;
  note: string;
}

export const QFT_GATES: readonly QftGate[] = [
  { column: 0, target: 0, text: "H", label: "H", note: "줄 1에 H를 겁니다. 입력 비트가 1이면 바늘이 반 바퀴(180도) 돌고, 0이면 0도에 있습니다." },
  { column: 1, target: 0, control: 1, text: "90°", label: "90°", note: "줄 2의 비트가 1일 때만 줄 1의 바늘을 90도(¼바퀴) 더 돌립니다. 비트가 0이면 아무 일도 없습니다." },
  { column: 2, target: 0, control: 2, text: "45°", label: "45°", note: "줄 3의 비트가 1일 때만 줄 1의 바늘을 45도(⅛바퀴) 더 돌립니다. 줄 1의 바늘은 x÷8바퀴, 곧 출력 큐비트 k=3의 값이 됩니다." },
  { column: 3, target: 1, text: "H", label: "H", note: "줄 2에 H를 겁니다. 줄 2의 비트가 1이면 바늘이 180도에 놓입니다." },
  { column: 4, target: 1, control: 2, text: "90°", label: "90°", note: "줄 3의 비트가 1일 때만 줄 2의 바늘을 90도 더 돌립니다. 줄 2의 바늘은 x÷4바퀴, 곧 k=2의 값입니다." },
  { column: 5, target: 2, text: "H", label: "H", note: "줄 3에 H를 겁니다. 바늘은 x÷2바퀴, 곧 k=1의 값입니다. 줄 순서가 거꾸로 나왔으므로 실제 회로는 끝에 SWAP으로 순서를 뒤집습니다." },
];

/** 입력 x(0~7)의 비트: [높은 자리, 가운데, 낮은 자리] */
export function inputBits(x: number): readonly [number, number, number] {
  return [(x >> 2) & 1, (x >> 1) & 1, x & 1];
}

/** 게이트를 step개(0~6) 적용한 뒤 줄 line(0~2)의 바늘 각도(도). 아직 H를 받지 않은 줄은 null. */
export function wireAngle(x: number, line: number, step: number): number | null {
  const [b1, b2, b3] = inputBits(x);
  if (line === 0) {
    if (step < 1) return null;
    return 180 * b1 + (step >= 2 ? 90 * b2 : 0) + (step >= 3 ? 45 * b3 : 0);
  }
  if (line === 1) {
    if (step < 4) return null;
    return 180 * b2 + (step >= 5 ? 90 * b3 : 0);
  }
  if (step < 6) return null;
  return 180 * b3;
}
