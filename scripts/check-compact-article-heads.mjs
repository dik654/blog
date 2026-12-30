#!/usr/bin/env node
// node scripts/check-compact-article-heads.mjs ai/tokenizer --base http://127.0.0.1:4173/blog
// --all은 앱 목차 전체를, --file은 한 줄에 한 경로씩 적은 목록을 검사한다.
import assert from "node:assert/strict";
import fs from "node:fs";
import { parseArgs } from "node:util";
import { chromium, webkit } from "playwright";
import { ARTICLE_FLOWS } from "../src/content/book-toc/flow/article-flows.ts";
import { articleHref } from "./lib/route-href.mjs";
import { loadPublicArticleCatalog } from "./lib/public-article-catalog.mjs";
import { createSweepBrowser, launchSweepEngine, SweepCleanupError } from "./lib/sweep-browser.mjs";

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    base: { type: "string", default: "http://127.0.0.1:4173/blog" },
    all: { type: "boolean" }, file: { type: "string" }, out: { type: "string" },
    webkit: { type: "boolean" },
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
  if (values.out) fs.writeFileSync(values.out, JSON.stringify({ samples, failures }) + "\n");
};

async function readLayout(selector) {
  window.scrollTo({ top: 0, behavior: "instant" });
  await document.fonts.ready;
  for (let i = 0; i < 3; i++) await new Promise(requestAnimationFrame);
  const root = document.querySelector("#root");
  const bar = root.querySelector("header")?.getBoundingClientRect().bottom ?? 0;
  const at = root.querySelector("[data-article-head-position]");
  const links = Array.from(at.querySelectorAll("ol li > *"), (item) => item.getBoundingClientRect());
  const nav = at.getBoundingClientRect();
  const stages = Array.from(root.querySelectorAll(selector));
  const boxes = stages.map((stage) => stage.getBoundingClientRect());
  const bottom = Math.max(...boxes.map((box) => box.bottom));
  const overflow = Math.max(0, document.documentElement.scrollWidth - innerWidth);
  const issues = [];
  if (nav.top < bar - 0.5 || nav.bottom > innerHeight + 0.5 || !nav.width || !nav.height) issues.push("위치 띠 잘림");
  if (!at.querySelector("ol [aria-current=page]") || !at.querySelector("[data-article-head-strip] [aria-current=step]")) issues.push("현재 위치 누락");
  if (links.some((link, index) => index && link.left < links[index - 1].right - 0.5)) issues.push("위치 링크 겹침");
  if (!stages.some((stage) => getComputedStyle(stage).visibility === "visible")) issues.push("보이는 장면 없음");
  if (!boxes.length || boxes.some((box) => !box.width || !box.height || box.left < -0.5 || box.right > innerWidth + 0.5 || box.top < nav.bottom - 0.5 || box.bottom > innerHeight + 0.5)) issues.push("장면 잘림");
  const article = root.querySelector("[data-article-big-picture]");
  if (article && matchMedia("(width < 40rem)").matches && CSS.supports("grid-template-rows:subgrid")) {
    const player = article.querySelector("[data-article-player]");
    const counter = player?.querySelector("[data-scene-count]")?.getBoundingClientRect();
    const progress = player?.querySelector("[data-article-progress]")?.getBoundingClientRect();
    const controls = Array.from(player?.querySelectorAll("[data-viz-mobile-controls] button") ?? [], (node) => node.getBoundingClientRect());
    const titles = Array.from(player?.querySelectorAll("[data-article-scene] [data-se-text=title]") ?? [], (node) => node.getBoundingClientRect());
    if (controls.length !== 3 || !progress?.width || !counter?.width || titles.length !== stages.length) {
      issues.push("장면 조작부 또는 제목 누락");
    } else {
      const last = controls.at(-1);
      const top = Math.min(...boxes.map((box) => box.top));
      if (controls.some((b, i) => b.width < 44 || b.height < 44 || b.top < bottom - 0.5 || b.left < (controls[i - 1] ?? progress).right - 0.5)
          || last.right > innerWidth + 0.5 || titles.some((b) => b.top < last.bottom - 0.5)) issues.push("조작부 잘림 또는 겹침");
      if (counter.left < 0 || counter.right > controls[0].left || counter.top < bottom || counter.bottom > last.bottom) {
        issues.push("장면 번호 잘림 또는 겹침");
      }
      // 아래로 스크롤해 버튼의 아랫변을 맞춰도 그림의 첫 줄이 고정 메뉴 아래에 남아야 한다.
      if (top - Math.max(0, last.bottom - innerHeight) < bar - 0.5) issues.push("장면 전환 시 그림 상단 가림");
    }
  }
  if (overflow > 1) issues.push("가로 넘침");
  return { width: innerWidth, height: innerHeight, navBottom: nav.bottom, bottom, overflow, scenes: boxes.length, issues };
}

try {
  let count = 0;
  for (const route of routes) {
    const [category, slug] = route.split("/");
    const article = ARTICLE_FLOWS[category]?.[slug];
    const selector = "#root " + (article ? "[data-article-big-picture]" : "[data-book-position-flow]") +
      ' figure[data-viz="short-explainer"] svg[role="img"]';
    try {
      await browser.withPage(route, { viewport: sizes[0], reducedMotion: "reduce" }, async (page) => {
        await page.goto(base + articleHref(route) + "/", { waitUntil: "domcontentloaded" });
        await page.waitForSelector(selector + ":visible");
        // 일부 글은 본문 앞에 크기가 0인 보조 section을 둔다. 실제로 보이는 절을 기다린다.
        await page.waitForSelector("#root [data-article-content] section:visible");
        for (const viewport of sizes) {
          await page.setViewportSize(viewport);
          const result = await page.evaluate(readLayout, selector);
          if (article && result.scenes !== article.scenes.length) result.issues.push("장면 수 불일치");
          const sample = { route, scope: article ? "article" : "chapter", ...result };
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
