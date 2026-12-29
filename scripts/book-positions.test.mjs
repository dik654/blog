import assert from "node:assert/strict";
import test from "node:test";
import { articlePositions, chapterChecks } from "./lib/book-positions.mjs";

const position = { input: "입력값", label: "합산", output: "합계" };
const chapter = {
  layer: "chapter",
  spec: { id: "sum" },
  scenes: [{ target: null }, { target: "first", position }, { target: "other/last", position }],
};
const flows = { map: { book: { layer: "book" }, chapter } };
const branches = { "map/extra": { parent: "map/first", position } };
const index = articlePositions(flows, branches);

test("장의 도입 장면을 건너뛰어도 장면 번호는 원래 순서를 따른다", () => {
  const articles = { map: { extra: {}, first: {} } };
  const checks = chapterChecks(["map/first", "other/last", "map/extra"], index, articles);
  assert.deepEqual([...checks], [["other/last", { expected: position, chapter: { route: "other/last", id: "sum", index: 2 } }]]);
  assert.equal(index.chapterScenes.get("map/first").index, 1);
  assert.equal(index.positions.get("map/extra"), position);
});

test("공개 글 한 편을 여러 장이나 곁가지에 중복 등록할 수 없다", () => {
  assert.throws(() => articlePositions({ ...flows, second: { chapter } }, {}), /other\/last/);
  assert.throws(() => articlePositions(flows, { "map/first": { position } }), /map\/first/);
});

test("위치 정보가 없거나 현재 칸이 비어 있으면 등록 여부와 함께 확인한다", () => {
  assert.throws(() => chapterChecks(["map/missing"], index, {}), /map\/missing/);
  assert.throws(() => chapterChecks(["map/extra"], index, {}), /곁가지|장 그림도/);
  for (const k of ["input", "label", "output"]) {
    const incomplete = articlePositions(flows, { "map/extra": { position: { ...position, [k]: " " } } });
    assert.throws(() => chapterChecks(["map/extra"], incomplete, { map: { extra: {} } }), /map\/extra/);
  }
});
