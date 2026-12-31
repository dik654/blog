#!/usr/bin/env node
// node scripts/check-article-press.mjs --base http://127.0.0.1:4173/blog --engine both --out press.json
// 장면 높이를 뒤늦게 재더라도 누르고 있던 다음 버튼이 손을 뗄 때까지 제자리에 있어야 한다.
import assert from "node:assert/strict";
import fs from "node:fs";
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
const site = new URL(base);
assert.ok(site.protocol === "http:" && ["127.0.0.1", "localhost", "[::1]"].includes(site.hostname)
  && !site.username && !site.password && !site.search && !site.hash, "로컬 미리보기 주소만 쓸 수 있다.");
const engines = [chromium, webkit].filter((e) => values.engine === "both" || values.engine === e.name());
assert.ok(engines.length, "--engine에는 both, chromium, webkit 중 하나를 쓴다.");
const cases = [
  ["ai/triplet-metric-learning", "triplet-mining-funnel"],
  ["ai/sentence-embeddings", "sentence-vector-viz"],
];
const results = [];

// 지정한 그림의 높이 측정 신호만 보류한다. 실제로 관측된 항목과 원래 콜백을 그대로 쓴다.
function delayMeasurement(selector) {
  window.IntersectionObserver = new Proxy(window.IntersectionObserver, {
    construct(C, args, target) {
      const [callback, options] = args;
      if (options?.rootMargin !== "1500px 0px") return Reflect.construct(C, args, target);
      function relay(entries, observer) {
        const other = entries.filter((entry) => {
          if (!entry.isIntersecting || !entry.target.matches(selector)) return true;
          window.pressMeasurement = { root: entry.target, deliver: () => callback.call(observer, [entry], observer) };
          return false;
        });
        if (other.length) callback.call(observer, other, observer);
      }
      return Reflect.construct(C, [relay, options], target);
    },
  });
}

function watch(button) {
  const root = button.closest("[data-viz-id]");
  const title = root.querySelector("h4");
  const tabs = [...root.querySelectorAll("[data-viz-desktop-controls] button[aria-pressed]")];
  const labels = tabs.map((t) => t.textContent.trim().replace(/^\d+\s*·\s*/, ""));
  const selected = () => {
    const active = tabs.filter((t) => t.matches('[aria-pressed="true"]'));
    return active.length === 1 ? tabs.indexOf(active[0]) + 1 : 0;
  };
  if (tabs.length !== 4 || selected() !== 1 || title.textContent.trim() !== labels[0]) {
    throw new Error("네 장면 중 첫 장면에서 시작해야 한다.");
  }
  const rect = button.getBoundingClientRect();
  const x = Math.floor(rect.left + rect.width / 2), y = Math.floor(rect.top + rect.height / 2);
  const hit = () => button.contains(document.elementFromPoint(x, y));
  if (!hit() || button.disabled) throw new Error("다음 버튼이 가렸거나 비활성 상태다.");
  const state = { shift: 0, missed: false, clicks: 0, during: [], after: [] };
  let down;
  function sample() {
    const box = button.getBoundingClientRect();
    state.shift = Math.max(state.shift, Math.abs(box.top - down.top), Math.abs(box.left - down.left));
    state.missed ||= !hit() || button.disabled || !button.isConnected;
  }
  // 높이를 재며 잠시 거친 제목은 한 프레임 안에 복원되므로 변경 전 텍스트를 읽는다.
  const observer = new MutationObserver((changes) => {
    const log = state.up === undefined ? state.during : state.after;
    for (const change of changes) log.push(labels.indexOf(change.oldValue.trim()) + 1);
  });
  observer.observe(title, { subtree: true, characterData: true, characterDataOldValue: true });
  button.addEventListener("pointerdown", (e) => {
    if (!e.isTrusted || e.button !== 0) return;
    down = button.getBoundingClientRect();
    state.down = down.top;
    sample();
  });
  window.addEventListener("pointerup", (e) => {
    if (!down || !e.isTrusted) return;
    sample();
    state.up = button.getBoundingClientRect().top;
    state.missed ||= !e.composedPath().includes(button);
  }, true);
  button.addEventListener("click", (e) => {
    if (!e.isTrusted || !down) return;
    sample();
    state.clicks++;
  });
  return {
    x, y,
    async hold() {
      if (!down || state.up !== undefined) throw new Error("버튼을 누른 상태가 아니다.");
      if (window.pressMeasurement.root !== root) throw new Error("측정할 그림이 바뀌었다.");
      window.pressMeasurement.deliver();
      for (let i = 0; i < 8; i++) {
        await new Promise(requestAnimationFrame);
        sample();
      }
    },
    async finish() {
      for (let i = 0; i < 60; i++) {
        await new Promise(requestAnimationFrame);
        if (i >= 7 && state.after.includes(4)) break;
      }
      observer.disconnect();
      return { ...state, selected: selected(), scene: labels.indexOf(title.textContent.trim()) + 1 };
    },
  };
}

async function check(page, run) {
  const selector = '#root [data-article-content] [data-viz-id="' + run.id + '"]';
  page.setDefaultTimeout(10_000);
  page.on("pageerror", (error) => run.failures.push(error.message));
  await page.context().route("**/*", (r) =>
    new URL(r.request().url()).origin === site.origin && r.request().method() === "GET" ? r.continue() : r.abort());
  await page.routeWebSocket("**/*", (socket) => socket.close());
  await page.addInitScript(delayMeasurement, selector);
  const href = base + articleHref(run.route);
  const response = await page.goto(href + "/", { waitUntil: "domcontentloaded" });
  assert.equal(response?.status(), 200, "글을 불러오지 못했다.");
  assert.equal(response.url().replace(/\/$/, ""), href, "요청한 글의 응답이 아니다.");
  const next = page.locator(selector + ' [data-viz-mobile-controls] button[aria-label="다음 장면"]');
  await next.waitFor({ state: "visible" });
  await page.evaluate(() => document.fonts.ready);
  await next.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
  await page.waitForFunction(() => window.pressMeasurement?.root.isConnected);
  await next.evaluate(async () => { for (let i = 0; i < 8; i++) await new Promise(requestAnimationFrame); });
  assert.equal(page.url().replace(/\/$/, ""), href, "다른 주소가 열렸다.");
  assert.equal(await page.locator("#root [data-article-head]").getAttribute("data-article-head"), run.route, "다른 글이 열렸다.");
  const probe = await next.evaluateHandle(watch);
  const { x, y } = await probe.evaluate(({ x, y }) => ({ x, y }));
  // 누른 뒤에는 버튼을 따라가지 않는다. 처음 누른 화면 좌표에서 그대로 손을 뗀다.
  await page.mouse.move(x, y);
  await page.mouse.down();
  try { await probe.evaluate((p) => p.hold()); }
  finally { await page.mouse.up(); }
  const m = await probe.evaluate((p) => p.finish());
  run.measurement = m;
  await probe.dispose();
  if (m.up === undefined || m.shift > 1 || m.missed) run.failures.push("손을 떼기 전에 버튼이 움직였거나 가렸다.");
  if (m.clicks !== 1) run.failures.push("다음 버튼이 받은 클릭이 " + m.clicks + "회다.");
  if (m.scene !== 2 || m.selected !== 2) run.failures.push("두 번째 장면이 열리지 않았거나 선택 표시가 맞지 않는다.");
  if (m.during.length) run.failures.push("누르는 동안 장면을 바꿔 높이를 쟀다.");
  // 한 번의 클릭으로는 3·4번 제목에 도달할 수 없다. 두 제목이 모두 바뀌어야 측정을 끝까지 한 것이다.
  if (m.after.indexOf(3) < 0 || m.after.indexOf(4) <= m.after.indexOf(3)) run.failures.push("손을 뗀 뒤 전체 장면의 높이를 다시 재지 않았다.");
}

for (const engine of engines) {
  const browser = createSweepBrowser(() => launchSweepEngine(engine), undefined, { measureMs: 45_000 });
  try {
    for (const [route, id] of cases) {
      const run = { route, id, engine: engine.name(), failures: [] };
      results.push(run);
      const options = { viewport: { width: 390, height: 850 }, reducedMotion: "reduce", locale: "ko-KR", serviceWorkers: "block" };
      try {
        await browser.withPage(id, options, (page) => check(page, run));
      } catch (error) {
        run.failures.push(String(error.message).slice(0, 320));
        if (error instanceof SweepCleanupError) throw error;
      } finally {
        console.log(run.engine, id, run.measurement?.shift, run.measurement?.clicks, run.failures.join(", ") || "ok");
        if (values.out) fs.writeFileSync(values.out, JSON.stringify(results) + "\n");
      }
    }
  } finally {
    await browser.close();
  }
}
if (results.some((r) => r.failures.length)) process.exitCode = 1;
