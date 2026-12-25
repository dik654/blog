/**
 * 본문 대응: estimates(6절 표)와 dlog(7절 끝). Toffoli 수를 한 줄에 놓는 막대의 값.
 * 출처는 본문 표와 같다(저자 평가). 서로 다른 논문의 가정이라 막대 길이는 자릿수 비교로만 읽는다.
 * 타원곡선 값은 "9천만 미만"의 상한을 막대로 그린 것이다.
 */
export interface EstimateBar {
  id: string;
  label: string;
  detail: string;
  value: number;
  kind: "rsa" | "ecc" | "textbook";
}

export const ESTIMATE_BARS: readonly EstimateBar[] = [
  { id: "ecc", label: "타원곡선 256비트(2026, 상한)", detail: "논리 1,200 미만 / 9×10⁷ 미만", value: 9e7, kind: "ecc" },
  { id: "rsa-2026b", label: "RSA-2048 (2026-11, 논리 2,050)", detail: "1.35×10⁹", value: 1.35e9, kind: "rsa" },
  { id: "rsa-2019", label: "RSA-2048 (2019, 논리 6,189)", detail: "2.6×10⁹", value: 2.6e9, kind: "rsa" },
  { id: "rsa-2026a", label: "RSA-2048 (2026-11, 논리 1,450)", detail: "2.99×10⁹", value: 2.99e9, kind: "rsa" },
  { id: "rsa-2025", label: "RSA-2048 (2025-05, 논리 1,399)", detail: "6.5×10⁹", value: 6.5e9, kind: "rsa" },
  { id: "textbook", label: "교재식 한계 2n³ (n=2,048)", detail: "1.7×10¹⁰", value: 17179869184, kind: "textbook" },
];

/** 막대 길이(0~1): 10⁷을 0, 10¹⁰·⁵를 1로 하는 로그 눈금 */
export function logFraction(value: number): number {
  return (Math.log10(value) - 7) / 3.5;
}
