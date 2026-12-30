import assert from "node:assert/strict";
import test from "node:test";
import { articlePositions, chapterChecks, zoomPathIssues } from "./lib/book-positions.mjs";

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

test("확대 경로는 한 단계씩 이어지고 같은 그림의 장면을 넘겨도 바뀌지 않는다", () => {
  const entry = (layer, target, ...paths) => ({
    layer,
    scenes: [{ target }],
    spec: { scenes: paths.map((path) => ({ diagram: { zoom: { path } } })) },
  });
  const volume = ["첫 권"];
  const part = [...volume, "계산"];
  const path = [...part, "더하기"];
  const entries = {
    "volume:one": entry("volume", "sum", volume),
    "part:sum": entry("part", "add", part),
    "chapter:add": entry("chapter", "two-numbers", path, path),
  };
  assert.deepEqual(zoomPathIssues(entries), []);
  const issues = (...paths) => zoomPathIssues({ ...entries, "chapter:add": entry("chapter", "two-numbers", ...paths) }).join(" ");
  assert.match(issues(part), /이름 3개/);
  assert.match(issues(["첫 권", "그리기", "더하기"]), /부모 그림/);
  assert.match(issues([...part, " "]), /이름 3개/);
  assert.match(issues(path, [...part, "빼기"]), /장면을 넘기면/);
  assert.match(issues(path, undefined), /장면을 넘기면/);
});
