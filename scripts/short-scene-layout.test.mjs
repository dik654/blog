import assert from "node:assert/strict";
import test from "node:test";
import { layoutProblems, layoutShortDiagram, layoutShortScenes } from "../src/components/viz/short-explainer-layout.ts";
import { SHORT_VIEW_HEIGHT } from "../src/components/viz/short-explainer-types.ts";
import { TOKENIZER_FLOW_SHORT } from "../src/content/book-toc/flow/ai/articles/tokenizer.shorts.ts";
import { TOKEN_TO_NEXT_TOKEN_FLOW_SHORT } from "../src/content/book-toc/flow/ai/chapter-token-to-next-token.shorts.ts";

const diagrams = TOKENIZER_FLOW_SHORT.scenes.map(({ diagram }) => diagram);

test("글 머리에서는 그림 크기를 지키면서 모든 장면의 위아래 여백을 함께 줄인다", () => {
  const { layouts, height } = layoutShortScenes(diagrams, true);
  assert.ok(height < SHORT_VIEW_HEIGHT);
  for (const [i, { view, fit, content }] of layouts.entries()) {
    const original = layoutShortDiagram(diagrams[i]);
    assert.equal(fit, original.fit);
    assert.equal(view.w, original.view.w);
    assert.equal(view.x, original.view.x);
    assert.ok(Math.abs(view.h * fit - height) < 1e-8);
    assert.ok(Math.abs(view.y + view.h / 2 - (original.view.y + original.view.h / 2)) < 1e-8);
    assert.ok(view.y <= content.y && content.y + content.h <= view.y + view.h);
  }
});

test("장과 절의 그림, 네 줄을 모두 쓰는 글은 기존 배율과 높이를 유지한다", () => {
  const full = [...diagrams, { nodes: [2, 224].map((y) => ({ id: String(y), label: "입력", role: "값", x: 2, y })) }];
  for (const [set, trim] of [[diagrams, false], [full, true]]) {
    const { layouts, height } = layoutShortScenes(set, trim);
    assert.equal(height, SHORT_VIEW_HEIGHT);
    assert.deepEqual(layouts, set.map(layoutShortDiagram));
  }
});

test("토크나이저는 문자열을 받고 샘플링은 확률 분포에서 다음 토큰을 고른다", () => {
  const [, , tokenize, sample] = TOKEN_TO_NEXT_TOKEN_FLOW_SHORT.scenes;
  function connected(diagram, from, to) {
    const node = (term) => diagram.nodes.find((n) => n.role === term || n.label === term).id;
    return diagram.edges.some((e) => e.from === node(from) && e.to === node(to));
  }
  assert.ok(connected(tokenize.diagram, "문자열", "토크나이저"));
  assert.ok(connected(sample.diagram, "확률 분포", "샘플링"));
  assert.ok(connected(sample.diagram, "샘플링", "다음 토큰"));
  assert.ok(!connected(sample.diagram, "토크나이저", "샘플링"));
});

test("낮은 가로 화면에서 네 줄을 다시 잇고 주석과 이름의 크기를 지킨다", () => {
  const full = {
    nodes: [2, 76, 150, 224].map((y, i) => ({ id: String(i), label: "작업", role: "기록", x: 2, y })),
    edges: [{ from: "0", to: "1" }, { from: "1", to: "2" }, { from: "2", to: "3" }],
    pulses: [{ from: "1", to: "2", kind: "request" }],
    marks: [{ x: 106, y: 214, text: "확인" }],
  };
  const before = structuredClone(full);
  for (const article of [true, false]) {
    const { layouts, height } = layoutShortScenes([full, ...diagrams], article, true);
    assert.equal(height, 232);
    for (const layout of layouts) {
      assert.ok(layout.fit >= 1);
      assert.ok(Math.abs(layout.view.h * layout.fit - height) < 1e-8);
      assert.ok(Math.abs(layout.view.w * layout.fit - 288) < 1e-8);
      assert.ok(layout.view.y <= layout.content.y && layout.view.y + layout.view.h >= layout.content.y + layout.content.h);
    }
    const [first] = layouts;
    assert.deepEqual(first.nodes.map(n => n.y), [2, 64, 126, 188]);
    assert.deepEqual(first.lines.map(l => [l.y1, l.y2]), [[46, 62], [108, 124], [170, 186]]);
    assert.equal(first.pulses[0].sy, 116);
    assert.equal(first.texts.find(t => t.kind === "mark").y, 178);
    assert.deepEqual(layoutProblems(first), []);
  }
  assert.deepEqual(full, before);
  assert.equal(layoutShortScenes([full], true).height, SHORT_VIEW_HEIGHT);
});

test("빈 여백만 줄여도 들어가는 그림의 상자는 옮기지 않는다", () => {
  const diagram = { nodes: [
    { id: "a", x: 82, y: 2, label: "금액", role: "입력" },
    { id: "b", x: 82, y: 150, label: "잔액", role: "출력" },
  ] };
  const normal = layoutShortDiagram(diagram);
  const { height, layouts: [current] } = layoutShortScenes([diagram], true, true);
  assert.equal(height, 232);
  assert.deepEqual(current.nodes, normal.nodes);
  assert.ok(current.fit >= 1 && current.fit < normal.fit);
  assert.ok(Math.abs(current.fit * current.content.h - height) < 1e-8);
  assert.deepEqual(layoutProblems(current), []);
});
