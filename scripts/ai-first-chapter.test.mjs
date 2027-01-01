import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { compileFunction } from "node:vm";
import * as jsx from "react/jsx-runtime";
import { renderToStaticMarkup } from "react-dom/server";
import * as router from "react-router-dom";
import ts from "typescript";
import { mainSectionIds } from "./lib/article-section-ids.mjs";
import { AI_BOOK } from "../src/content/book-toc/ai.ts";
import { AI_BOOK_FLOW } from "../src/content/book-toc/flow/ai.ts";
import { AI_ARTICLE_FLOW } from "../src/content/book-toc/flow/ai-articles.ts";
import { ARTICLE_FLOW_SPEC as intro } from "../src/content/book-toc/flow/ai/articles/llm-token-big-picture.shorts.ts";
import { TOKENIZER_FLOW_SHORT as tokenizer } from "../src/content/book-toc/flow/ai/articles/tokenizer.shorts.ts";
import { ARTICLE_FLOW_SPEC as sampling } from "../src/content/book-toc/flow/ai/articles/llm-sampling-strategies.shorts.ts";
import { COMPARE_SHORT as comparison } from "../src/pages/articles/ai/tokenizer/viz/compare.shorts.ts";
import { UNIGRAM_SHORT as unigram } from "../src/pages/articles/ai/tokenizer/viz/unigram.shorts.ts";
import { domainOf } from "../src/content/domains.ts";

const entries = [
  ["llm-token-big-picture", "큰 그림", intro],
  ["tokenizer", "토크나이저", tokenizer],
  ["llm-sampling-strategies", "샘플링", sampling],
];
const source = file => fileURLToPath(new URL("../src/" + file, import.meta.url));

test("AI 1장의 그림을 본문 절 순서로 읽는다", () => {
  for (const [slug, , spec] of entries) {
    const sections = mainSectionIds(source(`pages/articles/ai/${slug}.tsx`));
    assert.deepEqual(AI_ARTICLE_FLOW[slug].scenes.map(s => s.target), sections, slug);
    assert.equal(spec.scenes.length, sections.length, slug);
    // 1.1과 1.2의 장면 부제에는 절 번호가 있다. BPE처럼 h2에 번호가 없는 절도 대조한다.
    if (spec !== sampling) {
      spec.scenes.forEach((scene, i) => {
        const number = scene.subtitle.match(/^(?:제\s*)?(\d+)\s*절/u)?.[1];
        assert.equal(Number(number), i + 1, slug + "#" + sections[i]);
      });
    } else {
      // 샘플링은 번호 없이 짧은 이름으로 다섯 절을 구분한다.
      assert.deepEqual(spec.scenes.map(s => s.label), ["분포", "온도", "top-k", "top-p", "연산"]);
    }
  }
});

test("토크나이저의 절마다 맞는 그림과 이름이 붙는다", () => {
  // 버튼과 그림 제목은 같은 자료를 쓴다. 절 id에 대응하는 짧은 이름과 그림 속 용어를 따로 확인한다.
  const expected = [
    ["overview", "토큰 번호", "임베딩 행"],
    ["bpe", "BPE", "바이트"],
    ["wordpiece", "WordPiece", "[UNK]"],
    ["sentencepiece", "Unigram", "Viterbi"],
    ["comparison", "평가", "바이트당 토큰 수"],
  ];
  assert.deepEqual(AI_ARTICLE_FLOW.tokenizer.scenes.map(s => s.target), expected.map(row => row[0]));
  for (const [i, [id, label, term]] of expected.entries()) {
    const scene = tokenizer.scenes[i];
    assert.equal(scene.label, label, id);
    assert.ok(scene.diagram.nodes.some(node => node.label === term), id + " 그림에 " + term + " 누락");
  }
});

test("토크나이저의 평가 단위와 두 경로가 글 머리에서 절 그림까지 이어진다", () => {
  const overview = label => tokenizer.scenes.find(scene => scene.label === label).diagram;
  const node = (diagram, id) => diagram.nodes.find(item => item.id === id);
  const metric = node(overview("평가"), "metric");
  assert.equal(metric.role, "p50·p95");
  const evaluation = ["traffic", "sample", "rule", "len", "keep", "cost", "bundle"];
  assert.equal(comparison.scenes.length, 4);
  for (const [index, scene] of comparison.scenes.entries()) {
    const { diagram } = scene;
    if (index >= 1) {
      const detail = node(diagram, "len");
      assert.equal(detail.label, metric.label);
      assert.equal(detail.role, metric.role);
    }
    // 마지막 장면까지 같은 표본에서 출발한 길이와 비용을 거슬러 읽을 수 있어야 한다.
    const path = evaluation.slice(0, [3, 4, 6, 7][index]);
    for (const [i, to] of path.entries()) {
      if (i) assert.ok(diagram.edges.some(edge => edge.from === path[i - 1] && edge.to === to), to);
    }
  }

  const start = overview("Unigram");
  const paths = unigram.scenes.find(scene => scene.label === "두 경로").diagram;
  const choice = unigram.scenes.find(scene => scene.label === "Viterbi").diagram;
  for (const id of ["two", "one"]) {
    const { label, role, x, y } = node(start, id);
    for (const diagram of [paths, choice]) {
      const detail = node(diagram, id);
      assert.deepEqual([detail.label, detail.role, detail.x, detail.y], [label, role, x, y], id);
    }
    for (const diagram of [start, choice]) {
      assert.ok(diagram.edges.some(edge => edge.from === id && edge.to === "vit"), id);
    }
  }
  assert.match(node(start, "two").role, /−8\.52$/u);
  assert.match(node(start, "one").role, /−6\.21$/u);
  for (const diagram of [start, choice]) {
    assert.ok(diagram.pulses.some(pulse => pulse.from === "one" && pulse.to === "vit"));
  }
});

// 브라우저 없이 실제 TSX를 읽는다. 별칭과 의존성은 이 테스트 안에서만 연결한다.
function load(file, imports) {
  const fileName = source(file);
  const compilerOptions = { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2022 };
  const { outputText } = ts.transpileModule(readFileSync(fileName, "utf8"), { fileName, compilerOptions });
  const exports = {};
  compileFunction(outputText, ["exports", "require"], { filename: fileName })(exports, id => imports[id]);
  return exports;
}

test("AI 1장 세 글의 위치 띠와 토크나이저 아래의 이전·다음 절이 목차에 맞는다", () => {
  const [volume] = AI_BOOK.volumes;
  const [part] = volume.parts;
  const [chapter] = part.chapters;
  assert.deepEqual(chapter.source.main, entries.map(row => row[0]));
  // 분류 자료는 첫 장의 글 목록만 준다. 번호와 링크는 실제 목차 코드가 만든다.
  const book = { ...AI_BOOK, volumes: [{ ...volume, guides: [], parts: [{ ...part, chapters: [chapter] }] }] };
  const articles = [...chapter.source.main, ...chapter.source.more].map(slug => ({ slug, title: slug }));
  const resolve = load("content/book-toc/resolve.ts", {
    "./index": { CATEGORY_BOOKS: { ai: book }, getCategoryBook: key => key === "ai" && book },
    "@/content": { getCategoryBySlug: key => key === "ai" && { articles } },
    "@/lib/routes": load("lib/routes.ts", { "@/content/domains": { domainOf } }),
  });
  const imports = {
    "react/jsx-runtime": jsx,
    "react-router-dom": router,
    "@/content/book-toc/flow": { getBookFlow: (key, layer, id) => key === "ai" && AI_BOOK_FLOW[layer + ":" + id] },
    "@/content/book-toc/resolve": resolve,
    "@/content/book-toc/flow/branches": { BOOK_BRANCHES: {} },
  };
  const Position = load("components/book/ChapterPosition.tsx", imports).default;
  const Nav = load("components/BookSectionNav.tsx", imports).default;
  const render = (component, route) => renderToStaticMarkup(
    jsx.jsx(router.MemoryRouter, { children: jsx.jsx(component, { route }) }),
  );
  const text = html => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const href = html => html.match(/\shref="([^"]+)"/)?.[1];
  for (const [index, [slug, label, spec]] of entries.entries()) {
    const route = "ai/" + slug;
    const html = render(Position, route);
    const tag = `1.${index + 1} ${label}`;
    assert.equal(spec.tag, tag, route);
    assert.ok(text(html).includes("지금 " + tag), route + " 현재 글 번호");
    assert.ok(text(html).startsWith("1권 1부 1장"), route + " 장 번호");
    assert.equal(href(html), "/cs/ai?vol=theory&amp;ch=token-to-next-token", route + " 장 주소");
    const cells = [...html.matchAll(/<li\b[^>]*>(.*?)<\/li>/gs)].map(([, item]) =>
      [text(item), item.includes('aria-current="page"'), href(item)]);
    assert.deepEqual(cells, entries.map(([key, name]) =>
      [name, key === slug, key === slug ? undefined : "/cs/ai/" + key]), route);
  }
  const links = [...render(Nav, "ai/tokenizer").matchAll(/<a\b[^>]*data-book-neighbor="([^"]+)"[^>]*>/g)];
  assert.deepEqual(links.map(([anchor, direction]) => [direction, href(anchor)]), [
    ["previous", "/cs/ai/llm-token-big-picture"],
    ["next", "/cs/ai/llm-sampling-strategies"],
  ]);
});
