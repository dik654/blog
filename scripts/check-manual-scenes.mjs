#!/usr/bin/env node
// node scripts/check-manual-scenes.mjs --base http://127.0.0.1:4173/blog --out scenes.json
// OS에서 동작을 줄여도 버튼과 화살표로 이전 장면을 읽을 수 있어야 한다.
import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import { parseArgs } from "node:util";
import { chromium, webkit } from "playwright";
import { articleHref } from "./lib/route-href.mjs";
import { createSweepBrowser, launchSweepEngine, SweepCleanupError } from "./lib/sweep-browser.mjs";

const { values } = parseArgs({ options: {
  base: { type: "string", default: "http://127.0.0.1:4173/blog" },
  engine: { type: "string", default: "both" },
  out: { type: "string" },
} });
const base = values.base.replace(/\/$/, "");
const { origin, hostname, protocol } = new URL(base);
assert(protocol === "http:" && ["127.0.0.1", "localhost", "[::1]"].includes(hostname), "로컬 미리보기가 필요하다.");
const engines = [chromium, webkit].filter((engine) => ["both", engine.name()].includes(values.engine));
assert(engines.length, "--engine both, chromium, webkit 중 하나를 쓴다.");

const cases = [
  ["ai/sentence-embeddings", "overview"],
  ["ai/contrastive-learning", "pair-contract"],
  ["ai/pruning", "overview"],
  ["ai/quantization", "affine-map"],
  ["ai/quantization-formats-and-granularity", "granularity"],
  ["ai/rag-pipeline", "overview"],
  ["ai/video-convolution-architectures", "slowfast"],
];

async function check(page, { route, section, errors }) {
  page.setDefaultTimeout(8000);
  page.on("pageerror", (err) => errors.push(err.message));
  await page.route("**/*", (r) => new URL(r.request().url()).origin === origin && r.request().method() === "GET" ? r.continue() : r.abort());
  await page.goto(base + articleHref(route) + "/", { waitUntil: "domcontentloaded" });
  const controls = page.locator("#root [data-article-content] section#" + section + " [data-viz-controls]:has([data-viz-mobile-controls])").first();
  const steps = controls.locator("button[data-viz-step]");
  const tabs = controls.locator("[data-viz-desktop-controls] button[aria-pressed]");
  const play = controls.locator("button:not([data-viz-step]):not([aria-pressed])");
  const group = controls.locator("xpath=ancestor::*[@tabindex='0'][1]");
  await controls.waitFor();
  await controls.scrollIntoViewIfNeeded();
  await page.evaluate(() => document.fonts.ready);
  assert(await tabs.count() >= 3);
  assert.equal(await play.count(), 2);
  const arrows = await steps.first().isVisible();
  const read = async (index, reduced = true) => {
    await controls.locator("button:not([data-viz-step]):not([aria-pressed]):" + (reduced ? "disabled" : "enabled")).first().waitFor({ state: "attached" });
    await page.evaluate(async () => {
      for (let i = 0; i < 3; i++) await new Promise(requestAnimationFrame);
    });
    assert(await play.evaluateAll((nodes, disabled) => nodes.every((button) => button.disabled === disabled), reduced));
    const state = await tabs.evaluateAll((nodes) => nodes.map((node) => node.getAttribute("aria-pressed")));
    assert.deepEqual(state, state.map((_, i) => String(i === index)));
    const label = await controls.locator("[aria-live]").textContent();
    assert.ok(label.startsWith(state.length + "개 장면 중 " + (index + 1) + "번, "), label);
    assert.equal(await steps.first().isDisabled(), index === 0);
    assert.equal(await steps.last().isDisabled(), index === state.length - 1);
    return label;
  };
  const start = await read(0);
  await (arrows ? steps.last() : tabs.nth(1)).click();
  const selected = await read(1);
  assert.notEqual(selected, start);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  assert.equal(await read(1, false), selected);
  await page.emulateMedia({ reducedMotion: "reduce" });
  assert.equal(await read(1), selected);
  await group.press("ArrowLeft");
  assert.equal(await read(0), start);
  await group.press("ArrowRight");
  assert.equal(await read(1), selected);
  await (arrows ? steps.first() : tabs.first()).click();
  assert.equal(await read(0), start);
}

const results = [];
for (const engine of engines) {
  const browser = createSweepBrowser(() => launchSweepEngine(engine), undefined, { measureMs: 45_000 });
  try {
    for (const [route, section] of cases) {
      for (const width of [390, 1440]) {
        const run = { engine: engine.name(), route, section, width, errors: [] };
        results.push(run);
        try {
          await browser.withPage(route, {
            viewport: { width, height: 850 }, reducedMotion: "reduce", serviceWorkers: "block",
          }, (page) => check(page, run));
        } catch (err) {
          if (err instanceof SweepCleanupError) throw err;
          run.errors.push(err.message);
        }
        if (run.errors.length) console.error(run);
        if (values.out) writeFileSync(values.out, JSON.stringify(results, null, 2) + "\n");
      }
    }
  } finally {
    await browser.close();
  }
}
console.log("동작 줄이기와 수동 장면 이동", results.length, "건 중 실패", results.filter((item) => item.errors.length).length);
if (results.some((item) => item.errors.length)) process.exitCode = 1;
