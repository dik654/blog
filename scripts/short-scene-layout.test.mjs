import assert from "node:assert/strict";
import test from "node:test";
import { layoutShortDiagram, layoutShortScenes } from "../src/components/viz/short-explainer-layout.ts";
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
