#!/usr/bin/env node
// node scripts/check-worked-examples.mjs --base http://127.0.0.1:4173/blog [--webkit]
import assert from "node:assert/strict";
import { parseArgs } from "node:util";
import { chromium, webkit } from "playwright";
import { articleHref } from "./lib/route-href.mjs";

const { values } = parseArgs({ options: {
  base: { type: "string", default: "http://127.0.0.1:4173/blog" }, webkit: { type: "boolean" },
} });
const root = values.base.replace(/\/$/, "");
const browser = await (values.webkit ? webkit : chromium).launch();
const examples = [
  ["math-functions-composition", "overview", ".compose-live", 5],
  ["math-functions-derivatives-gradients", "chain-rule", ".chain-live", 7],
  ["math-gradients-jacobians", "jacobian", ".jr-live", 4],
  ["tokenizer", "overview", ".token-process", 5],
  ["sparse-windowed-attention-patterns", "problem", ".mask-stages", 4],
  ["sparse-windowed-attention-patterns", "window", ".reach-range", 7],
  ["sparse-windowed-attention-patterns", "hybrid", ".kv-lengths", 4],
  ["tokenizer", "byte-level-tokenization", ".byte-board", 4],
  ["math-vectors-inner-products", "vector-addition", ".addition-stages", 5],
  ["math-matrices-svd", "multiplication", ".product-live", 5],
  ["math-gradients-jacobians", "gradient-direction", ".gp-live", 4],
  ["tokenizer", "viterbi", ".viterbi-live", 5],
  ["sparse-windowed-attention-patterns", "rolling-buffer", ".rb-live", 7],
  ["sparse-windowed-attention-patterns", "boundary", ".nsa-branches", 4],
];
const sizes = [[320, 568], [568, 320], [390, 800], [640, 800], [1024, 600], [1440, 900]];

try {
  const page = await browser.newPage({
    viewport: { width: 320, height: 568 }, hasTouch: true, locale: "ko-KR",
    reducedMotion: "reduce", serviceWorkers: "block",
  });
  // macOS 설정에 따라 WebKit은 일반 Tab으로 단추를 건너뛴다. 기본 단추로 먼저 판별한다.
  let tab;
  for (const key of ["Tab", "Alt+Tab"]) {
    await page.setContent("<button>test</button>");
    await page.keyboard.press(key);
    if (await page.locator("button:focus").count()) { tab = key; break; }
  }
  assert.ok(tab, "기본 단추까지 키보드로 이동할 수 없다.");
  // 같은 글의 다른 예를 열 때도 문서를 새로 요청하므로 HTTP 상태와 본문을 함께 확인한다.
  await page.route("**/*", route => route.continue());
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  const render = () => page.evaluate(async () => {
    await document.fonts.ready;
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  });

  async function open([slug, id, selector], from = null) {
    const route = articleHref("ai/" + slug);
    if (from) {
      await from.locator('a[href$="' + route + '#' + id + '"]').first().click();
    } else {
      const url = root + route + "/#" + id;
      if (new URL(page.url()).pathname === new URL(url).pathname) await page.goto("about:blank");
      const response = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 90000 });
      assert.ok(response.ok(), slug + " " + response.status());
    }
    const board = page.locator("#root " + selector).first();
    const section = board.locator("xpath=ancestor::section[1]");
    await board.waitFor({ timeout: 90000, state: "attached" });
    const group = section.locator('[data-viz-canvas][role="group"]').filter({ has: page.locator(selector) }).first();
    await group.waitFor();
    await render();
    assert.equal(new URL(page.url()).hash, "#" + id);
    return { section, board, group, heading: page.locator("#root #" + id).first() };
  }

  async function positions(group) {
    return group.evaluate(g => {
      const frame = g.closest("figure");
      const canvas = frame.querySelector("[data-viz-canvas]");
      const controls = g.querySelector("[data-viz-controls]");
      const buttons = [...controls.querySelectorAll("button")].filter(b => b.getBoundingClientRect().width);
      const covered = buttons.some(b => {
        const r = b.getBoundingClientRect();
        return !b.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2));
      });
      const overflow = Math.max(...[frame, canvas, g].flatMap(el => [
        el.scrollWidth - el.clientWidth, el.scrollHeight - el.clientHeight,
      ]));
      const selected = [...controls.querySelectorAll("[aria-pressed]")].findIndex(b => b.getAttribute("aria-pressed") === "true");
      const rects = buttons.map(b => {
        const r = b.getBoundingClientRect();
        return [r.left, r.top, r.right, r.bottom];
      });
      // 값이 바뀌어도 길이를 읽는 기준은 그대로여야 한다.
      const axes = [...g.querySelectorAll(".kv-track, .reach-range svg, svg.nsa-tracks")].map(axis => {
        const r = axis.getBoundingClientRect();
        return [r.left, r.top, r.right, r.bottom];
      });
      const names = [...g.querySelectorAll("div.nsa-tracks b")];
      const lanes = g.querySelectorAll("svg.nsa-tracks > g > rect:first-child");
      const centers = names.map((name, index) => {
        const a = name.getBoundingClientRect();
        const b = lanes[index]?.getBoundingClientRect();
        return b ? Math.abs(a.top + a.height / 2 - b.top - b.height / 2) : Infinity;
      });
      return { covered, overflow, selected, rects, axes, centers };
    });
  }

  // SVG는 HTML의 scrollWidth에 나타나지 않는다. 최종 위치에서 숫자끼리 겹치거나
  // 축과 치수가 그림 경계에 잘리는지 실제 글꼴로 확인한다.
  async function checkLabels(board, selector, i) {
    const errors = await board.evaluate(zone => {
      const issues = [];
      for (const svg of zone.querySelectorAll("svg")) {
        const frame = svg.getBoundingClientRect();
        const seen = [];
        for (const text of svg.querySelectorAll("text")) {
          if (!text.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) continue;
          const box = text.getBoundingClientRect();
          if (!box.width || !box.height) continue;
          const margin = Math.min(box.left - frame.left, frame.right - box.right, box.top - frame.top, frame.bottom - box.bottom);
          if (margin < -1) issues.push({ text: text.textContent, margin });
          for (const [label, r] of seen) {
            const dx = Math.min(box.right, r.right) - Math.max(box.left, r.left);
            const dy = Math.min(box.bottom, r.bottom) - Math.max(box.top, r.top);
            if (dx > .5 && dy > .5) issues.push({ label, other: text.textContent, dx, dy });
          }
          seen.push([text.textContent, box]);
        }
      }
      return issues;
    });
    assert.deepEqual(errors, [], selector + " " + (i + 1) + " " + JSON.stringify(errors));
  }

  // 현재까지 읽은 토큰 수의 오른쪽 끝이 경계 표시와 맞아야 한다.
  // 글자를 확대해 숫자만 같은 줄에서 겹치는 경우는 그림 전체 너비로 알 수 없다.
  async function checkScale(board, i) {
    const scale = await board.evaluate(zone => {
      const right = zone.querySelector("svg.nsa-tracks > path").getBoundingClientRect().right;
      const spans = [...zone.querySelectorAll(".nsa-scale > span")];
      const rects = spans.map(span => {
        const range = document.createRange();
        range.selectNodeContents(span);
        return range.getBoundingClientRect();
      });
      const bounds = zone.getBoundingClientRect();
      const clear = rects.every((a, j) =>
        a.width > 0 && a.left >= bounds.left - 1 && a.right <= bounds.right + 1 &&
        rects.slice(0, j).every(b =>
          Math.min(a.right, b.right) - Math.max(a.left, b.left) <= .5 ||
          Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) <= .5));
      return { clear, offset: Math.abs(right - spans[1].getBoundingClientRect().right), labels: spans.map(n => n.textContent) };
    });
    assert.deepEqual(scale.labels, i === 3 ? ["0", "2,560개", "4,096"] : ["0", "4,096개"]);
    assert.ok(scale.clear && scale.offset < 1, "토큰 수 눈금 " + JSON.stringify(scale));
  }

  // 각 장면에서 아직 계산하지 않은 칸과 이미 구한 칸을 따로 확인한다.
  async function verify(board, selector, i) {
    const read = query => board.locator(query).evaluateAll(nodes => nodes.map(n => n.innerText.trim()));
    if (selector === ".chain-live" || selector === ".addition-stages") await checkLabels(board, selector, i);
    if (selector === ".compose-live") {
      const values = [2, 7, 49, 2, 4, 13].map((n, k) => i >= [0, 1, 2, 0, 3, 4][k] ? String(n) : "");
      assert.deepEqual(await read(".compose-value"), values);
    } else if (selector === ".chain-live") {
      const table = board.locator(".chain-values");
      const square = board.locator(".chain-square");
      assert.equal(await table.isVisible(), i < 4);
      assert.equal(await square.isVisible(), i >= 4);
      if (i < 4) {
        assert.deepEqual(await read("tbody td"), ["2", "7", "49", "2.01", i ? "7.03" : "?", i === 3 ? "49.4209" : "?"]);
        if (i === 3) assert.match(await board.locator(".visible .chain-actual").innerText(), /0\.4209/);
      } else {
        const corner = square.locator("[data-corner]");
        assert.equal(await corner.getAttribute("data-corner"), i === 4 ? "open" : "filled");
        const [base, band, zoom] = await square.evaluate(svg => [
          svg.querySelector("rect").width.baseVal.value,
          svg.querySelector("rect.chain-top").height.baseVal.value,
          svg.querySelector("[data-corner] rect").width.baseVal.value,
        ]);
        assert.ok(Math.abs(band / base - 0.03 / 7) < 1e-6);
        assert.ok(Math.abs(zoom / band - 100) < 1e-4);
        const answer = ["0.21 + 0.21 = 0.42", "0.03 × 0.03 = 0.0009", "7.03² = 49.4209"];
        assert.ok((await board.locator(".visible .chain-result").innerText()).includes(answer[i - 4]));
      }
    } else if (selector === ".jr-live") {
      assert.equal(await board.getByRole("table").count(), 2);
      assert.equal(await board.getByRole("row").count(), 6);
      const outputs = await read(".jr-outputs .jr-slot:not([data-empty]) b");
      assert.deepEqual(outputs, [[], ["4.99"], ["4.99", "5.99"], ["4.99", "4.99", "5.99", "5.9898"]][i]);
      if (i === 3) assert.match(await board.locator("[data-jacobian-cue=residual]").innerText(), /−0\.0002/);
    } else if (selector === ".token-process") {
      assert.deepEqual(await read("output"), [["Ａ각!"], ["A각!"], ["[A] [각] [!]"], ["A:10 · 각:20 · !:30"], ["[1, 10, 20, 30, 2]"]][i]);
    } else if (selector === ".reach-range") {
      const x = Math.max(0, 32_767 - [1, 2, 4, 8, 32, 8, 9][i] * (i < 5 ? 4_096 : 4_095));
      const number = x.toLocaleString("ko-KR");
      assert.ok((await board.locator("[role=img]").getAttribute("aria-label")).includes("에서 " + number + "번까지"));
      const left = await board.locator("svg rect").last().getAttribute("x");
      assert.equal(Number(left), x);
      const first = await read(".grid-cols-8 span.font-bold");
      assert.deepEqual(first, Array.from({ length: 8 }, (_, k) => k).filter(k => k >= x).map(String));
    } else if (selector === ".nsa-branches") {
      await checkScale(board, i);
      const end = i === 3 ? 40 : 64;
      assert.equal(await board.locator("[data-nsa-summary]").count(), 7);
      assert.equal(await board.locator('[data-block-kind="score"]').count(), 13);
      const chosen = await board.locator("[data-block-kind]").evaluateAll(blocks =>
        blocks.map(b => [b.dataset.blockKind, Array.from(b.parentElement.children).indexOf(b)]));
      assert.equal(chosen.length, 16);
      assert.deepEqual(chosen.filter(([kind]) => kind === "fixed").map(([, j]) => j), [0, end - 2, end - 1]);
      assert.ok(chosen.every(([, j]) => j < end));
      const window = board.locator("[data-window]");
      assert.equal(Number(await window.getAttribute("x")), (end - 8) * 5);
      assert.equal(Number(await window.getAttribute("width")), 8 * 5);
      // 첫 단계는 빈칸만 보여 준다. 2단계에 선택한 칸과 범례가, 3단계에 최근 창이 더해진다.
      const blocks = await board.locator("[data-block-kind]").first().evaluate(el =>
        Array.from(el.parentElement.children, g => {
          const { fill, stroke } = getComputedStyle(g.firstElementChild);
          return [fill + " " + stroke, g.childElementCount];
        }));
      const tally = new Map();
      for (const [paint] of blocks) tally.set(paint, (tally.get(paint) ?? 0) + 1);
      assert.deepEqual([...tally.values()].sort((a, b) => a - b), i ? [3, 13, end - 16] : [end]);
      assert.equal(blocks.filter(([, parts]) => parts > 1).length, i ? 3 : 0);
      const legend = board.locator(":scope > div").last();
      assert.equal(await legend.isVisible(), i > 0);
      if (i) assert.deepEqual((await legend.innerText()).match(/\d+/g), ["3", "13"]);
      else assert.equal(await legend.evaluate(el => getComputedStyle(el).visibility), "hidden");
      const opacity = Number(await window.evaluate(el => getComputedStyle(el).opacity));
      assert.equal(opacity > 0, i > 1, "최근 창 불투명도 " + opacity);
      const names = await board.locator("svg[aria-label]").evaluateAll(nodes =>
        nodes.map(n => n.getAttribute("aria-label")).join(" "));
      assert.deepEqual([/고정/, /13개/, /512/].map(answer => answer.test(names)), [i > 0, i > 0, i > 1], names);
    } else if (selector === ".kv-lengths") {
      const widths = await board.locator(".kv-track > div").evaluateAll(rows =>
        rows.map(row => row.getBoundingClientRect().width / row.parentElement.getBoundingClientRect().width));
      assert.equal(widths.length, 30);
      assert.ok(widths.every((w, k) => Math.abs(w - (i === 0 || k % 6 === 5 ? 1 : i === 3 ? 0 : 1 / 32)) < .001));
      const total = Math.round(widths.reduce((sum, w) => sum + w, 0) * 32_768);
      assert.equal(total, [983_040, 189_440, 189_440, 163_840][i]);
    } else if (selector === ".byte-board") {
      const strip = board.locator(".byte-strip").first();
      assert.equal(await strip.getAttribute("data-joined"), String(Math.min(i, 2)));
      const bytes = Array.from(new TextEncoder().encode("안"), b => b.toString(16).toUpperCase());
      assert.deepEqual(await strip.locator("b").allTextContents(), bytes);
      if (i === 3) assert.equal(await board.locator(".visible .byte-strip").getAttribute("data-joined"), "0");
    } else if (selector === ".addition-stages") {
      const value = (await board.locator(".visible h4 + span").innerText()).replace(/\s/g, "");
      assert.equal(value, ["x=(3,4),y=(−1,2)", "(3,4)에서y를잇는다", "3+(−1)=2", "4+2=6", "x+y=(2,6)"][i]);
    } else if (selector === ".product-live") {
      const cells = await read("[data-matrix=answer] .product-cell");
      assert.deepEqual(cells, ["2", "2", "1", "4"].map((v, k) => k <= i ? v : ""));
      // 가로 화면에서는 바깥 판에 display: contents가 적용된다. WebKit의 innerText에는
      // 숨긴 장면까지 들어갈 수 있어 각 해설의 표시 상태와 읽기 도구용 문구를 따로 본다.
      const shown = async () => {
        const notes = await board.locator(".product-notes > div").evaluateAll(items => items.map(el => ({
          visible: getComputedStyle(el).visibility === "visible",
          hidden: el.getAttribute("aria-hidden"),
          inert: el.inert,
          text: el.textContent,
        })));
        assert.equal(notes.length, 5);
        notes.forEach(({ visible, hidden, inert }, j) => {
          assert.deepEqual([visible, hidden, inert], [j === i, String(j !== i), j !== i]);
        });
        const text = await board.locator(".product-stage, [aria-live]").allTextContents();
        text.push(notes[i].text);
        return ["(12, 12)", "(10, 16)"].map(v => text.some(t => t.includes(v)));
      };
      assert.deepEqual(await shown(), [i === 4, false]);
      if (i < 4) {
        // 강조한 행과 열의 수가 식에 들어가고, 그 결과가 답 칸과 설명으로 이어져야 한다.
        const [a, b, c, d, sum] = await read(".product-equation b");
        assert.equal(Number(a) * Number(b) + Number(c) * Number(d), Number(sum));
        assert.deepEqual(await read("[data-matrix=left] [data-selected]"), [a, c]);
        assert.deepEqual(await read("[data-matrix=right] [data-selected]"), [b, d]);
        assert.deepEqual(await read("[data-matrix=answer] [data-selected]"), [sum]);
        const spoken = (await board.locator("[aria-live]").textContent()).match(/\d+/g);
        assert.deepEqual([...spoken.slice(0, 2), spoken.at(-1)], [String((i >> 1) + 1), String(i % 2 + 1), sum]);
      }
      if (i === 4) {
        assert.deepEqual(await read(".product-route b"), ["(4, 2)", "(4, 4)", "(12, 12)"]);
        const choices = board.locator(".product-order button");
        await choices.last().click();
        assert.deepEqual(await read("[data-matrix=answer] .product-cell"), ["2", "1", "2", "4"]);
        assert.deepEqual(await read(".product-route b"), ["(4, 2)", "(10, 8)", "(10, 16)"]);
        assert.deepEqual(await shown(), [false, true]);
        await choices.first().click();
        assert.deepEqual(await shown(), [true, false]);
      }
    } else if (selector === ".gp-live") {
      const [x, y] = [[.6, .8], [.8, .6], [-.8, -.6], [.6, -.8]][i];
      const projection = 4 * x + 3 * y;
      const length = Math.abs(4 * y - 3 * x);
      const rate = Number((await board.locator(".visible .gp-product strong").innerText()).replace(/^=\s*/, "").replace("−", "-"));
      const distance = Number(await board.locator(".visible [data-gp-cue=length]").innerText());
      assert.ok(Math.abs(projection - rate) < 1e-8 && Math.abs(length - distance) < 1e-8);
      const foot = await board.locator("svg [data-gp-cue=foot]").evaluate(el => {
        const { e, f } = el.transform.baseVal.getItem(0).matrix;
        return [e, f];
      });
      assert.ok(Math.hypot(foot[0] - 21 * x * projection, foot[1] - 21 * y * projection) < .001);
    } else if (selector === ".viterbi-live") {
      const log = p => Math.log(p).toFixed(2).replace("-", "−");
      const expected = ["0", "−∞", log(.01), log(Math.max(.002, .01 * .02)), "–", "없음", "0", "0"];
      assert.deepEqual(await read("tbody td"), expected.map((v, k) => k % 4 <= i ? v : "?"));
      assert.deepEqual(await read("[aria-current=step]"), [String(i % 4)]);
      if (i === 4) assert.deepEqual(await read("[data-trace]"), ["0"]);
    } else if (selector === ".rb-live") {
      if (i === 6) await board.getByRole("img", { name: /4, 5, 6, 3.*3, 4, 5, 6/ }).waitFor({ timeout: 3000 });
      const slots = Array(4).fill("빈칸");
      for (let token = 0; token <= i; token++) slots[token % 4] = String(token);
      assert.deepEqual(await read("[data-store] b span:last-child"), slots);
      const time = Array.from({ length: Math.min(4, i + 1) }, (_, k) => Math.max(i - 3, 0) + k);
      assert.deepEqual(await read("[data-read] b"), time.map(String));
      assert.deepEqual(await read("[data-read] span"), time.map(t => (t % 4) + "번"));
    } else {
      const text = (await board.innerText()).replace(/\s/g, "");
      assert.ok(text.includes(["=55칸", "=27칸", "=34칸", "평균41칸"][i]), text);
    }
  }

  // 식 아래에 대입한 수를 그림과 별도로 계산한다. 작은 화면에서도 설명 뒤에 그대로 보여야 한다.
  const g = x => 3 * x + 1;
  const f = x => x * x;
  const after = g(2);
  const factor = 2 * after;
  const windowWidth = 4096;
  const expected = new Map([
    ["math-functions-composition", [
      `3 × 2 + 1 = ${after}`, `${after} × ${after} = ${f(after)}`, `2 → ${after} → ${f(after)}`,
    ]],
    ["math-functions-derivatives-gradients", [
      "(3 + h)² − 9 = 6h + h²", "(6h + h²) ÷ h = 6 + h", "h → 0일 때 6 + h → 6",
      "6 × 0.1 = 0.6", "9 + 0.6 = 9.6", "3 × 0.01 = 0.03",
      `${factor} × 0.03 = ${(factor * 0.03).toFixed(2)}`,
      `(${factor} × 3) × 0.01 = ${(factor * 3 * 0.01).toFixed(2)}`,
    ]],
    ["math-gradients-jacobians", [
      "2x = 2 × 2 = 4", "0.03 ÷ 0.01 = 3", "4 × 0.6 = 2.4, 3 × 0.8 = 2.4",
      "2.4 + 2.4 = 4.8", "4.8 × 0.1 = 0.48", "첫 행 (1, 1), 둘째 행 (3, 2)",
      "Δx = 0.01, Δy = −0.02", "0.03 − 0.04 = −0.01",
    ]],
    ["sparse-windowed-attention-patterns", [
      "한 행에 키 32,768개", `4,096 ÷ 32,768 = 1/${32768 / windowWidth}`,
      `4,095 × 8 = ${((windowWidth - 1) * 8).toLocaleString("en-US")}칸`,
      "10 × 10 = 100칸", "10 × (3 + 1) = 40칸",
    ]],
  ]);
  const seen = new Set();
  for (const [index, example] of examples.entries()) {
    const [slug, , selector, count] = example;
    await page.setViewportSize({ width: 320, height: 568 });
    const { section, board, group, heading } = await open(example);
    for (const [width, height] of sizes) {
      await page.setViewportSize({ width, height });
      await render();
      if (selector === ".addition-stages") {
        // 절 머리에 들어가 첫 Tab을 누르면 바로 보이는 장면 단추에 도착해야 한다.
        const player = page.locator("#root #vectors [data-section-player]").first();
        await player.focus();
        await render();
        await page.keyboard.press(tab);
        await render();
        const focused = await player.evaluate(el => {
          const button = document.activeElement;
          if (!el.contains(button) || !button.matches("[data-viz-controls] button")) return false;
          const r = button.getBoundingClientRect();
          return r.height > 0 && r.top >= (document.querySelector("[data-site-header]")?.getBoundingClientRect().bottom ?? 0) - 1 &&
            r.bottom <= innerHeight + 1 && button.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2));
        });
        assert.ok(focused, "절의 첫 단추 " + width + "×" + height);
      }
      if (expected.has(slug) && !seen.has(slug)) {
        const lines = await page.locator("#root [data-formula-operation] > [data-formula-calculation]").evaluateAll(items =>
          items.map(p => p.clientHeight && p.scrollWidth - p.clientWidth <= 1 ? p.innerText.trim() : null),
        );
        assert.deepEqual(lines, expected.get(slug), slug + " " + width);
      }
      // Tab으로 다른 그림을 본 뒤에는 계산판으로 초점을 돌려놓는다.
      // 브라우저가 초점을 따라 스크롤한 뒤 제목을 맞춰, 같은 판에서 단계만 비교한다.
      await group.focus();
      await render();
      // WebKit은 폭이 바뀐 뒤 화면 밖에 있던 위쪽 그림의 높이를 스크롤할 때 다시 잰다.
      // 그만큼 제목이 밀리므로 자리가 맞을 때까지 되풀이하고, 끝내 맞지 않으면 실패로 본다.
      let gap = Infinity;
      for (let pass = 0; pass < 4 && Math.abs(gap) > 1; pass++) {
        await heading.evaluate(el => {
          const inset = (document.querySelector("[data-site-header]")?.getBoundingClientRect().bottom ?? 0) + 12;
          window.scrollBy({ top: (el.querySelector("h2") ?? el).getBoundingClientRect().top - inset, behavior: "instant" });
        });
        await render();
        gap = await heading.evaluate(el => (el.querySelector("h2") ?? el).getBoundingClientRect().top -
          (document.querySelector("[data-site-header]")?.getBoundingClientRect().bottom ?? 0) - 12);
      }
      assert.ok(Math.abs(gap) <= 1, slug + " " + width + "×" + height + " 제목을 맞추지 못했다 " + gap + "px");
      let origin;
      for (let i = 0; i < count; i++) {
        if (i) await group.press("ArrowRight");
        await render();
        const s = await positions(group);
        const label = [slug, width, height, i + 1].join(" ");
        assert.equal(s.selected, i, label);
        assert.ok(s.overflow <= 2 && !s.covered && s.rects.length >= 3, label + " " + JSON.stringify(s));
        const expectedAxes = selector === ".kv-lengths" ? 30 : [".reach-range", ".nsa-branches"].includes(selector) ? 1 : 0;
        assert.equal(s.axes.length, expectedAxes, label);
        assert.ok(s.axes.every(([x, y, right, bottom]) => right > x && bottom > y), label + " 눈금 크기");
        assert.equal(s.centers.length, selector === ".nsa-branches" ? 3 : 0, label);
        assert.ok(s.centers.every(d => d < 2), label + " 줄 이름과 도표의 중심 " + s.centers.join(", "));
        const fixed = [...s.rects, ...s.axes].flat();
        origin ??= fixed;
        assert.equal(fixed.length, origin.length);
        const shift = Math.max(...fixed.map((n, k) => Math.abs(n - origin[k])));
        assert.ok(shift < 2, label + " 단추 또는 눈금 이동 " + shift + "px");
        assert.ok(s.rects.every(([x, y, right, bottom]) => x >= -1 && y >= -1 && right <= width + 1 && bottom <= height + 1), label);
        await verify(board, selector, i);
        if (width === 320 && i === count - 1) {
          // 글자를 키운 뒤 읽던 줄에서 앞뒤로 한 걸음씩 움직인다.
          await group.focus();
          const zoom = await page.addStyleTag({ content: "html { font-size: 36px !important }" });
          await render();
          if (selector === ".nsa-branches") await checkScale(board, i);
          const canvas = group.locator("xpath=ancestor::figure[1]").locator(":scope > [data-viz-canvas]");
          // 글자의 폭은 SVG와 달리 화면 바깥으로 새어도 본문 너비가 늘지 않을 수 있다.
          const overflow = await canvas.evaluate(el => Math.max(
            el.scrollWidth - el.clientWidth, document.documentElement.scrollWidth - innerWidth,
          ));
          assert.ok(overflow <= 2, label + " 확대 시 가로 넘침 " + overflow + "px");
          await canvas.evaluate(el => { el.scrollTop = Math.floor((el.scrollHeight - el.clientHeight) / 2); });
          await render();
          const start = await canvas.evaluate(el => el.scrollTop);
          if (selector === ".nsa-branches") assert.ok(start > 0, label + " 확대 시 안쪽 스크롤");
          for (const [key, step] of [["ArrowLeft", i - 1], ["ArrowRight", i]]) {
            await page.keyboard.press(key);
            await render();
            assert.equal((await positions(group)).selected, step, label + " " + key);
            assert.equal(await canvas.evaluate(el => el.scrollTop), start, label + " 확대 시 읽던 위치");
          }
          await zoom.evaluate(node => node.remove());
          await render();
        }
      }
      for (let i = 1; i < count; i++) await group.press("ArrowLeft");
      await render();
      assert.equal((await positions(group)).selected, 0);
      await verify(board, selector, 0);
    }
    if (expected.has(slug)) seen.add(slug);
    console.log(slug, sizes.length, "화면", sizes.length * count, "단계");
    if (index < 2) {
      const next = await open(examples[index + 1], section);
      await next.section.locator("h2").first().waitFor();
      await page.waitForFunction(sel => {
        const y = document.querySelector("#root " + sel).closest("section").querySelector("h2").getBoundingClientRect().top;
        return y >= (document.querySelector("[data-site-header]")?.getBoundingClientRect().bottom ?? 0) - 1 && y < innerHeight / 2;
      }, examples[index + 1][2]);
    }
  }
  assert.deepEqual(seen, new Set(expected.keys()));
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
