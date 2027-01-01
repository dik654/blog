#!/usr/bin/env node
// node scripts/check-article-input.mjs --base http://127.0.0.1:4173/blog [--out report.json]
// 기본으로 Chromium과 WebKit을 차례로 연다. --engine chromium 또는 --engine webkit으로 한 엔진만 돌린다.
import assert from "node:assert/strict";
import fs from "node:fs";
import { parseArgs } from "node:util";
import { chromium, webkit } from "playwright";
import { createSweepBrowser, launchSweepEngine, SweepCleanupError } from "./lib/sweep-browser.mjs";

const { values } = parseArgs({ options: {
  base: { type: "string", default: "http://127.0.0.1:4173/blog" },
  engine: { type: "string", default: "both" }, out: { type: "string" }, realtime: { type: "boolean" },
} });
const base = values.base.replace(/\/$/, "");
const site = new URL(base);
assert.ok(["localhost", "127.0.0.1", "[::1]"].includes(site.hostname) && site.protocol === "http:", "로컬 미리보기가 필요하다.");
const engines = [chromium, webkit].filter((e) => values.engine === "both" || e.name() === values.engine);
assert.ok(engines.length, "--engine both, chromium, webkit 중 하나를 쓴다.");
const tokenizer = { slug: "tokenizer", width: 320, height: 568, section: "wordpiece", count: 5 };
const bert = { slug: "bert-input-packing", width: 360, height: 640, section: "aligned-tensors", count: 4 };
const head = "#root [data-article-big-picture]";
const group = head + " [data-article-player]";
const buttons = group + " [data-viz-mobile-controls] button";
const jump = head + " [data-flow-target]";
const results = [];

// OS 설정에 따라 WebKit은 일반 Tab으로 버튼을 건너뛴다. 앱과 독립된 기본 버튼으로 먼저 판별한다.
async function tabKey(page) {
  for (const key of ["Tab", "Alt+Tab"]) {
    await page.setContent("<button>test</button>");
    await page.keyboard.press(key);
    if (await page.locator("button:focus").count()) return key;
  }
  throw Error("기본 버튼까지 키보드로 이동할 수 없다.");
}

async function tabTo(page, key, selector) {
  for (let i = 0; i < 24; i++) {
    await page.keyboard.press(key);
    if (await page.evaluate((s) => document.activeElement.matches(s), selector)) return;
  }
  throw Error("Tab 순서에서 빠진 요소 " + selector);
}

async function settle(page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    let previous = scrollY, stable = 0;
    for (let i = 0; i < 210; i++) {
      await new Promise(requestAnimationFrame);
      stable = previous === scrollY ? stable + 1 : 0;
      previous = scrollY;
      if (stable >= 5) return;
    }
    throw Error("스크롤이 멈추지 않았다.");
  });
}

// 1440px에서 1 → 3 → 1 → 3을 눌렀을 때 WebKit에서 그림보다 제목이 늦게 나타난 사례다.
// 입력 전에 기록을 준비한다. 동작을 줄인 화면에서 새 그림이 보인 프레임부터 판정한다.
async function checkTitleFrames(page, run) {
  await page.goto(base + "/cs/gpu/hw-memory/", { waitUntil: "domcontentloaded" });
  assert.ok(await page.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches), "동작 줄이기 설정 확인");
  const tabs = page.locator(group + " [data-viz-desktop-controls] button[aria-pressed]:visible");
  await tabs.first().waitFor();
  await settle(page);
  assert.equal(await tabs.first().getAttribute("aria-pressed"), "true");
  for (const index of [2, 0, 2]) {
    const tab = tabs.nth(index);
    const handle = await tab.evaluateHandle((button, k) => {
      const scene = button.closest("[data-article-player]").querySelectorAll("[data-article-scene]")[k];
      const svg = scene.querySelector("svg[role=img]");
      const title = scene.querySelector("[data-se-text=title]");
      const records = [];
      const visible = (el) => el.getClientRects().length > 0 && getComputedStyle(el).visibility === "visible";
      function sample(time) {
        const selected = button.getAttribute("aria-pressed") === "true" && !scene.closest("[inert],[aria-hidden=true]");
        const graphic = visible(svg) && [...svg.querySelectorAll("[data-se=node]")].some(visible);
        const css = getComputedStyle(title);
        const text = title.innerText.trim();
        const ready = !document.hidden && selected && graphic;
        const shown = visible(title) && !!text && (svg.getAttribute("aria-label") ?? "").endsWith(text);
        records.push({
          time, selected, graphic, ready, shown,
          ...(selected && !shown ? {
            raw: title.textContent, text, visibility: css.visibility, parent: getComputedStyle(title.parentElement).visibility,
            transition: [css.transitionProperty, css.transitionDuration, css.transitionDelay],
            animations: title.getAnimations().map((a) => [a.transitionProperty, a.playState]),
          } : {}),
        });
        if (records.length < 8) requestAnimationFrame(sample);
      }
      button.addEventListener("click", () => requestAnimationFrame(sample), { once: true, capture: true });
      return records;
    }, index);
    try {
      await tab.click();
      const frames = await handle.evaluate(async (rows) => {
        for (let i = 0; i < 12 && rows.length < 8; i++) await new Promise(requestAnimationFrame);
        return rows;
      });
      run.trace.push({ step: "title-" + (index + 1), frames });
      if (frames.length !== 8 || !frames.at(-1).ready) run.failures.push("새 장면의 그림을 확인할 수 없다.");
      if (frames.some((r) => r.ready && !r.shown)) run.failures.push((index + 1) + "번째 장면의 그림과 제목이 함께 나타나지 않았다.");
    } finally {
      await handle.dispose();
    }
  }
}

// 절 첫 그림은 글 맨 위 그림과 다른 레이아웃을 쓴다. 양 끝에서 꺼지는 버튼이 초점을 잃기 쉽다.
async function checkSectionFocus(page, run) {
  const scrolled = run.mode === "scrolled";
  if (scrolled) await page.goto(base + "/cs/ai/" + run.slug + "/", { waitUntil: "domcontentloaded" });
  const row = '#root [data-article-content] section#overview > :is(h2,header) + figure [data-viz-mobile-controls]';
  const controls = page.locator(row);
  await controls.waitFor();
  const arrows = controls.locator("button");
  const count = await controls.evaluate((element) =>
    element.parentElement.querySelectorAll("[data-viz-desktop-controls] [aria-pressed]").length,
  );
  assert.ok(count > 1, "여러 장면이 있는 절 그림이 필요하다.");
  await controls.scrollIntoViewIfNeeded();
  await arrows.nth(2).focus();
  await settle(page);
  if (scrolled) {
    // Tab 진입 때의 화면 보정이 끝난 뒤 독자가 정한 위치에서 양쪽 끝까지 이동한다.
    const before = await controls.evaluate((row) => {
      const box = row.getBoundingClientRect();
      return { y: scrollY, center: (box.top + box.bottom) / 2 };
    });
    const target = run.height * (before.center > run.height / 2 ? 0.4 : 0.6);
    await page.mouse.move(run.width / 2, run.height / 2);
    await page.mouse.wheel(0, Math.round(before.center - target));
    await page.waitForFunction((y) => Math.abs(scrollY - y) > 1, before.y);
    await settle(page);
    assert.ok(await controls.evaluate((row) => {
      const box = row.getBoundingClientRect();
      return box.top > document.querySelector("#root header").getBoundingClientRect().bottom && box.bottom < innerHeight;
    }), "휠 이동 후 조작부가 가려졌다.");
  }
  const states = [];
  run.sectionControls = states;
  async function expectFocus(index, target) {
    await settle(page);
    const state = await controls.evaluate((element) => ({
      selected: [...element.parentElement.querySelectorAll("[data-viz-desktop-controls] [aria-pressed]")]
        .findIndex((button) => button.getAttribute("aria-pressed") === "true"),
      focused: [...element.querySelectorAll("button")].indexOf(document.activeElement),
      enabled: document.activeElement.matches("button:enabled"),
      y: scrollY,
    }));
    states.push(state);
    assert.equal(state.selected, index, "절 그림 장면이 다르다.");
    assert.equal(state.focused, target, "절 그림의 화살표에서 초점이 빠졌다.");
    assert.ok(state.enabled && Math.abs(state.y - states[0].y) <= 1, "사용할 수 없는 버튼이거나 문서가 움직였다.");
  }
  await expectFocus(0, 2);
  for (let i = 1; i < count; i++) {
    await page.keyboard.press("Enter");
    await expectFocus(i, i === count - 1 ? 0 : 2);
  }
  for (let i = count - 2; i >= 0; i--) {
    await page.keyboard.press("Space");
    await expectFocus(i, i === 0 ? 2 : 0);
  }
  if (scrolled) return;
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const play = arrows.nth(1);
  await page.waitForFunction((s) => !document.querySelectorAll(s + " button")[1].disabled, row);
  await play.focus();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.waitForFunction((s) => document.querySelectorAll(s + " button")[1].disabled, row);
  await expectFocus(0, 2);
}


async function check(page, run) {
  const { slug, count, width, height, section, mode, tab } = run;
  const timed = mode === "autoplay";
  if (mode !== "touch" && !values.realtime) await page.clock.install();
  // 한 장면의 재생 시간 상한은 15초다. 실제 타이머로도 같은 단계를 재현할 수 있다.
  const interval = () => values.realtime ? page.waitForTimeout(16_000) : page.clock.fastForward(16_000);
  const response = await page.goto(base + "/cs/ai/" + slug + "/", { waitUntil: "domcontentloaded" });
  assert.ok(response?.ok(), "HTTP " + response?.status());
  await page.locator(group).waitFor();
  assert.deepEqual(await page.evaluate(() => [innerWidth, innerHeight]), [width, height], "실제 화면 크기");
  await page.locator("#root [data-article-content] #" + section + " h2").first().waitFor();
  const press = (key) => page.keyboard.press(key);
  const waitForSection = () => page.waitForURL((url) => url.hash === "#" + section);

  // 화면에 보이는 장면만 읽고, 제목·버튼·초점이 같은 대상을 가리키는지 대조한다.
  async function read(step, expected) {
    await settle(page);
    const observe = () => page.evaluate(({ head, group, buttons, jump, section }) => {
      const visible = (n) => n.getClientRects().length && getComputedStyle(n).visibility === "visible" && !n.closest("[inert],[aria-hidden=true]");
      const shown = (s) => [...document.querySelectorAll(s)].filter(visible);
      const root = document.querySelector(group);
      const link = shown(jump);
      const scene = shown(group + " [data-article-scene]");
      if (scene.length !== 1 || link.length !== 1) throw Error("그림과 절 버튼은 각각 하나만 활성화돼야 한다.");
      const svg = scene[0].querySelector("svg[role=img]");
      const heading = scene[0].querySelector("[data-se-text=title]");
      const title = heading && visible(heading) ? heading.innerText.trim() : "";
      const titleStyle = heading && getComputedStyle(heading);
      // 속성마다 해당하는 시간과 지연을 짝짓는다. 나중에 나온 visibility가 all을 덮어쓸 수 있다.
      const properties = titleStyle?.transitionProperty.split(/,\s*/) ?? [];
      const slot = properties.findLastIndex((name) => name === "all" || name === "visibility");
      const seconds = (list) => {
        const values = list.split(/,\s*/);
        const item = values[slot % values.length];
        return parseFloat(item) / (item.endsWith("ms") ? 1000 : 1);
      };
      const animatesVisibility = slot >= 0 && seconds(titleStyle.transitionDuration) + seconds(titleStyle.transitionDelay) > 0;
      const dest = document.querySelector("#root [data-article-content] #" + section);
      const focus = document.activeElement;
      const bar = document.querySelector("#root header").getBoundingClientRect().bottom;
      function box(n) {
        const { left, right, top, bottom, width, height } = n.getBoundingClientRect();
        const x = Math.floor((left + right) / 2), y = Math.floor((top + bottom) / 2);
        const inside = left >= -0.5 && right <= innerWidth + 0.5 && top >= bar - 0.5 && bottom <= innerHeight + 0.5;
        return { left, right, top, bottom, width, height, x, y, inside, hit: n.contains(document.elementFromPoint(x, y)) };
      }
      const nav = shown(buttons);
      const f = box(focus);
      // SVG에 남겨 둔 위아래 여백은 가려져도 된다. 실제 글자와 노드, 선을 기준으로 읽는다.
      const shapes = [...svg.querySelectorAll('text[data-se], [data-se="node"], [data-se="edge"]')].filter(visible);
      const reference = root.querySelector("[data-scene-ref]").dataset.sceneRef;
      const target = [...document.querySelector(head + " [data-article-head-targets]").children].indexOf(link[0].parentElement) + 1;
      const covered = shapes.filter((n) => !box(n).inside).map((n) => n.textContent || n.dataset.se);
      const focusName = focus === root ? "group" : focus === link[0] ? "jump" : focus.tagName;
      const [n, total] = root.querySelector("[data-scene-count]").textContent.split("/").map(Number);
      return {
        n, total, hash: location.hash, y: scrollY, focus: focusName, inSection: dest.contains(focus),
        focusTop: f.top, onScreen: focus !== document.body && visible(focus) && f.bottom > bar && f.top < innerHeight
          && f.left < innerWidth && f.right > 0,
        heading: box(dest.querySelector("h2")), link: box(link[0]), svg: box(svg), bar, covered,
        question: box(root.querySelector("[data-se-text=small]")),
        position: box(root.closest("[data-article-head]").querySelector("[data-article-head-position]")),
        keys: nav.map((b) => ({ ...box(b), name: b.getAttribute("aria-label"), disabled: b.disabled, focused: focus === b })),
        reference, target, shapes: shapes.length, animatesVisibility,
        synced: shapes.length > 0 && !!title && link[0].textContent.includes(title) && reference.endsWith("-" + n) && target === n,
        reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
        scroll: getComputedStyle(document.documentElement).scrollBehavior,
      };
    }, { head, group, buttons, jump, section });
    let state = await observe();
    // WebKit에서 전환 직후 SVG가 새로 배치되기 전에는 그 안의 글자가 아직 측정되지 않을 수 있다.
    if (state.shapes === 0) {
      run.trace.push({ step: step + "-pending", ...state });
      await settle(page);
      state = await observe();
    }
    run.trace.push({ step, ...state });
    assert.equal(state.total, count, step);
    assert.equal(state.n, expected, step);
    assert.ok(state.synced, step + " 장면·절 버튼 불일치");
    const [prev, play, next] = state.keys;
    assert.equal(state.keys.length, 3);
    assert.equal(prev.name, "이전 장면");
    assert.equal(next.name, "다음 장면");
    assert.equal(prev.disabled, expected === 1);
    assert.equal(next.disabled, expected === count);
    assert.equal(state.reduced, !timed);
    if (state.reduced) assert.equal(state.animatesVisibility, false, step + " 제목 표시 전환");
    assert.equal(play.disabled, !timed);
    if (!timed) assert.equal(state.scroll, "auto", "동작 축소 중 문서 스크롤");
    if (mode === "keyboard" && (state.focus === "group" || prev.focused || next.focused)) {
      const room = height - next.bottom;
      for (const [label, rect] of [["질문", state.question], ["현재 위치", state.position]]) {
        if (rect.top < state.bar - 0.5 && state.bar + 3 - rect.top <= room) {
          run.failures.push(step + " 조작부와 함께 보일 수 있는 " + label + " 가림");
        }
      }
      if (state.covered.length) run.failures.push(step + " 그림 가림 " + state.covered.slice(0, 4).join(", "));
      if (!state.keys.every((b) => b.inside && b.hit)) run.failures.push(step + " 키보드 조작부 가림");
    }
    return state;
  }

  const first = await read("start", 1);
  if (mode === "touch") {
    // 버튼이 보이는 데 필요한 만큼만 스크롤한다. Playwright의 자동 스크롤은 쓰지 않는다.
    await page.evaluate((bottom) => scrollBy({ top: Math.ceil(Math.max(0, bottom - innerHeight)), behavior: "instant" }), first.keys[2].bottom);
    const initial = await read("ready", 1);
    let state = initial;
    const reachable = () => {
      assert.ok(state.svg.inside && state.svg.bottom <= state.keys[0].top + 0.5, "버튼이 보일 때 그림이 가려졌다.");
      for (const [i, b] of state.keys.entries()) {
        assert.ok(b.inside && b.hit && b.width >= 44 && b.height >= 44, "조작부 잘림 " + b.name);
        assert.ok(Math.abs(b.y - initial.keys[i].y) <= 1 && Math.abs(b.x - initial.keys[i].x) <= 1, "버튼이 움직였다.");
      }
    };
    reachable();
    async function tap(index, n) {
      const { x, y, name } = initial.keys[index];
      await page.touchscreen.tap(x, y);
      state = await read(name, n);
      reachable();
    }
    await tap(0, 1);
    for (let n = 2; n <= count; n++) await tap(2, n);
    await tap(2, count);
    for (let n = count - 1; n >= 3; n--) await tap(0, n);
    await page.evaluate((s) => document.querySelector(s + ":not([tabindex='-1'])").scrollIntoView({ block: "center", behavior: "instant" }), jump);
    const { link } = await read("touch-jump", 3);
    assert.ok(link.inside && link.hit, "절 이동 버튼이 가려졌다.");
    await page.touchscreen.tap(link.x, link.y);
    await waitForSection();
    assert.ok((await read("touch-arrival", 3)).heading.inside, "터치로 선택한 절이 가려졌다.");
    return;
  }

  await tabTo(page, tab, group);
  if (timed) {
    // 실제 자동 진행을 먼저 관찰해야 애초에 타이머가 돌지 않은 실행이 통과하지 않는다.
    await page.locator(buttons + '[aria-label="일시정지"]').waitFor();
    await interval();
    const moving = await read("auto-advanced", 2);
    assert.equal(moving.focus, "group");
    assert.equal(moving.keys[1].name, "일시정지");
    await tabTo(page, tab, jump);
    const paused = await read("pause-on-focus", 2);
    assert.equal(paused.keys[1].name, "재생");
    assert.ok(paused.link.inside && paused.link.hit);
    const focused = await page.evaluateHandle(() => document.activeElement);
    await interval();
    const held = await read("pause-held", 2);
    assert.ok(held.focus === "jump" && await focused.evaluate((n) => n === document.activeElement), "자동 재생 중 초점 이탈");
    await press("Enter");
    await waitForSection();
    const opened = await read("pause-enter", 2);
    assert.ok(opened.inSection && opened.focus === "H2" && opened.heading.inside, "멈춘 장면의 절로 이동 실패");
    return;
  }

  const start = await read("group", 1);
  await press("Space");
  if (slug === tokenizer.slug) {
    await interval();
    assert.equal((await read("reduce-held", 1)).focus, "group");
  }
  await press("ArrowLeft");
  assert.equal((await read("start-boundary", 1)).y, start.y);
  for (let i = 0; i < count; i++) await press("ArrowRight");
  assert.equal((await read("end-boundary", count)).focus, "group");
  for (let i = count; i > 2; i--) await press("ArrowLeft");
  await tabTo(page, tab, buttons + '[aria-label="이전 장면"]');
  await press("Space");
  assert.ok((await read("first", 1)).keys[2].focused, "첫 장면에서 다음 버튼 초점 누락");
  for (let i = 1; i < count; i++) await press("Enter");
  assert.ok((await read("last", count)).keys[0].focused, "끝 장면에서 이전 버튼 초점 누락");
  for (let i = count; i > 3; i--) await press("Space");
  await tabTo(page, tab, jump);
  const before = await read("jump", 3);
  assert.ok(before.focus === "jump" && before.link.hit && before.link.inside, "선택한 절 이동 버튼이 보이지 않는다.");
  await press("Enter");
  await waitForSection();
  const landed = await read("enter", 3);
  assert.ok(landed.inSection && landed.focus === "H2" && landed.heading.inside, "절 제목의 초점이나 위치가 잘못됐다.");
  const onward = async (label) => {
    await press(tab);
    const next = await read(label, 3);
    if (!next.inSection || !next.onScreen) run.failures.push(label + " 절 밖으로 초점 이탈");
  };
  await onward("tab");
  for (let i = 1; i <= 2; i++) {
    await page.goBack({ waitUntil: "commit" });
    const back = await read("back-" + i, 3);
    if (back.hash || back.focus !== "jump" || !back.link.inside || !back.link.hit) run.failures.push("뒤로 " + i + " 절 버튼 복원 실패");
    if (i === 2) break;
    await page.goForward({ waitUntil: "commit" });
    const forward = await read("forward", 3);
    // WebKit은 본문으로 초점을 초기화한 뒤 다음 Tab부터 해당 절 안에서 탐색하기도 한다.
    if (forward.hash !== "#" + section || (!forward.heading.inside && !(forward.inSection && forward.onScreen))) run.failures.push("앞으로 이동 위치 오류");
    if (forward.focus !== "BODY" && !forward.inSection) run.failures.push("앞으로 이동 후 초점이 절 밖에 남았다.");
    await onward("tab-after-forward");
  }
}

// 같은 장면에서 폭만 바꿀 때 높이 측정 때문에 화살표가 꺼지거나 초점이 사라지면 안 된다.
async function checkSceneResize(page, run) {
  const { slug, section, tab } = run;
  const response = await page.goto(base + "/cs/ai/" + slug + "/#" + section, { waitUntil: "domcontentloaded" });
  assert.ok(response?.ok(), "HTTP " + response?.status());
  const scope = "#root [data-article-content] #" + section + " figure[data-viz=modern]";
  const figure = page.locator(scope).first();
  const keyboard = figure.locator('[role=group][tabindex="0"]').first();
  await keyboard.waitFor();
  await settle(page);
  const mobile = '[data-viz-mobile-controls] button[aria-label="다음 장면"]';
  const desktop = '[data-viz-desktop-controls] button[aria-pressed=true]';

  async function assertControl(width, expected, index) {
    await settle(page);
    const state = await figure.evaluate((f, selector) => {
      const el = document.activeElement;
      const r = el.getBoundingClientRect();
      const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      const tabs = [...f.querySelectorAll("[data-viz-desktop-controls] button[aria-pressed]")];
      return {
        width: innerWidth,
        selected: tabs.findIndex((b) => b.getAttribute("aria-pressed") === "true") + 1,
        focus: el.getAttribute("aria-label") || el.textContent.trim().slice(0, 32),
        correct: el === f.querySelector(selector) && el.matches("button:enabled"),
        visible: !!r.height && el.contains(hit),
      };
    }, expected);
    run.trace.push(state);
    assert.equal(state.width, width);
    assert.equal(state.selected, index, "폭이 바뀌면서 장면이 바뀌었다.");
    assert.ok(state.correct && state.visible, width + "px 초점이 다른 곳이나 가려진 버튼에 있다. " + state.focus);
  }

  for (const [start, end] of [[320, 390], [639, 640], [640, 639]]) {
    await page.setViewportSize({ width: start, height: run.height });
    await settle(page);
    await figure.evaluate((f) => f.scrollIntoView({ block: "center", behavior: "instant" }));
    await keyboard.focus();
    const index = await figure.evaluate((f) => [...f.querySelectorAll("[data-viz-desktop-controls] button[aria-pressed]")]
      .findIndex((b) => b.getAttribute("aria-pressed") === "true"));
    assert.ok(index >= 0);
    for (let i = index; i !== 1; i += Math.sign(1 - i)) {
      await page.keyboard.press(i > 1 ? "ArrowLeft" : "ArrowRight");
    }
    await settle(page);
    const initial = start < 640 ? mobile : desktop;
    await tabTo(page, tab, scope + " " + initial);
    await assertControl(start, initial, 2);
    await page.setViewportSize({ width: end, height: run.height });
    await assertControl(end, end < 640 ? mobile : desktop, 2);
    if (end < 640) {
      await page.keyboard.press("Enter");
      await assertControl(end, run.count === 3 ? mobile.replace("다음", "이전") : mobile, 3);
    }
  }
  // 초점이 있더라도 이미 다음 절을 읽고 있으면 이전 그림으로 강제로 돌아가지 않는다.
  await page.evaluate(() => window.scrollBy({ top: 3000, behavior: "instant" }));
  await settle(page);
  const left = () => figure.evaluate((el) => el.getBoundingClientRect().bottom < 0);
  assert.ok(await left(), "다음 절까지 스크롤되지 않았다.");
  await page.setViewportSize({ width: 640, height: run.height });
  await settle(page);
  assert.ok(await left(), "폭을 바꾸자 이미 지나간 그림으로 돌아왔다.");
}

// 글 머리의 절 버튼을 누른 바로 그 click 안에서 주소, 제목 위치, 초점을 한꺼번에 읽는다.
// React는 #root에서 클릭을 처리하므로 document 버블 단계는 goTo가 끝난 직후이며 다음 프레임보다 앞선다.
// 나중에 ArticleHashAnchor가 위치를 맞춰도 이미 남긴 기록은 바뀌지 않는다.
async function checkSectionArrival(page, run) {
  const response = await page.goto(base + "/cs/ai/" + run.slug + "/", { waitUntil: "domcontentloaded" });
  assert.ok(response?.ok(), "HTTP " + response?.status());
  await page.locator("#root [data-article-content] h2").first().waitFor();
  const button = page.locator(jump + ":visible");
  await button.waitFor();
  await button.scrollIntoViewIfNeeded();
  await settle(page);
  const probe = await button.evaluateHandle((button, motion) => {
    const record = {};
    const tops = new Map();
    document.addEventListener("click", () => {
      record.start = location.hash;
      for (const h2 of document.querySelectorAll("#root [data-article-content] h2")) {
        tops.set(h2, h2.getBoundingClientRect().top);
      }
    }, { capture: true, once: true });
    document.addEventListener("click", (event) => {
      const hash = location.hash;
      const section = hash && document.querySelector(
        "#root [data-article-content] #" + CSS.escape(decodeURIComponent(hash.slice(1))),
      );
      const title = section && (section.querySelector("h2") ?? section);
      Object.assign(record, {
        done: true, hash, found: !!title, pressed: event.isTrusted && button.contains(event.target),
        vh: innerHeight, bar: document.querySelector("#root header").getBoundingClientRect().bottom,
        ...(title ? {
          from: tops.get(title), top: section.getBoundingClientRect().top,
          bottom: title.getBoundingClientRect().bottom, focused: document.activeElement === title,
        } : {}),
      });
      if (motion === "wheel" && section) {
        // 합성 이벤트에는 브라우저 기본 이동이 없으므로 같은 처리 안에서 200px 움직인다.
        window.dispatchEvent(new WheelEvent("wheel", { deltaY: 200, bubbles: true }));
        window.scrollBy({ top: 200, behavior: "instant" });
        record.moved = section.getBoundingClientRect().top;
      }
    }, { once: true });
    return record;
  }, run.motion);
  await button.click();
  const seen = await probe.jsonValue();
  await probe.dispose();
  assert.ok(seen.done, "클릭을 끝까지 관찰하지 못했다.");
  run.trace.push({ ...seen, step: "arrival" });
  assert.ok(seen.pressed, "절 버튼이 아닌 곳이 눌렸다.");
  assert.equal(seen.start, "", "누르기 전부터 주소에 해시가 있었다.");
  assert.ok(seen.hash, "클릭 처리가 끝났는데 주소가 그대로여서 제목 도착을 판정할 수 없다.");
  assert.ok(seen.found, seen.hash + " 주소에 해당하는 절이 본문에 없다.");
  assert.ok(seen.from >= seen.vh, "누르기 전 제목이 화면 아래에 있지 않아 이동을 확인할 수 없다.");
  const place = ` (누르기 전 제목 ${seen.from}px, 지금 절 ${seen.top}px, 메뉴 아래 ${seen.bar}px)`;
  assert.ok(seen.bottom > 0 && seen.bottom <= seen.vh, "주소는 바뀌었지만 제목이 아직 화면 밖에 있다." + place);
  assert.ok(seen.top >= seen.bar - 0.5, "도착한 절의 윗부분이 상단 메뉴에 가려졌다." + place);
  assert.ok(seen.focused, "제목은 도착했지만 초점이 제목에 없다.");
  // 첫 몇 프레임이 같아도 렌더와 보정이 늦게 도착할 수 있다. 2.5초의 보정 구간을 지난 뒤 확인한다.
  await page.waitForTimeout(2_800);
  await settle(page);
  const later = await page.evaluate((hash) => document.querySelector(
    "#root [data-article-content] #" + CSS.escape(decodeURIComponent(hash.slice(1))),
  ).getBoundingClientRect().top, seen.hash);
  run.trace.push({ step: "arrival-settled", top: later });
  const expected = seen.moved ?? seen.top;
  if (run.motion === "wheel") assert.ok(Math.abs(seen.top - seen.moved - 200) <= 1, "휠 이동을 모사하지 못했다.");
  assert.ok(Math.abs(later - expected) <= 2, `보던 위치가 바뀌었다. (기대 ${expected}px, 이후 ${later}px)`);
}

const cases = [
  ["arrival", { slug: "vae", width: 390, height: 800 }],
  ["arrival", { slug: "vae", width: 390, height: 800, motion: "wheel" }],
  ["arrival", { slug: "transformer-architecture", width: 390, height: 800 }],
  ["scrolled", { slug: "dpo", width: 320, height: 568 }],
  ["scrolled", { slug: "dpo", width: 390, height: 800 }],
  ["title", { slug: "hw-memory", width: 1440, height: 900 }],
  ["resize", { slug: "linear-attention-and-state-space-models", section: "kernel-trick", count: 3, width: 320, height: 760 }],
  ["resize", { slug: "training-memory-budget", section: "scale-out", count: 4, width: 320, height: 760 }],
  ["keyboard", tokenizer],
  ["keyboard", bert],
  ["touch", tokenizer],
  ["touch", bert],
  ["autoplay", { ...tokenizer, width: 390, height: 800, section: "bpe" }],
];
for (const engine of engines) {
  const browser = createSweepBrowser(() => launchSweepEngine(engine), undefined, { measureMs: 120_000 });
  try {
    for (const [mode, fixture] of cases) {
      const { width, height } = fixture;
      const options = {
        viewport: { width, height }, locale: "ko-KR", isMobile: mode === "touch", hasTouch: true,
        reducedMotion: mode === "autoplay" ? "no-preference" : "reduce", serviceWorkers: "block",
      };
      const run = { ...fixture, mode, engine: engine.name(), trace: [], failures: [] };
      results.push(run);
      try {
        const label = [run.engine, mode, fixture.slug, width].join(" ");
        await browser.withPage(label, options, async (page) => {
          await page.context().route("**/*", (r) => new URL(r.request().url()).origin === site.origin && r.request().method() === "GET" ? r.continue() : r.abort());
          page.setDefaultTimeout(10_000);
          page.on("pageerror", (error) => run.failures.push(error.message));
          if (mode === "scrolled") return checkSectionFocus(page, run);
          if (mode === "title") return checkTitleFrames(page, run);
          if (mode === "arrival") return checkSectionArrival(page, run);
          if (mode !== "touch") run.tab = await tabKey(page);
          if (mode === "resize") return checkSceneResize(page, run);
          await check(page, run);
          if (mode === "keyboard") await checkSectionFocus(page, run);
        });
      } catch (error) {
        run.failures.push(String(error.message).slice(0, 300));
        if (error instanceof SweepCleanupError) throw error;
      } finally {
        console.log(engine.name(), mode, fixture.slug, run.trace.length, run.failures.join(", ") || "ok");
        if (values.out) fs.writeFileSync(values.out, JSON.stringify(results) + "\n");
      }
    }
  } finally {
    await browser.close();
  }
}
if (results.some((r) => r.failures.length)) process.exitCode = 1;
