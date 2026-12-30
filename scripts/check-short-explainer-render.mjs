// 쇼츠형 설명(ShortExplainer)의 실제 렌더 검사.
//
//   node scripts/check-short-explainer-render.mjs <route> --base http://127.0.0.1:5180 [--json out.json]
//   예) node scripts/check-short-explainer-render.mjs ai/llm-token-big-picture --base http://127.0.0.1:5180
//
// audit-short-explainer.mjs는 글자 폭을 추정해 배치를 검사한다. 이 스크립트는 브라우저가 실제로 그린 결과를
// 360·390·430·1440px에서 모든 쇼츠의 모든 장면에 대해 확인한다.
//   1. 그림 글자끼리, 글자와 남의 상자가 겹치는가 / 상자 이름·역할이 제 상자 밖으로 넘치는가
//   2. 선이 글자나 잇지 않는 상자를 가로지르는가 / 글자가 viewBox 밖으로 나가 잘리는가
//   3. 실제 렌더 글자 크기가 기준 미만인가. 그림: 상자 이름 15px, 상자 역할·선·점 라벨·자유 글씨 14px.
//      카드: 장면 제목 20px, 부제 15px, 결론 17px, 그 밖의 글(태그·질문·범례·각주·참조 코드·n/N·경로) 14px.
//      버튼은 가로·세로 44px 이상. 카드 높이(조작부 포함)는 viewport 높이 이하.
//   4. HTML 글자가 말줄임·넘침으로 잘리는가, 페이지가 가로로 넘치는가
//   5. 내용이 무대에 비해 너무 작거나 한쪽으로 쏠려 빈 공간이 과한가
//   6. 장면을 넘기거나 참조 코드를 눌러도 카드 높이·조작 버튼 위치가 2px 넘게 움직이는가
//   7. 움직이지 않는 점(prefers-reduced-motion)이 글자를 덮는가
//   8. 참조 코드를 누르면 "[쇼츠 S-…] 제목" 한 줄이 복사되고 "복사됨"이 뜨는가
//   9. 글자와 바탕의 명도 대비가 4.5 미만이거나 연결선·화살촉·상자 경계의 대비가 3 미만인가
// 실패가 하나라도 있으면 exit 1.
import fs from "node:fs";
import { inspectShortContrast } from "./lib/short-diagram-contrast.mjs";
import { chromium } from "playwright";
import { articleHref } from "./lib/route-href.mjs";

const args = process.argv.slice(2);
const route = args.find((a) => !a.startsWith("--"));
const opt = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : fallback;
};
const base = opt("--base", "http://127.0.0.1:5180").replace(/\/$/, "");
const jsonOut = opt("--json", null);
// --shots <폴더>: 너비마다 전체 화면 스크린샷을 저장한다(눈으로 보는 확인용).
const shotsDir = opt("--shots", null);
if (!route) {
  console.error("사용법: node scripts/check-short-explainer-render.mjs <route> --base <url>");
  process.exit(2);
}

const WIDTHS = [360, 390, 430, 1440];
// 글자 하한(px). 그림 글자는 data-se 종류, 카드 글자는 data-se-text 종류로 고른다.
const MIN_SVG_PX = { label: 15, role: 14, edge: 14, pulse: 14, mark: 14 };
const MIN_HTML_PX = { title: 20, subtitle: 15, takeaway: 17, small: 14 };
const MIN_BUTTON_PX = 44;
// 카드 밖 공용 장면 조작부(AnimatedSceneControls)는 데스크톱에서 13.5px 목록으로 그린다. 휴대폰 기준(14px)은 그대로 적용하고,
// 데스크톱(1440)에서만 예전 하한 12px를 쓴다. 이 기준 상향의 대상은 360~430px 휴대폰 화면이다.
const MIN_DESKTOP_CONTROLS_PX = 12;
const MIN_FILL = 0.3;
const MAX_CENTER_OFFSET = 0.08;
const STABLE_PX = 2;

// 브라우저 안에서 돌리는 장면 검사. 좌표는 모두 SVG 사용자 단위(viewBox 단위)다.
function inspectScenes({ minSvg, minHtml, minControls, minButton, minFill, maxOffset }) {
  const issues = [];
  const overlap = (a, b, t = 0.5) => a.x + t < b.x + b.w && b.x + t < a.x + a.w && a.y + t < b.y + b.h && b.y + t < a.y + a.h;
  const insideBox = (i, o, p) => i.x >= o.x + p && i.y >= o.y + p - 1 && i.x + i.w <= o.x + o.w - p && i.y + i.h <= o.y + o.h - p + 1;
  const hits = (l, b, s = 1) => {
    const x0 = b.x + s, y0 = b.y + s, x1 = b.x + b.w - s, y1 = b.y + b.h - s;
    const dx = l.x2 - l.x1, dy = l.y2 - l.y1;
    let t0 = 0, t1 = 1;
    const clip = (p, q) => {
      if (p === 0) return q >= 0;
      const r = q / p;
      if (p < 0) { if (r > t1) return false; if (r > t0) t0 = r; } else { if (r < t0) return false; if (r < t1) t1 = r; }
      return true;
    };
    return clip(-dx, l.x1 - x0) && clip(dx, x1 - l.x1) && clip(-dy, l.y1 - y0) && clip(dy, y1 - l.y1) && t0 <= t1;
  };
  for (const fig of document.querySelectorAll('figure[data-viz="short-explainer"]')) {
    if (fig.closest('#noscript-article')) continue; // 화면에 안 보이는 no-script 사본
    const id = fig.dataset.shortId;
    fig.querySelectorAll("svg[role=img]").forEach((svg, sceneIndex) => {
      const where = `${id} 장면 ${sceneIndex + 1}`;
      const [vx, vy, vw, vh] = svg.getAttribute("viewBox").split(/\s+/).map(Number);
      const view = { x: vx, y: vy, w: vw, h: vh };
      const scale = svg.getBoundingClientRect().width / vw;
      const nodes = [...svg.querySelectorAll('rect[data-se="node"]')].map((r) => ({
        id: r.dataset.id,
        x: +r.getAttribute("x"), y: +r.getAttribute("y"), w: +r.getAttribute("width"), h: +r.getAttribute("height"),
      }));
      const lines = [...svg.querySelectorAll('line[data-se="edge"]')].map((l) => ({
        from: l.dataset.from, to: l.dataset.to,
        x1: +l.getAttribute("x1"), y1: +l.getAttribute("y1"), x2: +l.getAttribute("x2"), y2: +l.getAttribute("y2"),
      }));
      const texts = [...svg.querySelectorAll("text[data-se]")].map((t) => {
        const b = t.getBBox();
        return { kind: t.dataset.se, owner: t.dataset.owner, text: t.textContent, size: parseFloat(t.getAttribute("font-size")), box: { x: b.x, y: b.y, w: b.width, h: b.height } };
      });
      const nodeLabel = (nid) => svg.querySelector(`text[data-se="label"][data-owner="${nid}"]`)?.textContent ?? nid;
      for (const t of texts) {
        const px = t.size * scale;
        const need = minSvg[t.kind] ?? 14;
        if (px < need - 0.05) issues.push(`${where}: 그림 글자 "${t.text}" 실제 ${px.toFixed(1)}px (< ${need}px)`);
        if (!insideBox(t.box, view, 0)) issues.push(`${where}: 그림 글자 "${t.text}"가 그림 영역 밖으로 잘립니다`);
      }
      for (let i = 0; i < texts.length; i++) {
        for (let j = i + 1; j < texts.length; j++) {
          const a = texts[i], b = texts[j];
          if (a.owner && a.owner === b.owner && ["label", "role"].includes(a.kind) && ["label", "role"].includes(b.kind)) continue;
          if (overlap(a.box, b.box)) issues.push(`${where}: 글자 "${a.text}"와 "${b.text}"가 겹칩니다`);
        }
      }
      for (const t of texts) {
        for (const n of nodes) {
          if (["label", "role"].includes(t.kind) && t.owner === n.id) {
            if (!insideBox(t.box, n, 2)) issues.push(`${where}: "${t.text}"가 상자 "${nodeLabel(n.id)}" 밖으로 넘칩니다`);
          } else if (overlap(t.box, n)) {
            issues.push(`${where}: 글자 "${t.text}"가 상자 "${nodeLabel(n.id)}"와 겹칩니다`);
          }
        }
        for (const l of lines) if (hits(l, t.box)) issues.push(`${where}: ${nodeLabel(l.from)}→${nodeLabel(l.to)} 선이 글자 "${t.text}"를 가로지릅니다`);
      }
      for (const l of lines) {
        for (const n of nodes) {
          if (n.id === l.from || n.id === l.to) continue;
          if (hits(l, n)) issues.push(`${where}: ${nodeLabel(l.from)}→${nodeLabel(l.to)} 선이 상자 "${nodeLabel(n.id)}"를 가로지릅니다`);
        }
      }
      // 움직이지 않는 점(reduced-motion)은 글자를 덮으면 안 된다.
      for (const dot of svg.querySelectorAll('[data-se="dot"]')) {
        const b = dot.getBBox();
        const box = { x: b.x, y: b.y, w: b.width, h: b.height };
        for (const t of texts) if (overlap(box, t.box)) issues.push(`${where}: 점이 글자 "${t.text}"를 덮습니다`);
      }
      for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
        if (overlap(nodes[i], nodes[j], 0)) issues.push(`${where}: 상자 "${nodeLabel(nodes[i].id)}"와 "${nodeLabel(nodes[j].id)}"가 겹칩니다`);
      }
      const boxes = [...nodes, ...texts.map((t) => t.box), ...lines.map((l) => ({ x: Math.min(l.x1, l.x2), y: Math.min(l.y1, l.y2), w: Math.abs(l.x2 - l.x1), h: Math.abs(l.y2 - l.y1) }))];
      if (boxes.length) {
        const x1 = Math.min(...boxes.map((b) => b.x)), y1 = Math.min(...boxes.map((b) => b.y));
        const x2 = Math.max(...boxes.map((b) => b.x + b.w)), y2 = Math.max(...boxes.map((b) => b.y + b.h));
        const fill = ((x2 - x1) / vw) * ((y2 - y1) / vh);
        if (fill < minFill) issues.push(`${where}: 내용이 무대의 ${(fill * 100).toFixed(0)}%만 채웁니다(빈 공간 과다)`);
        const offX = Math.abs((x1 + x2) / 2 - (vx + vw / 2)) / vw;
        const offY = Math.abs((y1 + y2) / 2 - (vy + vh / 2)) / vh;
        if (offX > maxOffset || offY > maxOffset) issues.push(`${where}: 내용이 무대 가운데에서 ${(Math.max(offX, offY) * 100).toFixed(0)}% 쏠려 있습니다`);
      }
    });

    // 카드 안 HTML 글자: 크기와 잘림. 화면에서 숨긴 장면도 같은 칸에 겹쳐 있으므로 함께 본다.
    const card = fig.querySelector("[data-viz-canvas]");
    const cardRect = card.getBoundingClientRect();
    // 카드 + 바로 아래 조작부까지가 한 화면에 들어와야 넘기면서 그림을 볼 수 있다.
    const controls = [...fig.querySelectorAll("[data-viz-controls]")].find((c) => c.getBoundingClientRect().height > 0);
    const frameBottom = controls ? Math.max(cardRect.bottom, controls.getBoundingClientRect().bottom) : cardRect.bottom;
    const frameHeight = frameBottom - cardRect.top;
    if (frameHeight > window.innerHeight + 0.5) issues.push(`${id}: 카드+조작부 높이 ${frameHeight.toFixed(0)}px가 화면 높이 ${window.innerHeight}px를 넘습니다`);
    // 글의 쪽수는 진행 막대 옆에, 장과 절의 쪽수는 참조 코드 옆에 있다.
    const refButton = card.querySelector("button[data-scene-ref]");
    const countLabel = card.querySelector("[data-scene-count]");
    if (refButton && countLabel) {
      const box = refButton.getBoundingClientRect();
      const range = document.createRange();
      range.selectNodeContents(refButton);
      const clipped = [...range.getClientRects()].some((r) =>
        r.left < box.left - 0.5 || r.right > box.right + 0.5 || r.top < box.top - 0.5 || r.bottom > box.bottom + 0.5,
      );
      const counter = countLabel.getBoundingClientRect();
      const overlapX = Math.min(box.right, counter.right) - Math.max(box.left, counter.left);
      const overlapY = Math.min(box.bottom, counter.bottom) - Math.max(box.top, counter.top);
      if (clipped || !counter.width || !counter.height || (overlapX > 0.5 && overlapY > 0.5)) {
        issues.push(`${id}: 장면 참조 코드가 버튼을 벗어나거나 쪽수와 겹칩니다`);
      }
    }
    for (const button of card.querySelectorAll("button")) {
      const r = button.getBoundingClientRect();
      if (r.width === 0 || r.height === 0 || button.closest(".static-reading-only") || getComputedStyle(button).visibility === "hidden") continue;
      if (r.width < minButton - 0.5 || r.height < minButton - 0.5) {
        issues.push(`${id}: 버튼 "${(button.getAttribute("aria-label") ?? button.textContent).trim().slice(0, 20)}" ${r.width.toFixed(0)}×${r.height.toFixed(0)}px (< ${minButton}px)`);
      }
    }
    for (const el of card.querySelectorAll("*")) {
      if (el.closest("svg") || el.closest(".static-reading-only") || el.closest(".sr-only") || el.classList.contains("sr-only")) continue;
      const style = getComputedStyle(el);
      if (style.display === "none") continue;
      const ownText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
      if (!ownText) continue;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) continue;
      const label = el.textContent.trim().slice(0, 24);
      const px = parseFloat(style.fontSize);
      const kind = el.closest("[data-se-text]")?.dataset.seText ?? "small";
      const need = el.closest("[data-viz-controls]") ? minControls : minHtml[kind] ?? minHtml.small;
      if (px < need - 0.05) issues.push(`${id}: 카드 글자 "${label}" ${px}px (< ${need}px, ${kind})`);
      if (el.scrollWidth > el.clientWidth + 1 && (style.overflow !== "visible" || style.textOverflow === "ellipsis")) {
        issues.push(`${id}: 카드 글자 "${label}"가 잘립니다(scrollWidth ${el.scrollWidth} > ${el.clientWidth})`);
      }
      if (rect.right > cardRect.right + 0.5 || rect.left < cardRect.left - 0.5) issues.push(`${id}: 카드 글자 "${label}"가 카드 밖으로 나갑니다`);
    }
  }
  return issues;
}

const path = articleHref(route);
const browser = await chromium.launch();
const report = { route, base, widths: {}, failures: [] };
for (const width of WIDTHS) {
  const height = width < 640 ? 844 : 1000;
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: "reduce", permissions: ["clipboard-read", "clipboard-write"] });
  const page = await context.newPage();
  await page.goto(`${base}${path}`, { waitUntil: "networkidle", timeout: 120000 });
  // 목차에서 접힌 흐름 그림을 펼친다. 글 머리의 위치와 흐름 그림은 처음부터 보여야 한다.
  // 다른 분류에서 온 독자는 첫 장면이 가려지고 해당 권의 장면부터 보일 수 있다.
  const visibleScene = 'figure[data-viz="short-explainer"]:not(#noscript-article *) svg[role=img]:visible';
  await page.waitForSelector(`${visibleScene}, [data-flow-toggle]:visible`, { timeout: 120000 });
  for (const toggle of await page.$$('[data-flow-toggle][aria-expanded="false"]')) {
    await toggle.click();
  }
  await page.waitForSelector(visibleScene, { timeout: 120000 });
  await page.waitForTimeout(600);
  if (shotsDir) {
    fs.mkdirSync(shotsDir, { recursive: true });
    await page.screenshot({ path: `${shotsDir}/${route.replace(/[^a-z0-9-]+/gi, "_")}@${width}.png`, fullPage: true });
  }
  const issues = await page.evaluate(inspectScenes, { minSvg: MIN_SVG_PX, minHtml: MIN_HTML_PX, minControls: width < 640 ? MIN_HTML_PX.small : MIN_DESKTOP_CONTROLS_PX, minButton: MIN_BUTTON_PX, minFill: MIN_FILL, maxOffset: MAX_CENTER_OFFSET });
  const contrast = await page.evaluate(inspectShortContrast);
  issues.push(...contrast.issues);
  const docWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  if (docWidth > width) issues.push(`페이지가 가로로 넘칩니다(scrollWidth ${docWidth} > ${width})`);

  // 장면 넘김·참조 코드 복사 때 카드 높이와 조작 버튼 위치가 고정되는지
  // no-script 본문(#noscript-article)에 들어 있는 같은 그림은 화면에 보이지 않으므로 뺍니다.
  const figs = await page.$$('figure[data-viz="short-explainer"]:not(#noscript-article *)');
  let scenes = 0;
  for (const fig of figs) {
    const id = await fig.getAttribute("data-short-id");
    const count = await fig.evaluate((el) => el.querySelectorAll("svg[role=img]").length);
    scenes += count;
    await fig.scrollIntoViewIfNeeded();
    const measure = () =>
      fig.evaluate((el) => {
        const canvas = el.querySelector("[data-viz-canvas]").getBoundingClientRect();
        const ctrl = [...el.querySelectorAll("[data-viz-controls] button")].find((b) => b.getBoundingClientRect().width > 0);
        const c = ctrl.getBoundingClientRect();
        // 글 머리 큰 그림은 "절로 내려가기" 줄까지 포함한 덩어리 높이도 고정이어야 한다.
        const head = el.closest("[data-article-big-picture]")?.getBoundingClientRect().height ?? 0;
        const chip = el.querySelector("button[data-scene-ref]");
        const counter = el.querySelector("[data-scene-count]");
        return {
          h: canvas.height, cx: c.left - canvas.left, cy: c.top - canvas.top, head,
          chip: chip.getBoundingClientRect().width, counter: counter.getBoundingClientRect().width,
          code: chip.textContent.trim(), position: counter.textContent.trim(),
        };
      });
    const checkOrdinal = (m, index, baseline) => {
      if (m.code !== `S-${id}-${index + 1}` || m.position !== `${index + 1}/${count}`) {
        issues.push(`${id} 장면 ${index + 1}: 표시한 참조 코드 또는 쪽수가 다릅니다(${m.code}, ${m.position})`);
      }
      // 지금은 한 줄에 들어가도 이 폭이 달라지면 다른 화면에서 버튼이 아래로 밀린다.
      if (Math.abs(m.chip - baseline.chip) > 0.5 || Math.abs(m.counter - baseline.counter) > 0.5) {
        issues.push(`${id} 장면 ${index + 1}: 참조 버튼 또는 쪽수 폭이 달라집니다(${baseline.chip}→${m.chip}, ${baseline.counter}→${m.counter})`);
      }
    };
    const goTo = async (index) => {
      if (width >= 640) {
        await fig.$$eval("[data-viz-desktop-controls] button[aria-pressed]", (bs, i) => bs[i].click(), index);
      } else if (index === 0) {
        // 목차의 현재 권처럼 중간에서 시작한 그림만 처음으로 되돌린다.
        for (let k = 0; k < count; k++) {
          const prev = await fig.$('button[aria-label="이전 장면"]');
          if (await prev.isDisabled()) break;
          await prev.click();
        }
      } else {
        // 0, 1, … 순서로 검사한다. 이미 검사한 장면은 다시 거치지 않는다.
        const next = await fig.$('button[aria-label="다음 장면"]');
        if (await next.isDisabled()) throw new Error(`${id} 장면 ${index + 1}로 갈 수 없습니다`);
        await next.click();
      }
      await page.waitForTimeout(60);
      const current = await fig.$eval("button[data-scene-ref]", (el) => el.dataset.sceneRef);
      if (current !== `S-${id}-${index + 1}`) {
        issues.push(`${id} 장면 ${index + 1}의 참조 코드가 ${current}입니다`);
      }
    };
    await goTo(0);
    const first = await measure();
    checkOrdinal(first, 0, first);
    for (let index = 1; index < count; index++) {
      await goTo(index);
      const m = await measure();
      checkOrdinal(m, index, first);
      if (Math.abs(m.h - first.h) > STABLE_PX || Math.abs(m.cx - first.cx) > STABLE_PX || Math.abs(m.cy - first.cy) > STABLE_PX || Math.abs(m.head - first.head) > STABLE_PX) {
        issues.push(`${id} 장면 ${index + 1}: 카드 높이·버튼 위치가 움직입니다(높이 ${first.h.toFixed(1)}→${m.h.toFixed(1)}, 버튼 ${first.cy.toFixed(1)}→${m.cy.toFixed(1)}, 글 머리 덩어리 ${first.head.toFixed(1)}→${m.head.toFixed(1)})`);
      }
    }
    // 마지막 장면에서 참조 코드 복사
    const chip = await fig.$("button[data-scene-ref]");
    const ref = await chip.getAttribute("data-scene-ref");
    if (ref !== `S-${id}-${count}`) issues.push(`${id}: 마지막 장면 참조 코드가 ${ref}입니다(기대 S-${id}-${count})`);
    await chip.click();
    await page.waitForTimeout(120);
    const after = await measure();
    checkOrdinal(after, count - 1, first);
    const status = await fig.evaluate((el) => el.querySelector("button[data-scene-ref] + [role=status]")?.textContent ?? "");
    if (status !== "복사됨") issues.push(`${id}: 참조 코드를 눌러도 "복사됨"이 뜨지 않습니다("${status}")`);
    const clip = await page.evaluate(() => navigator.clipboard.readText().catch(() => ""));
    if (!clip.startsWith(`[쇼츠 ${ref}] `)) issues.push(`${id}: 복사된 줄이 "${clip}"입니다`);
    if (Math.abs(after.h - first.h) > STABLE_PX || Math.abs(after.cy - first.cy) > STABLE_PX) issues.push(`${id}: 참조 코드 복사 후 카드 높이·버튼 위치가 움직입니다`);
  }
  report.widths[width] = { scenes, issues: issues.length, contrast: { minima: contrast.minima, counts: contrast.counts } };
  for (const issue of issues) report.failures.push(`@${width} ${issue}`);
  console.log(`@${width}: 쇼츠 ${figs.length}개, 장면 ${scenes}개, 문제 ${issues.length}`);
  await context.close();
}
await browser.close();
for (const line of report.failures) console.log(`  ${line}`);
if (jsonOut) fs.writeFileSync(jsonOut, JSON.stringify(report, null, 2));
console.log(`short-explainer render: 문제 ${report.failures.length}`);
process.exit(report.failures.length ? 1 : 0);
