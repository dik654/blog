import assert from "node:assert/strict";
import path from "node:path";
import test from "node:test";
import { derivativeArticleSource, selectDerivativeSource } from "./lib/derivative-article-source.mjs";

const filename = path.resolve("derivative-data.ts");
const entry = path.resolve("article.tsx");
const text = [
  "const shared = 3;",
  "export const first: Lesson = { sections: [{ id: 'one' }, { id: 'two' }] };",
  "export const second = { sections: [{ id: 'three' }], formulas: [{}, {}] } as const;",
].join("\n");
const article = 'import { second } from "./derivative-data";\nexport default () => <DerivativeDeepArticle data={second} />;';

test("파생상품 글에는 선택한 본문과 공통 코드만 포함한다", () => {
  const selected = selectDerivativeSource(text, "first", filename);
  assert.equal(selected.sections, 2);
  assert.equal(selected.formulas, 0);
  assert.match(selected.source, /const shared/);
  assert.doesNotMatch(selected.source, /second/);
  assert.deepEqual(selected, selectDerivativeSource(text.replace("{ id: 'three' }", "{}, {}, {}"), "first", filename));
});

test("반복하는 수식과 절은 실제 배열 길이로 센다", () => {
  const files = new Map([[filename, text], [entry, article]]);
  const result = derivativeArticleSource(entry, files);
  assert.equal(result.filename, filename);
  assert.equal(result.shared, true);
  assert.equal(result.sections, 1);
  assert.equal(result.formulas, 2);
  assert.doesNotMatch(result.body, /first/);
  assert.equal(files.get(filename), text);
});

test("누락되거나 해석할 수 없는 데이터는 0절로 처리하지 않는다", () => {
  assert.throws(() => selectDerivativeSource(text, "third", filename), /본문/);
  assert.throws(() => selectDerivativeSource(text.replace("formulas: [{}, {}]", "formulas: items"), "second", filename), /formulas/);
  assert.throws(() => derivativeArticleSource(entry, new Map([[entry, article]])), /의존 파일/);
  assert.equal(derivativeArticleSource(entry, new Map([[entry, "<section>하나</section>"]])), null);
});

test("이름을 바꿔 직접 반복하는 본문도 원래 선언을 찾는다", () => {
  const alias = 'import { second as values } from "./derivative-data"; values.sections.map(fn);';
  const result = derivativeArticleSource(entry, new Map([[filename, text], [entry, alias]]));
  assert.equal(result.shared, false);
  assert.equal(result.sections, 1);
  assert.equal(result.formulas, 2);
});
