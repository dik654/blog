#!/usr/bin/env node
// node scripts/check-article-formula-widths.mjs ai/model-vram-budgeting --base http://127.0.0.1:4173/blog
// 새로 만든 정적 사이트에서 큰 식과 그 아래 연산을 모두 잰다. --file에는 한 줄에 글 경로 하나를 쓴다.
import assert from "node:assert/strict";
import fs from "node:fs";
import { parseArgs } from "node:util";
import { chromium, webkit } from "playwright";
import { articleHref } from "./lib/route-href.mjs";
import { createSweepBrowser, launchSweepEngine, SweepCleanupError } from "./lib/sweep-browser.mjs";

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    base: { type: "string", default: "http://127.0.0.1:4173/blog" },
    engine: { type: "string", default: "both" },
    file: { type: "string" },
    out: { type: "string" },
  },
});
const base = values.base.replace(/\/$/, "");
const site = new URL(base);
assert.ok(site.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(site.hostname), "로컬 주소를 지정한다.");
const fromFile = values.file ? fs.readFileSync(values.file, "utf8").trim().split(/\s+/) : [];
const routes = [...new Set([...positionals, ...fromFile])];
assert.ok(routes.length && routes.every((r) => /^[a-z0-9-]+\/[a-z0-9-]+$/.test(r)), "분류/글 경로가 필요하다.");
const engines = [chromium, webkit].filter((e) => values.engine === "both" || values.engine === e.name());
assert.ok(engines.length, "--engine both, chromium, webkit 중 하나를 쓴다.");
// 640px에서 카드 안쪽 여백이 바뀌고 1024px에서 연산이 두 열로 나뉜다.
const widths = [320, 330, 360, 375, 390, 414, 430, 600, 639, 640, 672, 768, 992, 1023, 1024, 1180, 1440];
const selector = "#root [data-article-content] [data-formula-explained] [data-formula-annotation-mode]";
const runs = [];

async function check(page, run) {
  page.setDefaultTimeout(20_000);
  page.on("pageerror", (error) => run.errors.push(error.message.slice(0, 250)));
  await page.route("**/*", (r) => new URL(r.request().url()).origin === site.origin && r.request().method() === "GET"
    ? r.continue() : r.abort());
  const response = await page.goto(base + articleHref(run.route) + "/", { waitUntil: "domcontentloaded" });
  assert.ok(response?.ok(), "HTTP " + response?.status());
  await page.locator("#root [data-article-content] section h2").first().waitFor();
  await page.locator(selector).first().waitFor({ state: "attached" });

  // 닫힌 보충 설명 안의 식은 폭이 0으로 보일 수 있다. 독자가 여는 순서대로 바깥 상자부터 펼친다.
  const closed = page.locator("#root [data-article-content] details:not([open])")
    .filter({ has: page.locator("[data-formula-annotation-mode]") });
  const detailCount = await closed.count();
  for (let i = 0; i < detailCount; i++) {
    await closed.first().locator(":scope > summary").click();
  }
  assert.equal(await closed.count(), 0, "접힌 수식이 남았다.");
  run.opened = detailCount;
  run.formulas = await page.locator(selector).count();
  run.operations = await page.locator(selector + " [data-formula-operation]").count();
  assert.ok(run.formulas && run.operations, "큰 수식과 연산 카드가 있는 글만 검사한다.");
  for (const width of widths) {
    await page.setViewportSize({ width, height: 850 });
    const result = await page.evaluate(async (sel) => {
      await new Promise(requestAnimationFrame);
      await document.fonts.ready;
      await new Promise(requestAnimationFrame);
      const failures = [];
      let formulas = 0, operations = 0;
      const over = (el) => el.scrollWidth - el.clientWidth;
      const pageOverflow = document.documentElement.scrollWidth - innerWidth;
      if (pageOverflow > 1) failures.push({ part: "page", overflow: pageOverflow });
      for (const [index, box] of Array.from(document.querySelectorAll(sel)).entries()) {
        const section = box.closest("section[id]")?.id;
        function examine(parent, part) {
          const visible = Array.from(parent.querySelectorAll("[data-math-display]"))
            .filter((el) => el.clientWidth && (part !== "formula" || !el.closest("[data-formula-operations]")));
          const [math] = visible;
          if (visible.length !== 1 || !math?.querySelector(".katex-html") || math.querySelector(".katex-error")) {
            failures.push({ section, index, part, visible: visible.length, error: "render" });
            return;
          }
          if (part !== "formula") {
            // 폭을 줄이면서 식이나 아래 중괄호를 숨기거나 서로 겹치게 한 경우도 잡는다.
            const stack = math.querySelector(".katex-html > .base > .munder > .vlist-t > .vlist-r > .vlist");
            const brace = stack?.querySelector(":scope > .svg-align > .stretchy")?.getBoundingClientRect();
            const body = stack?.querySelector(":scope > span:last-child > .mord")?.getBoundingClientRect();
            const source = math.querySelector(".katex-mathml math annotation")?.textContent;
            if (!source || !brace?.height || !brace.width || !body?.height || !body.width) {
              failures.push({ section, index, part, error: "missing-operation" });
            } else if (getComputedStyle(stack).display === "flex" && brace.top < body.bottom - 1) {
              failures.push({ section, index, part, error: "overlap", overlap: body.bottom - brace.top });
            }
          }
          // KaTeX의 위첨자·분수·행렬은 가로 폭이 맞아도 세로로 잘릴 수 있다.
          // 글자와 중괄호가 실제로 그려지는 범위를 안쪽 스크롤 상자와 비교한다.
          const frame = math.querySelector(".katex-display").getBoundingClientRect();
          const ink = Array.from(math.querySelectorAll(".katex-html :is(.mord,.mop,.vlist .stretchy,.mrel,.mover,.mtable,.sqrt,.munder,.symbol)"))
            .map(el => el.getBoundingClientRect()).filter(r => r.height && r.width);
          const top = Math.max(0, ...ink.map(r => frame.top - r.top));
          const bottom = Math.max(0, ...ink.map(r => r.bottom - frame.bottom));
          if (top > 1 || bottom > 1) failures.push({ section, index, part, error: "vertical-clip", top, bottom });
          const example = parent.querySelector(":scope > [data-formula-calculation]");
          if (example) {
            const r = example.getBoundingClientRect();
            const explanation = example.previousElementSibling.getBoundingClientRect();
            if (!example.textContent.trim() || r.height <= 0 || over(example) > 1 || r.top < explanation.bottom - 1) {
              failures.push({ section, index, part, error: "calculation" });
            }
          }
          const overflow = Math.max(...[parent, math, ...math.querySelectorAll(".katex-display, .katex, .katex-html")].map(over));
          if (overflow > 1) failures.push({ section, index, part, overflow, available: math.clientWidth });
        }
        examine(box, "formula");
        formulas++;
        for (const [i, card] of Array.from(box.querySelectorAll("[data-formula-operation]")).entries()) {
          examine(card, "operation-" + (i + 1));
          operations++;
        }
      }
      return { formulas, operations, failures };
    }, selector);
    assert.equal(result.formulas, run.formulas, "화면 폭을 바꾼 뒤 큰 식 개수가 달라졌다.");
    assert.equal(result.operations, run.operations, "화면 폭을 바꾼 뒤 연산 개수가 달라졌다.");
    run.samples += result.formulas + result.operations;
    run.failures.push(...result.failures.map((entry) => ({ width, ...entry })));
  }
}

for (const engine of engines) {
  const browser = createSweepBrowser(() => launchSweepEngine(engine), undefined, { measureMs: 180_000 });
  try {
    for (const route of routes) {
      const run = { route, engine: engine.name(), samples: 0, failures: [], errors: [] };
      runs.push(run);
      try {
        await browser.withPage(route, {
          viewport: { width: widths[0], height: 850 }, reducedMotion: "reduce", serviceWorkers: "block",
        }, (page) => check(page, run));
      } catch (error) {
        run.errors.push(String(error.message).slice(0, 360));
        if (error instanceof SweepCleanupError) throw error;
      }
      if (values.out) fs.writeFileSync(values.out, JSON.stringify({ widths, runs }) + "\n");
      console.log(run.engine, route, run.samples, run.failures.length || run.errors.length
        ? JSON.stringify([...run.errors, ...run.failures.slice(0, 3)]) : "ok");
    }
  } finally {
    await browser.close();
  }
}
if (runs.some((r) => r.failures.length || r.errors.length)) process.exitCode = 1;
