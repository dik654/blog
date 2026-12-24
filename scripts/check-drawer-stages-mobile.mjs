// 서랍 목록 화면(단계·깊이)의 모바일 검사.
//
// 사용: dev 서버나 빌드 결과물을 띄운 뒤
//   node scripts/check-drawer-stages-mobile.mjs --base http://localhost:5181 [--out <스크린샷 폴더>]
//
// 360·390·430px에서 실제 렌더 크기로 다음을 봅니다.
//   - 단계 제목 18px 이상, 단계 질문·글 카드 제목 16px 이상, 설명 본문 15px 이상,
//     그 밖의 보이는 글자(번호·종류·깊이 표시·메타·칩·접힌 글 수)는 14px 이상
//   - 누르는 요소(링크·버튼)의 높이 44px 이상
//   - 문서 가로 넘침, 화면 밖 요소, 잘린 글자, 카드 안 글자 겹침 0
//   - "뼈대만 보기"의 기본값(꺼짐), 뼈대만 남는지, 새로고침 뒤 선택 유지
// 단계 데이터가 없는 서랍 몇 곳도 같은 글자·터치 기준으로 회귀를 봅니다.
import { chromium } from "playwright";

const args = process.argv.slice(2);
const option = (name, fallback) => {
  const index = args.indexOf(name);
  return index >= 0 && args[index + 1] ? args[index + 1] : fallback;
};
const base = option("--base", "http://localhost:5181").replace(/\/$/, "");
const out = option("--out", "");

const STORAGE_KEY = "blog:drawer-backbone-only";
const WIDTHS = [360, 390, 430];
/** [대분류, 카테고리, 서랍] */
const STAGED = [
  ["cs", "ai", "ai-llm-serving"],
  ["cs", "ai", "ai-llm-theory"],
  ["cs", "ai", "ai-nlp"],
  ["cs", "gpu", "gpu-fundamentals"],
  ["cs", "gpu", "hw-infra"],
  ["cs", "gpu", "hw-ai-cluster"],
];
const FLAT = [
  ["cs", "gpu", "hw-dc-ops"],
  ["cs", "cloud", "cloud-linux"],
  ["economics", "business", "business-company"],
];
const LIMITS = {
  stageTitle: 18,
  stageQuestion: 16,
  cardTitle: 16,
  body: 15,
  aux: 14,
  tap: 44,
};

const problems = [];

async function reveal(page) {
  // 글 카드는 화면에 들어올 때 나타나므로 끝까지 한 번 내려 모두 보이게 합니다.
  await page.evaluate(async () => {
    const height = document.documentElement.scrollHeight;
    for (let y = 0; y < height; y += 250) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(800);
}

async function measure(page, label, { staged }) {
  await reveal(page);
  const found = await page.evaluate(
    ({ limits, staged }) => {
      const out = [];
      const doc = document.documentElement;
      const vw = doc.clientWidth;
      const short = (el) => el.textContent.trim().replace(/\s+/g, " ").slice(0, 28);
      const visible = (el) => {
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return false;
        const style = getComputedStyle(el);
        return style.display !== "none" && style.visibility !== "hidden";
      };
      const size = (el) => parseFloat(getComputedStyle(el).fontSize);
      if (doc.scrollWidth > vw + 1) out.push(`문서 가로 넘침 ${doc.scrollWidth}>${vw}`);

      const root = staged
        ? document.querySelector("[data-drawer-stages]")
        : document.querySelector("main") ?? document.body;
      if (!root) return ["단계 목록이 없습니다"];
      const scopes = staged
        ? [root]
        : [...document.querySelectorAll("[data-article-card]")];
      if (scopes.length === 0) return ["글 카드가 없습니다"];

      const atLeast = (selector, limit, name) => {
        for (const el of root.querySelectorAll(selector)) {
          if (visible(el) && size(el) < limit) {
            out.push(`${name} ${size(el)}px < ${limit}px: "${short(el)}"`);
          }
        }
      };
      atLeast("[data-stage-title]", limits.stageTitle, "단계 제목");
      atLeast("[data-stage-question]", limits.stageQuestion, "단계 질문");
      atLeast("[data-card-title]", limits.cardTitle, "카드 제목");
      atLeast("[data-card-body],[data-drawer-note]", limits.body, "설명 본문");

      for (const scope of scopes) {
        const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
        const seen = new Set();
        while (walker.nextNode()) {
          const node = walker.currentNode;
          if (!node.textContent.trim()) continue;
          const el = node.parentElement;
          if (!el || seen.has(el) || !visible(el)) continue;
          seen.add(el);
          if (size(el) < limits.aux) {
            out.push(`보조 글자 ${size(el)}px < ${limits.aux}px: "${short(el)}"`);
          }
          const rect = el.getBoundingClientRect();
          if (rect.right > vw + 1 || rect.left < -1) {
            out.push(`화면 밖: "${short(el)}" ${Math.round(rect.left)}~${Math.round(rect.right)}`);
          }
          const style = getComputedStyle(el);
          if (
            (["hidden", "clip"].includes(style.overflowX) || style.textOverflow === "ellipsis") &&
            el.scrollWidth > el.clientWidth + 1
          ) {
            out.push(`잘림: "${short(el)}"`);
          }
        }
        const targets = [
          ...(scope.matches("a,button") ? [scope] : []),
          ...scope.querySelectorAll("a,button"),
        ];
        for (const el of targets) {
          if (!visible(el)) continue;
          const rect = el.getBoundingClientRect();
          if (rect.height < limits.tap - 0.5) {
            out.push(`누르는 요소 높이 ${Math.round(rect.height)}px < ${limits.tap}px: "${short(el)}"`);
          }
        }
      }

      // 같은 카드 안에서 글자 상자끼리 겹치는지
      for (const card of root.querySelectorAll("[data-article-card]")) {
        const leaves = [...card.querySelectorAll("span,h3,p")].filter(
          (el) => el.children.length === 0 && el.textContent.trim() && visible(el),
        );
        const rects = leaves.map((el) => [el, el.getBoundingClientRect()]);
        for (let i = 0; i < rects.length; i += 1) {
          for (let j = i + 1; j < rects.length; j += 1) {
            const [a, ra] = rects[i];
            const [b, rb] = rects[j];
            const w = Math.min(ra.right, rb.right) - Math.max(ra.left, rb.left);
            const h = Math.min(ra.bottom, rb.bottom) - Math.max(ra.top, rb.top);
            if (w > 2 && h > 2) out.push(`겹침: "${short(a)}" × "${short(b)}"`);
          }
        }
      }
      return out;
    },
    { limits: LIMITS, staged },
  );
  for (const line of [...new Set(found)]) problems.push(`${label}: ${line}`);
}

const browser = await chromium.launch();
try {
  for (const width of WIDTHS) {
    const context = await browser.newContext({
      viewport: { width, height: 800 },
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    page.on("pageerror", (error) => problems.push(`@${width} 페이지 오류: ${error.message}`));

    for (const [domain, category, drawer] of STAGED) {
      const tag = `${drawer}@${width}`;
      await page.goto(`${base}/${domain}/${category}?sub=${drawer}`, { waitUntil: "networkidle" });
      await page.evaluate((key) => localStorage.removeItem(key), STORAGE_KEY);
      await page.reload({ waitUntil: "networkidle" });
      await page.waitForSelector("[data-drawer-stages]", { timeout: 60000 });
      const all = await page.locator("[data-article-card]").count();
      if ((await page.getAttribute("[data-backbone-toggle]", "aria-checked")) !== "false") {
        problems.push(`${tag}: 기본값이 전체 보기가 아닙니다`);
      }
      await measure(page, `${tag} 전체`, { staged: true });
      if (out) await page.screenshot({ path: `${out}/${drawer}-${width}-all.png`, fullPage: true });

      await page.click("[data-backbone-toggle]");
      const only = await page.locator("[data-article-card]").count();
      const others = await page
        .locator('[data-article-card]:not([data-article-depth="backbone"])')
        .count();
      if (others !== 0 || only === 0 || only > 10 || only >= all) {
        problems.push(`${tag}: 뼈대만 보기 개수 이상 (${only}/${all}, 뼈대 아님 ${others})`);
      }
      await measure(page, `${tag} 뼈대`, { staged: true });
      if (out) await page.screenshot({ path: `${out}/${drawer}-${width}-backbone.png`, fullPage: true });

      await page.reload({ waitUntil: "networkidle" });
      await page.waitForSelector("[data-drawer-stages]");
      if ((await page.getAttribute("[data-backbone-toggle]", "aria-checked")) !== "true") {
        problems.push(`${tag}: 새로고침 뒤 선택이 유지되지 않습니다`);
      }
      console.log(`${tag}: 전체 ${all}편, 뼈대 ${only}편`);
    }

    for (const [domain, category, drawer] of FLAT) {
      const tag = `${drawer}@${width}`;
      await page.goto(`${base}/${domain}/${category}?sub=${drawer}`, { waitUntil: "networkidle" });
      await page.waitForSelector("[data-article-card]", { timeout: 60000 });
      if (await page.locator("[data-drawer-stages]").count()) {
        problems.push(`${tag}: 단계 데이터가 없는데 단계 목록이 보입니다`);
      }
      await measure(page, `${tag} 단계 없음`, { staged: false });
      if (out) await page.screenshot({ path: `${out}/${drawer}-${width}-flat.png`, fullPage: true });
      console.log(`${tag}: 단계 없는 서랍 ${await page.locator("[data-article-card]").count()}편`);
    }
    await context.close();
  }
} finally {
  await browser.close();
}

if (problems.length > 0) {
  console.error(`서랍 목록 모바일 검사: 문제 ${problems.length}건`);
  problems.forEach((line) => console.error(`- ${line}`));
  process.exitCode = 1;
} else {
  console.log("서랍 목록 모바일 검사: 문제 0건");
}
