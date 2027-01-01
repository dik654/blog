// 책·권·부·장 그림이 첫 화면에 온전히 들어오고, 장면과 아래층 링크가 일치하는지 확인한다.
// node scripts/check-book-heads.mjs --base http://127.0.0.1:4173/blog
// 글 머리 전수 검사(measure-article-head.mjs --ledger)에서도 같은 검사를 실행한다.
import { pathToFileURL } from "node:url";
import { chromium } from "playwright";
import { createSweepBrowser, launchSweepEngine, SweepCleanupError } from "./lib/sweep-browser.mjs";
import { createServer } from "vite";
import { articleHref } from "./lib/route-href.mjs";

async function readCatalog() {
  const server = await createServer({ appType: "custom", logLevel: "silent", server: { middlewareMode: true } });
  try {
    const { categories } = await server.ssrLoadModule("/src/content/index.ts");
    const { resolveCategoryBook, relatedBookForCategory } = await server.ssrLoadModule("/src/content/book-toc/resolve.ts");
    const { BOOK_FLOWS } = await server.ssrLoadModule("/src/content/book-toc/flow/index.ts");
    const books = [];
    const pages = [];
    for (const category of categories) {
      const book = resolveCategoryBook(category.slug);
      const related = book ? null : relatedBookForCategory(category);
      const owner = book?.category ?? related?.book.category;
      if (!owner) continue;
      const flow = BOOK_FLOWS[owner]?.["book:" + owner];
      if (!flow) throw new Error(owner + " 책의 흐름 그림이 없다");
      const index = related ? flow.scenes.findIndex(s => s.target === related.volume.id) : 0;
      if (index < 0) throw new Error(category.slug + " 분류에서 출발할 권이 없다");
      pages.push({ path: articleHref(category.slug), owner, index });
      if (book) books.push(book);
    }
    if (!books.length) throw new Error("검사할 책이 없다");
    return { books, pages, flows: BOOK_FLOWS };
  } finally {
    await server.close();
  }
}

// 부·장은 제목이 보이도록 정렬한 직후 잰다. 책·권은 주소를 열었을 때의 위치를 그대로 쓴다.
function inspect({ key, index, sceneId, links, layer, highlight }) {
  const problems = [];
  const fig = document.querySelector('#root main [data-flow-figure="' + key + '"]');
  if (!fig) return ["그림이 없다"];
  const block = layer === "part" || layer === "chapter" ? fig.closest("[data-book-" + layer + "]") : null;
  if (block) block.scrollIntoView({ behavior: "instant", block: "start" });
  const visible = element => element.getBoundingClientRect().height > 0 && getComputedStyle(element).visibility === "visible";
  const drawings = [...fig.querySelectorAll("svg[role=img]")];
  const active = drawings.filter(visible);
  const header = document.querySelector("#root header")?.getBoundingClientRect().bottom ?? 0;
  if (drawings.length !== links.length || active.length !== 1 || drawings[index] !== active[0]) {
    problems.push("그림 수 또는 현재 장면이 다르다");
  }
  if (active[0]) {
    const marks = Array.from(active[0].querySelectorAll("path[data-emphasis]"));
    const cells = Array.from(active[0].querySelectorAll('rect[data-se="node"]'));
    if (marks.length !== highlight.length || highlight.some(id => {
      const mark = marks.find(el => el.dataset.emphasis === id);
      const cell = cells.find(el => el.dataset.id === id);
      if (!cell || !mark || !visible(mark)) return true;
      const a = mark.getBoundingClientRect(), b = cell.getBoundingClientRect();
      return Math.abs(a.x - b.x) > .5 || Math.abs(a.y - b.y) > .5 || a.width < 4 || a.height < 4 ||
        getComputedStyle(mark).opacity !== "1" || getComputedStyle(mark).fill !== getComputedStyle(cell).stroke;
    })) problems.push("강조한 칸의 모서리가 원장의 현재 위치와 다르다");
  }
  const bounds = active[0]?.getBoundingClientRect();
  if (!bounds || bounds.width <= 0 || bounds.top < header - 0.5 || bounds.bottom > innerHeight + 0.5 ||
      bounds.left < -0.5 || bounds.right > innerWidth + 0.5) {
    problems.push("그림이 화면 밖에 있다 " + JSON.stringify(bounds));
  }
  if (document.documentElement.scrollWidth > innerWidth + 1) problems.push("문서가 가로로 넘친다");
  if (fig.querySelector("button[data-scene-ref]")?.dataset.sceneRef !== sceneId) problems.push("장면 참조가 맞지 않는다");
  const targets = [...fig.querySelector("[data-flow-targets]").children];
  if (targets.length !== links.length) problems.push("장면 수와 이동 영역 수가 다르다");
  for (const [i, expected] of links.entries()) {
    const holder = targets[i];
    const dest = holder?.querySelector("[data-flow-target]");
    const actual = !dest ? null : dest.tagName === "BUTTON" ? "button" : dest.getAttribute("href");
    if (actual !== expected || Boolean(dest) !== Boolean(expected)) problems.push((i + 1) + "번 장면 목적지가 다르다");
    if (holder?.inert !== (i !== index) || (dest && visible(dest) !== (i === index))) {
      problems.push((i + 1) + "번 장면의 링크 표시가 다르다");
    }
  }
  return problems;
}

export function chapterArrivalFits({ y, header, margin, remaining, open, viewportHeight }) {
  if (!open || y < header - 1) return false;
  if (y <= Math.max(margin, header) + 16) return true;
  // 문서 끝에서 더 스크롤할 수 없다면 장 제목의 윗변과 화면 하단 사이가 44px를 넘어야 한다.
  return remaining <= 1 && y < viewportHeight - 44;
}

export async function checkBookHeads(browser, base) {
  const { books, pages, flows } = await readCatalog();
  // 장 수가 가장 많은 권의 마지막 장을 열어 본다. 아래의 그림 실측이
  // 화면 위치를 바꾸기 전에 목차 링크 자체가 제목을 어디로 옮겼는지 확인한다.
  const longest = books.flatMap(book => book.volumes.map(volume => ({ book, volume })))
    .sort((a, b) => b.volume.chapterCount - a.volume.chapterCount)[0];
  const last = longest.volume.parts.flatMap(part => part.chapters).at(-1);
  const prefix = new URL(base).pathname.replace(/\/$/, "");
  const failures = [];
  async function inspectWidth(page, width) {
    let checked = 0;
    page.on("pageerror", error => failures.push(width + " " + page.url() + " " + error.message));
    const visit = async (path, key) => {
      await page.goto(base + path, { waitUntil: "domcontentloaded" });
      await page.locator('#root main [data-flow-figure="' + key + '"] svg[role=img]:visible').first().waitFor();
      await page.evaluate(() => document.fonts.ready);
    };
    const check = async (owner, layer, id, volumeId, index = 0) => {
      const key = layer + ":" + id;
      const entry = flows[owner]?.[key];
      if (!entry) throw new Error(owner + " " + key + "의 원장이 없다");
      const links = entry.scenes.map(({ target }) => {
        if (!target) return null;
        if (layer === "volume") return "button";
        if (layer === "book") return prefix + articleHref(owner + "?vol=" + target);
        if (layer === "part") return prefix + articleHref(owner + "?vol=" + volumeId + "&ch=" + target);
        return prefix + articleHref(target.includes("/") ? target : owner + "/" + target);
      });
      const sceneId = "S-" + entry.spec.id + "-" + (index + 1);
      const highlight = entry.spec.scenes[index].diagram.highlight ?? [];
      const issues = await page.evaluate(inspect, { key, index, sceneId, links, layer, highlight });
      for (const issue of issues) failures.push(width + " " + page.url() + " " + key + " " + issue);
      checked++;
    };
    const chapterUrl = longest.book.category + "?vol=" + longest.volume.id + "&ch=" + last.id;
    await visit(articleHref(chapterUrl), "chapter:" + last.id);
    const arrival = await page.evaluate(async (id) => {
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const chapter = document.getElementById("book-chapter-" + id);
      const y = Math.round(chapter.getBoundingClientRect().top);
      const header = Math.round(document.querySelector("#root header")?.getBoundingClientRect().bottom ?? 0);
      const margin = Number.parseFloat(getComputedStyle(chapter).scrollMarginTop) || 0;
      const viewportHeight = innerHeight;
      const remaining = document.documentElement.scrollHeight - viewportHeight - scrollY;
      const open = chapter.querySelector(":scope > button")?.getAttribute("aria-expanded") === "true";
      return { y, header, margin, remaining, open, viewportHeight };
    }, last.id);
    if (!chapterArrivalFits(arrival)) {
      failures.push(width + " " + chapterUrl + " 장 링크 도착 위치 " + JSON.stringify(arrival));
    }
    for (const { path, owner, index } of pages) {
      await visit(path, "book:" + owner);
      await check(owner, "book", owner, null, index);
    }
    for (const { category, volumes } of books) {
      for (const volume of volumes) {
        await visit(articleHref(category + "?vol=" + volume.id), "volume:" + volume.id);
        await check(category, "volume", volume.id);
        const toggle = page.locator("#root main [data-book-toggle-all]");
        if ((await toggle.innerText()).includes("펼치기")) await toggle.click();
        await page.waitForFunction(count =>
          document.querySelectorAll('#root main [data-flow-figure^="chapter:"]').length === count, volume.chapterCount);
        for (const part of volume.parts) {
          await check(category, "part", part.id, volume.id);
          for (const chapter of part.chapters) await check(category, "chapter", chapter.id, volume.id);
        }
      }
    }
    console.log(width + "px 첫 화면에서 책·권·부·장 그림 " + checked + "곳 확인");
  }
  for (const [width, height] of [[390, 800], [1440, 900], [320, 700]]) {
    const options = { viewport: { width, height }, reducedMotion: "reduce" };
    try {
      await browser.withPage("목차 @" + width, options, (page) => inspectWidth(page, width));
    } catch (error) {
      if (error instanceof SweepCleanupError) throw error;
      failures.push(width + "px 목차 측정 실패 " + String(error).slice(0, 280));
    }
  }
  for (const failure of failures) console.error(failure);
  return failures;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const opt = process.argv.indexOf("--base");
  const base = (opt === -1 ? "http://127.0.0.1:4291/blog" : process.argv[opt + 1]).replace(/\/$/, "");
  const browser = createSweepBrowser(() => launchSweepEngine(chromium), undefined, { measureMs: 600_000 });
  try {
    if ((await checkBookHeads(browser, base)).length) process.exitCode = 1;
  } finally {
    await browser.close();
  }
}
