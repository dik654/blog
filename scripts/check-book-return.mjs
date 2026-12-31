#!/usr/bin/env node
// node scripts/check-book-return.mjs --base http://127.0.0.1:4291/blog [--out report.json] [--webkit]
import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import { chromium, webkit } from "playwright";
import { articleHref } from "./lib/route-href.mjs";
import { createSweepBrowser, launchSweepEngine, SweepCleanupError } from "./lib/sweep-browser.mjs";

// book-toc/ai.ts 1권 26장의 본문·더 읽기·사례. flow/ai.ts 장면 순번은 해당 링크가 있는 칸에서 구한다.
const chapter = "image-model-adaptation";
const root = '#root main [data-book-chapter="' + chapter + '"]';
const flow = '[data-flow-figure="chapter:' + chapter + '"]';
const vram = "multi-component-finetuning-vram";

function inspect({ root, flow, selector }) {
  const chapter = document.querySelector(root);
  const figure = chapter.querySelector(flow);
  const item = chapter.querySelector(selector);
  const visible = el => el && !el.closest("[inert], [aria-hidden=true], details:not([open])") && el.getClientRects().length && getComputedStyle(el).visibility === "visible";
  const box = visible(item) ? item.getBoundingClientRect() : null;
  const header = document.querySelector("#root [data-site-header], #root header")?.getBoundingClientRect().bottom ?? 0;
  const active = document.activeElement;
  return {
    open: [...document.querySelectorAll("#root main [data-book-chapter] > button[aria-expanded=true]")].map(b => b.parentElement.dataset.bookChapter),
    folds: [...chapter.querySelectorAll("details[open] a[data-book-section]")].map(a => a.dataset.bookSection).filter((s, i, a) => a.indexOf(s) === i),
    scene: figure?.querySelector("[data-scene-ref]")?.dataset.sceneRef,
    drawing: [...figure?.querySelectorAll("svg[role=img]") ?? []].filter(visible).map(n => n.getAttribute("aria-label")),
    current: [...chapter.querySelectorAll('a[data-book-section][aria-current="location"]')].filter(visible).map(a => a.getAttribute("href")),
    branches: [...figure?.querySelectorAll("a[data-flow-branch]") ?? []].filter(visible).map(a => a.getAttribute("href")),
    links: [...figure?.querySelectorAll("a[data-flow-target]") ?? []].filter(visible).map(a => a.getAttribute("href")),
    top: box?.top ?? null,
    inView: !!box && box.top >= header - 1 && box.bottom <= innerHeight + 1 && box.left >= -1 && box.right <= innerWidth + 1 &&
      item.contains(document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2)),
    focused: item === active,
    focus: active.dataset.bookSection ?? (active.hasAttribute("data-flow-target") ? "scene" : active.tagName),
  };
}

async function check(page, run, base) {
  const url = new URL(base);
  const toc = base + articleHref("ai?vol=theory&ch=" + chapter);
  // 정적 서버는 목차 디렉터리에 /를 붙인다. 권과 장, 해시까지 같은 주소만 허용한다.
  const directory = new URL(toc);
  directory.pathname = directory.pathname.replace(/\/?$/, "/");
  const href = slug => url.pathname.replace(/\/$/, "") + articleHref("ai/" + slug);
  const link = (kind, slug) => {
    const key = kind === "scene" ? flow + " a[data-flow-target]"
      : kind === "branch" ? flow + " a[data-flow-branch]"
        : 'a[data-book-section="' + kind + '"]';
    return key + '[href="' + href(slug) + '"]';
  };
  page.setDefaultTimeout(10_000);
  page.on("pageerror", error => run.errors.push(error.message.slice(0, 200)));
  await page.route("**/*", r => r.request().url().startsWith(base + "/") && r.request().method() === "GET" ? r.continue() : r.abort());
  const ch = page.locator(root);
  const fig = ch.locator(flow);
  const ready = async () => {
    await page.waitForURL(actual => actual.href === toc || actual.href === directory.href);
    await ch.locator(":scope > button").waitFor();
    await page.evaluate(async () => { await document.fonts.ready; await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); });
  };
  const article = slug => page.locator('#root [data-article-head="ai/' + slug + '"] [data-article-big-picture]').waitFor();
  async function open(kind, slug, target, folds = []) {
    const selector = link(kind, slug);
    const dest = ch.locator(selector);
    assert.equal(await dest.count(), 1, kind + " 링크가 하나여야 한다.");
    const index = await ch.locator(link("scene", target)).evaluate(a => [...a.parentElement.parentElement.children].indexOf(a.parentElement));
    const shortId = await fig.locator("figure[data-short-id]").getAttribute("data-short-id");
    const ref = `S-${shortId}-${index + 1}`;
    const mobile = fig.locator("[data-viz-mobile-controls]:visible");
    if (await mobile.count()) {
      const current = await fig.locator("[data-flow-targets]").evaluate(el => [...el.children].findIndex(n => !n.inert));
      const step = mobile.getByRole("button", { name: index > current ? "다음 장면" : "이전 장면" });
      for (let i = 0; i < Math.abs(index - current); i++) await step.click();
    } else await fig.locator("[data-viz-desktop-controls] button[aria-pressed]").nth(index).click();
    for (const level of ["more", "case"]) {
      const fold = ch.locator('details:has(a[data-book-section="' + level + '"])');
      if (await fold.evaluate(d => d.open) !== folds.includes(level)) await fold.locator("summary").click();
    }
    if (kind === "branch") {
      const toggle = fig.locator('[data-flow-targets] > :not([inert]) details:not([open]) > summary');
      if (await toggle.count()) {
        await toggle.press("Space");
        assert.equal(await dest.isVisible(), true, "스페이스바로 곁가지를 열어야 한다.");
        const expanded = fig.locator('[data-flow-targets] > :not([inert]) details[open] > summary');
        await expanded.press("Enter");
        assert.equal(await dest.isVisible(), false, "Enter로 목록을 닫아야 한다.");
        await toggle.press("Enter");
      }
      assert.equal(await dest.isVisible(), true, "이 장면의 곁가지 링크가 보여야 한다.");
    }
    await dest.evaluate(el => el.scrollIntoView({ block: "center", behavior: "instant" }));
    await ready();
    const before = await page.evaluate(inspect, { root, flow, selector });
    assert.equal(before.scene, ref);
    assert.deepEqual(before.links, [href(target)]);
    assert.deepEqual(before.folds, folds);
    assert(before.inView && before.drawing.length === 1, "출발 링크 또는 그림이 보이지 않는다.");
    await dest.click();
    await article(slug);
    return { kind, slug, selector, before };
  }
  async function back({ kind, slug, selector, before }) {
    await page.goBack();
    await ready();
    // 복귀 후에는 테스트가 스크롤하거나 초점을 옮기지 않는다. 뒤늦게 원래 위치를 덮는 경우도 잡는다.
    const first = await page.evaluate(inspect, { root, flow, selector });
    await page.waitForTimeout(500);
    const settled = await page.evaluate(inspect, { root, flow, selector });
    const errors = [];
    for (const state of [first, settled]) {
      for (const k of ["scene", "drawing", "links", "branches", "folds", "open", "current"]) if (JSON.stringify(state[k]) !== JSON.stringify(before[k])) errors.push(k);
      if (!state.focused) errors.push("focus");
      if (!state.inView || Math.abs(state.top - before.top) > 2) errors.push("position");
    }
    if (errors.length) run.errors.push(kind + " " + [...new Set(errors)].join(","));
    run.checks.push({ kind, slug, before, first, settled });
  }

  await page.goto(toc, { waitUntil: "domcontentloaded" });
  await ready();
  const first = await open("scene", vram, vram);
  // 같은 주소의 두 방문을 만든다. 이번에는 같은 글을 가리키는 본문 목록을 누른다.
  await page.locator("#root [data-article-head-position] a").first().click();
  await ready();
  // 글에서 장 번호를 눌렀을 때도 방금 읽은 칸에서 멈춰야 한다.
  const arrived = await page.evaluate(inspect, { root, flow, selector: first.selector });
  if (arrived.scene !== first.before.scene || arrived.links[0] !== href(vram) ||
      arrived.current.length !== 1 || arrived.current[0] !== href(vram)) {
    run.errors.push("목차에서 읽던 글이 선택되지 않았다");
  }
  // 이웃 27장의 열림 상태도 바꾼다. 새 방문의 상태가 첫 방문까지 덮어쓰는 경우를 잡는다.
  await page.locator('#root main [data-book-chapter="vision"] > button').click();
  await back(await open("main", vram, vram));
  await back(await open("more", "image-lora-dataset-and-captions", "image-video-lora-architecture", ["more"]));
  await back(await open("case", "generative-measurement-controls", "in-context-lora", ["more", "case"]));
  await page.goBack();
  await article(vram);
  await back(first);
  // 글 아래에서 목차로 이동하면 갈라져 나온 장면과 그 사례 목록이 함께 열린다.
  const name = "generative-measurement-controls";
  const fromCase = await open("case", name, "image-video-lora-architecture", ["case"]);
  await page.locator("[data-book-section-nav] a[data-book-chapter-link]").click();
  await ready();
  const branch = await page.evaluate(inspect, { root, flow, selector: fromCase.selector });
  if (branch.scene !== fromCase.before.scene || branch.current.length !== 1 ||
      branch.current[0] !== href(name) || !branch.folds.includes("case")) {
    run.errors.push("목차에서 읽던 사례가 열리지 않았다");
  }
  run.incoming = { main: arrived, branch };
  // 장면에서 바로 연 곁가지는 같은 글의 아래쪽 목록과 구별해 복귀한다.
  const other = "image-lora-dataset-and-captions";
  const pick = await open("branch", other, "image-video-lora-architecture", ["case"]);
  assert.deepEqual(pick.before.branches, [href(other), href(name)]);
  await back(pick);
  // 같은 방문에서 장을 닫고 권 목록을 거쳐 돌아왔을 때 이전 글을 다시 열지 않는다.
  const toggle = ch.locator(":scope > button");
  await toggle.click();
  assert.equal(await toggle.getAttribute("aria-expanded"), "false");
  const volumes = page.locator('[data-book-toc="volume"] a[data-book-volumes]');
  await volumes.click();
  const resume = page.locator('[data-book-toc="volumes"] a[data-book-resume]');
  await resume.waitFor();
  assert.equal(await resume.getAttribute("href"), href(other), "그림에서 고른 마지막 글을 기억해야 한다.");
  await page.goBack();
  await ready();
  assert.equal(await toggle.getAttribute("aria-expanded"), "false", "접어 둔 장이 다시 열렸다.");
  assert.equal(await volumes.evaluate(a => document.activeElement === a), true, "권 목록 링크로 돌아가지 못했다.");
  run.resumed = other;
}

export async function checkBookReturn(browser, base) {
  const runs = [];
  for (const [width, height] of [[390, 800], [1440, 900]]) {
    const run = { width, checks: [], errors: [] };
    runs.push(run);
    try {
      await browser.withPage("목차 복귀 @" + width, { viewport: { width, height }, reducedMotion: "reduce", serviceWorkers: "block" }, page => check(page, run, base));
    } catch (error) {
      if (error instanceof SweepCleanupError) throw error;
      run.errors.push(String(error).slice(0, 360));
    }
    if (run.checks.length !== 5 || !run.incoming || !run.resumed) run.errors.push("목차 복귀 검사 미완료");
    console.log(width + "px 목차 복귀 " + run.checks.length + "회", run.errors);
  }
  return runs;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { values } = parseArgs({ options: { webkit: { type: "boolean" }, base: { type: "string", default: "http://127.0.0.1:4291/blog" }, out: { type: "string" } } });
  const base = values.base.replace(/\/$/, "");
  const url = new URL(base);
  assert(url.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname) && !url.username && !url.password && !url.search && !url.hash, "로컬 미리보기 주소를 지정한다.");
  const browser = createSweepBrowser(() => launchSweepEngine(values.webkit ? webkit : chromium), undefined, { measureMs: 90_000 });
  try {
    const runs = await checkBookReturn(browser, base);
    if (values.out) writeFileSync(values.out, JSON.stringify(runs, null, 2) + "\n");
    if (runs.some(run => run.errors.length)) process.exitCode = 1;
  } finally {
    await browser.close();
  }
}
