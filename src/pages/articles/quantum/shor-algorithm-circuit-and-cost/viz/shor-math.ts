/**
 * 본문 대응: order-finding(2절 봉우리), continued-fraction(3·4절 복원). N=21, 밑 2, 주기 r=6, 레지스터 Q=512.
 * 모두 이상적 회로의 손계산을 코드로 되풀이한 값이다(본문: 85가 나올 확률 0.114, 봉우리 여섯 개가 각각 약 1/6).
 */
export const SHOR_N = 21;
export const SHOR_BASE = 2;
export const SHOR_Q = 512;
export const SHOR_PERIOD = 6;
export const SHOR_PEAKS = [0, 85, 171, 256, 341, 427] as const;

/** 첫째 레지스터를 y로 잴 확률. 둘째 레지스터 값 k마다 입력 칸 k, k+6, k+12, …가 남고 그 합의 제곱을 더한다. */
export function peakProbabilities(): readonly number[] {
  return Array.from({ length: SHOR_Q }, (_, y) => {
    let total = 0;
    for (let k = 0; k < SHOR_PERIOD; k += 1) {
      let re = 0;
      let im = 0;
      for (let x = k; x < SHOR_Q; x += SHOR_PERIOD) {
        const angle = (2 * Math.PI * y * x) / SHOR_Q;
        re += Math.cos(angle);
        im += Math.sin(angle);
      }
      total += (re * re + im * im) / (SHOR_Q * SHOR_Q);
    }
    return total;
  });
}

/** 봉우리 y 주변 ±3칸의 확률 합(번진 몫까지 모은 값) */
export function peakMass(probabilities: readonly number[], y: number): number {
  let sum = 0;
  for (let offset = -3; offset <= 3; offset += 1) sum += probabilities[y + offset] ?? 0;
  return sum;
}

export interface Convergent {
  numerator: number;
  denominator: number;
}

/** y/q의 연분수 근사 분수들(분모가 늘어나는 순서). */
export function convergents(y: number, q: number): readonly Convergent[] {
  const result: Convergent[] = [];
  let a = y;
  let b = q;
  let p0 = 0;
  let p1 = 1;
  let q0 = 1;
  let q1 = 0;
  while (b !== 0) {
    const quotient = Math.floor(a / b);
    [a, b] = [b, a - quotient * b];
    [p0, p1] = [p1, quotient * p1 + p0];
    [q0, q1] = [q1, quotient * q1 + q0];
    result.push({ numerator: p1, denominator: q1 });
  }
  return result;
}

export function powMod(base: number, exponent: number, modulus: number): number {
  let result = 1;
  for (let i = 0; i < exponent; i += 1) result = (result * base) % modulus;
  return result;
}

export function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

export interface Recovery {
  /** 분모가 21 이하인 마지막 근사 분수 */
  fraction: Convergent;
  /** 후보 분모의 1배, 2배, … 를 검산한 기록 */
  tries: readonly { multiple: number; candidate: number; remainder: number }[];
  /** 검산을 통과한 주기. 없으면 null(정보 없음) */
  period: number | null;
  /** 주기가 짝수이고 a^(r/2) ≠ −1일 때의 인수 쌍 */
  factors: readonly [number, number] | null;
}

export function recover(y: number): Recovery {
  const list = convergents(y, SHOR_Q).filter((item) => item.denominator <= SHOR_N);
  const fraction = list[list.length - 1];
  const tries: { multiple: number; candidate: number; remainder: number }[] = [];
  let period: number | null = null;
  if (fraction.denominator > 1) {
    for (let multiple = 1; multiple * fraction.denominator <= SHOR_N; multiple += 1) {
      const candidate = multiple * fraction.denominator;
      const remainder = powMod(SHOR_BASE, candidate, SHOR_N);
      tries.push({ multiple, candidate, remainder });
      if (remainder === 1) {
        period = candidate;
        break;
      }
    }
  }
  let factors: readonly [number, number] | null = null;
  if (period !== null && period % 2 === 0) {
    const half = powMod(SHOR_BASE, period / 2, SHOR_N);
    if (half !== SHOR_N - 1) factors = [gcd(half - 1, SHOR_N), gcd(half + 1, SHOR_N)];
  }
  return { fraction, tries, period, factors };
}
