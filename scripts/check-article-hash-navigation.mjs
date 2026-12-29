#!/usr/bin/env node
// Run against generated static routes, including the no-script fallback HTML.
// node scripts/check-article-hash-navigation.mjs --base http://127.0.0.1:4173/blog
import assert from "node:assert/strict";
import { chromium } from "playwright";

const args = process.argv.slice(2);
const baseIndex = args.indexOf("--base");
const base = (baseIndex < 0 ? "http://127.0.0.1:4173/blog" : args[baseIndex + 1]).replace(/\/$/, "");
const cases = [
  ["ai/laya-system1-decision-model", "candidate-probability"],
  ["ai/embedding-model-fine-tuning", "evaluation-split"],
  ["gpu/hw-power-cooling", "power-limit-experiment"],
  ["ai/multi-agent-implementation", "film-inspection"],
];

async function checkPosition(page, id) {
  await page.waitForFunction((targetId) => {
    const target = document.querySelector(`#root #${CSS.escape(targetId)}`);
    if (!target || target.getClientRects().length === 0) return false;
    const top = target.getBoundingClientRect().top;
    const margin = Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
    const headerBottom = document.querySelector("#root header")?.getBoundingClientRect().bottom || 0;
    return top >= headerBottom + 1 && top <= Math.max(120, margin + 4);
  }, id, { timeout: 15_000 });
  // A later font or layout update must not move the linked paragraph away again.
  await page.waitForTimeout(500);
  const { top, headerBottom } = await page.locator(`#root #${id}`).evaluate((element) => ({
    top: element.getBoundingClientRect().top,
    headerBottom: document.querySelector("#root header")?.getBoundingClientRect().bottom || 0,
  }));
  assert.ok(top >= headerBottom + 1 && top <= 120, `${id}: paragraph moved to ${top}px`);
}

const browser = await chromium.launch({ headless: true });
try {
  for (const width of [390, 1440]) {
    const context = await browser.newContext({ viewport: { width, height: 1000 }, reducedMotion: "reduce" });
    const page = await context.newPage();
    page.setDefaultNavigationTimeout(90_000);
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    try {
      // Keep the article chunk late enough to expose the old 500ms retry race.
      await page.route("**/assets/laya-system1-decision-model-*.js", async (route) => {
        await new Promise((resolve) => setTimeout(resolve, 900));
        await route.continue();
      });
      for (const [article, id] of cases) {
        const response = await page.goto(`${base}/cs/${article}/#${id}`, { waitUntil: "networkidle" });
        assert.equal(response?.status(), 200);
        if (article === cases[0][0]) {
          assert.equal(await page.locator(`#noscript-article #${id}`).count(), 1, "serve generated HTML, not the SPA preview fallback");
        }
        await checkPosition(page, id);
        console.log(`ok ${width}px cold link ${article}#${id}`);
      }
      // A hash-only navigation must also move to the live paragraph.
      await page.goto(`${base}/cs/ai/embedding-model-fine-tuning/#negative-mining`, { waitUntil: "networkidle" });
      await checkPosition(page, "negative-mining");
      await page.evaluate(() => { window.location.hash = "evaluation-split"; });
      await checkPosition(page, "evaluation-split");
      // 정적 본문이 앱으로 바뀐 직후 브라우저가 문서 좌표를 유지한 채
      // 스크롤만 뒤늦게 보정했던 상황을 재현한다.
      const shifted = await page.evaluate((targetId) => {
        window.scrollBy({ top: 446, behavior: "instant" });
        return document.querySelector(`#root #${CSS.escape(targetId)}`).getBoundingClientRect().top;
      }, "evaluation-split");
      assert.ok(shifted < 0, "the heading must first move above the viewport");
      await checkPosition(page, "evaluation-split");
      // A malformed fragment must not crash rendering.
      await page.evaluate(() => { window.location.hash = "%E0%A4%A"; });
      await page.waitForTimeout(300);
      assert.deepEqual(errors, []);
      console.log(`ok ${width}px hash change and malformed fragment`);
    } finally {
      await context.close();
    }
  }
} finally {
  await browser.close();
}
