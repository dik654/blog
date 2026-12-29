#!/usr/bin/env node
// 빌드 미리보기에서만 실행한다. 본문, 그림, 첫 실행 스크립트의 실패를 따로 재현한다.
// node scripts/check-article-recovery.mjs --base http://127.0.0.1:4173/blog [--webkit]
import assert from "node:assert/strict";
import { chromium, webkit } from "playwright";

const args = process.argv.slice(2);
const base = (args.includes("--base") ? args[args.indexOf("--base") + 1] : "http://127.0.0.1:4173/blog").replace(/\/$/, "");
const tokenizer = base + "/cs/ai/tokenizer/";
const picture = /\/assets\/tokenizer\.shorts-[^/?]+\.js(?:\?.*)?$/;
const article = "#root [data-article-content] #bpe";
const fallback = "#root [data-book-position-flow] [data-flow-target][aria-current=page]:visible";

async function checkAnchor(page) {
  const top = await page.locator(article).evaluate((el) => Math.round(el.getBoundingClientRect().top));
  const bar = await page.locator("#root header").evaluate((el) => el.getBoundingClientRect().bottom);
  assert.ok(top > bar && top <= bar + 48, "BPE 절 제목 위치 " + top + "px, 머리글 아래 " + bar + "px");
  assert.equal(new URL(page.url()).hash, "#bpe");
  assert.equal(new URL(page.url()).search, "?from=map");
}

async function delayedPicture(page, fail) {
  let release;
  const paused = new Promise((resolve) => { release = resolve; });
  let hits = 0;
  await page.route(picture, async (request) => {
    hits++;
    if (hits > 1) {
      assert.match(new URL(request.request().url()).searchParams.get("__picture") || "", /^\d+$/);
      return request.continue();
    }
    await paused;
    if (fail) return request.abort("failed");
    await request.continue();
  });
  try {
    await page.goto(tokenizer + "?from=map#bpe", { waitUntil: "domcontentloaded" });
    await page.waitForSelector(article);
    // 파일이 도착하기 전에도 위치 띠와 장 그림이 있어야 한다.
    await page.waitForSelector(fallback);
    await page.waitForTimeout(150);
    await checkAnchor(page);
    assert.equal(await page.locator("[data-article-head-position]").count(), 1);
    assert.equal(await page.locator("[data-article-head-loading]").count(), 1);
  } finally {
    release();
  }
  if (fail) {
    const retry = page.locator('[data-article-head-retry="failed"]');
    await retry.waitFor();
    await page.waitForTimeout(200);
    assert.equal(hits, 1);
    assert.equal(await page.locator(fallback).count(), 1);
    await checkAnchor(page);
    await page.evaluate(() => { window.readerStayed = true; });
    await retry.click();
  }
  await page.waitForSelector("#root [data-article-big-picture]");
  if (fail) assert.equal(await page.evaluate(() => window.readerStayed), true);
  await page.waitForTimeout(350);
  assert.equal(hits, fail ? 2 : 1);
  assert.equal(await page.locator("[data-article-head-loading], [data-article-head-retry], [data-book-position-flow]").count(), 0);
  await checkAnchor(page);
}

async function branch(page) {
  await page.route(/\/assets\/mcp-primitives\.shorts-[^/?]+\.js$/, (route) => route.abort("failed"));
  await page.goto(base + "/cs/ai/mcp-primitives/");
  await page.waitForSelector("[data-article-head-retry]");
  await page.waitForSelector("[data-article-content] section");
  assert.equal(await page.locator("[data-article-head-position]").count(), 1);
  assert.equal(await page.locator("[data-book-position-flow], #startup-asset-error").count(), 0);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
}

async function startup(page, denyStorage) {
  if (denyStorage) {
    await page.addInitScript(() => {
      Object.defineProperty(window, "sessionStorage", { get() { throw new Error("저장 불가"); } });
    });
  }
  const html = await (await page.request.get(tokenizer)).text();
  const src = html.match(/<script type="module"[^>]* src="([^"]+)"/)?.[1];
  assert.ok(src);
  let hits = 0;
  await page.route(new URL(src, tokenizer).href, (route) => {
    if (++hits <= 3) return route.abort("failed");
    return route.continue();
  });
  await page.goto(tokenizer + "?from=map#bpe", { waitUntil: "commit" });
  await page.waitForSelector("#startup-asset-error button");
  assert.equal(hits, 2);
  assert.equal(await page.locator("#noscript-article article").isVisible(), true);
  assert.equal(await page.locator("#startup-asset-error").count(), 1);
  assert.equal(new URL(page.url()).searchParams.get("from"), "map");
  assert.equal(new URL(page.url()).hash, "#bpe");
  await page.unrouteAll({ behavior: "wait" });
  await page.click("#startup-asset-error button");
  await page.waitForSelector(article);
  await page.waitForFunction(() => !new URL(location.href).searchParams.has("__asset_retry"));
  await checkAnchor(page);
}

const url = tokenizer + "?from=map";
const body = article;
const head = "#root [data-article-big-picture]";
const target = head + " [data-article-head-targets] button[data-flow-target]:visible";
const retry = "#root [data-article-head-retry]";
const isPicture = (u) => u.origin === new URL(base).origin && /\/assets\/tokenizer\.shorts-[^/]+\.js$/.test(u.pathname);
const clean = (page) => page.waitForFunction(() => !new URL(location.href).searchParams.has("__asset_retry"));

async function failOnce(page) {
  await page.route(isPicture, (r) => r.abort("failed"), { times: 1 });
  await page.goto(url + "#bpe", { waitUntil: "domcontentloaded" });
  await page.locator(body).waitFor();
  await page.locator(retry).waitFor();
}

async function offline(page) {
  await failOnce(page);
  await page.evaluate(() => { window.readerDocument = 1; });
  let nav = 0;
  await page.route("**/*", (r) => {
    if (r.request().isNavigationRequest()) nav++;
    return r.abort("internetdisconnected");
  });
  await page.locator(retry).click({ noWaitAfter: true });
  await page.locator('[data-article-head-retry="failed"]').waitFor();
  assert.equal(nav, 0);
  const readable = await page.evaluate((selector) =>
    window.readerDocument === 1 && !!document.querySelector(selector), body).catch(() => false);
  assert.ok(readable, "다시 누른 뒤 원래 읽던 문서가 사라졌다. 문서 요청 " + nav + "회");
  assert.equal(await page.locator(retry).count(), 1, "다음 시도 버튼이 사라졌다.");
}

async function mixedRelease(page) {
  await failOnce(page);
  // 실제 그림 파일에서 마지막 장면만 뺀 배포본을 같은 출처의 응답으로 흉내 낸다.
  await page.route(isPicture, async (r) => {
    const file = new URL(r.request().url());
    file.search = "?qa=unmodified";
    await r.fulfill({
      contentType: "text/javascript",
      body: "import * as real from " + JSON.stringify(file.href) + ";\n" +
        "const s=Object.values(real).find(v=>v?.id && Array.isArray(v.scenes));\n" +
        "window.readerMixed=s.scenes.length;export const shortened={...s,scenes:s.scenes.slice(0,-1)};",
    });
  }, { times: 1 });
  await page.locator(retry).click();
  await page.waitForFunction(() => window.readerMixed > 1);
  await page.locator('[data-article-head-retry="failed"]').waitFor();
  assert.ok(await page.locator(body).isVisible(), "장면 수가 하나 적을 때 본문이 사라졌다.");
  assert.ok(await page.locator(retry).isVisible(), "목차와 맞지 않는 그림이 재시도 화면으로 바뀌지 않았다.");
}

async function cleanedQuery(page) {
  await failOnce(page);
  await page.locator(retry).click();
  await page.locator(target).waitFor();
  await clean(page);
  assert.equal(new URL(page.url()).search, "?from=map");
  const before = await page.evaluate(() => history.state?.key);
  await page.locator(target).click();
  await page.waitForFunction((old) => location.hash && history.state?.key !== old, before);
  assert.equal(new URL(page.url()).search, "?from=map", "절을 열자 지웠던 재시도 값이 주소에 돌아왔다.");
  await page.goBack();
  assert.equal(new URL(page.url()).search, "?from=map");
  assert.equal(new URL(page.url()).hash, "#bpe");
}

async function quickBack(page) {
  // 첫 화면 복구 직후에 절을 연속으로 선택해도 정확히 한 단계만 이동한다.
  await page.goto(url + "&__asset_retry=" + Date.now(), { waitUntil: "domcontentloaded" });
  const button = page.locator(target);
  await button.waitFor();
  const length = await page.evaluate(() => history.length);
  assert.equal(new URL(page.url()).search, "?from=map", "처음 절 버튼이 보이기 전에 복구 값이 사라져야 한다.");
  await button.focus();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Enter");
  await page.waitForFunction(() => !!location.hash);
  await clean(page);
  const opened = new URL(page.url()).hash;
  const growth = await page.evaluate((previous) => history.length - previous, length);
  await page.goBack();
  const back = new URL(page.url());
  assert.equal(growth, 1, "연속 두 번 누른 절이 이동 기록에 중복됐다.");
  assert.equal(back.hash, "", "한 번의 뒤로가기로 글의 시작으로 돌아오지 못했다.");
  assert.equal(back.search, "?from=map", "이전 항목에 복구 값이 남았다.");
  await page.goForward();
  assert.equal(new URL(page.url()).hash, opened);
  assert.equal(new URL(page.url()).search, "?from=map");
}

async function unresponsive(page) {
  let release;
  const hold = new Promise((resolve) => { release = resolve; });
  let requests = 0;
  await page.route(isPicture, async (route) => {
    if (++requests > 1) return route.continue();
    await hold;
    return route.abort("failed");
  });
  try {
    await page.goto(tokenizer + "?from=map", { waitUntil: "domcontentloaded" });
    await page.locator('[data-article-head-retry="slow"]').click();
    await page.locator(head).waitFor();
    assert.equal(requests, 2);
  } finally {
    release();
  }
  await page.unrouteAll({ behavior: "wait" });
  assert.equal(await page.locator(retry).count(), 0);
  assert.ok(await page.locator(body).isVisible());
  assert.ok(await page.locator(target).isVisible());
}

for (const engine of args.includes("--webkit") ? [chromium, webkit] : [chromium]) {
  const browser = await engine.launch();
  try {
    for (const [width, height] of [[390, 800], [1440, 900]]) {
      for (const [name, run] of [
        ["늦은 그림", (page) => delayedPicture(page, false)],
        ["늦은 실패와 다시 열기", (page) => delayedPicture(page, true)],
        ["곁가지의 실패", branch],
        ["첫 화면 복구", (page) => startup(page, width === 390)],
        ...(width === 390 ? [
          ["오프라인에서 다시 누르기", offline],
          ["다른 배포의 짧은 그림", mixedRelease],
          ["임시 주소와 뒤로가기", cleanedQuery],
          ["같은 절 연속 선택", quickBack],
          ["첫 요청이 멈춘 뒤 재시도", unresponsive],
        ] : []),
      ]) {
        const page = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce" });
        try {
          await run(page);
          console.log(engine.name(), width, name, "통과");
        } finally {
          await page.close();
        }
      }
    }
  } finally {
    await browser.close();
  }
}
