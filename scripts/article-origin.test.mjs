import assert from "node:assert/strict";
import test from "node:test";
import { chapterFromArticle, chapterOrigin, findBranchBox, withChapterOrigin } from "../src/content/book-toc/flow/article-origin.ts";
import { getBookFlow, BOOK_FLOWS } from "../src/content/book-toc/flow/index.ts";
import { BOOK_BRANCHES } from "../src/content/book-toc/flow/branches.ts";
import { layoutShortDiagram, zoomOrigin } from "../src/components/viz/short-explainer-layout.ts";

function chapterFor(route) {
  const parent = BOOK_BRANCHES[route]?.parent ?? route;
  for (const [book, entries] of Object.entries(BOOK_FLOWS)) {
    for (const chapter of Object.values(entries)) {
      if (chapter.layer !== "chapter") continue;
      const index = chapter.scenes.findIndex(({ target }) =>
        target !== null && (target.includes("/") ? target : book + "/" + target) === parent);
      if (index >= 0) return { chapter, index, book };
    }
  }
  throw new Error(route);
}

for (const [route, cx, cy] of [
  ["ai/jepa-predict-representations", 66, 99],
  ["ai/jepa-collapse-and-regularizers", 66, 173],
  ["ai/jepa-followups-and-open-questions", 222, 247],
  ["ai/bert-mlm-corruption", 222, 173],
  ["gpu/gpu-node-failure-triage-and-ettr", 222, 25],
  ["ai/warmup-scheduling", 222, 204],
  ["cloud/dc-network-equipment-field-guide", 222, 173],
]) {
  test("장 그림의 현재 칸에서 확대한다 " + route, () => {
    const { chapter, index, book } = chapterFor(route);
    const { x, y, sourceView } = chapterOrigin(chapter, book, route);
    assert.deepEqual({ x, y }, { x: cx, y: cy });
    assert.deepEqual(sourceView, layoutShortDiagram(chapter.spec.scenes[index].diagram).view);
  });
}

test("상위 그림과 글의 확대 비율이 달라도 같은 상대 위치에서 출발한다", () => {
  const sourceView = { x: -10, y: 15, w: 300, h: 280 };
  const view = { x: 38, y: -10, w: 150, h: 140 };
  const origin = { x: 215, y: 225 };
  assert.deepEqual(zoomOrigin(view, { sourceView, origin }), { x: 150.5, y: 95 });
  assert.deepEqual(zoomOrigin(view, { origin }), origin);
  assert.deepEqual(zoomOrigin(view), { x: 113, y: 60 });
});

test("곁가지에 첫 확대를 보충하고 두 번째 장면의 별도 확대와 원본을 유지한다", () => {
  const route = "ai/agent-plan-replanning";
  const { chapter, book } = chapterFor(route);
  const next = { diagram: { zoom: { path: ["세부 단계"], origin: { x: 2, y: 5 } } } };
  const input = { tag: "계획", scenes: [{ diagram: { nodes: [] } }, next] };
  const spec = withChapterOrigin(input, chapter, book, route);
  const start = chapterOrigin(chapter, book, route);
  assert.deepEqual(spec.scenes[0].diagram.zoom.origin, { x: start.x, y: start.y });
  assert.equal(spec.scenes[1], next);
  assert.equal(input.scenes[0].diagram.zoom, undefined);
});

test("해당 장에 없는 글이나 여러 칸이 켜진 모호한 장면은 임의로 연결하지 않는다", () => {
  const chapter = getBookFlow("ai", "chapter", "node-failures");
  assert.equal(chapterOrigin(chapter, "ai", "ai/tokenizer"), undefined);
  const ambiguous = {
    scenes: [{ target: "section", position: { label: "역할" } }],
    spec: { scenes: [{ diagram: { nodes: [{ id: "one" }, { id: "two" }], highlight: ["one", "two"] } }] },
  };
  assert.equal(chapterOrigin(ambiguous, "book", "book/section"), undefined);
  ambiguous.scenes[0].originNode = "missing";
  assert.equal(chapterOrigin(ambiguous, "book", "book/section"), undefined);
});

test("글을 여는 칸은 장에서 함께 강조한다", () => {
  const route = "gpu/gpu-node-failure-triage-and-ettr";
  const { chapter, index, book } = chapterFor(route);
  const diagram = chapter.spec.scenes[index].diagram;
  assert.ok(diagram.highlight.includes("fix"));
  assert.ok(diagram.highlight.includes("ettr"));
  // 좌표가 맞아도 사용자가 보는 칸과 다르면 안 된다. 이름으로 찾는 경우도 같다.
  for (const originNode of ["fix", undefined]) {
    const scene = { target: route, originNode, position: { label: "고장 복구" } };
    const entry = { scenes: [scene], spec: { scenes: [{ diagram }] } };
    assert.equal(chapterOrigin(entry, book, route).y, 25);
    entry.spec.scenes[0].diagram = { ...diagram, highlight: ["ettr"] };
    assert.equal(chapterOrigin(entry, book, route), undefined);
  }
});

test("토크나이저와 유니코드 글에서 장을 열면 두 칸의 관계가 보인다", () => {
  const chapter = getBookFlow("ai", "chapter", "token-to-next-token");
  const original = structuredClone(chapter);
  const main = chapterFromArticle(chapter, "ai", "ai/tokenizer");
  const extra = chapterFromArticle(chapter, "ai", "ai/text-unicode-encoding");
  assert.equal(main.index, 2);
  assert.equal(main.entry, chapter);
  assert.equal(extra.index, main.index);
  const chosen = extra.entry.spec.scenes[extra.index].diagram;
  const base = chapter.spec.scenes[main.index].diagram;
  assert.deepEqual(chosen.highlight, [...base.highlight, "b1"]);
  assert.equal(chosen.nodes.find(node => node.id === "b1").tone, "accent");
  assert.equal(extra.entry.spec.scenes[1], chapter.spec.scenes[1]);
  assert.deepEqual(chapter, original);
  assert.equal(chapterFromArticle(chapter, "ai", "ai/warmup-scheduling"), undefined);
});

test("그림에서 여는 곁가지 링크에는 점선 끝에 적힌 이름을 쓴다", () => {
  for (const route of [
    "ai/text-unicode-encoding",
    "ai/generative-measurement-controls",
    "gpu/b300-switchless-network",
    "gpu/ethernet-ai-fabric-cases",
    "cloud/dc-network-equipment-field-guide",
  ]) {
    const { chapter, book, index } = chapterFor(route);
    const box = findBranchBox(book, chapter.id, route.split("/")[1]);
    const node = chapter.spec.scenes[index].diagram.nodes.find(item => item.id === box.id);
    assert.ok(box.name && [node.label, node.role].includes(box.name), route);
  }
  const { chapter, book } = chapterFor("ai/spiking-neural-networks");
  // 한 상자의 합친 이름을 어느 한 글의 제목처럼 쓰지 않는다.
  assert.equal(findBranchBox(book, chapter.id, "spiking-neural-networks").name, undefined);
  assert.equal(findBranchBox(book, chapter.id, "tokenizer"), undefined);
});
