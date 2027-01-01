#!/usr/bin/env node
// nice -n 16 node scripts/check-article-reading-position.mjs --base http://127.0.0.1:47464/blog --out reading.json
import assert from "node:assert/strict";
import fs from "node:fs";
import { parseArgs } from "node:util";
import { chromium, webkit } from "playwright";
import { createSweepBrowser, launchSweepEngine, SweepCleanupError } from "./lib/sweep-browser.mjs";

const { values } = parseArgs({ options: {
  base: { type: "string", default: "http://127.0.0.1:47464/blog" },
  out: { type: "string" },
  engine: { type: "string", default: "both" },
  widths: { type: "string", default: "390,1440" },
  depths: { type: "string", default: "2000,11200,33000" },
  cases: { type: "string", default: "document,sidebar,spa,hash,cancel,drawer,rotate,quick,repeat,delayed,delayed-link,delayed-wheel,neighbor-keys" },
} });
const base = new URL(values.base);
assert.ok(base.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(base.hostname) &&
  !base.username && !base.password && !base.hash && !base.search, "로컬 HTTP 미리보기 주소만 받는다.");
const engines = [chromium, webkit].filter((e) => values.engine === "both" || values.engine === e.name());
assert.ok(engines.length, "--engine both, chromium, webkit 중 하나를 쓴다.");
const cases = values.cases.split(",");
const widths = values.widths.split(",").map(Number);
const depths = values.depths.split(",").map(Number);
assert.ok(cases.every((c) => ["document", "sidebar", "spa", "hash", "cancel", "drawer", "rotate", "quick", "repeat", "delayed", "delayed-link", "delayed-wheel", "neighbor-keys"].includes(c)));
assert.ok(widths.every((width) => [390, 1440].includes(width) ||
  (width === 320 && cases.every(c => c === "neighbor-keys"))));
assert.ok(depths.every((depth) => [2000, 11200, 33000].includes(depth)));

const first = "embedding-model-fine-tuning";
const second = "sentence-embeddings";
const prefix = base.pathname.replace(/\/$/, "") + "/cs/ai/";
const address = (slug) => base.origin + prefix + slug + "/";
const resultLink = 'a[href$="/cs/ai/sentence-embeddings"], a[href$="/cs/ai/sentence-embeddings/"]';
const menu = "#root [data-mobile-sidebar-dialog]";
const tolerance = 2;
const runs = [];

async function waitForArticle(page, slug, hash = "") {
  await page.waitForURL((u) => u.origin === base.origin && u.pathname.replace(/\/$/, "") === prefix + slug &&
    !u.search && u.hash === hash, { waitUntil: "domcontentloaded" });
  // 주소만 바뀌고 본문이 바뀌지 않은 경우와 정적 사본은 제외한다.
  const section = slug === first ? "problem" : "overview";
  const header = '#root [data-article-head="ai/' + slug + '"]';
  await page.locator(header + ' [data-article-big-picture] svg[role=img]:visible').first().waitFor();
  // 경로와 제목은 바뀌었어도 Suspense가 이전 글을 숨기고 새 글을 기다리는 시점일 수 있다.
  await page.waitForFunction(({ header, section }) => {
    const article = document.querySelector(header)?.closest("article");
    const body = article?.querySelector("[data-article-body]");
    const first = body?.querySelector("[data-article-content] section[id]");
    return !body?.querySelector("[data-article-loading]") && first?.id === section &&
      Boolean(first.querySelector("h2")?.getClientRects().length);
  }, { header, section });
}

async function ready(page, slug, hash = "", restoredTop = null) {
  await waitForArticle(page, slug, hash);
  if (restoredTop != null) {
    // 휠 입력을 시험할 때는 복원한 위치가 보이는 즉시 조작한다.
    await page.waitForFunction(({ y, tolerance }) => Math.abs(scrollY - y) <= tolerance, { y: restoredTop, tolerance });
    return;
  }
  await waitForLayout(page);
}

async function waitForLayout(page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    for (let i = 0; i < 6; i++) await new Promise(requestAnimationFrame);
  });
}
const snapshot = (page) => page.evaluate(() => ({
  path: location.pathname, hash: location.hash, y: scrollY,
  max: document.scrollingElement.scrollHeight - innerHeight,
  documentStart: performance.timeOrigin, key: history.state?.key ?? null,
  saved: history.state?.articlePlace?.top ?? null,
}));

async function position(page, requested) {
  await page.evaluate((top) => scrollTo({ top, behavior: "instant" }), requested);
  await page.waitForTimeout(450);
  const origin = await snapshot(page);
  assert.ok(origin.y > 1000 && Math.abs(origin.y - Math.min(requested, origin.max)) <= tolerance,
    "출발 위치가 요청한 깊이나 실제 문서 끝과 다르다. " + JSON.stringify(origin));
  return origin;
}

// 마지막 좌표만 검사하면 중간에 한 번 튄 뒤 돌아오는 경우가 빠진다.
async function stable(page, run, label, expected) {
  const trace = await page.evaluate(async (drawer) => {
    const start = performance.now(), changes = [];
    let frames = 0, drawerOpen = false, min = Infinity, max = -Infinity;
    do {
      await new Promise(requestAnimationFrame);
      frames++;
      min = Math.min(min, scrollY);
      max = Math.max(max, scrollY);
      if (changes.at(-1)?.y !== scrollY) changes.push({ ms: Math.round(performance.now() - start), y: scrollY });
      if (document.querySelector(drawer) || document.body.style.overflow === "hidden") drawerOpen = true;
    } while (performance.now() - start < 1000);
    return { ms: Math.round(performance.now() - start), frames, min, max, drawerOpen, changes };
  }, menu);
  const end = await snapshot(page);
  const peak = Math.max(Math.abs(trace.min - expected), Math.abs(trace.max - expected), Math.abs(end.y - expected));
  run.checks.push({ label, expected, peak, ...trace, end });
  if (trace.frames < 3) run.failures.push(label + "에서 측정한 프레임이 부족하다.");
  if (trace.drawerOpen) run.failures.push(label + "에서 메뉴나 본문 스크롤 잠금이 남았다.");
  if (peak > tolerance) run.failures.push(label + "에서 원래 위치와 최대 " + peak + "px 차이 난다.");
}

async function openDrawer(page) {
  await page.locator("#root [data-mobile-sidebar-trigger]").click();
  await page.locator(menu).waitFor();
}

async function leave(page, run, method) {
  const count = run.documents.length;
  // WebKit에서는 같은 문서에서 읽은 performance.timeOrigin도 약 1ms 차이 날 수 있다.
  // 전환 전의 Document를 보관해 새 문서 요청과 실제 문서 교체를 따로 확인한다.
  const original = await page.evaluateHandle(() => document);
  if (method === "document") {
    const response = await page.goto(address(second), { waitUntil: "domcontentloaded" });
    assert.ok(response?.ok(), "두 번째 문서를 열지 못했다.");
  } else {
    let panel;
    if (method === "sidebar") {
      if (run.width === 390) await openDrawer(page);
      panel = page.locator(run.width === 390 ? menu : "#root aside:visible");
    } else {
      // 모바일 서랍의 기본 링크가 새 문서를 열어도 한 문서 안의 앱 이동은 따로 확인한다.
      panel = page.locator("#root header").first();
      await panel.getByRole("button", { name: "아티클 검색 열기" }).click();
      await panel.getByRole("textbox", { name: "아티클 제목이나 섹션 검색" }).fill("문장 임베딩");
    }
    const link = panel.locator(resultLink).filter({ visible: true }).first();
    await link.scrollIntoViewIfNeeded();
    run.beforeClick = await snapshot(page);
    assert.ok(Math.abs(run.beforeClick.y - run.origin.y) <= tolerance, "링크를 찾는 동안 본문이 움직였다.");
    await link.click();
  }
  await ready(page, second);
  run.next = await snapshot(page);
  const sameDocument = run.documents.length === count && await original.evaluate(doc => doc === document);
  await original.dispose();
  run.navigation = sameDocument ? "spa" : "document";
  if (method === "document" || method === "spa" || run.width === 1440) {
    assert.equal(run.navigation, method === "document" ? "document" : "spa", "의도한 문서 전환 경로를 거치지 않았다.");
  }
  assert.ok(Math.abs(run.next.y) <= tolerance, "다른 글이 맨 위에서 시작하지 않았다.");
}

async function back(page, run) {
  await page.goBack({ waitUntil: "commit" });
  await ready(page, first, "", run.kind === "cancel" ? run.origin.y : null);
  run.returned = await snapshot(page);
  assert.equal(run.returned.key, run.origin.key, "처음 읽은 방문 기록과 다르다.");
}

async function hashOrigin(page, run) {
  // 이전 저장 위치와 클릭 위치를 구분하고 300ms 예약 저장이 끝나기 전에 이동한다.
  const button = page.locator('#root [data-article-head-targets] button[data-flow-target]:not([tabindex="-1"])').first();
  const target = await button.evaluate((el) => {
    el.scrollIntoView({ behavior: "instant", block: "center" });
    const box = el.getBoundingClientRect();
    const x = box.left + box.width / 2, y = box.top + box.height / 2;
    if (!el.contains(document.elementFromPoint(x, y))) throw Error("절 이동 버튼이 가려졌다.");
    const start = performance.now();
    el.addEventListener("click", (event) => {
      window.__readingJump = { trusted: event.isTrusted, y: scrollY, ms: performance.now() - start };
    }, { once: true, capture: true });
    return { x, y };
  });
  await page.mouse.click(target.x, target.y);
  await page.waitForURL((u) => !!u.hash);
  run.jump = await page.evaluate(() => ({ ...window.__readingJump, hash: location.hash }));
  assert.ok(run.jump.trusted && run.jump.ms < 300, "300ms 안에 실제 절 이동 버튼을 누르지 못했다.");
  assert.ok(Math.abs(run.jump.y - run.origin.y) > 100, "이전 기록과 절 이동 직전 위치가 구별되지 않는다.");
  await ready(page, first, run.jump.hash);
  run.jump.top = await page.evaluate(() => {
    const section = document.querySelector("#root [data-article-content] #" + CSS.escape(decodeURIComponent(location.hash.slice(1))));
    const y = section.getBoundingClientRect().top;
    if (y < document.querySelector("#root header").getBoundingClientRect().bottom - 1 || y >= innerHeight) throw Error("이동한 절이 보이지 않는다.");
    return y;
  });
  await back(page, run);
  await stable(page, run, "절에서 돌아오기", run.jump.y);
  run.buttonFocused = await button.evaluate((el) => {
    const r = el.getBoundingClientRect();
    return document.activeElement === el && el.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2));
  });
  assert.ok(run.buttonFocused, "원래 절 이동 버튼에 초점이 없거나 화면에서 가려졌다.");
}

async function cancelOnInput(page, run) {
  // 이동 전에 마우스를 본문 위에 놓는다. 뒤로 간 뒤에는 복원 관찰이 끝나기 전에 휠을 보내야 한다.
  const x = await page.locator("#root main").first().evaluate((el) => el.getBoundingClientRect().x + 4);
  await page.mouse.move(x, 240);
  const distance = 480;
  await page.evaluate((top) => {
    addEventListener("popstate", () => {
      const start = performance.now();
      // 실제 입력과 스크롤을 모두 확인한 시점에 본문 높이를 바꾼다. 브라우저 밖에서
      // 여러 프레임을 더 기다리면 부하가 큰 환경에서 복원 관찰이 먼저 끝날 수 있다.
      const resize = () => {
        const wheel = window.__readingWheel;
        if (!wheel?.trusted) return;
        if (wheel.growth != null) {
          wheel.drop = Math.max(wheel.drop, wheel.last - scrollY);
          wheel.last = scrollY;
          return;
        }
        if (scrollY <= top + 40) return;
        const article = document.querySelector("#root [data-article-body]").closest("article");
        const originalHeight = article.offsetHeight;
        const extra = document.createElement("div");
        extra.style.height = "180px";
        extra.setAttribute("aria-hidden", "true");
        wheel.first = wheel.last = scrollY;
        wheel.drop = 0;
        article.append(extra);
        wheel.growth = article.offsetHeight - originalHeight;
        wheel.resizeMs = performance.now() - start;
      };
      addEventListener("scroll", resize, { passive: true, capture: true });
      addEventListener("wheel", (event) => {
        window.__readingWheel = { trusted: event.isTrusted, ms: performance.now() - start };
        resize();
      }, { once: true, passive: true, capture: true });
    }, { once: true });
  }, run.origin.y);
  await back(page, run);
  if (Math.abs(run.returned.y - run.origin.y) > tolerance) run.failures.push("휠 입력 전에 이미 원래 위치를 벗어났다.");
  await page.mouse.wheel(0, distance);
  await page.waitForFunction((end) => window.__readingWheel?.growth != null && Math.abs(scrollY - end) <= 2,
    run.returned.y + distance, { timeout: 1500 });
  run.wheel = await page.evaluate(async (end) => {
    const wheel = window.__readingWheel;
    // WebKit은 마지막 1px을 다음 프레임에 그리기도 한다. 도착점에서 벗어났는지
    // 계속 재면서 같은 좌표에 네 프레임 연속 머물 때까지 기다린다.
    let last = scrollY, stableFrames = 0, peak = Math.abs(scrollY - end);
    for (let i = 0; i < 24 && stableFrames < 4; i++) {
      await new Promise(requestAnimationFrame);
      peak = Math.max(peak, Math.abs(scrollY - end));
      stableFrames = scrollY === last ? stableFrames + 1 : 0;
      last = scrollY;
    }
    return { ...wheel, y: last, peak, stableFrames };
  }, run.returned.y + distance);
  assert.ok(run.wheel.trusted && Math.abs(run.wheel.y - run.returned.y - distance) <= tolerance, "실제 휠 이동량이 다르다.");
  assert.ok(run.wheel.growth > 0 && run.wheel.resizeMs < 850, "복원 대기 중에 본문 높이를 바꾸지 못했다.");
  assert.ok(run.wheel.drop <= tolerance && run.wheel.peak <= tolerance && run.wheel.stableFrames === 4, "본문 높이가 바뀌자 휠로 이동한 위치를 벗어났다.");
  await stable(page, run, "휠 입력 뒤 높이 변경", run.wheel.y);
}

// 폭이 바뀌면 본문에서 같은 절을 찾아 실제로 보인 위치와 대조한다.
async function rotate(page, run) {
  const source = await page.evaluate(() => {
    const sections = [...document.querySelectorAll("#root [data-article-content] section[id]")];
    const element = sections[Math.floor(sections.length / 2)];
    const y = Math.round(scrollY + element.getBoundingClientRect().top) - 30;
    return { id: element.id, y };
  });
  run.origin = await position(page, source.y);
  await leave(page, run, "spa");
  await page.setViewportSize(run.width === 390 ? { width: 900, height: 390 } : { width: 390, height: 900 });
  await back(page, run);
  run.rotated = await page.locator("#root [data-article-content] section#" + source.id).evaluate((el) => ({
    id: el.id, absolute: scrollY + el.getBoundingClientRect().top, top: el.getBoundingClientRect().top,
    width: innerWidth, height: innerHeight,
  }));
  assert.notEqual(run.rotated.width, run.width);
  assert.ok(Math.abs(run.rotated.absolute - 30 - source.y) > 5, "폭을 바꾼 뒤 절 위치가 그대로라 복원을 판별할 수 없다.");
  await stable(page, run, "화면 회전 뒤 같은 절", Math.round(run.rotated.absolute) - 30);
}

async function secondVisit(page, run) {
  await leave(page, run, "spa");
  run.secondOrigin = await position(page, 2000);
  const header = page.locator("#root header").first();
  await header.getByRole("button", { name: "아티클 검색 열기" }).click();
  await header.getByRole("textbox", { name: "아티클 제목이나 섹션 검색" }).fill("Embedding fine-tuning");
  const link = header.locator('a[href$="/cs/ai/' + first + '"], a[href$="/cs/ai/' + first + '/"]').filter({ visible: true }).first();
  await link.click();
  await ready(page, first);
  const again = await position(page, 3300);
  assert.notEqual(again.key, run.origin.key);
  await page.goBack({ waitUntil: "commit" });
  await ready(page, second);
  await stable(page, run, "중간 글", run.secondOrigin.y);
  await back(page, run);
  await stable(page, run, "같은 주소의 첫 방문", run.origin.y);
  await page.goForward({ waitUntil: "commit" });
  await ready(page, second);
  await page.goForward({ waitUntil: "commit" });
  await ready(page, first);
  assert.equal((await snapshot(page)).key, again.key);
  await stable(page, run, "같은 주소의 새 방문", again.y);
}

const delayedLink = (kind) => kind === "delayed-link" || kind === "delayed-wheel";

async function wheelDuringLoad(page, run) {
  // 임시 본문의 끝이나 맨 위를 피한다. 휠 이벤트가 올 때는 이미 스크롤됐을 수 있다.
  const before = await position(page, 3200);
  run.interrupted.before = before;
  assert.equal(before.saved, run.origin.y, "휠 입력 전에 임시 위치가 저장됐다.");
  const x = await page.evaluate(() => {
    addEventListener("wheel", (event) => {
      window.__readingWheel = { trusted: event.isTrusted, deltaY: event.deltaY, eventY: scrollY,
        loading: !!document.querySelector("#root [data-article-loading]") };
    }, { once: true, passive: true, capture: true });
    return document.querySelector("#root main").getBoundingClientRect().left + 4;
  });
  await page.mouse.move(x, 240);
  const target = before.y - 480;
  await page.mouse.wheel(0, -480);
  await page.waitForFunction(({ target, tolerance }) => window.__readingWheel && Math.abs(scrollY - target) <= tolerance,
    { target, tolerance }, { timeout: 1500 });
  run.wheel = await page.evaluate(() => ({ ...window.__readingWheel, y: scrollY }));
  run.interrupted.after = await snapshot(page);
  assert.ok(run.wheel.trusted && run.wheel.loading && run.wheel.deltaY < 0 &&
    Math.abs(run.interrupted.after.y - target) <= tolerance, "본문이 뜨기 전에 실제 휠로 480px 올리지 못했다.");
}

// 응답을 풀어도 본문 전송은 끝나지 않았을 수 있다. 헤더와 본문에 합쳐서 15초를 준다.
async function waitForHeldResponse(page, request) {
  let timer, onFailure;
  const deadline = new Promise((_, reject) => {
    // 응답 도중 연결이 끊기면 response.finished()가 끝나지 않을 수 있다.
    onFailure = (failed) => {
      if (failed === request) reject(new Error("보류한 본문의 전송이 중단됐다. " + (failed.failure()?.errorText ?? "")));
    };
    page.on("requestfailed", onFailure);
    timer = setTimeout(() => reject(new Error("보류한 본문을 15초 안에 다 받지 못했다.")), 15_000);
  });
  try {
    const response = await Promise.race([request.response(), deadline]);
    assert.ok(response, "보류한 본문 요청이 응답 전에 중단됐다.");
    assert.ok(response.ok(), "보류한 본문 요청이 실패했다. HTTP " + response.status());
    const error = await Promise.race([response.finished(), deadline]);
    assert.ok(!error && !request.failure(), "보류한 본문의 전송이 중단됐다.");
    return response.status();
  } finally {
    clearTimeout(timer);
    page.off("requestfailed", onFailure);
  }
}

// 같은 절 ID로 다른 제목을 표시하거나 본문을 숨겨도 레이아웃 상자는 남는다.
// 새 문서로 먼저 연 글의 첫 절 제목을 기준으로 같은 문서 안에서의 이동과 비교한다.
async function openingTitle(page) {
  const title = await page.evaluate(() => {
    const heading = document.querySelector("#root article [data-article-body] [data-article-content] section[id] h2");
    return heading?.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }) ? heading.innerText.trim() : "";
  });
  assert.ok(title, "새 글의 첫 절 제목이 보이지 않는다.");
  return title;
}

// 브라우저가 짧은 정적 사본을 먼저 그리는 동안 독자가 복원을 취소한 경우다.
// 네트워크를 흉내 낼 때도 이 글의 본문 청크 하나만 실제 요청에서 기다리게 한다.
async function interruptedLoad(page, run) {
  await leave(page, run, "document");
  const title = delayedLink(run.kind) ? await openingTitle(page) : null;
  let release;
  const gate = new Promise(resolve => { release = resolve; });
  let priorDocument, priorCount;
  assert.ok(run.chunk, "첫 문서의 본문 파일을 찾지 못했다.");
  // WebKit은 같은 모듈을 메모리에서 즉시 돌려주기도 한다. 돌아온 문서에서만
  // 같은 파일에 쿼리를 붙여 실제 요청을 가로챈다. 응답 본문은 바꾸지 않는다.
  const delayed = run.chunk + "?returning";
  const imports = JSON.stringify({ imports: { [run.chunk]: delayed } });
  await page.route(address(first), async (route) => {
    const response = await route.fetch();
    const body = (await response.text()).replace("<head>", '<head><script type="importmap">' + imports + "</script>");
    await route.fulfill({ response, body });
  }, { times: 1 });
  await page.route(delayed, async (route) => {
    run.held = true;
    await gate;
    await route.fallback();
  }, { times: 1 });
  try {
    const [heldRequest] = await Promise.all([
      page.waitForRequest(delayed),
      page.goBack({ waitUntil: "commit" }),
    ]);
    await page.locator("#root [data-article-loading]").waitFor();
    assert.ok(run.held, "본문을 지연시키지 못했다.");
    const loading = await snapshot(page);
    run.interrupted = { loading };
    assert.equal(loading.saved, run.origin.y, "출발 기록이 유지되지 않았다.");
    if (delayedLink(run.kind)) {
      // 잠깐 보이는 본문이 짧아도 검색 링크를 누르는 동작만으로 읽던 곳이 바뀌면 안 된다.
      assert.ok(loading.max < run.origin.y, "처음 읽던 위치보다 짧은 임시 화면이 필요하다.");
      if (run.kind === "delayed-wheel") await wheelDuringLoad(page, run);
      const panel = page.locator("#root header").first();
      await panel.getByRole("button", { name: "아티클 검색 열기" }).click();
      await panel.getByRole("textbox", { name: "아티클 제목이나 섹션 검색" }).fill("문장 임베딩");
      const link = panel.locator(resultLink).filter({ visible: true }).first();
      await link.waitFor();
      if (run.kind === "delayed-wheel") {
        assert.ok(await page.locator("#root [data-article-loading]").isVisible(), "검색 중에 본문이 먼저 열렸다.");
        run.beforeClick = await snapshot(page);
        assert.ok(Math.abs(run.beforeClick.y - run.interrupted.after.y) <= tolerance, "검색 중에 본문이 움직였다.");
      }
      priorCount = run.documents.length;
      priorDocument = await page.evaluateHandle(() => document);
      await link.click();
      // 이전 응답을 막은 상태에서 새 글의 큰 그림과 첫 절 제목까지 확인한다.
      await waitForArticle(page, second);
      assert.equal(await openingTitle(page), title, "보류 중 새 글의 첫 절 제목이 바뀌었다.");
      run.interrupted.destination = await snapshot(page);
      run.interrupted.sameDocument = run.documents.length === priorCount && await priorDocument.evaluate(doc => doc === document);
      assert.ok(run.interrupted.sameDocument, "이전 응답을 기다리다가 새 문서로 넘어갔다.");
    } else {
      // 글 머리가 늦게 커지는 상황을 만든다. 스크롤 고정 기능이 Home의 도착점을
      // 그만큼 아래로 밀거나, 이전 방문 위치가 다음 왕복 때 되살아나면 안 된다.
      await page.evaluate(() => {
        addEventListener("keydown", (event) => {
          if (event.key !== "Home" || !event.isTrusted) return;
          const grow = () => {
            const pending = document.querySelector("#root [data-article-loading]");
            const article = pending.closest("article");
            const before = article.offsetHeight;
            const extra = document.createElement("div");
            extra.style.height = "105px";
            extra.setAttribute("aria-hidden", "true");
            pending.before(extra);
            window.__readingGrowth = { y: scrollY, height: article.offsetHeight - before };
          };
          if (scrollY === 0) grow();
          else window.addEventListener("scroll", grow, { once: true });
        }, { once: true, capture: true });
      });
      await page.keyboard.press("Home");
      await page.waitForFunction(() => scrollY < 1 && window.__readingGrowth);
      run.interrupted.change = await page.evaluate(() => window.__readingGrowth);
      assert.equal(run.interrupted.change.height, 105, "본문이 늦게 커지는 조건을 만들지 못했다.");
      await page.waitForFunction(() => history.state?.articlePlace?.top === 0);
      run.interrupted.after = await snapshot(page);
    }
    // WebKit에서는 이전 모듈의 응답이 와야 문서 로드와 fonts.ready가 끝날 수 있다.
    release();
    release = undefined;
    run.interrupted.moduleStatus = await waitForHeldResponse(page, heldRequest);
    if (delayedLink(run.kind)) {
      await waitForLayout(page);
      // 이전 본문 응답이 새 글을 덮거나 읽기 위치를 바꾼 채로 돌아가지 않도록 한다.
      await waitForArticle(page, second);
      assert.ok(run.documents.length === priorCount && await priorDocument.evaluate(doc => doc === document),
        "이전 응답을 푼 뒤 새 문서로 넘어갔다.");
      assert.equal(await openingTitle(page), title, "응답 해제 후 새 글의 첫 절 제목이 바뀌었다.");
      run.interrupted.settled = await snapshot(page);
      assert.ok(Math.abs(run.interrupted.settled.y) <= tolerance, "새 글이 맨 위에서 벗어났다.");
    }
  } finally {
    // 클릭이나 첫 도착 확인에서 실패해도 보류 요청과 문서 핸들을 남기지 않는다.
    release?.();
    await priorDocument?.dispose();
  }
  if (delayedLink(run.kind)) {
    await back(page, run);
    const wheel = run.kind === "delayed-wheel";
    await stable(page, run, wheel ? "로딩 중 휠로 옮긴 위치로 복귀" : "로딩 중 다른 글을 열었다가 복귀",
      wheel ? run.interrupted.after.y : run.origin.y);
    return;
  }
  await ready(page, first);
  await stable(page, run, "본문이 열리는 동안 Home", 0);
  assert.ok(await page.evaluate(() => {
    const article = document.querySelector("#root [data-article-body]").closest("article");
    return getComputedStyle(article).overflowAnchor !== "none";
  }), "본문을 연 뒤에도 스크롤 고정이 꺼져 있다.");
  await page.goForward({ waitUntil: "commit" });
  await ready(page, second);
  await back(page, run);
  await stable(page, run, "Home을 누른 글로 다시 복귀", 0);
}

// Enter는 실제 키로 보낸다. 주소 변경 뒤, 이전 링크가 살아 있는 click 버블 단계에서만
// 추가 키를 동기적으로 넣는다. 합성 Tab에는 기본 이동이 없으므로 취소 여부도 직접 검사한다.
async function neighborKeys(page, run) {
  const tab = run.engine === "webkit" ? "Alt+Tab" : "Tab";
  const neighbor = dir => page.locator(`[data-book-section-nav] a[data-book-neighbor="${dir}"]`);
  for (const [dir, key] of [["next", "Tab"], ["previous", "Tab"], ["next", "Enter"],
    ["previous", "Shift+Tab"], ["previous", "normal"]]) {
    const pair = ["bert", "bert-input-packing"];
    const [from, to] = dir === "next" ? pair : pair.reverse();
    const label = `${dir} ${key}`;
    await page.goto(address(from), { waitUntil: "domcontentloaded" });
    await ready(page, from);
    const link = neighbor(dir);
    assert.equal(await link.getAttribute("href"), prefix + to);
    await link.focus();
    // 주소가 바뀌지 않은 일반 입력은 두 하단 링크 사이를 양방향으로 이동한다.
    if (key === "normal") {
      await page.keyboard.press(tab);
      assert.ok(await neighbor("next").evaluate(el => el === document.activeElement), "일반 Tab");
      await page.keyboard.press("Shift+" + tab);
      assert.ok(await link.evaluate(el => el === document.activeElement), "일반 Shift+Tab");
    }
    const probe = await link.evaluateHandle((old, { from, key, altKey }) => {
      const onSource = () => document.querySelector("#root [data-article-head]")?.dataset.articleHead === "ai/" + from;
      const state = { index: history.state?.idx, blur: false, other: false };
      window.addEventListener("blur", () => { state.blur = true; }, { once: true });
      document.addEventListener("focusin", e => {
        if (onSource() && e.target !== old) state.other = true;
      });
      if (key !== "normal") window.addEventListener("click", () => {
        state.pending = location.href === old.href && old.isConnected && onSource() && document.activeElement === old;
        if (!state.pending) return;
        const code = key === "Enter" ? "Enter" : "Tab";
        state.prevented = !old.dispatchEvent(new KeyboardEvent("keydown", {
          code, key: code, shiftKey: key === "Shift+Tab", altKey: altKey && code === "Tab",
          bubbles: true, cancelable: true,
        }));
      }, { once: true });
      return state;
    }, { from, key, altKey: tab === "Alt+Tab" });
    await page.keyboard.press("Enter");
    await ready(page, to);
    const read = () => probe.evaluate(async state => {
      for (let i = 0; i < 3; i++) await new Promise(requestAnimationFrame);
      const el = document.activeElement, rect = el.getBoundingClientRect();
      const bar = document.querySelector("#root header")?.getBoundingClientRect().bottom ?? 0;
      const chapter = document.querySelector("[data-article-head-position] > div:first-child > a");
      return { ...state, y: scrollY, doc: document.hasFocus(), delta: history.state?.idx - state.index,
        title: el === document.querySelector("#root article h1"), chapter: el === chapter,
        visible: rect.height > 0 && rect.top >= bar - 1 && rect.bottom <= innerHeight + 1 };
    });
    const arrival = await read();
    if (key !== "Tab") await page.keyboard.press(tab);
    const end = await read();
    await probe.dispose();
    run.checks.push({ label, expected: 0, arrival, end, peak: Math.max(arrival.y, end.y) });
    if (key !== "normal" && !arrival.pending) run.failures.push(label + " 전환 전 입력 미재현");
    if (key !== "normal" && arrival.prevented !== (key !== "Shift+Tab")) run.failures.push(label + " 입력 취소 오류");
    const stable = s => !s.blur && !s.other && s.doc && s.visible && s.y === 0 && s.delta === 1;
    if (!stable(arrival) || !(key === "Tab" ? arrival.chapter : arrival.title) || !stable(end) || !end.chapter) {
      run.failures.push(label + " 문서 초점, 방문 횟수 또는 첫 목차 링크 확인 실패");
    }
  }
}

async function check(page, run) {
  page.setDefaultTimeout(15_000);
  page.on("pageerror", (error) => run.failures.push(error.message.slice(0, 240)));
  await page.route("**/*", (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (request.method() !== "GET" || url.origin !== base.origin) return route.abort();
    if (request.isNavigationRequest() && request.frame() === page.mainFrame()) run.documents.push(url.pathname);
    return route.continue();
  });
  if (run.kind === "neighbor-keys") return neighborKeys(page, run);
  const delayed = run.kind === "delayed" || delayedLink(run.kind);
  if (delayed) {
    page.on("request", (request) => {
      const url = new URL(request.url());
      if (url.origin === base.origin && /\/assets\/embedding-model-fine-tuning-[^/]+\.js$/.test(url.pathname)) {
        run.chunk ??= request.url();
      }
    });
  }
  const start = await page.goto(address(first), { waitUntil: "domcontentloaded" });
  assert.ok(start?.ok(), "첫 번째 문서를 열지 못했다.");
  await ready(page, first);
  run.origin = await position(page, run.depth);
  if (run.kind === "hash") return hashOrigin(page, run);
  if (run.kind === "rotate") return rotate(page, run);
  if (delayed) {
    // 본문을 보류할 때는 먼저 저장된 방문 기록을 기준으로 삼는다. 스크롤 이벤트가
    // 늦으면 450ms 뒤에도 300ms 저장 타이머가 실행되기 전일 수 있다.
    if (run.origin.saved !== run.origin.y) {
      run.beforeSave = run.origin;
      await page.waitForFunction(y => scrollY === y && history.state?.articlePlace?.top === y,
        run.origin.y, { timeout: 1500 });
      run.origin = await snapshot(page);
      assert.equal(run.origin.y, run.beforeSave.y, "기록이 저장되기 전에 출발 위치가 바뀌었다.");
    }
    assert.equal(run.origin.saved, run.origin.y, "보류 실험 전에 출발 위치를 저장하지 못했다.");
    return interruptedLoad(page, run);
  }
  if (run.kind === "repeat") return secondVisit(page, run);
  const method = ["drawer", "cancel", "quick"].includes(run.kind) ? "spa" : run.kind;
  await leave(page, run, method);
  if (run.kind === "cancel") return cancelOnInput(page, run);
  if (run.kind === "drawer") {
    run.secondOrigin = await position(page, 2000);
    await openDrawer(page);
    await page.locator(menu + " button:focus").first().waitFor();
  }
  if (run.kind === "quick") {
    const previous = await position(page, 3700);
    run.secondOrigin = await page.evaluate(async () => {
      const start = performance.now();
      window.addEventListener("popstate", () => {
        window.__readingQuickLag = performance.now() - start;
      }, { capture: true, once: true });
      scrollTo({ top: 2000, behavior: "instant" });
      for (let i = 0; i < 2; i++) await new Promise(requestAnimationFrame);
      return { y: scrollY, saved: history.state?.articlePlace?.top, ms: performance.now() - start };
    });
    assert.equal(run.secondOrigin.y, 2000);
    assert.notEqual(previous.y, run.secondOrigin.y);
    assert.equal(run.secondOrigin.saved, previous.y, "이전 위치가 저장된 상태에서 출발하지 못했다.");
  }
  await back(page, run);
  if (run.kind === "quick") {
    run.secondOrigin.popMs = await page.evaluate(() => window.__readingQuickLag);
    assert.ok(run.secondOrigin.popMs < 300, "예약 저장 시각 전에 뒤로 가기를 완료하지 못했다.");
  }
  await stable(page, run, "뒤로", run.origin.y);
  if (run.kind === "drawer" || run.kind === "quick") {
    await page.goForward({ waitUntil: "commit" });
    await ready(page, second);
    await stable(page, run, "앞으로", run.secondOrigin.y);
  }
}

const jobs = widths.flatMap((width) => cases.flatMap((kind) => {
  if (kind === "neighbor-keys") return [{ width, height: width === 320 ? 568 : width === 390 ? 800 : 900, kind }];
  if (kind === "drawer" && width !== 390) return [];
  const positions = ["document", "sidebar", "spa"].includes(kind) ? depths : [delayedLink(kind) ? 33000 : 11200];
  return positions.map((depth) => ({ width, height: 900, kind, depth }));
}));
assert.ok(jobs.length, "실행할 검사 조합이 없다.");
for (const engine of engines) {
  const browser = createSweepBrowser(() => launchSweepEngine(engine), undefined, { measureMs: 60_000 });
  try {
    for (const job of jobs) {
      const run = { engine: engine.name(), ...job, documents: [], checks: [], failures: [] };
      runs.push(run);
      const label = [run.engine, run.width, run.kind, run.depth].join(" ");
      const settings = {
        viewport: { width: run.width, height: run.height }, reducedMotion: "reduce", serviceWorkers: "block", locale: "ko-KR",
      };
      try {
        await browser.withPage(label, settings, (page) => check(page, run));
      } catch (error) {
        run.failures.push(error.message.slice(0, 440));
        if (error instanceof SweepCleanupError) {
          run.cleanupError = String(error);
          throw error;
        }
      } finally {
        if (values.out) fs.writeFileSync(values.out, JSON.stringify(runs, null, 2) + "\n");
        console.log(label, run.navigation ?? "-", run.checks.map((s) => [s.expected, s.end.y, s.peak].join("/")).join(" "),
          run.failures.join(" | ") || "ok");
      }
      // WebKit에서 탭을 거듭 닫다 보면 다음 문서가 열리지 않을 때가 있다.
      // 뒤로·앞으로 가기를 포함한 한 시나리오가 끝난 뒤에만 엔진을 교체한다.
      if (engine === webkit) await browser.close();
    }
  } finally {
    await browser.close();
  }
}
if (runs.some((r) => r.failures.length)) process.exitCode = 1;
