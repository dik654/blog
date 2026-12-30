#!/usr/bin/env node
// 다른 경로로 이동하면 새 화면이 맨 위에서 시작하는지(그리고 뒤로 가기는 읽던 자리로 돌아오는지) 확인한다.
// node scripts/check-route-scroll.mjs --base http://127.0.0.1:4291/blog
import assert from "node:assert/strict";
import { chromium } from "playwright";

const args = process.argv.slice(2);
const baseIndex = args.indexOf("--base");
const base = (baseIndex < 0 ? "http://127.0.0.1:4173/blog" : args[baseIndex + 1]).replace(/\/$/, "");
const START = "/cs/ai/embedding-model-fine-tuning/";
const OTHER = "/cs/ai/sentence-embeddings/";
const DEEP_PX = 2000;

async function waitArticle(page) {
  await page.waitForSelector("#root article, #root [data-article-body]", { timeout: 30_000 });
  await page.waitForTimeout(600);
}
async function scrollDeep(page) {
  await page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), DEEP_PX);
  await page.waitForTimeout(200);
  const y = await page.evaluate(() => window.scrollY);
  assert.ok(y > 1000, `깊이 내려가지 못함: ${y}`);
  return y;
}
const scrollY = (page) => page.evaluate(() => window.scrollY);


async function sidebarArticleLink(page, width) {
  if (width < 1024) {
    await page.getByRole("button", { name: "카테고리 메뉴 열기" }).click();
    await page.waitForTimeout(500);
  }
  const links = page.locator('aside a[href*="/cs/"]');
  const count = await links.count();
  for (let i = 0; i < count; i += 1) {
    const link = links.nth(i);
    const href = (await link.getAttribute("href")) || "";
    if (href.includes("#") || href.endsWith("/cs/ai/") || href.endsWith("/cs/ai")) continue;
    if (href.replace(/\/$/, "").endsWith(START.replace(/\/$/, ""))) continue;
    if (await link.isVisible()) return { link, href };
  }
  throw new Error("보이는 사이드바 글 링크가 없음");
}

async function expectTop(page, label, expectedPath) {
  await page.waitForFunction((p) => location.pathname.replace(/\/$/, "").endsWith(p.replace(/\/$/, "")), expectedPath, { timeout: 15_000 });
  await page.waitForTimeout(900);
  const y = await scrollY(page);
  assert.ok(y <= 40, `${label}: 새 글이 맨 위에서 시작하지 않음 (scrollY=${y})`);
  console.log(`ok   ${label} → scrollY=${y}`);
}

const browser = await chromium.launch({ headless: true });
let failures = 0;
async function step(label, fn) {
  try {
    await fn();
  } catch (error) {
    failures += 1;
    console.log(`FAIL ${label}: ${error.message.split("\n")[0]}`);
  }
}

try {
  for (const width of [1440, 390]) {
    const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
    const page = await context.newPage();
    page.setDefaultNavigationTimeout(90_000);
    console.log(`== ${width}px`);

    // (c) 본문 속 다른 글 링크
    await step(`${width} 본문 링크`, async () => {
      await page.goto(`${base}${START}`, { waitUntil: "networkidle" });
      await waitArticle(page);
      const link = page.locator('#root [data-article-body] a[href*="/cs/"]:not([href*="#"])').first();
      if ((await link.count()) === 0) throw new Error("본문에 다른 글 링크가 없음");
      const href = await link.getAttribute("href");
      await link.scrollIntoViewIfNeeded();
      await page.evaluate(() => window.scrollBy({ top: 400, behavior: "instant" }));
      const before = await scrollY(page);
      assert.ok(before > 300, `본문 링크가 너무 위에 있음(${before})`);
      await link.click();
      const path = new URL(href, `${base}/`).pathname;
      await expectTop(page, `${width}px 본문 링크`, path.split("/").slice(-2).join("/"));
    });

    // (b) 글 끝 이전/다음
    for (const method of ["click", "Enter"]) {
      await step(`${width} 이전·다음 ${method}`, async () => {
        await page.goto(`${base}${START}`, { waitUntil: "networkidle" });
        await waitArticle(page);
        await scrollDeep(page);
        const next = page.locator('[data-book-neighbor="next"], [data-book-neighbor="previous"]').first();
        if ((await next.count()) === 0) throw new Error("이전·다음 링크 없음");
        const href = await next.getAttribute("href");
        await next.scrollIntoViewIfNeeded();
        if (method === "Enter") await next.press("Enter");
        else await next.click();
        await expectTop(page, `${width}px 이전·다음`, new URL(href, `${base}/`).pathname.split("/").slice(-2).join("/"));
        assert.equal(await page.locator("#root article h1:focus").count(), 1, "새 글의 제목에 초점이 없다");
        await page.goBack();
        await page.waitForFunction((to) => {
          const origin = document.querySelector("#root [data-book-neighbor]:focus");
          if (!origin || origin.getAttribute("href") !== to) return false;
          const rect = origin.getBoundingClientRect();
          return rect.top >= 0 && rect.bottom <= innerHeight + 1;
        }, href, { timeout: 15_000 });
      });
    }

    // (a)/(f) 사이드바 또는 모바일 서랍 링크
    await step(`${width} 사이드바·서랍`, async () => {
      await page.goto(`${base}${START}`, { waitUntil: "networkidle" });
      await waitArticle(page);
      await scrollDeep(page);
      const { link, href } = await sidebarArticleLink(page, width);
      await link.scrollIntoViewIfNeeded();
      await link.click();
      await expectTop(page, `${width}px 사이드바·서랍`, new URL(href, `${base}/`).pathname.split("/").slice(-2).join("/"));
    });

    // 2. 본문 속 "다른 글#절" 링크는 그 절로 간다
    await step(`${width} 다른 글#절`, async () => {
      const candidates = [
        "/cs/ai/ontology-actions-writeback-permissions/",
        "/cs/ai/synthetic-training-data-recipes/",
        "/cs/ai/ontology-schema-evolution-and-failures/",
        "/cs/ai/base-model-selection/",
      ];
      let done = false;
      for (const candidate of candidates) {
        await page.goto(`${base}${candidate}`, { waitUntil: "networkidle" });
        await waitArticle(page);
        const link = page
          .locator('#root [data-article-body] a[href*="/cs/"][href*="#"]')
          .filter({ hasNot: page.locator("[hidden]") })
          .first();
        if ((await link.count()) === 0) continue;
        const href = await link.getAttribute("href");
        const url = new URL(href, `${base}/`);
        if (url.pathname.endsWith(candidate.slice(-20))) continue;
        await scrollDeep(page);
        await link.scrollIntoViewIfNeeded();
        await link.click();
        await page.waitForFunction((p) => location.pathname.endsWith(p), url.pathname.split("/").slice(-2).join("/"), { timeout: 15_000 });
        await page.waitForTimeout(1500);
        const id = decodeURIComponent(url.hash.slice(1));
        const top = await page.locator(`#root #${id.replace(/[^\w-]/g, "\\$&")}`).first().evaluate((el) => el.getBoundingClientRect().top);
        assert.ok(top >= 0 && top <= 260, `#절 위치가 어긋남 (${Math.round(top)}px)`);
        console.log(`ok   ${width}px 다른 글#절 (${candidate} → ${url.pathname}#${id}) → 절 상단 ${Math.round(top)}px`);
        done = true;
        break;
      }
      if (!done) throw new Error("본문에서 다른 글#절 링크를 찾지 못함");
    });

    // 3. 뒤로 가기는 읽던 자리로
    await step(`${width} 뒤로 가기`, async () => {
      await page.goto(`${base}${START}`, { waitUntil: "networkidle" });
      await waitArticle(page);
      const y = await scrollDeep(page);
      const { link, href } = await sidebarArticleLink(page, width);
      await link.scrollIntoViewIfNeeded();
      await link.click();
      await expectTop(page, `${width}px (뒤로 가기 준비)`, new URL(href, `${base}/`).pathname.split("/").slice(-2).join("/"));
      await page.goBack({ waitUntil: "networkidle" });
      await waitArticle(page);
      await page.waitForTimeout(1200);
      const back = await scrollY(page);
      assert.ok(back > 600 && Math.abs(back - y) < 900, `뒤로 가기가 읽던 자리로 돌아오지 않음 (이전 ${y}, 지금 ${back})`);
      console.log(`ok   ${width}px 뒤로 가기 → scrollY=${back} (이전 ${y})`);
    });

    // 4. 같은 글의 목차(#절) 클릭은 그대로
    await step(`${width} 같은 글 목차`, async () => {
      await page.goto(`${base}${START}`, { waitUntil: "networkidle" });
      await waitArticle(page);
      await page.goto(`${base}${START}#evaluation-split`, { waitUntil: "networkidle" });
      await page.waitForTimeout(1200);
      const y = await scrollY(page);
      assert.ok(y > 300, `#절로 가지 않고 맨 위에 머묾 (${y})`);
      console.log(`ok   ${width}px 같은 글 #절 → scrollY=${y}`);
    });

    await step(`${width} 대분류를 바로잡을 때도 검색 조건과 절 위치 유지`, async () => {
      const suffix = "/ai/adaptive-hyperparameter-search?via=chapter#proposal-loop";
      await page.goto(`${base}/finance${suffix}`, { waitUntil: "networkidle" });
      await page.waitForURL(`${base}/cs${suffix}`);
      await waitArticle(page);
      const y = await page.locator("#root #proposal-loop").evaluate((el) => el.getBoundingClientRect().top);
      const bar = await page.locator("#root header").first().evaluate((el) => el.getBoundingClientRect().bottom);
      assert.ok(y >= bar - 1 && y <= bar + 110, `분류를 바로잡은 뒤 절 제목 위치가 어긋남 (${y}px)`);
      console.log(`ok   ${width}px 대분류 수정과 검색 조건, 절 위치 유지`);
    });

    // 같은 장면을 다시 누르거나 앞 절의 그림이 늦게 커져도 제목을 가리지 않는다.
    await step(`${width} 같은 장면으로 다시 이동`, async () => {
      await page.goto(`${base}/cs/ai/adaptive-hyperparameter-search/`, { waitUntil: "networkidle" });
      const head = page.locator("#root [data-article-big-picture]");
      const figure = head.locator("figure[data-viz=short-explainer]");
      const link = head.locator("[data-article-head-targets] [data-flow-target]").nth(6);
      if (width >= 640) {
        await figure.locator("[data-viz-desktop-controls] button[aria-pressed]").nth(6).click();
      } else {
        for (let i = 0; i < 6; i++) await figure.locator('button[aria-label="다음 장면"]').click();
      }
      const top = () => page.locator("#root #proposal-loop").evaluate((el) => el.getBoundingClientRect().top);
      const expectTitle = async () => {
        const y = await top();
        const bar = await page.locator("#root header").first().evaluate((el) => el.getBoundingClientRect().bottom);
        assert.ok(y > bar && y <= Math.max(120, bar + 48), `7절의 위치가 어긋남 (${Math.round(y)}px)`);
      };
      await link.click();
      await page.waitForURL("**/#proposal-loop");
      await expectTitle();
      const count = await page.evaluate(() => history.length);
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
      await link.click();
      await page.waitForTimeout(150);
      await expectTitle();
      assert.equal(await page.evaluate(() => history.length), count, "같은 절의 방문 기록이 중복됐다");
      const startTop = await top();
      // 절의 문서 좌표는 그대로인데 창이 밀려서 제목이 상단 메뉴에 가렸던 경우를 재현한다.
      await page.evaluate(() => {
        const y = document.querySelector("#root #proposal-loop").getBoundingClientRect().top;
        const bar = document.querySelector("#root header").getBoundingClientRect().bottom;
        window.scrollBy({ top: y - bar + 1, behavior: "instant" });
      });
      await page.waitForFunction((y) =>
        Math.abs(document.querySelector("#root #proposal-loop").getBoundingClientRect().top - y) <= 1, startTop,
        { timeout: 1500 },
      );
      const nextFrame = await page.evaluate(() => {
        document.documentElement.style.overflowAnchor = "none";
        document.querySelector("#root #search-terms").style.paddingBottom = "185px";
        return new Promise((resolve) => requestAnimationFrame(() => {
          resolve(document.querySelector("#root #proposal-loop").getBoundingClientRect().top);
        }));
      });
      assert.ok(Math.abs(nextFrame - startTop) <= 1, `그림 크기 변경 직후 제목이 밀렸다 (${nextFrame}px)`);
      await page.waitForTimeout(200);
      await expectTitle();
      // 직접 스크롤을 시작한 뒤의 문서 크기 변화는 사용자를 다시 절 머리로 옮기지 않는다.
      await page.mouse.move(width / 2, 380);
      await page.mouse.wheel(0, 360);
      await page.waitForFunction(() => document.querySelector("#root #proposal-loop").getBoundingClientRect().top < -150);
      await page.evaluate(() => { document.querySelector("#root #search-terms").style.paddingBottom = "230px"; });
      await page.waitForTimeout(200);
      assert.ok((await top()) < -80, "스크롤한 뒤 절 머리로 되돌아갔다");
      console.log(`ok   ${width}px 7절 재방문, 그림 지연, 직접 스크롤`);
    });

    await context.close();
  }
} finally {
  await browser.close();
}
if (failures) {
  console.log(`route scroll: 실패 ${failures}`);
  process.exit(1);
}
console.log("route scroll: 모두 통과");
