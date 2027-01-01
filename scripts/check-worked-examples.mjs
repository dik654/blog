#!/usr/bin/env node
// node scripts/check-worked-examples.mjs --base http://127.0.0.1:4173/blog [--webkit]
import assert from "node:assert/strict";
import { parseArgs } from "node:util";
import { chromium, webkit } from "playwright";
import { articleHref } from "./lib/route-href.mjs";

const { values } = parseArgs({ options: {
  base: { type: "string", default: "http://127.0.0.1:4173/blog" }, webkit: { type: "boolean" },
} });
const root = values.base.replace(/\/$/, "");
const browser = await (values.webkit ? webkit : chromium).launch();
const examples = [
  ["math-functions-composition", "overview", ".compose-live", 5],
  ["math-functions-derivatives-gradients", "chain-rule", ".chain-live", 4],
  ["math-gradients-jacobians", "jacobian", ".jr-live", 4],
  ["tokenizer", "overview", ".token-process", 5],
  ["sparse-windowed-attention-patterns", "problem", ".mask-stages", 4],
  ["sparse-windowed-attention-patterns", "window", ".reach-range", 7],
  ["sparse-windowed-attention-patterns", "hybrid", ".kv-lengths", 4],
  ["tokenizer", "byte-level-tokenization", ".byte-board", 4],
  ["math-vectors-inner-products", "vector-addition", ".addition-stages", 5],
  ["math-matrices-svd", "multiplication", ".product-live", 5],
  ["math-gradients-jacobians", "gradient-direction", ".gp-live", 4],
  ["tokenizer", "viterbi", ".viterbi-live", 5],
  ["sparse-windowed-attention-patterns", "rolling-buffer", ".rb-live", 7],
];
const sizes = [[320, 568], [568, 320], [390, 800], [640, 800], [1024, 600], [1440, 900]];

try {
  const page = await browser.newPage({
    viewport: { width: 320, height: 568 }, hasTouch: true, locale: "ko-KR",
    reducedMotion: "reduce", serviceWorkers: "block",
  });
  // 같은 글의 다른 예를 열 때도 문서를 새로 요청하므로 HTTP 상태와 본문을 함께 확인한다.
  await page.route("**/*", route => route.continue());
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  const render = () => page.evaluate(async () => {
    await document.fonts.ready;
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  });

  async function open([slug, id, selector], from = null) {
    const route = articleHref("ai/" + slug);
    if (from) {
      await from.locator('a[href$="' + route + '#' + id + '"]').first().click();
    } else {
      const url = root + route + "/#" + id;
      if (new URL(page.url()).pathname === new URL(url).pathname) await page.goto("about:blank");
      const response = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 90000 });
      assert.ok(response.ok(), slug + " " + response.status());
    }
    const board = page.locator("#root " + selector).first();
    const section = board.locator("xpath=ancestor::section[1]");
    await board.waitFor({ timeout: 90000, state: "attached" });
    const group = section.locator('[data-viz-canvas][role="group"]').filter({ has: page.locator(selector) }).first();
    await group.waitFor();
    await render();
    assert.equal(new URL(page.url()).hash, "#" + id);
    return { section, board, group, heading: page.locator("#root #" + id).first() };
  }

  async function positions(group) {
    return group.evaluate(g => {
      const frame = g.closest("figure");
      const canvas = frame.querySelector("[data-viz-canvas]");
      const controls = g.querySelector("[data-viz-controls]");
      const buttons = [...controls.querySelectorAll("button")].filter(b => b.getBoundingClientRect().width);
      const covered = buttons.some(b => {
        const r = b.getBoundingClientRect();
        return !b.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2));
      });
      const overflow = Math.max(...[frame, canvas, g].flatMap(el => [
        el.scrollWidth - el.clientWidth, el.scrollHeight - el.clientHeight,
      ]));
      const selected = [...controls.querySelectorAll("[aria-pressed]")].findIndex(b => b.getAttribute("aria-pressed") === "true");
      const rects = buttons.map(b => {
        const r = b.getBoundingClientRect();
        return [r.left, r.top, r.right, r.bottom];
      });
      return { covered, overflow, selected, rects };
    });
  }

  // 각 장면에서 아직 계산하지 않은 칸과 이미 구한 칸을 따로 확인한다.
  async function verify(board, selector, i) {
    const read = query => board.locator(query).evaluateAll(nodes => nodes.map(n => n.innerText.trim()));
    if (selector === ".compose-live") {
      const values = [2, 7, 49, 2, 4, 13].map((n, k) => i >= [0, 1, 2, 0, 3, 4][k] ? String(n) : "");
      assert.deepEqual(await read(".compose-value"), values);
    } else if (selector === ".chain-live") {
      assert.deepEqual(await read("tbody td"), ["2", "7", "49", "2.01", i ? "7.03" : "?", i === 3 ? "49.4209" : "?"]);
      if (i === 3) assert.match(await board.locator(".visible .chain-actual").innerText(), /0\.4209/);
    } else if (selector === ".jr-live") {
      const outputs = await read(".jr-outputs .jr-slot:not([data-empty]) b");
      assert.deepEqual(outputs, [[], ["4.99"], ["4.99", "5.99"], ["4.99", "4.99", "5.99", "5.9898"]][i]);
      if (i === 3) assert.match(await board.locator("[data-jacobian-cue=residual]").innerText(), /−0\.0002/);
    } else if (selector === ".token-process") {
      assert.deepEqual(await read("output"), [["Ａ각!"], ["A각!"], ["[A] [각] [!]"], ["A:10 · 각:20 · !:30"], ["[1, 10, 20, 30, 2]"]][i]);
    } else if (selector === ".reach-range") {
      const x = Math.max(0, 32_767 - [1, 2, 4, 8, 32, 8, 9][i] * (i < 5 ? 4_096 : 4_095));
      const number = x.toLocaleString("ko-KR");
      assert.ok((await board.locator("[role=img]").getAttribute("aria-label")).includes("에서 " + number + "번까지"));
      const left = await board.locator("svg rect").last().getAttribute("x");
      assert.equal(Number(left), x);
      const first = await read(".grid-cols-8 span.font-bold");
      assert.deepEqual(first, Array.from({ length: 8 }, (_, k) => k).filter(k => k >= x).map(String));
    } else if (selector === ".kv-lengths") {
      const widths = await board.locator(".kv-track > div").evaluateAll(rows =>
        rows.map(row => row.getBoundingClientRect().width / row.parentElement.getBoundingClientRect().width));
      assert.equal(widths.length, 30);
      assert.ok(widths.every((w, k) => Math.abs(w - (i === 0 || k % 6 === 5 ? 1 : i === 3 ? 0 : 1 / 32)) < .001));
      const total = Math.round(widths.reduce((sum, w) => sum + w, 0) * 32_768);
      assert.equal(total, [983_040, 189_440, 189_440, 163_840][i]);
    } else if (selector === ".byte-board") {
      const strip = board.locator(".byte-strip").first();
      assert.equal(await strip.getAttribute("data-joined"), String(Math.min(i, 2)));
      const bytes = Array.from(new TextEncoder().encode("안"), b => b.toString(16).toUpperCase());
      assert.deepEqual(await strip.locator("b").allTextContents(), bytes);
      if (i === 3) assert.equal(await board.locator(".visible .byte-strip").getAttribute("data-joined"), "0");
    } else if (selector === ".addition-stages") {
      const value = (await board.locator(".visible h4 + span").innerText()).replace(/\s/g, "");
      assert.equal(value, ["x=(3,4),y=(−1,2)", "(3,4)에서y를잇는다", "3+(−1)=2", "4+2=6", "x+y=(2,6)"][i]);
    } else if (selector === ".product-live") {
      const cells = await read("[data-matrix=answer] .product-cell");
      assert.deepEqual(cells, ["2", "2", "1", "4"].map((v, k) => k <= i ? v : ""));
      if (i === 4) {
        assert.deepEqual(await read(".product-route b"), ["(4, 2)", "(4, 4)", "(12, 12)"]);
        const choices = board.locator(".product-order button");
        await choices.last().click();
        assert.deepEqual(await read("[data-matrix=answer] .product-cell"), ["2", "1", "2", "4"]);
        assert.deepEqual(await read(".product-route b"), ["(4, 2)", "(10, 8)", "(10, 16)"]);
        await choices.first().click();
      }
    } else if (selector === ".gp-live") {
      const [x, y] = [[.6, .8], [.8, .6], [-.8, -.6], [.6, -.8]][i];
      const projection = 4 * x + 3 * y;
      const length = Math.abs(4 * y - 3 * x);
      const rate = Number((await board.locator(".visible .gp-product strong").innerText()).replace(/^=\s*/, "").replace("−", "-"));
      const distance = Number(await board.locator(".visible [data-gp-cue=length]").innerText());
      assert.ok(Math.abs(projection - rate) < 1e-8 && Math.abs(length - distance) < 1e-8);
      const foot = await board.locator("svg [data-gp-cue=foot]").evaluate(el => {
        const { e, f } = el.transform.baseVal.getItem(0).matrix;
        return [e, f];
      });
      assert.ok(Math.hypot(foot[0] - 21 * x * projection, foot[1] - 21 * y * projection) < .001);
    } else if (selector === ".viterbi-live") {
      const log = p => Math.log(p).toFixed(2).replace("-", "−");
      const expected = ["0", "−∞", log(.01), log(Math.max(.002, .01 * .02)), "–", "없음", "0", "0"];
      assert.deepEqual(await read("tbody td"), expected.map((v, k) => k % 4 <= i ? v : "?"));
      assert.deepEqual(await read("[aria-current=step]"), [String(i % 4)]);
      if (i === 4) assert.deepEqual(await read("[data-trace]"), ["0"]);
    } else if (selector === ".rb-live") {
      const slots = Array(4).fill("빈칸");
      for (let token = 0; token <= i; token++) slots[token % 4] = String(token);
      assert.deepEqual(await read("[data-store] b span:last-child"), slots);
      const time = Array.from({ length: Math.min(4, i + 1) }, (_, k) => Math.max(i - 3, 0) + k);
      assert.deepEqual(await read("[data-read] b"), time.map(String));
      assert.deepEqual(await read("[data-read] span"), time.map(t => (t % 4) + "번"));
    } else {
      const text = (await board.innerText()).replace(/\s/g, "");
      assert.ok(text.includes(["=55칸", "=27칸", "=34칸", "평균41칸"][i]), text);
    }
  }

  // 식 아래에 대입한 수를 그림과 별도로 계산한다. 작은 화면에서도 설명 뒤에 그대로 보여야 한다.
  const g = x => 3 * x + 1;
  const f = x => x * x;
  const after = g(2);
  const factor = 2 * after;
  const windowWidth = 4096;
  const expected = new Map([
    ["math-functions-composition", [
      `3 × 2 + 1 = ${after}`, `${after} × ${after} = ${f(after)}`, `2 → ${after} → ${f(after)}`,
    ]],
    ["math-functions-derivatives-gradients", [
      "(3 + h)² − 9 = 6h + h²", "(6h + h²) ÷ h = 6 + h", "h → 0일 때 6 + h → 6",
      "6 × 0.1 = 0.6", "9 + 0.6 = 9.6", "3 × 0.01 = 0.03",
      `${factor} × 0.03 = ${(factor * 0.03).toFixed(2)}`,
      `(${factor} × 3) × 0.01 = ${(factor * 3 * 0.01).toFixed(2)}`,
    ]],
    ["math-gradients-jacobians", [
      "2x = 2 × 2 = 4", "0.03 ÷ 0.01 = 3", "4 × 0.6 = 2.4, 3 × 0.8 = 2.4",
      "2.4 + 2.4 = 4.8", "4.8 × 0.1 = 0.48", "첫 행 (1, 1), 둘째 행 (3, 2)",
      "Δx = 0.01, Δy = −0.02", "0.03 − 0.04 = −0.01",
    ]],
    ["sparse-windowed-attention-patterns", [
      "한 행에 키 32,768개", `4,096 ÷ 32,768 = 1/${32768 / windowWidth}`,
      `4,095 × 8 = ${((windowWidth - 1) * 8).toLocaleString("en-US")}칸`,
      "10 × 10 = 100칸", "10 × (3 + 1) = 40칸",
    ]],
  ]);
  const seen = new Set();
  for (const [index, example] of examples.entries()) {
    const [slug, , selector, count] = example;
    await page.setViewportSize({ width: 320, height: 568 });
    const { section, board, group, heading } = await open(example);
    for (const [width, height] of sizes) {
      await page.setViewportSize({ width, height });
      await render();
      if (expected.has(slug) && !seen.has(slug)) {
        const lines = await page.locator("#root [data-formula-operation] > [data-formula-calculation]").evaluateAll(items =>
          items.map(p => p.clientHeight && p.scrollWidth - p.clientWidth <= 1 ? p.innerText.trim() : null),
        );
        assert.deepEqual(lines, expected.get(slug), slug + " " + width);
      }
      await heading.evaluate(el => {
        const inset = (document.querySelector("[data-site-header]")?.getBoundingClientRect().bottom ?? 0) + 12;
        window.scrollBy({ top: (el.querySelector("h2") ?? el).getBoundingClientRect().top - inset, behavior: "instant" });
      });
      await render();
      let origin;
      for (let i = 0; i < count; i++) {
        if (i) await group.press("ArrowRight");
        await render();
        const s = await positions(group);
        const label = [slug, width, height, i + 1].join(" ");
        assert.equal(s.selected, i, label);
        assert.ok(s.overflow <= 2 && !s.covered && s.rects.length >= 3, label + " " + JSON.stringify(s));
        origin ??= s.rects.flat();
        assert.equal(s.rects.flat().length, origin.length);
        assert.ok(s.rects.flat().every((n, k) => Math.abs(n - origin[k]) < 2), label);
        assert.ok(s.rects.every(([x, y, right, bottom]) => x >= -1 && y >= -1 && right <= width + 1 && bottom <= height + 1), label);
        await verify(board, selector, i);
      }
      for (let i = 1; i < count; i++) await group.press("ArrowLeft");
      await render();
      assert.equal((await positions(group)).selected, 0);
      await verify(board, selector, 0);
    }
    if (expected.has(slug)) seen.add(slug);
    console.log(slug, sizes.length, "화면", sizes.length * count, "단계");
    if (index < 2) {
      const next = await open(examples[index + 1], section);
      await next.section.locator("h2").first().waitFor();
      await page.waitForFunction(sel => {
        const y = document.querySelector("#root " + sel).closest("section").querySelector("h2").getBoundingClientRect().top;
        return y >= (document.querySelector("[data-site-header]")?.getBoundingClientRect().bottom ?? 0) - 1 && y < innerHeight / 2;
      }, examples[index + 1][2]);
    }
  }
  assert.deepEqual(seen, new Set(expected.keys()));
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
