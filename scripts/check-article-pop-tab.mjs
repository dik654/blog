#!/usr/bin/env node
// node scripts/check-article-pop-tab.mjs --base http://127.0.0.1:4173/blog --out pop.json
import assert from "node:assert/strict";
import fs from "node:fs";
import { parseArgs } from "node:util";
import { chromium, webkit } from "playwright";
import { createSweepBrowser, launchSweepEngine, SweepCleanupError } from "./lib/sweep-browser.mjs";

const { values } = parseArgs({ options: {
  base: { type: "string", default: "http://127.0.0.1:4173/blog" },
  engine: { type: "string", default: "both" },
  out: { type: "string" },
} });
const address = new URL(values.base);
assert.ok(address.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(address.hostname));
const root = values.base.replace(/\/$/, "") + "/cs/ai/";
const article = root + "tokenizer/";
const anchored = article + "#wordpiece";
const next = root + "text-unicode-encoding";
const section = "#root [data-article-content] #wordpiece";
const head = "#root [data-article-big-picture]";
const engines = [chromium, webkit].filter((b) => values.engine === "both" || values.engine === b.name());
assert.ok(engines.length, "--engine both, chromium, webkit 중 하나를 쓴다.");
const runs = [];

async function navigation(page, run) {
  const { rows, failures, height } = run;
  page.setDefaultTimeout(15_000);
  page.on("pageerror", (error) => failures.push(error.message));
  // 기본 버튼에 먼저 Tab을 보내서 WebKit의 키보드 탐색 설정을 확인한다.
  await page.setContent("<button>확인</button>");
  for (const key of ["Tab", "Alt+Tab"]) {
    await page.keyboard.press(key);
    if (await page.locator("button:focus").count()) {
      run.tab = key;
      break;
    }
  }
  assert.ok(run.tab, "기본 버튼을 키보드로 찾지 못했다.");
  let hold;
  await page.route("**/*", async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (request.method() !== "GET" || url.origin !== address.origin) return route.abort();
    if (hold && /\/tokenizer(\.shorts)?-[^/]+\.js$/.test(url.pathname)) await hold;
    return route.continue();
  });
  const settled = async () => page.evaluate(async () => {
    await document.fonts.ready;
    let last = -1, stable = 0;
    for (let i = 0; i < 200; i++) {
      await new Promise(requestAnimationFrame);
      stable = scrollY === last ? stable + 1 : 0;
      if (stable >= 8) return;
      last = scrollY;
    }
    throw Error("스크롤 불안정");
  });
  async function ready(url) {
    // 정적 서버는 글 주소 끝에 /를 붙이기도 한다. 다른 글이나 절은 허용하지 않는다.
    const expected = new URL(url);
    await page.waitForURL((actual) =>
      actual.origin === expected.origin &&
      actual.pathname.replace(/\/$/, "") === expected.pathname.replace(/\/$/, "") &&
      actual.search === expected.search &&
      actual.hash === expected.hash,
    );
    await page.locator(url === next ? "#root [data-article-content] section h2" : section + " h2").first().waitFor();
    await page.locator(head + " svg[role=img]:visible").first().waitFor();
    await settled();
  }
  async function record(label) {
    const state = await page.evaluate((selector) => {
      const el = document.activeElement;
      const dest = document.querySelector(selector);
      const rect = el.getBoundingClientRect();
      const header = el.closest("header") ? 0 : document.querySelector("#root header").getBoundingClientRect().bottom;
      return {
        y: dest?.getBoundingClientRect().top, scroll: scrollY, hash: location.hash,
        tag: el.tagName, title: el === document.body ? "" : el.getAttribute("aria-label") ?? el.textContent.trim().slice(0, 36),
        inSection: !!dest?.contains(el), visible: el !== document.body && rect.bottom > header && rect.top < innerHeight,
      };
    }, section);
    rows.push({ label, ...state });
    return state;
  }
  async function checkTab(label) {
    const before = await record(label);
    if (!(before.y >= 0 && before.y < height)) failures.push(label + " 절이 화면 밖에 있다.");
    await page.keyboard.press(run.tab);
    await settled();
    const after = await record(label + " Tab");
    if (!after.inSection || !after.visible) failures.push(label + " Tab이 복귀한 절을 벗어났다.");
  }
  async function follow(byKeyboard) {
    const link = page.locator('#root [data-article-content] #overview a[href$="/text-unicode-encoding"]').first();
    if (byKeyboard) {
      await link.focus();
      await page.keyboard.press("Enter");
    } else {
      // 직접 연 해시가 링크를 보려는 스크롤까지 되돌리면 포인터로 누를 수 없다.
      await link.scrollIntoViewIfNeeded();
      await settled();
      const box = await link.boundingBox();
      assert.ok(box && box.y < height && box.y + box.height > 0, "다른 절의 링크를 화면에 유지할 수 없다.");
      await link.click();
    }
    await ready(next);
  }
  async function back() {
    await page.goBack({ waitUntil: "commit" });
    await ready(anchored);
  }
  await page.goto(anchored, { waitUntil: "domcontentloaded" });
  await ready(anchored);
  assert.equal((await record("주소 직접 열기")).tag, "BODY");
  await follow(false);
  await back();
  await checkTab("뒤로");
  await page.goForward({ waitUntil: "commit" });
  await ready(next);
  await back();
  await checkTab("다시 뒤로");

  // 다른 글을 새로 고치면 뒤로 갈 때 앞 글의 본문과 그림을 다시 받는다.
  await follow(true);
  await page.reload({ waitUntil: "domcontentloaded" });
  await ready(next);
  let release;
  hold = new Promise((resolve) => { release = resolve; });
  try {
    await page.goBack({ waitUntil: "commit" });
    await page.locator("#root [data-article-loading]").waitFor();
    await page.keyboard.press(run.tab);
    const chosen = await page.locator(":focus").elementHandle();
    await record("본문 대기 중 Tab");
    release();
    await ready(anchored);
    assert.ok(await chosen.evaluate((el) => el === document.activeElement), "늦게 열린 본문이 사용자의 초점을 바꿨다.");
    const loaded = await record("본문 도착 뒤");
    assert.ok(loaded.visible, "선택한 요소가 화면에서 사라졌다.");
  } finally {
    release();
  }

  await page.goto("about:blank");
  await page.goto(article, { waitUntil: "domcontentloaded" });
  await ready(article);
  const player = page.locator(head + ' [role="group"][tabindex="0"]').first();
  await player.focus();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowRight");
  const jump = page.locator(head + ' [data-flow-target]:not([tabindex="-1"])');
  await jump.focus();
  await settled();
  const button = await jump.elementHandle();
  await page.keyboard.press("Enter");
  await ready(anchored);
  await page.goBack({ waitUntil: "commit" });
  await ready(article);
  const restored = await record("같은 글의 원래 버튼");
  assert.ok(restored.visible, "이전 절 이동 버튼이 화면 밖에 있다.");
  assert.ok(await button.evaluate((el) => el === document.activeElement), "같은 글의 절 이동 버튼 초점이 사라졌다.");
}
for (const engine of engines) {
  const browser = createSweepBrowser(() => launchSweepEngine(engine), undefined, { measureMs: 90_000 });
  try {
    for (const [width, height] of [[320, 568], [360, 640], [390, 800], [1440, 900]]) {
      const run = { engine: engine.name(), width, height, rows: [], failures: [] };
      runs.push(run);
      try {
        await browser.withPage(engine.name() + " " + width, {
          viewport: { width, height }, reducedMotion: "reduce", serviceWorkers: "block", locale: "ko-KR",
        }, (page) => navigation(page, run));
      } catch (error) {
        run.failures.push(String(error.message).slice(0, 520));
        if (error instanceof SweepCleanupError) throw error;
      } finally {
        console.log(run.engine, run.width, run.tab, run.rows.length, run.failures.join(", ") || "ok");
        if (values.out) fs.writeFileSync(values.out, JSON.stringify(runs, null, 2) + "\n");
      }
    }
  } finally {
    await browser.close();
  }
}

if (runs.some((run) => run.failures.length)) process.exitCode = 1;
