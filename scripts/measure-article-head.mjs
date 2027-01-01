// 글 머리 그림 측정. 실제 브라우저에서 잰다(코드에 있다고 세지 않는다).
//
//   node scripts/measure-article-head.mjs <route...> --base http://127.0.0.1:4291/blog [--progress] [--json out.json]
//   --landscape: 글별 그림과 장의 흐름 그림에 높이 280px부터 가로 휴대폰 여덟 크기를 추가한다. 위치와 조작부는 왼쪽, 그림은 오른쪽이다.
//   --narrow: 기본 두 화면에 320×568, 360×640을 더해 글의 모든 장면에서 실제 절로 이동한다.
//   예) node scripts/measure-article-head.mjs ai/tokenizer --base http://127.0.0.1:4291/blog
//
// 1440×900과 390×800 두 화면에서 route마다 다음을 JSON으로 낸다.
//   ① 위치 그림([data-article-head-position])과 큰 그림 무대(svg)·카드의 세로 위치(top/bottom, 문서 맨 위 기준)
//   ② 큰 그림 무대 svg 전체가 첫 화면(뷰포트 높이) 안에 완전히 들어오나
//   ③ 그림 없이 이어지는 가장 긴 글자 구간(px). 그림 = svg[role=img]·figure·[data-viz]·canvas·img·table(HTML로 만든 시각화도 센다)
//   ④ 절 머리 그림이 없는 절 수(h2와 첫 문단 사이에 그림이 없는 본문 절), 그림 종류별 개수(svg / HTML)
//   ⑤ 가로 넘침
//   --ledger: 원장의 모든 글을 잰다(배포 검사).
//   ⑥ 큰 그림 앞에 위치 설명 글이나 접힌 상자(details·aria-expanded=false)가 남는지
//   ⑦ 장의 현재 글 이름과 아래 위치 그림의 이름이 모두 보이고 같은지
// 처리한 글(원장 src/content/book-toc/flow/article-flows.ts에 있는 글, 또는 화면에 [data-article-head]가 있는 글)에서
// ②(첫 장면이 아니라 모든 장면의 무대 svg가 완전히 안에 들어와야 한다)가 실패하거나, 위치 그림이 없거나, 절 머리 그림이 없는 절이 있거나, 원장에 있는데 화면에 큰 그림이 없거나, ⑥이 있거나, ⑤가 있으면 비정상 종료(exit 1)한다.
// --progress: .ops-logs/article_bigpicture_progress.md를 갱신한다(전 위치·커밋 칸은 기존 값을 유지).
import fs from "node:fs";
import { chromium } from "playwright";
import { readLayout } from "./lib/compact-article-head-dom.mjs";
import { createSweepBrowser, launchSweepEngine, SweepCleanupError } from "./lib/sweep-browser.mjs";
import { ARTICLE_FLOWS } from "../src/content/book-toc/flow/article-flows.ts";
import { BOOK_FLOWS } from "../src/content/book-toc/flow/index.ts";
import { BOOK_BRANCHES } from "../src/content/book-toc/flow/branches.ts";
import { articlePositions } from "./lib/book-positions.mjs";
import { checkArticleSectionNumber, createArticleHeadChecks } from "./lib/article-head-dom.mjs";
import { articleHref } from "./lib/route-href.mjs";

const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : fallback;
};
const valued = new Set(["--base", "--json"]);
let routes = args.filter((a, i) => !a.startsWith("--") && !valued.has(args[i - 1]));
const base = opt("--base", "http://127.0.0.1:4291/blog").replace(/\/$/, "");
const jsonOut = opt("--json", null);
const progress = args.includes("--progress");
// 여러 줄로 쓴 장면이나 주석을 글로 오인하지 않도록 실제 원장 키를 사용한다.
const ledger = new Map();
for (const [category, articles] of Object.entries(ARTICLE_FLOWS)) {
  for (const [slug, entry] of Object.entries(articles)) ledger.set(category + "/" + slug, entry.scenes);
}
if (args.includes("--ledger")) routes = [...ledger.keys()];
const VIEWPORTS = [
  { name: "1440", width: 1440, height: 900 },
  { name: "390", width: 390, height: 800 },
  ...(args.includes("--narrow") ? [
    { name: "320", width: 320, height: 568 },
    { name: "360", width: 360, height: 640 },
  ] : []),
  ...(args.includes("--landscape") ? [
    { name: "560x280", width: 560, height: 280, landscape: true },
    { name: "568x280", width: 568, height: 280, landscape: true },
    { name: "568x300", width: 568, height: 300, landscape: true },
    { name: "568x312", width: 568, height: 312, landscape: true },
    { name: "568x320", width: 568, height: 320, landscape: true },
    { name: "667x375", width: 667, height: 375, landscape: true },
    { name: "812x375", width: 812, height: 375, landscape: true },
    { name: "844x390", width: 844, height: 390, landscape: true },
  ] : []),
];

// 글별 spec은 불러오지 않는다. 장면의 위치 세 값은 책의 장 원장 또는 곁가지 원장이 소유한다.
const { positions, chapterScenes } = articlePositions(BOOK_FLOWS, BOOK_BRANCHES);

// 글별 큰 그림으로 집계하지 않고, 장 그림만 연결된 글의 첫 화면을 별도로 확인한다.
if (args.includes("--chapter-positions")) {
  routes.push(...[...chapterScenes.keys()].filter((route) => !ledger.has(route) && !routes.includes(route)));
}

if (!routes.length) {
  console.error("검사할 글이 없다. 글 주소 또는 --ledger, --chapter-positions 옵션을 확인한다.");
  process.exit(2);
}

function measureInPage({ checks, expected, chapter }) {
  const scrollY = window.scrollY;
  const abs = (el) => {
    const r = el.getBoundingClientRect();
    return { top: Math.round(r.top + scrollY), bottom: Math.round(r.bottom + scrollY), left: r.left, right: r.right, width: r.width, height: r.height };
  };
  const visible = (el) => {
    if (el.closest("#noscript-article, noscript, [aria-hidden=true]")) return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== "hidden";
  };
  const root = document.getElementById("root");
  const article = root.querySelector("article");
  const head = root.querySelector("[data-article-head], [data-book-position]");
  const position = root.querySelector("[data-article-head-position]");
  const big = root.querySelector("[data-article-big-picture]");
  const chapterStage = head?.querySelector("[data-book-position-flow]") ?? null;
  const chapterImage = chapterStage && [...chapterStage.querySelectorAll('svg[role="img"]')].find(visible);
  const stage = big ? [...big.querySelectorAll('svg[role="img"]')].find(visible) : null;
  const card = big?.querySelector("[data-viz-canvas]") ?? null;
  const out = {
    hasHead: !!head?.matches("[data-article-head]"),
    chapterOnly: head?.dataset.bookPosition,
    chapterStage: chapterImage ? abs(chapterImage) : undefined,
    position: position && visible(position) ? abs(position) : null,
    ...checks.position(expected, chapter),
    headRoute: head?.dataset.articleHead,
    headerBottom: root.querySelector("header")?.getBoundingClientRect().bottom ?? 0,
    stage: stage ? abs(stage) : null,
    card: card ? abs(card) : null,
    viewportHeight: window.innerHeight,
  };
  out.stageInFirstScreen = !!(out.stage && out.stage.top >= 0 && out.stage.bottom <= window.innerHeight);
  out.cardInFirstScreen = !!(out.card && out.card.top >= 0 && out.card.bottom <= window.innerHeight);
  // 그림 목록(문서 좌표)
  const content = root.querySelector("[data-article-content]") ?? article;
  const vizSelector = 'svg[role="img"], figure, [data-viz], canvas, img, table';
  const viz = [...(article ?? document).querySelectorAll(vizSelector)]
    .filter((el) => visible(el) && !el.closest("[data-article-head-position]") && !(el.tagName !== "FIGURE" && el.closest("figure")) && !(el.tagName === "svg" && el.closest("[data-viz]")))
    .map((el) => ({ el, ...abs(el) }));
  const spans = viz.map((v) => [v.top, v.bottom]).sort((a, b) => a[0] - b[0]);
  const top = (head ? abs(head).top : article ? abs(article).top : 0);
  let longest = 0;
  let cursor = top;
  const endY = content ? abs(content).bottom : document.documentElement.scrollHeight;
  for (const [s, e] of spans) {
    if (s >= endY) break;
    if (s > cursor) longest = Math.max(longest, s - cursor);
    cursor = Math.max(cursor, e);
  }
  longest = Math.max(longest, endY - cursor);
  out.longestTextRunPx = Math.round(longest);
  out.vizCount = { svg: viz.filter((v) => v.el.tagName.toLowerCase() === "svg" || v.el.querySelector?.("svg[role=img]")).length, html: viz.filter((v) => !(v.el.tagName.toLowerCase() === "svg" || v.el.querySelector?.("svg[role=img]"))).length };
  out.firstVizTop = viz.length ? Math.round(Math.min(...viz.map((v) => v.top))) : null;
  // ④ 절 머리 그림이 없는 절
  Object.assign(out, checks.sections());
  out.horizontalOverflow = document.documentElement.scrollWidth > window.innerWidth;
  return out;
}

const browser = createSweepBrowser(() => launchSweepEngine(chromium), undefined, { measureMs: 240_000 });
const results = [];
let failed = false;
async function measureViewport(page, result, vp) {
  const { route } = result;
  const scenes = ledger.get(route);
  const expected = positions.get(route);
  await page.goto(`${base}${articleHref(route)}`, { waitUntil: "networkidle", timeout: 120000 });
  await page.waitForSelector("#root article h1", { timeout: 60000 });
  const tag = `@${vp.name}`;
  const head = page.locator("#root [data-article-head]");
  const fig = head.locator("[data-article-big-picture] figure[data-viz=short-explainer]");
  if (scenes || await head.count()) {
    await page.locator("#root [data-article-content] section[id] h2").first().waitFor({ timeout: 30000 });
    await fig.locator('svg[role="img"]:visible').first().waitFor({ timeout: 30000 }).catch(() => {});
  }
  await page.evaluate(() => document.fonts.ready);
  const checks = await page.evaluateHandle(createArticleHeadChecks);
  const chapter = scenes ? undefined : chapterScenes.get(route);
  const m = await page.evaluate(measureInPage, { checks, expected, chapter });
  if (chapter && !m.hasHead) {
    if (vp.landscape) {
      const layout = await page.evaluate(readLayout, {
        selector: '#root [data-book-position-flow] figure[data-viz="short-explainer"] svg[role="img"]',
        href: base + articleHref(route),
        route,
      });
      for (const issue of layout.issues) result.failures.push(tag + " " + issue);
    }
    for (const issue of m.issues) result.failures.push(tag + " " + issue);
    if (m.beforeHead.length || !m.position || !m.current || m.position.top < m.headerBottom || m.horizontalOverflow) {
      result.failures.push(tag + " 위치 띠가 첫 화면에서 가려졌거나 그림 앞에 다른 내용이 있다");
    }
  }
  if (m.hasHead) {
    for (const issue of m.issues) result.failures.push(tag + " " + issue);
    if (scenes && !expected) result.failures.push(tag + " 원장에서 글 위치를 찾을 수 없다");
    if (m.unowned.length) result.failures.push(tag + " 본문 절 id가 없는 제목 " + m.unowned.join(", "));
    if (new Set(m.sectionIds).size !== m.sectionIds.length) result.failures.push(tag + " 본문 절이나 제목이 중복됐다");
  }
  m.sceneStages = [];
  const count = await fig.locator('svg[role="img"]').count();
  if (await head.count() === 1 && await fig.count() === 1) {
    const targets = scenes?.map((s) => s.target) ?? m.sectionIds;
    if (count !== targets.length || m.sectionIds.join("|") !== targets.join("|")) {
      result.failures.push(`${tag} 본문 절과 장면이 일치하지 않는다. 본문 ${m.sectionIds.join(", ")}, 장면 ${count}개`);
    }
    // 실제 버튼을 한 번씩 눌러 이동한다. 겹쳐 둔 다른 장면이 클릭을 막는 경우도 잡는다.
    for (let index = 0; index < count; index++) {
      const id = targets[index];
      try {
        if (index > 0) {
          const control = vp.width >= 640 && !vp.landscape
            ? fig.locator("[data-viz-desktop-controls] button[aria-pressed]").nth(index)
            : fig.locator('button[aria-label="다음 장면"]');
          await control.click({ timeout: 5000 });
        }
        const scene = fig.locator('svg[role="img"]').nth(index);
        await scene.waitFor({ state: "visible", timeout: 5000 });
        const button = head.locator("[data-article-head-targets] [data-flow-target]").nth(index);
        await button.waitFor({ state: "visible", timeout: 5000 });
        const box = await checks.evaluate((dom, i) => dom.scene(i), index);
        if (vp.landscape) {
          const current = new URL(page.url());
          if (current.origin + current.pathname.replace(/\/$/, "") !== base + articleHref(route) || current.search ||
              decodeURIComponent(current.hash.slice(1)) !== (targets[index - 1] ?? "")) throw Error("장면을 넘기는 동안 주소가 바뀌었다");
          const sample = await page.evaluate(readLayout, {
            selector: '#root [data-article-big-picture] svg[role="img"]',
            href: current.href.replace(/\/$/, ""),
            route,
          });
          if (sample.issues.length) throw Error(sample.issues.join(", "));
        }
        m.sceneStages.push(box);
        if (!id) throw Error("이동할 본문 절 id가 없다");
        await button.click({ timeout: 5000 });
        // 해시가 바뀌고 제목과 실제 첫 그림이 나타난 뒤, 배치가 안정된 다음 프레임에서 한 번 더 확인한다.
        await page.waitForFunction(({ checks, id }) => !!checks.arrival(id), { checks, id }, { timeout: 5000 });
        box.arrival = await checks.evaluate(async (dom, target) => {
          await document.fonts.ready;
          await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
          return dom.arrival(target);
        }, id);
        if (!box.arrival) throw Error("이동 뒤 절 제목이나 첫 그림의 위치가 바뀌었다");
        checkArticleSectionNumber(box, box.arrival);
      } catch (error) {
        result.failures.push(`${tag} 장면 ${index + 1} → #${id} 이동 실패. ${error.message.split("\n")[0]}`);
        break;
      }
    }
  }
  m.allScenesInFirstScreen = count > 0 && m.sceneStages.length === count && m.sceneStages.every((b) => b && b.top >= m.headerBottom && b.bottom <= m.viewportHeight);
  result.widths[vp.name] = m;
  const processed = result.processed || m.hasHead;
  if (result.processed && !m.hasHead) result.failures.push(`${tag} 원장에 있는 글인데 화면에 글 머리 그림이 없다`);
  if (processed && m.hasHead && !m.stageInFirstScreen) {
    result.failures.push(`${tag} 큰 그림 무대 svg가 첫 화면(${m.viewportHeight}px) 안에 완전히 들어오지 않는다(top ${m.stage?.top ?? "없음"}, bottom ${m.stage?.bottom ?? "없음"})`);
  }
  if (processed && m.hasHead && !m.allScenesInFirstScreen) {
    const bad = m.sceneStages.map((b, i) => (b && b.top >= m.headerBottom && b.bottom <= m.viewportHeight ? null : `${i + 1}(${b ? `${b.top}-${b.bottom}` : "없음"})`)).filter(Boolean);
    result.failures.push(`${tag} 첫 화면에 모든 장면이 들어오는지 확인하지 못했다 (측정 ${m.sceneStages.length}/${count}, 이탈 ${bad.join(", ") || "없음"})`);
  }
  if (processed && m.hasHead && m.headRoute !== route) result.failures.push(`${tag} 다른 글의 머리 그림이 열렸다(${m.headRoute})`);
  if (processed && m.position && !m.current) {
    result.failures.push(`${tag} 현재 글 이름이 비었거나 위치 그림과 다르다(목록 "${m.pageLabel}", 그림 "${m.stepLabel}")`);
  }
  const placed = m.position && m.stage && m.position.top >= m.headerBottom &&
    (vp.landscape
      ? m.position.right <= m.stage.left && m.position.bottom <= m.viewportHeight && m.stage.top < m.position.bottom
      : m.position.bottom <= m.stage.top);
  if (processed && m.position && !placed) {
    result.failures.push(`${tag} 위치 그림이 첫 화면의 큰 그림 ${vp.landscape ? "왼쪽" : "위"}에 없다`);
  }
  if (processed && m.hasHead && !m.position) result.failures.push(`${tag} 위치 그림([data-article-head-position])이 없다(장 흐름 장면의 position 입력·일·출력이 있어야 그려진다)`);
  if (processed && m.sectionsWithoutHeadViz > 0) result.failures.push(`${tag} 절 머리 그림이 없는 절 ${m.sectionsWithoutHeadViz}/${m.sections}: ${m.sectionsWithoutHeadVizIds.join(", ")}`);
  if (processed && m.beforeHead.length) result.failures.push(`${tag} 큰 그림 앞에 글·접힌 상자가 남아 있다: ${m.beforeHead.join(" | ")}`);
  if (processed && m.horizontalOverflow) result.failures.push(`${tag} 가로로 넘친다`);
  await checks.dispose();
}

try {
  for (const route of routes) {
    const scenes = ledger.get(route);
    const result = { route, processed: !!scenes, widths: {}, failures: [] };
    for (const vp of VIEWPORTS) {
      const options = { viewport: { width: vp.width, height: vp.height }, reducedMotion: "reduce" };
      // 한 화면의 실패가 나머지 글의 측정과 결과 저장을 막지 않도록 한다.
      const sample = { route, processed: !!scenes, widths: {}, failures: [] };
      try {
        await browser.withPage(route + " @" + vp.name, options, (page) => measureViewport(page, sample, vp));
        result.widths[vp.name] = sample.widths[vp.name];
        result.failures.push(...sample.failures);
      } catch (error) {
        if (error instanceof SweepCleanupError) throw error;
        result.failures.push("@" + vp.name + " 측정 실패 " + String(error).slice(0, 280));
      }
    }
    if (result.failures.length) failed = true;
    results.push(result);
    const w1 = result.widths["1440"], w2 = result.widths["390"];
    if (w1 && w2) console.log(`${route}${result.processed ? " [처리]" : ""}: 1440 큰 그림 ${w1.stage ? `${w1.stage.top}-${w1.stage.bottom}` : "없음"}, 390 ${w2.stage ? `${w2.stage.top}-${w2.stage.bottom}` : "없음"}, 글자 구간 최장 ${w2.longestTextRunPx}px, 절 머리 그림 없는 절 ${w2.sectionsWithoutHeadViz}/${w2.sections}, 그림 svg ${w2.vizCount.svg}·HTML ${w2.vizCount.html}`);
    for (const f of result.failures) console.log(`  실패 ${route} ${f}`);
  }
  if (args.includes("--ledger")) {
    const { checkBookHeads } = await import("./check-book-heads.mjs");
    if ((await checkBookHeads(browser, base)).length) failed = true;
    const { checkBookReturn } = await import("./check-book-return.mjs");
    if ((await checkBookReturn(browser, base)).some(run => run.errors.length)) failed = true;
  }
} finally {
  await browser.close();
}

if (progress) {
  fs.mkdirSync(".ops-logs", { recursive: true });
  const file = ".ops-logs/article_bigpicture_progress.md";
  const header = "# 글 머리 큰 그림 진행표 (scripts/measure-article-head.mjs --progress가 갱신)\n\n| 글 | 첫 그림 위치 전→후 (1440 / 390, px) | 큰 그림 무대 첫 화면 | 가장 긴 글자 구간(390) | 절 머리 그림 없는 절 | 커밋 |\n|---|---|---|---|---|---|\n";
  const rows = new Map();
  if (fs.existsSync(file)) {
    for (const line of fs.readFileSync(file, "utf8").split("\n")) {
      const cells = line.split("|").map((c) => c.trim());
      if (cells.length >= 8 && cells[1] && !cells[1].startsWith("---") && cells[1] !== "글") rows.set(cells[1], cells);
    }
  }
  for (const r of results) {
    if (!r.widths["1440"] || !r.widths["390"]) continue;
    const a = r.widths["1440"], b = r.widths["390"];
    const old = rows.get(r.route);
    const beforeOf = (cell) => (cell ? cell.split("→")[0].trim() : null);
    const nowPos = `${a.stage?.top ?? "-"} / ${b.stage?.top ?? "-"}`;
    const before = beforeOf(old?.[2]) ?? (r.processed ? "미측정" : `${a.firstVizTop ?? "-"} / ${b.firstVizTop ?? "-"}`);
    rows.set(r.route, ["", r.route, `${before} → ${nowPos}`, a.allScenesInFirstScreen && b.allScenesInFirstScreen ? "예" : "아니오", `${b.longestTextRunPx}`, `${b.sectionsWithoutHeadViz}/${b.sections}`, old?.[6] ?? "", ""]);
  }
  const body = [...rows.values()].sort((x, y) => x[1].localeCompare(y[1])).map((c) => `| ${c[1]} | ${c[2]} | ${c[3]} | ${c[4]} | ${c[5]} | ${c[6]} |`).join("\n");
  fs.writeFileSync(file, `${header}${body}\n`);
}
if (jsonOut) fs.writeFileSync(jsonOut, JSON.stringify(results, null, 2));
else console.log(JSON.stringify(results.map((r) => ({ route: r.route, processed: r.processed, failures: r.failures, widths: r.widths })), null, 1).slice(0, 6000));
process.exit(failed ? 1 : 0);
