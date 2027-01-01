#!/usr/bin/env node
// node scripts/check-calculation-pause.mjs --base http://127.0.0.1:4173/blog [--webkit]
// 브라우저 시계를 바꾸지 않고 실제 한 장면과 마지막 장면이 끝날 때까지 기다린다.
import assert from "node:assert/strict";
import { parseArgs } from "node:util";
import { chromium, webkit } from "playwright";
import { articleHref } from "./lib/route-href.mjs";

const { values } = parseArgs({ options: {
  base: { type: "string", default: "http://127.0.0.1:4173/blog" }, webkit: { type: "boolean" },
} });
const browser = await (values.webkit ? webkit : chromium).launch();
const examples = [
  ["tokenizer", "overview", ".token-process"],
  ["math-functions-composition", "overview", ".compose-live"],
  ["math-functions-derivatives-gradients", "chain-rule", ".chain-live"],
  ["math-gradients-jacobians", "jacobian", ".jr-live"],
  ["math-matrices-svd", "multiplication", ".product-live"],
  ["math-vectors-inner-products", "vector-addition", ".addition-stages"],
  ["tokenizer", "byte-level-tokenization", ".byte-board"],
  ["sparse-windowed-attention-patterns", "problem", ".mask-stages"],
  ["sparse-windowed-attention-patterns", "window", ".reach-range"],
  ["sparse-windowed-attention-patterns", "hybrid", ".kv-lengths"],
  ["math-gradients-jacobians", "gradient-direction", ".gp-live"],
  ["tokenizer", "viterbi", ".viterbi-live"],
  ["sparse-windowed-attention-patterns", "rolling-buffer", ".rb-live"],
  ["sparse-windowed-attention-patterns", "boundary", ".nsa-branches"],
];
try {
  const page = await browser.newPage({
    viewport: { width: 390, height: 800 }, hasTouch: true, locale: "ko-KR",
    reducedMotion: "no-preference", serviceWorkers: "block",
  });
  // 같은 글의 다른 예를 열 때도 문서를 새로 요청하므로 HTTP 상태와 본문을 함께 확인한다.
  await page.route("**/*", route => route.continue());
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  for (const [slug, id, selector] of examples) {
    const url = values.base.replace(/\/$/, "") + articleHref("ai/" + slug) + "/#" + id;
    if (new URL(page.url()).pathname === new URL(url).pathname) await page.goto("about:blank");
    const response = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 90000 });
    assert.ok(response.ok(), url);
    const group = page.locator("#root [data-viz-canvas][role=group]").filter({ has: page.locator(selector) }).first();
    await group.waitFor({ timeout: 90000 });
    await group.evaluate(async el => {
      await document.fonts.ready;
      el.scrollIntoView({ block: "center", behavior: "instant" });
      for (let i = 0; i < 4; ++i) await new Promise(requestAnimationFrame);
    });
    const play = group.locator("[data-viz-mobile-controls] button:not([data-viz-step])");
    await play.tap();
    const paused = await group.evaluate(async root => {
      const wait = () => new Promise(requestAnimationFrame);
      const button = root.querySelector("[data-viz-mobile-controls] button:not([data-viz-step])");
      const steps = [...root.querySelectorAll("[data-viz-desktop-controls] [aria-pressed]")];
      const selected = () => steps.findIndex(b => b.getAttribute("aria-pressed") === "true");
      const started = performance.now();
      while (selected() === 0 && performance.now() - started < 15000) await wait();
      await wait();
      const effects = root.getAnimations({ subtree: true }).filter(a =>
        a.playState === "running" && !a.effect.target.closest("[data-viz-controls], [inert]"));
      button.click();
      await wait();
      await Promise.all(effects.map(a => a.ready));
      const before = effects.map(a => a.currentTime);
      await new Promise(resolve => setTimeout(resolve, 350));
      const frozen = effects.every((a, i) => a.playState === "paused" && a.currentTime === before[i]);
      const pending = root.querySelectorAll("[data-pipeline-stages] [data-pending]").length;
      const step = selected();
      button.click();
      await wait();
      await wait();
      const resumed = effects.every((a, i) => a.currentTime >= before[i] && ["running", "finished"].includes(a.playState));
      return { frozen, pending, step, resumed, count: effects.length };
    });
    console.log(slug, id, paused);
    assert.equal(paused.step, 1);
    assert.ok(paused.count > 0 && paused.frozen && paused.resumed, selector);
    if (selector === ".token-process") assert.equal(paused.pending, 3);
    // 버튼 일부만 남긴 상태에서 계산이 보이지 않으면 다음 장면으로 진행하지 않는다.
    const edge = await group.evaluate((root, selector) => {
      const stage = root.querySelector(".attention-plot") ?? root.querySelector(selector);
      window.scrollBy({ top: stage.getBoundingClientRect().bottom - 2, behavior: "instant" });
      return { end: stage.getBoundingClientRect().bottom, group: root.getBoundingClientRect().bottom };
    }, selector);
    assert.ok(edge.end >= 0 && edge.end < 4 && edge.group > edge.end, selector);
    await page.waitForFunction(el => el.getAttribute("aria-label") !== "일시정지", await play.elementHandle());
    assert.equal(await group.locator("[data-viz-desktop-controls] [aria-pressed]").nth(1).getAttribute("aria-pressed"), "true");
    // 화면 밖으로 나갔다 돌아와도 같은 계산을 보고 있어야 한다.
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await page.waitForFunction(el => el.getAttribute("aria-label") !== "일시정지", await play.elementHandle());
    await group.evaluate(el => el.scrollIntoView({ block: "center", behavior: "instant" }));
    await group.press("ArrowLeft");
    const steps = group.locator("[data-viz-desktop-controls] button[aria-pressed]");
    assert.equal(await steps.first().getAttribute("aria-pressed"), "true");
    // 가로로 돌리면 일부 그림의 바깥 틀이 display: contents가 된다.
    // 화면에 남아 있는 계산이 실제로 다음 단계까지 재생되는지 터치로 확인한다.
    const center = () => group.evaluate(async el => {
      await document.fonts.ready;
      for (let i = 0; i < 3; i++) await new Promise(requestAnimationFrame);
      el.scrollIntoView({ block: "center", behavior: "instant" });
      for (let i = 0; i < 3; i++) await new Promise(requestAnimationFrame);
    });
    await page.setViewportSize({ width: 568, height: 320 });
    await center();
    await play.tap();
    await page.waitForFunction(b => b.getAttribute("aria-pressed") === "true",
      await steps.nth(1).elementHandle(), { timeout: 15000 });
    assert.equal(await play.getAttribute("aria-label"), "일시정지", selector);
    // 회전하면서 계산이 화면 밖으로 밀리면 멈출 수 있다. 같은 위치에서 이어 볼 수 있어야 한다.
    await page.setViewportSize({ width: 390, height: 800 });
    await center();
    assert.equal(await steps.nth(1).getAttribute("aria-pressed"), "true", selector);
    if (await play.getAttribute("aria-label") !== "일시정지") await play.tap();
    await page.waitForFunction(b => b.getAttribute("aria-pressed") === "true",
      await steps.nth(2).elementHandle(), { timeout: 15000 });
    await play.tap();
    await group.press("ArrowLeft");
    await group.press("ArrowLeft");
    assert.equal(await steps.first().getAttribute("aria-pressed"), "true", selector);
    if (selector === ".token-process") {
      const prompts = group.locator("[data-pipeline-stages] [data-pending]");
      const answer = "[1, 10, 20, 30, 2]";
      const description = await group.evaluate(root => {
        const figure = root.closest("figure");
        return (document.getElementById(figure.getAttribute("aria-describedby")) ?? figure.querySelector("figcaption")).innerText;
      });
      assert.ok(!description.includes(answer));
      assert.equal(await prompts.count(), 4);
      await group.press("ArrowRight");
      assert.equal(await prompts.count(), 3);
      assert.ok(!(await group.locator("[data-pipeline-stages]").innerText()).includes(answer));
      await group.locator("[data-pipeline-stages] button").nth(2).tap();
      assert.equal(await prompts.count(), 2);
    }
    if (selector !== ".token-process" && selector !== ".chain-live") continue;

    // 끝 장면에 들어가자마자 멈추지 않는다. 기존 49가 사라지거나 EOS보다 목록이 먼저 나오면 실패다.
    const last = (await steps.count()) - 1;
    await steps.nth(last - 1).evaluate(b => b.click());
    await group.press("Space");
    const arrival = await group.evaluate(async (root, last) => {
      const buttons = root.querySelectorAll("[data-viz-desktop-controls] [aria-pressed]");
      const button = root.querySelector("[data-viz-mobile-controls] button:not([data-viz-step])");
      const start = performance.now();
      while (buttons[last].getAttribute("aria-pressed") !== "true" && performance.now() - start < 15000) {
        await new Promise(requestAnimationFrame);
      }
      const alpha = s => root.querySelector(s) && +getComputedStyle(root.querySelector(s)).opacity;
      const original = root.querySelector(".chain-live [data-original-area]");
      return { playing: button.getAttribute("aria-label"),
        base: original?.textContent === "49" && original.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }),
        sequence: alpha("[data-pipeline-stages] output"), end: alpha(".token-end:last-child") };
    }, last);
    assert.equal(arrival.playing, "일시정지");
    if (selector === ".chain-live") assert.equal(arrival.base, true);
    else assert.ok(arrival.sequence === 0 && arrival.end === 0);
    await page.waitForFunction(el => el.getAttribute("aria-label") !== "일시정지", await play.elementHandle());
    assert.equal(await steps.last().getAttribute("aria-pressed"), "true");
    await play.tap();
    assert.equal(await steps.first().getAttribute("aria-pressed"), "true");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForFunction(el => el.disabled, await play.elementHandle());
    await group.press("ArrowRight");
    assert.equal(await steps.nth(1).getAttribute("aria-pressed"), "true");
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.waitForFunction(el => !el.disabled, await play.elementHandle());
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
