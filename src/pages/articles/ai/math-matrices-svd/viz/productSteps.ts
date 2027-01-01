/** 8절의 두 규칙. AB에서는 오른쪽 B가 입력을 먼저 읽는다. */
type Matrix = readonly [number, number, number, number];
export type Order = "AB" | "BA";

const A: Matrix = [2, 1, 1, 2];
const B: Matrix = [1, 0, 0, 2];
const input = [4, 2] as const;
const apply = (m: Matrix, [x, y]: readonly [number, number]) =>
  [m[0] * x + m[1] * y, m[2] * x + m[3] * y] as const;

function product(left: Matrix, right: Matrix) {
  function cell(index: number) {
    const row = Math.floor(index / 2);
    const col = index % 2;
    const a = left[row * 2], b = right[col];
    const c = left[row * 2 + 1], d = right[col + 2];
    const result = a * b + c * d;
    return {
      row, col, a, b, c, d, result,
      formula: `${a} × ${b} + ${c} × ${d} = ${result}`,
      label: `${row + 1}행 ${col + 1}열`,
    };
  }
  const cells = [cell(0), cell(1), cell(2), cell(3)] as const;
  const mid = apply(right, input);
  return { left, right, cells, input, mid, output: apply(left, mid) };
}

export const products = { AB: product(A, B), BA: product(B, A) };
