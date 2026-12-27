// 글 머리 그림 측정. 실제 브라우저에서 잰다(코드에 있다고 세지 않는다).
//
//   node scripts/measure-article-head.mjs <route...> --base http://127.0.0.1:4291/blog [--progress] [--json out.json]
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
// 처리한 글(원장 src/content/book-toc/flow/ai-articles.ts에 있는 글, 또는 화면에 [data-article-head]가 있는 글)에서
// ②(첫 장면이 아니라 모든 장면의 무대 svg가 완전히 안에 들어와야 한다)가 실패하거나, 위치 그림이 없거나, 절 머리 그림이 없는 절이 있거나, 원장에 있는데 화면에 큰 그림이 없거나, ⑥이 있거나, ⑤가 있으면 비정상 종료(exit 1)한다.
// --progress: .ops-logs/article_bigpicture_progress.md를 갱신한다(전 위치·커밋 칸은 기존 값을 유지).
import fs from "node:fs";
import { chromium } from "playwright";
import { AI_ARTICLE_FLOW } from "../src/content/book-toc/flow/ai-articles.ts";
import { GPU_ARTICLE_FLOW } from "../src/content/book-toc/flow/gpu-articles.ts";
import { CLOUD_ARTICLE_FLOW } from "../src/content/book-toc/flow/cloud-articles.ts";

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
const ledger = new Map([
  ...Object.entries(AI_ARTICLE_FLOW).map(([slug, entry]) => [`ai/${slug}`, entry.scenes]),
  ...Object.entries(GPU_ARTICLE_FLOW).map(([slug, entry]) => [`gpu/${slug}`, entry.scenes]),
  ...Object.entries(CLOUD_ARTICLE_FLOW).map(([slug, entry]) => [`cloud/${slug}`, entry.scenes]),
]);
if (args.includes("--ledger")) routes = [...ledger.keys()];
if (!routes.length) {
  console.error("검사할 글이 없다. 글 주소를 지정하거나 --ledger와 원장을 확인한다.");
  process.exit(2);
}

const VIEWPORTS = [
  { name: "1440", width: 1440, height: 900 },
  { name: "390", width: 390, height: 800 },
];

function measureInPage() {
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
  const head = root.querySelector("[data-article-head]");
  const position = root.querySelector("[data-article-head-position]");
  const big = root.querySelector("[data-article-big-picture]");
  const stage = big ? [...big.querySelectorAll('svg[role="img"]')].find(visible) : null;
  const card = big?.querySelector("[data-viz-canvas]") ?? null;
  const out = {
    hasHead: !!head,
    position: position && visible(position) ? abs(position) : null,
    current: !!position?.querySelector('[aria-current="step"]'),
    headerBottom: root.querySelector("header")?.getBoundingClientRect().bottom ?? 0,
    stage: stage ? abs(stage) : null,
    card: card ? abs(card) : null,
    viewportHeight: window.innerHeight,
  };
  out.stageInFirstScreen = !!(out.stage && out.stage.top >= 0 && out.stage.bottom <= window.innerHeight);
  out.cardInFirstScreen = !!(out.card && out.card.top >= 0 && out.card.bottom <= window.innerHeight);
  // 큰 그림 앞에 남는 글·접힌 상자: 제목(h1) 아래부터 머리 그림 시작 전까지의 요소
  const before = [];
  if (head && article) {
    const headTop = head.getBoundingClientRect().top;
    for (const el of article.querySelectorAll("*")) {
      if (head.contains(el) || el.contains(head) || !visible(el)) continue;
      if (el.closest("h1")) continue;
      if (el.getBoundingClientRect().top >= headTop) continue;
      const folded = el.matches('details:not([open]), [aria-expanded="false"]');
      const hasText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
      if (folded || hasText) before.push((el.textContent || "").trim().slice(0, 40) + (folded ? " (접힘)" : ""));
    }
  }
  out.beforeHead = before;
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
  const review = /^(?:prerequisites?|prereq|terms?|glossary|concept-graph|exercises?|prediction-questions|sources|references|learning-contract)$/;
  const sections = [...(content ?? article).querySelectorAll("section[id]")].filter(
    (s) => !review.test(s.id) && visible(s) && [...s.querySelectorAll("h2")].some((h) => h.closest("section") === s),
  );
  out.sectionIds = sections.map((s) => s.id);
  out.sections = sections.length;
  out.sectionsWithoutHeadVizIds = sections.filter((s) => {
    const h2 = s.querySelector("h2");
    const first = [...s.querySelectorAll(`${vizSelector}, p, ul, ol, h3, blockquote, pre`)].find(
      (el) => visible(el) && !h2.contains(el) && (h2.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING),
    );
    return !first?.matches(vizSelector) || first.getBoundingClientRect().top - h2.getBoundingClientRect().bottom > 600;
  }).map((s) => s.id);
  out.sectionsWithoutHeadViz = out.sectionsWithoutHeadVizIds.length;
  out.horizontalOverflow = document.documentElement.scrollWidth > window.innerWidth;
  return out;
}

const browser = await chromium.launch();
const results = [];
let failed = false;
for (const route of routes) {
  const scenes = ledger.get(route);
  const result = { route, processed: !!scenes, widths: {}, failures: [] };
  for (const vp of VIEWPORTS) {
    const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto(`${base}/cs/${route}`, { waitUntil: "networkidle", timeout: 120000 });
    await page.waitForSelector("#root article h1", { timeout: 60000 });
    const tag = `@${vp.name}`;
    const head = page.locator("#root [data-article-head]");
    const fig = head.locator("[data-article-big-picture] figure[data-viz=short-explainer]");
    if (scenes) {
      await page.locator("#root [data-article-content] section[id] h2").first().waitFor({ timeout: 30000 });
      await fig.locator('svg[role="img"]:visible').first().waitFor({ timeout: 30000 }).catch(() => {});
    }
    await page.evaluate(() => document.fonts.ready);
    const m = await page.evaluate(measureInPage);
    m.sceneStages = [];
    if (await fig.count()) {
      const count = await fig.locator('svg[role="img"]').count();
      if (scenes && (count !== scenes.length || m.sectionIds.join("|") !== scenes.map((s) => s.target).join("|"))) {
        result.failures.push(`${tag} 본문 절과 장면이 일치하지 않는다. 본문 ${m.sectionIds.join(", ")}, 장면 ${count}개`);
      }
      // 실제 버튼을 한 번씩 눌러 이동한다. 겹쳐 둔 다른 장면이 클릭을 막는 경우도 잡는다.
      for (let index = 0; index < count; index++) {
        const id = scenes?.[index]?.target;
        try {
          if (index > 0) {
            const control = vp.width >= 640
              ? fig.locator("[data-viz-desktop-controls] button[aria-pressed]").nth(index)
              : fig.locator('button[aria-label="다음 장면"]');
            await control.click({ timeout: 5000 });
          }
          const scene = fig.locator('svg[role="img"]').nth(index);
          await scene.waitFor({ state: "visible", timeout: 5000 });
          const box = await scene.evaluate((el) => {
            const r = el.getBoundingClientRect();
            return { top: Math.round(r.top + window.scrollY), bottom: Math.round(r.bottom + window.scrollY) };
          });
          m.sceneStages.push(box);
          if (!id) continue;
          const button = head.locator("[data-article-head-targets] > div").nth(index).locator("[data-flow-target]");
          await button.click({ timeout: 5000 });
          await page.waitForFunction((target) => {
            if (decodeURIComponent(location.hash.slice(1)) !== target) return false;
            const section = document.querySelector(`#root [data-article-content] section#${CSS.escape(target)}`);
            if (!section) return false;
            const top = section.getBoundingClientRect().top;
            const header = document.querySelector("#root header")?.getBoundingClientRect().bottom ?? 0;
            return top > header && top <= Math.max(120, header + 48);
          }, id, { timeout: 5000 });
        } catch (error) {
          result.failures.push(`${tag} 장면 ${index + 1} → #${id} 이동 실패. ${error.message.split("\n")[0]}`);
          break;
        }
      }
    }
    m.allScenesInFirstScreen = m.sceneStages.length > 0 && m.sceneStages.every((b) => b && b.top >= m.headerBottom && b.bottom <= m.viewportHeight);
    result.widths[vp.name] = m;
    const processed = result.processed || m.hasHead;
    if (result.processed && !m.hasHead) result.failures.push(`${tag} 원장에 있는 글인데 화면에 글 머리 그림이 없다`);
    if (processed && m.hasHead && !m.stageInFirstScreen) {
      result.failures.push(`${tag} 큰 그림 무대 svg가 첫 화면(${m.viewportHeight}px) 안에 완전히 들어오지 않는다(top ${m.stage?.top ?? "없음"}, bottom ${m.stage?.bottom ?? "없음"})`);
    }
    if (processed && m.hasHead && !m.allScenesInFirstScreen) {
      const bad = m.sceneStages.map((b, i) => (b && b.top >= m.headerBottom && b.bottom <= m.viewportHeight ? null : `${i + 1}(${b ? `${b.top}-${b.bottom}` : "없음"})`)).filter(Boolean);
      result.failures.push(`${tag} 모든 장면이 첫 화면 안에 들어오지 않는다: 장면 ${bad.join(", ")}`);
    }
    if (processed && m.position && (!m.current || m.position.top < m.headerBottom || m.position.bottom > (m.stage?.top ?? 0))) {
      result.failures.push(`${tag} 현재 위치가 표시되지 않거나 위치 그림이 첫 화면의 큰 그림 위에 없다`);
    }
    if (processed && m.hasHead && !m.position) result.failures.push(`${tag} 위치 그림([data-article-head-position])이 없다(장 흐름 장면의 position 입력·일·출력이 있어야 그려진다)`);
    if (processed && m.sectionsWithoutHeadViz > 0) result.failures.push(`${tag} 절 머리 그림이 없는 절 ${m.sectionsWithoutHeadViz}/${m.sections}: ${m.sectionsWithoutHeadVizIds.join(", ")}`);
    if (processed && m.beforeHead.length) result.failures.push(`${tag} 큰 그림 앞에 글·접힌 상자가 남아 있다: ${m.beforeHead.join(" | ")}`);
    if (processed && m.horizontalOverflow) result.failures.push(`${tag} 가로로 넘친다`);
    await context.close();
  }
  if (result.failures.length) failed = true;
  results.push(result);
  const w1 = result.widths["1440"], w2 = result.widths["390"];
  console.log(`${route}${result.processed ? " [처리]" : ""}: 1440 큰 그림 ${w1.stage ? `${w1.stage.top}-${w1.stage.bottom}` : "없음"}, 390 ${w2.stage ? `${w2.stage.top}-${w2.stage.bottom}` : "없음"}, 글자 구간 최장 ${w2.longestTextRunPx}px, 절 머리 그림 없는 절 ${w2.sectionsWithoutHeadViz}/${w2.sections}, 그림 svg ${w2.vizCount.svg}·HTML ${w2.vizCount.html}`);
  for (const f of result.failures) console.log(`  실패 ${f}`);
}
await browser.close();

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
