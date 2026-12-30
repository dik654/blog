#!/usr/bin/env node
// node scripts/check-article-return.mjs --base http://127.0.0.1:4173/blog [--out report.json]
// 두 글을 연속으로 읽은 뒤 앞 글 끝의 요약과 다음 글 링크가 모두 보이는지 확인한다.
import assert from "node:assert/strict";
import fs from "node:fs";
import { parseArgs } from "node:util";
import { chromium, webkit } from "playwright";

const { values } = parseArgs({ options: {
  base: { type: "string", default: "http://127.0.0.1:4173/blog" },
  engine: { type: "string", default: "both" },
  out: { type: "string" },
} });
const base = values.base.replace(/\/$/, "");
const address = new URL(base);
assert.ok(address.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(address.hostname), "로컬 미리보기가 필요하다.");
const engines = [chromium, webkit].filter((b) => values.engine === "both" || values.engine === b.name());
assert.ok(engines.length, "--engine both, chromium, webkit 중 하나를 쓴다.");
const results = [];

async function check(page, run) {
  const map = page.locator("#root [data-article-content] #return-map");
  const picture = page.locator("#root [data-article-head] [data-article-big-picture] svg[role=img]:visible").first();
  const open = map.locator('a[href*="/kohaku-provider-validation"]').first();
  const back = map.locator('a[href*="/kohaku-provider#return-map"]').first();
  const response = await page.goto(base + "/cs/blockchain/kohaku-provider/", { waitUntil: "domcontentloaded" });
  assert.ok(response?.ok(), "첫 글을 불러올 수 없다.");
  await picture.waitFor();
  await open.click();
  await page.waitForURL((url) => url.pathname.includes("/kohaku-provider-validation"));
  await back.waitFor();
  await picture.waitFor();

  // 처음 열 때와 달리 돌아올 때는 이미 받은 본문이 글 머리의 큰 그림보다 먼저 나타날 수 있다.
  await page.keyboard.press("End");
  await back.click();
  await page.waitForURL((url) => url.pathname.replace(/\/$/, "").endsWith("/kohaku-provider") && url.hash === "#return-map");
  await open.waitFor();
  await picture.waitFor();
  await page.evaluate(() => document.fonts.ready);

  let previous;
  let stable = 0;
  for (let i = 0; i < 180; i++) {
    const point = await map.evaluate(async (node) => {
      await new Promise(requestAnimationFrame);
      const rect = node.getBoundingClientRect();
      const banner = document.querySelector("#root header").getBoundingClientRect();
      const expected = Math.max(banner.bottom + 16, Number.parseFloat(getComputedStyle(node).scrollMarginTop) || 0);
      const links = [...node.querySelectorAll("a")].map((link) => {
        const r = link.getBoundingClientRect();
        return link.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2));
      });
      return { top: rect.top, bottom: rect.bottom, expected, links, scroll: window.scrollY };
    });
    stable = previous?.top === point.top && previous?.bottom === point.bottom && previous?.scroll === point.scroll ? stable + 1 : 0;
    previous = point;
    if (stable >= 8) break;
  }
  run.position = previous;
  assert.ok(stable >= 8, "글 머리가 나타난 뒤에도 요약 위치가 계속 움직인다.");
  assert.ok(Math.abs(previous.top - previous.expected) <= 2, "앞 글 요약이 원래 위치에서 밀렸다.");
  assert.ok(previous.bottom <= run.height + 1, "요약 아래의 링크가 화면 밖에 있다.");
  assert.ok(previous.links.length >= 2 && previous.links.every(Boolean), "요약의 이동 링크가 다른 요소에 가렸다.");
}

for (const engine of engines) {
  const browser = await engine.launch();
  try {
    for (const [width, height] of [[320, 568], [360, 640], [390, 844], [1440, 900]]) {
      const context = await browser.newContext({ viewport: { width, height }, reducedMotion: "reduce" });
      const run = { engine: engine.name(), width, height, failures: [] };
      results.push(run);
      try {
        await context.route("**/*", (route) => {
          const request = route.request();
          return new URL(request.url()).origin === address.origin && request.method() === "GET" ? route.continue() : route.abort();
        });
        const page = await context.newPage();
        page.setDefaultTimeout(20_000);
        page.on("pageerror", (error) => run.failures.push(error.message.slice(0, 200)));
        await check(page, run);
      } catch (error) {
        run.failures.push(String(error.message).slice(0, 300));
      } finally {
        await context.close();
      }
      if (values.out) fs.writeFileSync(values.out, JSON.stringify(results, null, 2) + "\n");
      console.log(run.engine, width, run.position?.top, run.position?.bottom, run.failures.join(", ") || "ok");
    }
  } finally {
    await browser.close();
  }
}
if (results.some((r) => r.failures.length)) process.exitCode = 1;
