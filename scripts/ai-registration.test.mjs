import assert from "node:assert/strict";
import test from "node:test";
import { aiRegistrationIssues } from "./lib/ai-registration.mjs";

function check(slug, ids, targets = ["a", "b"]) {
  const sections = ids.map(id => typeof id === "string" ? { id } : id);
  return aiRegistrationIssues([{ slug, sections }], { [slug]: { scenes: targets.map(target => ({ target })) } });
}

test("목차 주절의 누락·추가·역순·중복을 거부하고 하위 항목으로 주절을 대신할 수 없다", () => {
  const nested = { id: "a", subsections: [{ id: "b" }] };
  for (const ids of [["a"], ["a", "b", "c"], ["b", "a"], ["a", "a", "b"], [nested], [nested, "b"]]) {
    assert.ok(check("sample", ids).length);
  }
  assert.ok(check("sample", ["a", "b"], ["a", "a"]).length);
  assert.ok(check("sample", ["a", "b"], ["a", null]).length);
  assert.deepEqual(check("sample", [nested, "c"], ["a", "c"]), []);
});

test("실제로 쓰는 부록만 허용하고 장면에 연결된 같은 ID는 순서대로 검사한다", () => {
  const slug = "domain-finetuning";
  const ids = ["a", "return-map", "b"];
  assert.deepEqual(check(slug, ids), []);
  assert.deepEqual(check(slug, ids, ids), []);
  assert.ok(check(slug, ["a", "b"], ids).length);
  assert.ok(check(slug, ids, ["a", "b", "return-map"]).length);
  assert.ok(check(slug, [...ids, "return-map"]).length);
  assert.ok(check(slug, ["return-map", "a", "b"]).length);
  const example = "model-based-rl-imagination";
  assert.deepEqual(check(example, ["a", "b", "sources"]), []);
  assert.ok(check(example, ["a", "sources", "b"]).length);
  for (const id of ["review", "return-map", "sources", "paper-gan", "paper-new"]) {
    assert.ok(check("sample", ["a", "b", id]).length, id);
  }
});

test("한쪽에만 있는 글을 찾는다", () => {
  assert.ok(aiRegistrationIssues([{ slug: "sample", sections: [] }], {}).length);
  assert.ok(aiRegistrationIssues([{ slug: "other", sections: [{ id: "a" }] }], {
    other: { scenes: [{ target: "a" }] }, sample: { scenes: [] },
  }).length);
  assert.ok(aiRegistrationIssues([], {}).length);
});
