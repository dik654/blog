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
  let bodyURL, delayedURL, hold;
  await page.route("**/*", async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (request.method() !== "GET" || url.origin !== address.origin) return route.abort();
    if (/\/tokenizer-[^/]+\.js$/.test(url.pathname)) bodyURL ??= url.href;
    if (hold && url.href === delayedURL) {
      run.held = url.pathname + url.search;
      await hold;
    }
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
    const slug = url === next ? "text-unicode-encoding" : "tokenizer";
    await page.locator('#root [data-article-head="ai/' + slug + '"] [data-article-big-picture] svg[role=img]:visible').first().waitFor();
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
        inSection: !!dest?.contains(el), visible: document.hasFocus() && el !== document.body &&
          el !== document.documentElement && rect.width > 0 && rect.height > 0 &&
          rect.right > 0 && rect.left < innerWidth && rect.bottom > header && rect.top < innerHeight,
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

  // WebKit은 새로 고쳐도 앞 글의 모듈을 재사용한다. 이번 문서에서만 본문 모듈의
  // 주소에 쿼리를 붙인다. 실제 방문 기록과 JS 본문, 그림 모듈은 그대로 둔다.
  await follow(true);
  assert.ok(bodyURL, "첫 방문의 토크나이저 본문 파일을 찾지 못했다.");
  const asset = new URL(bodyURL);
  asset.searchParams.set("pop-tab", String(run.width));
  delayedURL = asset.href;
  const map = JSON.stringify({ imports: { [bodyURL]: delayedURL } }).replaceAll("<", "\\u003c");
  const response = await page.request.get(next + "/", { maxRedirects: 0 });
  assert.equal(response.status(), 200);
  const html = await response.text();
  assert.ok(html.includes("<head>"), "새로 고칠 문서의 head를 찾지 못했다.");
  const body = html.replace("<head>", () => '<head><script type="importmap">' + map + '</script>');
  await page.route(page.url(), route => route.fulfill({ body, contentType: "text/html; charset=utf-8" }), { times: 1 });
  await response.dispose();
  await page.reload({ waitUntil: "domcontentloaded" });
  await ready(next);
  let release;
  hold = new Promise((resolve) => { release = resolve; });
  let chosen;
  const stillLoading = async () => {
    assert.ok(run.held, "본문 요청을 붙잡지 못했다.");
    const blocked = await page.evaluate(() => location.hash === "#wordpiece" &&
      !!document.querySelector('#root [data-article-head="ai/tokenizer"]') &&
      !!document.querySelector("#root [data-article-body] [data-article-loading]") &&
      !document.querySelector("#root [data-article-body] [data-article-content]"));
    assert.ok(blocked, "응답을 풀기 전에 본문이 열렸거나 다른 글을 검사하고 있다.");
  };
  try {
    await Promise.all([
      page.waitForRequest(req => req.url() === delayedURL),
      page.goBack({ waitUntil: "commit" }),
    ]);
    await page.locator("#root [data-article-loading]").waitFor();
    await stillLoading();
    // 키 입력 직후 첫 초점을 기억한다. 중간에 사라졌다가 돌아온 경우도 실패다.
    chosen = await page.evaluateHandle(() => {
      const controller = new AbortController();
      const options = { capture: true, signal: controller.signal };
      let first, lost = false;
      document.addEventListener("focusin", event => { first ??= event.target; }, options);
      window.addEventListener("blur", event => {
        if (event.target === window || event.target === first) lost = true;
      }, options);
      return {
        intact: () => !lost && document.hasFocus() && first?.isConnected &&
          first !== document.body && first !== document.documentElement && first === document.activeElement,
        stop: () => controller.abort(),
      };
    });
    await page.keyboard.press(run.tab);
    const waiting = await record("본문 대기 중 Tab");
    assert.ok(waiting.visible && await chosen.evaluate(x => x.intact()), "본문 대기 중 Tab 초점이 사라졌다.");
    await stillLoading();
    release();
    await ready(anchored);
    const loaded = await record("본문 도착 뒤");
    assert.ok(await chosen.evaluate(x => x.intact()), "늦게 열린 본문이 사용자의 초점을 바꿨다.");
    assert.ok(loaded.visible, "선택한 요소가 화면에서 사라졌다.");
  } finally {
    release();
    if (chosen) await chosen.evaluate(x => x.stop()).catch(() => {});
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
  const checkOrigin = async label => {
    await page.goBack({ waitUntil: "commit" });
    // URL은 React가 복귀할 버튼을 다시 선택하기 전에 바뀔 수 있다.
    await page.waitForFunction(el => document.hasFocus() && el.isConnected && document.activeElement === el, button);
    await ready(article);
    const restored = await record(label);
    assert.ok(restored.visible, "이전 절 이동 버튼이 화면 밖에 있다.");
    assert.ok(await button.evaluate(el => el === document.activeElement && !el.closest("[inert]")),
      "같은 글의 절 이동 버튼 초점이 사라졌다.");
  };
  await page.keyboard.press("Enter");
  await ready(anchored);
  const arrived = await record("같은 글의 도착 절");
  assert.ok(arrived.inSection && arrived.visible, "절 버튼에서 본문으로 초점이 이동하지 않았다.");
  await checkOrigin("같은 글의 원래 버튼");

  // 주소가 바뀐 직후 화면이 그려지기 전에도 입력할 수 있다.
  await page.keyboard.press("Enter");
  await page.waitForURL(anchored);
  await checkOrigin("즉시 뒤로");
  await page.keyboard.press("Enter");
  await page.waitForURL(anchored);
  await page.keyboard.press(run.tab);
  await ready(anchored);
  const fast = await record("즉시 Tab");
  assert.ok(fast.inSection && fast.visible && fast.tag !== "H2", "다음 요소로 옮긴 초점이 절 제목으로 돌아갔다.");

  // WordPiece에서 다시 큰 그림으로 올라가 BPE를 고르면 원래 버튼은 잠시 비활성화된다.
  await player.focus();
  await page.keyboard.press("ArrowLeft");
  await jump.focus();
  await settled();
  await page.keyboard.press("Enter");
  await page.waitForURL(article + "#bpe");
  await page.waitForFunction(() => document.querySelector("#root [data-article-content] #bpe")?.contains(document.activeElement));
  await settled();
  await back();
  const previous = await record("두 절 중 첫 번째");
  assert.ok(previous.inSection && previous.visible, "앞서 고른 절 제목이 화면 밖에 있거나 초점을 잃었다.");
  await checkOrigin("두 번 뒤로");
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
