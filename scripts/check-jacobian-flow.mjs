#!/usr/bin/env node
// node scripts/check-jacobian-flow.mjs --base http://127.0.0.1:4173/blog [--webkit]
import assert from "node:assert/strict";
import { parseArgs } from "node:util";
import { chromium, webkit } from "playwright";
import { articleHref } from "./lib/route-href.mjs";

const { values } = parseArgs({ options: {
  base: { type: "string", default: "http://127.0.0.1:4173/blog" }, webkit: { type: "boolean" },
} });
const browser = await (values.webkit ? webkit : chromium).launch();
const sizes = [[390, 800], [320, 568], [568, 320], [640, 800], [1024, 600], [1440, 900], [320, 568, 36], [915, 412, 36]];
const errors = [];

try {
  const page = await browser.newPage({ hasTouch: true, locale: "ko-KR", serviceWorkers: "block" });
  page.setDefaultTimeout(12000);
  page.on("pageerror", e => errors.push(e.message));
  const response = await page.goto(values.base.replace(/\/$/, "") + articleHref("ai/math-gradients-jacobians") + "/", {
    waitUntil: "domcontentloaded", timeout: 90000,
  });
  assert.ok(response.ok());
  const group = page.locator("#root [role=group]").filter({ has: page.locator(".jvp-flow") }).last();
  await group.waitFor({ timeout: 90000 });
  const render = () => page.evaluate(async () => {
    await document.fonts.ready;
    for (let i = 0; i < 3; i++) await new Promise(resolve => requestAnimationFrame(resolve));
  });
  const geometry = () => group.evaluate(g => {
    const frame = g.closest("figure").getBoundingClientRect();
    const control = g.querySelector("[data-viz-controls]").getBoundingClientRect();
    return [frame.height, control.top - frame.top, control.height];
  });

  for (const motion of ["no-preference", "reduce"]) {
    await page.emulateMedia({ reducedMotion: motion });
    for (const [width, height, font] of sizes) {
      const tag = [motion, width, height, font].join(" ");
      await page.setViewportSize({ width, height });
      await page.evaluate(f => {
        const style = document.documentElement.style;
        if (f) style.setProperty("font-size", f + "px", "important");
        else style.removeProperty("font-size");
      }, font);
      await render();
      for (const forward of [true, false]) {
        const board = group.locator(forward ? ".jvp-flow[data-direction=jvp]" : ".jvp-flow[data-direction=vjp]");
        await board.waitFor();
        const before = await geometry();
        for (const i of [1, 0]) {
          const button = board.locator("button").nth(i);
          await button.evaluate(n => n.scrollIntoView({ block: "center", behavior: "instant" }));
          await render();
          if (i === 1 && width === 390 && motion === "no-preference") {
            await group.press("Space");
            await render();
            assert.equal(await group.getByRole("button", { name: "일시정지" }).count(), 1, tag);
          }
          if (i) await button.tap();
          else await button.press("Enter");
          await render();
          const state = await board.evaluate(b => {
            const selected = [...b.querySelectorAll("button")].filter(n => n.getAttribute("aria-pressed") === "true");
            const product = b.querySelector('.jvp-products > [aria-hidden="false"]');
            const chosen = [...b.querySelectorAll('[data-wire="chosen"]')];
            const other = [...b.querySelectorAll('[data-wire="other"]')];
            const dest = [...b.querySelectorAll("[data-sum]")];
            const path = n => n.querySelector(".jvp-line");
            return {
              formulas: selected.map(n => n.querySelector("b").textContent),
              factors: [...product.children].map(n => n.textContent),
              terms: chosen.map(n => n.querySelector("text").textContent),
              destinations: dest.map(n => n.querySelector("text").textContent),
              lines: chosen.map(n => {
                const p = path(n), a = p.getPointAtLength(0), z = p.getPointAtLength(p.getTotalLength());
                return [a.x, a.y, z.x, z.y].map(Math.round);
              }),
              motion: chosen.map(n => getComputedStyle(path(n)).animationName),
              dashed: other.filter(n => getComputedStyle(path(n)).strokeDasharray !== "none").length,
              spill: Math.max(b.scrollWidth - b.clientWidth, document.documentElement.scrollWidth - innerWidth),
              button: Math.min(...[...b.querySelectorAll("button")].map(n => n.getBoundingClientRect().height)),
            };
          });
          const end = i ? 178 : 58;
          assert.deepEqual(state.lines, [58, 178].map(start => forward ? [106, start, 254, end] : [254, start, 106, end]), tag);
          assert.deepEqual(state.destinations, [(forward ? ["F₁ = x+y", "F₂ = xy"] : ["x", "y"])[i]], tag);
          assert.deepEqual(state.terms, (forward ? [["+0.01", "−0.02"], ["+0.03", "−0.04"]] : [["2", "−3"], ["2", "−2"]])[i], tag);
          assert.deepEqual(state.formulas, [(forward ? ["0.01 − 0.02 = −0.01", "0.03 − 0.04 = −0.01"] : ["2 − 3 = −1", "2 − 2 = 0"])[i]], tag);
          assert.deepEqual(state.factors, (forward ? [
            ["1 × 0.01 = 0.01", "1 × (−0.02) = −0.02"], ["3 × 0.01 = 0.03", "2 × (−0.02) = −0.04"],
          ] : [["2 × 1 = 2", "(−1) × 3 = −3"], ["2 × 1 = 2", "(−1) × 2 = −2"]])[i], tag);
          assert.equal(state.dashed, 2, tag);
          assert.deepEqual(state.motion, Array(2).fill(motion === "reduce" ? "none" : "jvp-trace"), tag);
          assert.ok(state.spill <= 2 && state.button >= 44, tag);
          assert.equal(await group.getByRole("button", { name: "일시정지" }).count(), 0, tag);
          const after = await geometry();
          assert.ok(after.every((n, j) => Math.abs(n - before[j]) <= 2), tag + " 조작부 이동");
        }
        await group.press(forward ? "ArrowRight" : "ArrowLeft");
        await render();
      }
      console.log(tag, "JVP 2개 · VJP 2개");
    }
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
