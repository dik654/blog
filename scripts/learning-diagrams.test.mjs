import assert from "node:assert/strict";
import test from "node:test";
import { products } from "../src/pages/articles/ai/math-matrices-svd/viz/productSteps.ts";
import { readingPath } from "../src/components/viz/short-explainer-path.ts";
import { TOKENIZER_FLOW_SHORT } from "../src/content/book-toc/flow/ai/articles/tokenizer.shorts.ts";

const apply = ([a, b, c, d], [x, y]) => [a * x + b * y, c * x + d * y];

test("한 칸씩 채우는 행렬 곱은 같은 행을 쓰고 열부터 바꾼다", () => {
  const { AB, BA } = products;
  assert.deepEqual(AB.left, [2, 1, 1, 2]);
  assert.deepEqual(AB.right, [1, 0, 0, 2]);
  assert.deepEqual([BA.left, BA.right], [AB.right, AB.left]);
  for (const { cells, left, right } of [AB, BA]) {
    assert.deepEqual(cells.map(({ row, col }) => [row, col]), [[0, 0], [0, 1], [1, 0], [1, 1]]);
    for (const { row, col, a, b, c, d, result, formula } of cells) {
      assert.deepEqual([a, c], left.slice(row * 2, row * 2 + 2));
      assert.deepEqual([b, d], [right[col], right[col + 2]]);
      assert.equal(result, a * b + c * d);
      assert.equal(formula, [a, "×", b, "+", c, "×", d, "=", result].join(" "));
    }
  }
  assert.deepEqual(AB.cells.map(cell => cell.result), [2, 2, 1, 4]);
  assert.deepEqual(BA.cells.map(cell => cell.result), [2, 1, 2, 4]);
});

test("먼저 곱한 행렬에 입력을 넣어도 두 규칙을 오른쪽부터 적용한 것과 같다", () => {
  for (const { left, right, cells, input, mid, output } of Object.values(products)) {
    assert.deepEqual(input, [4, 2]);
    assert.deepEqual(mid, apply(right, input));
    assert.deepEqual(output, apply(left, mid));
    const product = cells.map(cell => cell.result);
    for (let x = -8; x <= 8; x++) for (let y = -8; y <= 8; y++) {
      const expected = apply(left, apply(right, [x, y]));
      assert.ok(apply(product, [x, y]).every((v, i) => v === expected[i]));
    }
  }
  assert.deepEqual([products.AB.mid, products.AB.output], [[4, 4], [12, 12]]);
  assert.deepEqual([products.BA.mid, products.BA.output], [[10, 8], [10, 16]]);
});

test("토큰 번호를 찾는 순서는 화살표가 정한다. 두 후보나 예외가 있으면 한 줄로 읽지 않는다", () => {
  const [first, bpe, wordPiece, unigram] = TOKENIZER_FLOW_SHORT.scenes.map(scene => scene.diagram);
  const reversed = { ...first, nodes: [...first.nodes].reverse(), edges: [...first.edges].reverse() };
  assert.deepEqual(readingPath(reversed), ["req", "norm", "ids", "row"]);
  assert.deepEqual(readingPath(bpe), ["req", "byte", "merge", "last"]);
  assert.equal(readingPath(wordPiece), null);
  assert.equal(readingPath(unigram), null);
});

test("분기, 합류, 고리, 점선, 신호 순서를 따로 준 그림에는 순차 강조를 넣지 않는다", () => {
  const nodes = ["a", "b", "c", "d"].map(id => ({ id }));
  const ab = { from: "a", to: "b" }, bc = { from: "b", to: "c" }, cd = { from: "c", to: "d" };
  const edges = [ab, bc, cd];
  assert.deepEqual(readingPath({ nodes, edges }), ["a", "b", "c", "d"]);
  for (const list of [
    [ab, bc], [ab, bc, cd, { from: "d", to: "a" }], [ab, bc, { from: "a", to: "d" }],
    [ab, bc, { from: "d", to: "c" }], [ab, cd, { from: "d", to: "c" }],
    [ab, bc, { from: "c", to: "e" }], [ab, { ...bc, dashed: true }, cd],
    [ab, { ...bc, dir: "both" }, cd], [ab, { ...bc, dir: "none" }, cd],
  ]) assert.equal(readingPath({ nodes, edges: list }), null);
  const signal = { ...ab, kind: "request" };
  for (const pulses of [[signal, signal], [{ ...signal, delay: .5 }], [{ ...signal, to: "d" }]]) {
    assert.equal(readingPath({ nodes, edges, pulses }), null);
  }
});
