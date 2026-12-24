#!/usr/bin/env node
// 큰 그림 지도(/cs/ai/map)를 360·390·430px 폭에서 열어 모든 칸·카드·답의 층을 펼치고 화면 결함을 잽니다.
//
//   node scripts/check-inference-map-mobile.mjs --base http://127.0.0.1:4291/blog
//   node scripts/check-inference-map-mobile.mjs --base http://127.0.0.1:4291/blog --shots .ops-logs/map-shots
//
// 검사(보이는 요소만, visibility:hidden인 비활성 층 패널은 제외)
//   (a) 문서 가로 넘침(scrollWidth > clientWidth)과 화면 밖으로 나간 요소
//   (b) 글자 요소끼리 겹침, 글자가 자기 상자(테두리 있는 조상) 밖으로 나감
//   (c) 잘린 글자(overflow로 숨겨진 요소의 scrollWidth > clientWidth)
//   (d) 렌더링된 글씨 12px 미만(SVG 글자 포함), 누를 수 있는 요소 높이·폭 40px 미만
//   (e) 칸을 열거나 답을 펼칠 때 그 위 요소가 움직임(레이아웃 튐), 층 탭을 바꿀 때 아래 요소가 움직임
// 결과가 0건이 아니면 exit 1.
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const index = args.indexOf(`--${name}`);
  return index === -1 ? fallback : args[index + 1];
};
const base = opt("base", "http://127.0.0.1:4291/blog").replace(/\/$/, "");
const shotsDir = opt("shots", "");
const WIDTHS = [360, 390, 430];
const MAP = `${base}/cs/ai/map`;

const issues = [];
const report = (width, where, message) => issues.push(`[${width}px] ${where}: ${message}`);

/** 페이지 안에서 도는 측정. 보이는 요소만 봅니다. */
async function measure(page) {
  return page.evaluate(() => {
    const out = [];
    const root = document.querySelector("[data-standalone-page]");
    if (!root) return ["지도 루트([data-standalone-page])가 없습니다"];
    const visible = (el) => {
      // 비활성 층 패널은 visibility:hidden이라 여기서 빠집니다.
      const style = getComputedStyle(el);
      if (style.visibility === "hidden" || style.display === "none" || Number(style.opacity) === 0) return false;
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    };
    const describe = (el) => {
      const text = (el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 40);
      return `${el.tagName.toLowerCase()}「${text}」`;
    };
    const doc = document.documentElement;
    // (a)
    if (doc.scrollWidth > doc.clientWidth + 1) out.push(`(a) 문서 가로 넘침 ${doc.scrollWidth}>${doc.clientWidth}`);
    const all = [...document.body.querySelectorAll("*")].filter(visible);
    for (const el of all) {
      const r = el.getBoundingClientRect();
      if (r.right > window.innerWidth + 1 || r.left < -1) {
        out.push(`(a) 화면 밖 ${describe(el)} left=${Math.round(r.left)} right=${Math.round(r.right)}`);
      }
    }
    // 글자 조각: 글자를 직접 가진 요소의 글자 줄 상자들
    const textBoxes = [];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (!node.textContent.trim()) continue;
      const parent = node.parentElement;
      if (!parent || !visible(parent)) continue;
      const range = document.createRange();
      range.selectNodeContents(node);
      for (const rect of range.getClientRects()) {
        if (rect.width < 1 || rect.height < 1) continue;
        textBoxes.push({ el: parent, rect });
      }
      // (d) 글씨 크기
      const size = parseFloat(getComputedStyle(parent).fontSize);
      let rendered = size;
      const svg = parent.closest("svg");
      if (svg && svg.viewBox?.baseVal?.width) {
        rendered = size * (svg.getBoundingClientRect().width / svg.viewBox.baseVal.width);
      }
      if (rendered < 11.95) out.push(`(d) 글씨 ${rendered.toFixed(1)}px < 12px ${describe(parent)}`);
    }
    // (b) 글자끼리 겹침
    for (let i = 0; i < textBoxes.length; i += 1) {
      for (let j = i + 1; j < textBoxes.length; j += 1) {
        const a = textBoxes[i];
        const b = textBoxes[j];
        if (a.el === b.el) continue;
        const ix = Math.min(a.rect.right, b.rect.right) - Math.max(a.rect.left, b.rect.left);
        const iy = Math.min(a.rect.bottom, b.rect.bottom) - Math.max(a.rect.top, b.rect.top);
        if (ix > 1 && iy > 2) out.push(`(b) 글자 겹침 ${describe(a.el)} ↔ ${describe(b.el)}`);
      }
    }
    // (b) 글자가 테두리 상자 밖으로
    for (const { el, rect } of textBoxes) {
      let box = el;
      while (box && box !== root) {
        const style = getComputedStyle(box);
        if (parseFloat(style.borderTopWidth) > 0 && parseFloat(style.borderLeftWidth) > 0) break;
        box = box.parentElement;
      }
      if (!box || box === root) continue;
      const b = box.getBoundingClientRect();
      if (rect.left < b.left - 0.5 || rect.right > b.right + 0.5 || rect.top < b.top - 0.5 || rect.bottom > b.bottom + 0.5) {
        out.push(`(b) 글자가 상자 밖 ${describe(el)} in ${describe(box)}`);
      }
    }
    // (c) 잘린 글자
    for (const el of all) {
      if (!root.contains(el)) continue;
      const style = getComputedStyle(el);
      const clipsX = ["hidden", "clip"].includes(style.overflowX) || style.textOverflow === "ellipsis";
      if (clipsX && el.scrollWidth > el.clientWidth + 1 && (el.textContent || "").trim()) {
        out.push(`(c) 잘림 ${describe(el)} ${el.scrollWidth}>${el.clientWidth}`);
      }
      const clipsY = ["hidden", "clip"].includes(style.overflowY) || Number(style.webkitLineClamp) > 0;
      if (clipsY && el.scrollHeight > el.clientHeight + 1 && (el.textContent || "").trim()) {
        out.push(`(c) 세로 잘림 ${describe(el)} ${el.scrollHeight}>${el.clientHeight}`);
      }
    }
    // (d) 누르는 요소 크기(본문 안 링크 포함 지도 루트 안 전부)
    for (const el of root.querySelectorAll("a,button,[role='tab']")) {
      if (!visible(el)) continue;
      const r = el.getBoundingClientRect();
      if (r.height < 39.5 || r.width < 39.5) out.push(`(d) 누르는 요소 ${Math.round(r.width)}×${Math.round(r.height)}px < 40px ${describe(el)}`);
    }
    return [...new Set(out)];
  });
}

const rectOf = (locator) => locator.evaluate((el) => {
  const r = el.getBoundingClientRect();
  return { top: r.top + window.scrollY, left: r.left, width: r.width, height: r.height };
});
const moved = (a, b) => Math.max(Math.abs(a.top - b.top), Math.abs(a.left - b.left), Math.abs(a.width - b.width), Math.abs(a.height - b.height));

let checks = 0;
const browser = await chromium.launch();
try {
  for (const width of WIDTHS) {
    const context = await browser.newContext({ viewport: { width, height: 800 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (error) => errors.push(String(error).slice(0, 200)));
    page.on("console", (message) => {
      // 실패한 요청은 아래 response 기록이 주소와 함께 남기므로, 주소 없는 콘솔 문구는 겹쳐 세지 않습니다.
      if (message.type() === "error" && !message.text().startsWith("Failed to load resource")) errors.push(message.text().slice(0, 200));
    });
    page.on("response", (response) => {
      if (response.status() >= 400) errors.push(`HTTP ${response.status()} ${response.url().slice(0, 160)}`);
    });
    await page.goto(MAP, { waitUntil: "networkidle" });
    await page.waitForSelector("[data-standalone-page] [data-map-layer]");
    for (const message of await measure(page)) report(width, "지도", message);
    checks += 1;
    if (shotsDir && width === 390) {
      fs.mkdirSync(shotsDir, { recursive: true });
      await page.screenshot({ path: path.join(shotsDir, "390-map-first-screen.png") });
    }

    const layerIds = await page.$$eval("[data-map-layers-list] [data-map-layer], [data-map-layer]", (els) => [...new Set(els.map((el) => el.getAttribute("data-map-layer")))]);
    for (const layerId of layerIds) {
      await page.goto(`${MAP}?layer=${layerId}`, { waitUntil: "networkidle" });
      await page.waitForSelector(`[data-map-layer-view="${layerId}"]`);
      await page.waitForTimeout(100);
      for (const message of await measure(page)) report(width, `칸 ${layerId}`, message);
      checks += 1;

      const cardIds = await page.$$eval("[data-map-card]", (els) => els.map((el) => el.getAttribute("data-map-card")));
      for (const cardId of cardIds) {
        const card = page.locator(`[data-map-card="${cardId}"]`);
        await card.scrollIntoViewIfNeeded();
        const question = card.locator("h3");
        const before = await rectOf(question);
        await card.locator("[data-map-reveal]").click();
        await card.locator("[data-map-answer]").waitFor();
        const after = await rectOf(question);
        if (moved(before, after) > 1) report(width, `카드 ${cardId}`, `(e) 답을 펼칠 때 질문이 ${moved(before, after).toFixed(1)}px 움직임`);
        for (const message of await measure(page)) report(width, `카드 ${cardId} 기본`, message);
        checks += 1;
        const tabs = await card.locator("[data-map-tier]").all();
        const tabStart = {};
        for (const tab of tabs) tabStart[await tab.getAttribute("data-map-tier")] = await rectOf(tab);
        for (const tab of tabs) {
          const tier = await tab.getAttribute("data-map-tier");
          await tab.click();
          await page.waitForTimeout(30);
          // 층 패널은 내용 길이만큼만 차지합니다. 탭 줄이 제자리인지와, 답과 아래 링크 사이에 빈 공간이 없는지를 봅니다.
          const tabNow = await rectOf(tab);
          if (tabStart[tier] && moved(tabStart[tier], tabNow) > 1) report(width, `카드 ${cardId}/${tier}`, `(e) 층을 바꿀 때 탭이 ${moved(tabStart[tier], tabNow).toFixed(1)}px 움직임`);
          const panel = await rectOf(card.locator(`[data-map-panel="${tier}"]`));
          const lastChild = await card.locator(`[data-map-panel="${tier}"] > *`).last().evaluate((el) => { const r = el.getBoundingClientRect(); return r.bottom + window.scrollY; });
          if (panel.top + panel.height - lastChild > 48) report(width, `카드 ${cardId}/${tier}`, `(e) 층 패널 안 빈 공간 ${(panel.top + panel.height - lastChild).toFixed(0)}px`);
          for (const message of await measure(page)) report(width, `카드 ${cardId}/${tier}`, message);
          checks += 1;
        }
        if (tabs.length) await tabs[0].click();
      }

      if (shotsDir && width === 390 && ["cluster", "memory"].includes(layerId)) {
        // 칸 확대 화면: 칸을 새로 열어 첫 화면을 찍고, 카드 답을 펼친 화면은 아래에서 따로 찍습니다.
        await page.goto(`${MAP}?layer=${layerId}`, { waitUntil: "networkidle" });
        await page.waitForSelector(`[data-map-layer-view="${layerId}"]`);
        await page.screenshot({ path: path.join(shotsDir, `390-layer-${layerId}.png`) });
      }
    }

    if (shotsDir && width === 390) {
      for (const [layerId, cardId, tier] of [["scheduler", "max-num-seqs", "deep"], ["memory", "kv-cache", "zoom"]]) {
        await page.goto(`${MAP}?layer=${layerId}&card=${cardId}`, { waitUntil: "networkidle" });
        const card = page.locator(`[data-map-card="${cardId}"]`);
        await card.locator("[data-map-answer]").waitFor();
        const tab = card.locator(`[data-map-tier="${tier}"]`);
        if (await tab.count()) await tab.click();
        await card.scrollIntoViewIfNeeded();
        await card.screenshot({ path: path.join(shotsDir, `390-card-${cardId}-${tier}.png`) });
      }
    }
    for (const message of new Set(errors)) report(width, "콘솔", message);
    await context.close();
  }

  if (shotsDir) {
    const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
    const page = await context.newPage();
    await page.goto(MAP, { waitUntil: "networkidle" });
    await page.waitForSelector("[data-map-layer]");
    await page.screenshot({ path: path.join(shotsDir, "1440-desktop-map.png") });
    await context.close();
  }
} finally {
  await browser.close();
}

for (const issue of issues) console.log(issue);
console.log(`inference-map mobile: 폭 ${WIDTHS.join("·")}px, 측정 ${checks}회, 문제 ${issues.length}건`);
process.exit(issues.length ? 1 : 0);
