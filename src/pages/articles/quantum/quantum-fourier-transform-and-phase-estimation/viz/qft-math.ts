/**
 * 본문 대응: eight-cells(2절 8칸 손계산)와 offset(3절 입력 밀기), precision(6절 눈금 사이 φ).
 * N=8칸 QFT에서 출력 y번 칸의 진폭 = (1/√8) × (입력 진폭 1/2) × Σ e^(2πi·x·y/8), x는 진폭이 있는 입력 칸.
 */
export const QFT_N = 8;
export const HAND_AMPLITUDE = 0.5 / Math.sqrt(QFT_N);

export interface Hand {
  /** 입력 칸 번호 x */
  x: number;
  /** 바늘이 돈 바퀴 수(소수부만) x·y/8 mod 1 */
  turns: number;
  re: number;
  im: number;
}

export interface QftColumn {
  y: number;
  hands: readonly Hand[];
  /** 바늘을 앞에서부터 k개 더한 합 */
  partial: readonly { re: number; im: number }[];
  re: number;
  im: number;
  /** 확률 = 진폭 크기의 제곱 */
  probability: number;
}

/** 입력이 짝수 칸(0·2·4·6)이면 shift=0, 한 칸 밀어 홀수 칸(1·3·5·7)이면 shift=1. */
export function qftColumn(y: number, shift: 0 | 1): QftColumn {
  const hands: Hand[] = [0, 2, 4, 6].map((base) => {
    const x = base + shift;
    const turns = ((x * y) % QFT_N) / QFT_N;
    const angle = 2 * Math.PI * turns;
    return { x, turns, re: HAND_AMPLITUDE * Math.cos(angle), im: HAND_AMPLITUDE * Math.sin(angle) };
  });
  const partial: { re: number; im: number }[] = [];
  let re = 0;
  let im = 0;
  for (const hand of hands) {
    re += hand.re;
    im += hand.im;
    partial.push({ re: Math.abs(re) < 1e-9 ? 0 : re, im: Math.abs(im) < 1e-9 ? 0 : im });
  }
  const sumRe = Math.abs(re) < 1e-9 ? 0 : re;
  const sumIm = Math.abs(im) < 1e-9 ? 0 : im;
  return { y, hands, partial, re: sumRe, im: sumIm, probability: sumRe * sumRe + sumIm * sumIm };
}

const TURN_TEXT: Record<number, string> = { 0: "0", 0.125: "⅛", 0.25: "¼", 0.375: "⅜", 0.5: "½", 0.625: "⅝", 0.75: "¾", 0.875: "⅞" };

/** 바퀴 수를 분수 글자로: 0.25 → "¼". */
export function turnsText(turns: number): string {
  return TURN_TEXT[Math.round(turns * 8) / 8] ?? turns.toFixed(3);
}

/**
 * 위상 추정의 측정 확률. 세는 큐비트 t개(눈금 2^t개), 돌린 각도 φ(바퀴 수)일 때 측정값 y가 나올 확률.
 * |sin(π(Mφ − y)) / (M sin(π(φ − y/M)))|², M = 2^t. 분모가 0이면 눈금 위(확률 1)입니다.
 */
export function phaseReadoutProbability(phi: number, bits: number, y: number): number {
  const m = 2 ** bits;
  const delta = phi - y / m;
  const wrapped = delta - Math.round(delta);
  if (Math.abs(wrapped) < 1e-9) return 1;
  const numerator = Math.sin(Math.PI * m * wrapped);
  const denominator = m * Math.sin(Math.PI * wrapped);
  return (numerator / denominator) ** 2;
}
