import assert from "node:assert/strict";
import test from "node:test";
import { articleHref, routeKeyFromHref } from "./lib/route-href.mjs";

for (const [key, href] of [
  ["ai/tokenizer", "/cs/ai/tokenizer"],
  ["gpu/gpu-node-failure-triage-and-ettr", "/cs/gpu/gpu-node-failure-triage-and-ettr"],
  ["devices/pn-junction-and-rectification#overview", "/electronics/devices/pn-junction-and-rectification#overview"],
  ["circuits", "/electronics/circuits"],
  ["circuits?vol=circuit&ch=circuit-balance", "/electronics/circuits?vol=circuit&ch=circuit-balance"],
  ["testimony?vol=source#book", "/history/testimony?vol=source#book"],
  ["markets#book", "/finance/markets#book"],
]) {
  test("렌더 검사에서 공개 주소를 유지한다 " + key, () => {
    assert.equal(articleHref(key), href);
    if (key.includes("/")) assert.equal(routeKeyFromHref(href), key.split("#")[0]);
  });
}

test("등록하지 않은 분류는 검사에 실패한다", () => {
  assert.throws(() => articleHref("missing/category"), /대분류/);
});
