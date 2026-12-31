#!/usr/bin/env node
// node scripts/check-compact-article-heads.mjs ai/tokenizer --base http://127.0.0.1:4173/blog
// --asset은 확인할 배포본의 진입 스크립트 경로다. 생략하면 실제 화면의 파일명만 기록한다.
// --all은 앱 목차 전체를, --file은 한 줄에 한 경로씩 적은 목록을 검사한다.
import assert from "node:assert/strict";
import fs from "node:fs";
import { parseArgs } from "node:util";
import { chromium, webkit } from "playwright";
import { ARTICLE_FLOWS } from "../src/content/book-toc/flow/article-flows.ts";
import { readLayout } from "./lib/compact-article-head-dom.mjs";
import { articleHref } from "./lib/route-href.mjs";
import { loadPublicArticleCatalog } from "./lib/public-article-catalog.mjs";
import { createSweepBrowser, launchSweepEngine, SweepCleanupError } from "./lib/sweep-browser.mjs";

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    base: { type: "string", default: "http://127.0.0.1:4173/blog" },
    all: { type: "boolean" }, file: { type: "string" }, out: { type: "string" },
    webkit: { type: "boolean" }, asset: { type: "string" },
    sizes: { type: "string", default: "320x568,320x700,360x640,360x740,375x667,390x800,430x932,568x768,768x1024,1440x900" },
  },
});
const base = values.base.replace(/\/$/, "");
const sizes = values.sizes.split(",").map((pair) => {
  assert.match(pair, /^\d{3,4}x\d{3,4}$/);
  const [width, height] = pair.split("x").map(Number);
  return { width, height };
});
const routes = new Set(positionals);
if (values.all) for (const { route } of await loadPublicArticleCatalog()) routes.add(route);
if (values.file) {
  for (const name of fs.readFileSync(values.file, "utf8").split(/\s+/).filter(Boolean)) routes.add(name);
}
assert.ok(routes.size, "경로나 --all, --file 중 하나를 지정한다.");
const browser = createSweepBrowser(() => launchSweepEngine(values.webkit ? webkit : chromium), undefined, { measureMs: 150_000 });
const samples = [];
const failures = [];
const save = () => {
  if (values.out) fs.writeFileSync(values.out, JSON.stringify({ engine: values.webkit ? "WebKit" : "Chromium", samples, failures }) + "\n");
};

try {
  let count = 0;
  for (const route of routes) {
    const [category, slug] = route.split("/");
    const article = ARTICLE_FLOWS[category]?.[slug];
    const selector = "#root " + (article ? "[data-article-big-picture]" : "[data-book-position-flow]") +
      ' figure[data-viz="short-explainer"] svg[role="img"]';
    try {
      await browser.withPage(route, { viewport: sizes[0], reducedMotion: "reduce", serviceWorkers: "block" }, async (page) => {
        const href = base + articleHref(route);
        const response = await page.goto(href + "/", { waitUntil: "domcontentloaded" });
        assert.equal(response?.status(), 200, "글을 정상적으로 불러오지 못했다.");
        assert.equal(response.url().replace(/\/$/, ""), href, "응답 주소가 요청한 글과 다르다.");
        await page.waitForSelector(selector + ":visible");
        // 일부 글은 본문 앞에 크기가 0인 보조 section을 둔다. 실제로 보이는 절을 기다린다.
        await page.waitForSelector("#root [data-article-content] section:visible");
        for (const viewport of sizes) {
          await page.setViewportSize(viewport);
          const result = await page.evaluate(readLayout, { selector, href, route, asset: values.asset });
          if (article && result.scenes !== article.scenes.length) result.issues.push("장면 수 불일치");
          const sample = { route, status: response.status(), scope: article ? "article" : "chapter", ...result };
          samples.push(sample);
          if (result.issues.length) failures.push(sample);
        }
      });
    } catch (error) {
      failures.push({ route, error: String(error).slice(0, 280) });
      if (error instanceof SweepCleanupError) throw error;
    }
    count++;
    if (count % 10 === 0) {
      console.log(count + "/" + routes.size + "편 확인, 실패 " + failures.length + "건");
      save();
    }
  }
} finally {
  save();
  await browser.close();
}
console.log((values.webkit ? "WebKit" : "Chromium") + " " + routes.size + "편 " + samples.length + "개 화면, 실패 " + failures.length + "건");
for (const item of failures.slice(0, 15)) console.error(JSON.stringify(item));
if (failures.length || samples.length !== routes.size * sizes.length) process.exitCode = 1;
