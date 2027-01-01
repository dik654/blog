#!/usr/bin/env node
// node scripts/check-reading-motion.mjs --base http://127.0.0.1:4173/blog [--webkit]
// 실제 재생 시간을 잰다. 글이나 기기 속도에 따라 약 40초가 걸린다.
import assert from "node:assert/strict";
import { parseArgs } from "node:util";
import { chromium, webkit } from "playwright";
import { articleHref } from "./lib/route-href.mjs";

const { values } = parseArgs({ options: {
  base: { type: "string", default: "http://127.0.0.1:4173/blog" }, webkit: { type: "boolean" },
} });
const browser = await (values.webkit ? webkit : chromium).launch();
try {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 }, reducedMotion: "reduce", serviceWorkers: "block",
  });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  const player = page.locator("[data-article-player]");
  const play = player.locator("[data-viz-mobile-controls] button").nth(1);
  async function open(route) {
    const response = await page.goto(values.base.replace(/\/$/, "") + articleHref(route) + "/", { waitUntil: "domcontentloaded" });
    assert.ok(response.ok(), route + " " + response.status());
    await player.waitFor();
    await page.evaluate(() => document.fonts.ready);
  }

  // 동작 줄이기를 켠 상태로 처음 들어와도 설정을 바꾼 뒤 직접 재생할 수 있어야 한다.
  await open("ai/tokenizer");
  for (const reduce of [true, false, true, false]) {
    await page.emulateMedia({ reducedMotion: reduce ? "reduce" : "no-preference" });
    await page.waitForFunction(disabled =>
      document.querySelector("[data-article-player] [data-viz-mobile-controls] button:nth-of-type(2)").disabled === disabled, reduce);
    if (reduce) {
      assert.equal(await player.locator("[data-reading]").count(), 0);
    } else {
      assert.equal(await play.getAttribute("aria-label"), "재생");
      await play.click();
      await page.waitForFunction(() => {
        const cues = [...document.querySelectorAll("[data-article-player] [data-reading]")];
        return cues.length === 4 && cues.every(el => el.getAnimations().some(animation => animation.playState === "running")) &&
          cues.some(el => Number(getComputedStyle(el).opacity) > 0.5);
      }, null, { timeout: 7000 });
    }
  }
  await play.click();
  assert.equal(await play.getAttribute("aria-label"), "재생");
  assert.equal(await player.evaluate(el => [...el.querySelectorAll("[data-reading]")].flatMap(n => n.getAnimations()).length), 0);
  console.log("토큰을 읽는 네 칸의 강조, 동작 줄이기 전환, 일시정지 확인");

  // 긴 장면 → 짧은 장면 → 긴 장면을 연속 재생한다. 실제 장면 전환 시각과 막대가 찬 비율을 대조한다.
  await open("ai/math-optimization-convexity");
  await player.focus();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowRight");
  assert.match(await player.locator("[data-scene-count]").textContent(), /^3\//);
  await page.keyboard.press("Space");
  const stats = await player.evaluate(async root => {
    const times = [];
    const start = performance.now();
    while (performance.now() - start < 60000) {
      const scene = Number(root.querySelector("[data-scene-count]").textContent.split("/")[0]);
      const now = performance.now();
      if (times.at(-1)?.scene !== scene) times.push({ scene, at: now, samples: [] });
      if (scene >= 6) break;
      const bar = root.querySelectorAll("[data-article-progress] > div")[scene - 1];
      const fraction = bar.firstElementChild.getBoundingClientRect().width / bar.getBoundingClientRect().width;
      times.at(-1).samples.push({ now, fraction });
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    return times.slice(0, -1).map(({ scene, at, samples }, i) => {
      const duration = times[i + 1].at - at;
      const errors = samples.map(({ now, fraction }) => Math.abs(fraction - (now - at) / duration));
      return { scene, ms: Math.round(duration), samples: samples.length, maxError: Math.max(...errors) };
    });
  });
  console.table(stats);
  assert.deepEqual(stats.map(s => s.scene), [3, 4, 5]);
  assert.ok(Math.min(stats[0].ms, stats[2].ms) > 1.5 * stats[1].ms);
  for (const { scene, samples, maxError } of stats) {
    assert.ok(samples >= 10 && maxError < 0.12, scene + "번 장면과 진행 막대가 맞지 않는다");
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
