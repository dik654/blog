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
//
// 책 목차로 여는 카테고리 첫 화면(권 목록, 권별 목차)도 같은 폭에서 봅니다.
//   - 권·부 제목 18px 이상, 권의 질문·부 이름·장 제목·장 설명·절 제목 16px 이상,
//     그 밖의 글자 14px 이상, 누르는 요소 44px 이상, 넘침·잘림 0
//   - 좁은 화면에서 장이 접힌 채 열리는지, 모두 펼치면 절이 나오는지,
//     "이 장을 읽기 전에"의 장 번호가 그 장을 펴는지, 새로고침 뒤 펼침이 유지되는지
//   - 권 목록 아래 "분류별로 보기" 카드(이름 16px, 설명 14px)와 접힌 엄선 글 목록
//   - 분류 목록 화면이 목차의 권·장으로 묶이고 뼈대·가지·단계라는 말이 없는지, "본문 절만 보기"
//   - 글 하단의 이전 절·다음 절(글자 16px·14px, 높이 44px), 다음 절로 갔다가 이전 절로 돌아오는지,
//     목차가 없는 카테고리 글에는 보이지 않는지
//   - --out을 주면 1440px 화면도 찍습니다.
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
  ["cs", "gpu", "gpu-fundamentals"],
  ["cs", "gpu", "hw-infra"],
  ["cs", "gpu", "hw-ai-cluster"],
  ["cs", "cloud", "cloud-netops"],
];
const FLAT = [
  ["cs", "gpu", "hw-dc-ops"],
  ["cs", "cloud", "cloud-linux"],
  ["economics", "business", "business-company"],
];
/** [대분류, 카테고리, 권 id 목록] */
const BOOKS = [["cs", "ai", ["theory", "inference", "agents", "build"]]];
/** 책 목차가 있는 카테고리의 분류 목록 화면. 단계 표시 대신 목차의 권·장으로 묶여야 합니다. */
const BOOK_DRAWERS = [
  ["cs", "ai", "ai-llm-serving"],
  ["cs", "ai", "ai-nlp"],
  ["cs", "ai", "ai-agents"],
];
/** [글 주소, 이전·다음 절이 보여야 하는가] 목차가 없는 카테고리 글에는 아무것도 없어야 합니다. */
const ARTICLE_NAV = [
  ["cs/ai/attention-theory", true],
  ["cs/gpu/hw-network", true],
  ["cs/cloud/linux-network-interface-route-netfilter-dns", false],
];
const BOOK_LIMITS = { heading: 18, name: 16, aux: 14, tap: 44 };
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

async function measureBook(page, label, rootSelector = "[data-book-toc],[data-book-drawers]") {
  const found = await page.evaluate(({ limits, rootSelector }) => {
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
    const roots = [...document.querySelectorAll(rootSelector)];
    if (roots.length === 0) return [`검사할 영역이 없습니다 (${rootSelector})`];
    const all = (selector) => roots.flatMap((root) => [...root.querySelectorAll(selector)]);
    const atLeast = (selector, limit, name) => {
      for (const el of all(selector)) {
        if (visible(el) && size(el) < limit) {
          out.push(`${name} ${size(el)}px < ${limit}px: "${short(el)}"`);
        }
      }
    };
    atLeast("[data-volume-title],[data-part-title]", limits.heading, "권·부 제목");
    atLeast(
      "[data-volume-question],[data-volume-part],[data-chapter-title],[data-chapter-summary],[data-chapter-number],[data-book-section],[data-book-goal],[data-book-guide],[data-subcategory-name],[data-book-neighbor] span:last-child,[data-book-chapter-link] span:nth-child(-n+2)",
      limits.name,
      "질문·장·절 이름",
    );
    const seen = new Set();
    for (const root of roots) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (!node.textContent.trim()) continue;
      const el = node.parentElement;
      // 분류 카드의 썸네일 그림 안 글자는 그림의 일부라 재지 않습니다.
      if (!el || seen.has(el) || !visible(el) || el.closest("svg")) continue;
      seen.add(el);
      if (size(el) < limits.aux) out.push(`보조 글자 ${size(el)}px < ${limits.aux}px: "${short(el)}"`);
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
    }
    for (const el of all("a,button,summary")) {
      if (!visible(el)) continue;
      const rect = el.getBoundingClientRect();
      if (rect.height < limits.tap - 0.5) {
        out.push(`누르는 요소 높이 ${Math.round(rect.height)}px < ${limits.tap}px: "${short(el)}"`);
      }
    }
    return out;
  }, { limits: BOOK_LIMITS, rootSelector });
  for (const line of [...new Set(found)]) problems.push(`${label}: ${line}`);
}

async function checkBookDrawers(page, width) {
  for (const [domain, category, drawer] of BOOK_DRAWERS) {
    const tag = `${drawer}@${width}`;
    await page.goto(`${base}/${domain}/${category}?sub=${drawer}`, { waitUntil: "networkidle" });
    await page.waitForSelector("[data-book-drawer-list]", { timeout: 60000 });
    await page.evaluate(() => localStorage.removeItem("blog:book-main-only"));
    await page.reload({ waitUntil: "networkidle" });
    await page.waitForSelector("[data-book-drawer-list]");
    if (await page.locator("[data-drawer-stages]").count()) {
      problems.push(`${tag}: 책 목차가 있는 카테고리인데 단계 목록이 보입니다`);
    }
    await measure(page, `${tag} 분류 목록`, { staged: false });
    const words = await page.evaluate(() => {
      const main = document.querySelector("main") ?? document.body;
      const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
      const hits = [];
      while (walker.nextNode()) {
        const el = walker.currentNode.parentElement;
        // 글 제목과 장 제목은 글·장의 이름이라 낱말 검사에서 뺍니다.
        if (!el || el.closest("[data-card-title],[data-drawer-chapter-title],svg")) continue;
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) continue;
        const text = walker.currentNode.textContent;
        if (/뼈대|가지|단계|서랍/.test(text)) hits.push(text.trim().slice(0, 30));
      }
      return hits;
    });
    for (const text of new Set(words)) problems.push(`${tag}: 화면에 내부 용어가 보입니다 "${text}"`);
    const titles = await page.evaluate(() =>
      [...document.querySelectorAll("[data-drawer-chapter-title]")].map((el) =>
        parseFloat(getComputedStyle(el).fontSize),
      ),
    );
    if (titles.length === 0) problems.push(`${tag}: 목차의 장 제목이 없습니다`);
    if (titles.some((value) => value < 18)) problems.push(`${tag}: 장 제목이 18px보다 작습니다`);
    const labels = await page.locator("[data-card-book-label]").count();
    const cards = await page.locator("[data-article-card]").count();
    if (labels !== cards) problems.push(`${tag}: 절 번호가 없는 글 카드가 있습니다 (${labels}/${cards})`);
    if (out) await page.screenshot({ path: `${out}/${drawer}-${width}-list.png`, fullPage: true });
    const toggle = page.locator("[data-main-only-toggle]");
    await toggle.click();
    await page.waitForTimeout(200);
    const only = await page.locator("[data-article-card]").count();
    const mainLabels = await page.evaluate(
      () =>
        [...document.querySelectorAll("[data-card-book-label]")].filter((el) =>
          /^\d/.test(el.textContent.trim()),
        ).length,
    );
    if (only !== mainLabels || only >= cards) {
      problems.push(`${tag}: "본문 절만 보기"에서 본문 절만 남지 않았습니다 (${only}/${cards})`);
    }
    await page.reload({ waitUntil: "networkidle" });
    await page.waitForSelector("[data-book-drawer-list]");
    if ((await page.locator("[data-main-only-toggle]").getAttribute("aria-checked")) !== "true") {
      problems.push(`${tag}: 새로고침 뒤 "본문 절만 보기"가 풀렸습니다`);
    }
    await page.locator("[data-main-only-toggle]").click();
    console.log(`${tag}: 분류 목록 ${cards}편, 본문 절 ${only}편`);
  }
}

async function checkArticleNav(page, width, { mobile }) {
  for (const [route, expected] of ARTICLE_NAV) {
    const tag = `${route}@${width}`;
    await page.goto(`${base}/${route}`, { waitUntil: "networkidle" });
    // dev 서버가 의존성을 다시 묶는 동안에는 첫 요청이 실패할 수 있어 한 번 다시 엽니다.
    try {
      await page.waitForSelector("[data-article-content]", { timeout: 30000 });
    } catch {
      await page.reload({ waitUntil: "networkidle" });
      await page.waitForSelector("[data-article-content]", { timeout: 90000 });
    }
    const count = await page.locator("[data-book-section-nav]").count();
    if (!expected) {
      if (count !== 0) problems.push(`${tag}: 목차가 없는 글인데 이전·다음 절이 보입니다`);
      console.log(`${tag}: 이전·다음 절 없음`);
      continue;
    }
    if (count !== 1) {
      problems.push(`${tag}: 이전·다음 절이 없습니다`);
      continue;
    }
    await page.locator("[data-book-section-nav]").scrollIntoViewIfNeeded();
    if (mobile) await measureBook(page, `${tag} 이전·다음 절`, "[data-book-section-nav]");
    if (out) {
      await page
        .locator("[data-book-section-nav]")
        .screenshot({ path: `${out}/nav-${route.replaceAll("/", "_")}-${width}.png` });
    }
    const chapter = (await page.locator("[data-book-chapter-link]").innerText()).replace(/\s+/g, " ");
    const here = new URL(page.url()).pathname;
    const next = page.locator('[data-book-neighbor="next"]');
    if ((await next.count()) === 1) {
      await next.click();
      // 주소가 바뀐 뒤 새 글의 "이전 절"이 원래 글을 가리킬 때까지 기다립니다.
      try {
        await page.waitForFunction(
          (path) => {
            const back = document.querySelector('[data-book-neighbor="previous"]');
            return (
              location.pathname !== path &&
              back !== null &&
              path.replace(/\/$/, "").endsWith(new URL(back.href).pathname.replace(/\/$/, ""))
            );
          },
          here,
          { timeout: 30000 },
        );
      } catch {
        const back = await page
          .locator('[data-book-neighbor="previous"]')
          .getAttribute("href")
          .catch(() => null);
        problems.push(`${tag}: 다음 절의 "이전 절"이 원래 글을 가리키지 않습니다 (${back})`);
      }
    } else {
      problems.push(`${tag}: 다음 절 링크가 없습니다`);
    }
    console.log(`${tag}: ${chapter}`);
  }
}

async function checkBooks(page, width, { mobile }) {
  for (const [domain, category, volumes] of BOOKS) {
    const home = `${base}/${domain}/${category}`;
    const tag = `${category} 목차@${width}`;
    await page.goto(home, { waitUntil: "networkidle" });
    await page.waitForSelector('[data-book-toc="volumes"]', { timeout: 60000 });
    await page.evaluate(() => {
      for (const key of Object.keys(localStorage)) {
        if (key.startsWith("blog:book-toc:")) localStorage.removeItem(key);
      }
    });
    await page.reload({ waitUntil: "networkidle" });
    await page.waitForSelector('[data-book-toc="volumes"]');
    const cards = await page.locator("[data-book-volume-card]").count();
    if (cards !== volumes.length) problems.push(`${tag}: 권 카드 ${cards}개 (기대 ${volumes.length}개)`);
    if ((await page.locator("[data-standalone-link]").count()) !== 0) {
      problems.push(`${tag}: 권 목록 위에 지도 카드가 따로 보입니다(권 카드 안 링크와 겹침)`);
    }
    if ((await page.locator("[data-book-volume-card] ~ [data-book-guide], li [data-book-guide]").count()) < 1) {
      problems.push(`${tag}: 권 카드에 지도 링크가 없습니다`);
    }
    if ((await page.locator("[data-book-featured]").count()) !== 1) {
      problems.push(`${tag}: 접힌 엄선 글 목록이 없습니다`);
    } else if (await page.locator("[data-featured-articles]").isVisible()) {
      problems.push(`${tag}: 엄선 글 목록이 접혀 있지 않습니다`);
    }
    if (mobile) {
      await reveal(page);
      await measureBook(page, `${tag} 권 목록`);
      await page.evaluate(() => {
        document.querySelector("[data-book-featured]").open = true;
      });
      await measureBook(page, `${tag} 엄선 글 펼침`);
      await page.evaluate(() => {
        document.querySelector("[data-book-featured]").open = false;
      });
    }
    if (out) await page.screenshot({ path: `${out}/${category}-volumes-${width}.png`, fullPage: true });

    for (const volume of volumes) {
      const vtag = `${category} ${volume}@${width}`;
      await page.goto(`${home}?vol=${volume}`, { waitUntil: "networkidle" });
      await page.waitForSelector(`[data-book-volume="${volume}"]`, { timeout: 60000 });
      const chapters = await page.locator("[data-book-chapter]").count();
      const sectionsAtStart = await page.locator("[data-book-section]").count();
      if (mobile && sectionsAtStart !== 0) {
        problems.push(`${vtag}: 좁은 화면인데 장이 펼쳐진 채 열립니다 (절 ${sectionsAtStart}개)`);
      }
      if (!mobile && sectionsAtStart === 0) {
        problems.push(`${vtag}: 넓은 화면인데 본문 절이 보이지 않습니다`);
      }
      if (mobile) await measureBook(page, `${vtag} 접힘`);
      if (out) await page.screenshot({ path: `${out}/${category}-${volume}-${width}.png`, fullPage: true });

      if (mobile) {
        // "이 장을 읽기 전에"의 장 번호를 누르면 같은 권의 그 장이 펴져야 합니다.
        const requires = page.locator("[data-chapter-requires] a").first();
        if (await requires.count()) {
          await requires.click();
          await page.waitForTimeout(300);
          if ((await page.locator("[data-book-section]").count()) === 0) {
            problems.push(`${vtag}: 선행 장 번호를 눌러도 장이 펴지지 않습니다`);
          }
        }
        await page.locator("[data-book-toggle-all]").click();
        if ((await page.locator("[data-book-toggle-all]").innerText()).includes("펼치기")) {
          await page.locator("[data-book-toggle-all]").click();
        }
        await page.evaluate(() => {
          for (const fold of document.querySelectorAll("[data-book-fold]")) fold.open = true;
        });
        await page.waitForTimeout(200);
        const main = await page.locator('[data-book-section="main"]').count();
        const all = await page.locator("[data-book-section]").count();
        if (main < chapters) problems.push(`${vtag}: 모두 펼쳤는데 본문 절이 장 수보다 적습니다 (${main}/${chapters})`);
        await measureBook(page, `${vtag} 펼침`);
        if (out) {
          await page.screenshot({ path: `${out}/${category}-${volume}-${width}-open.png`, fullPage: true });
        }
        await page.reload({ waitUntil: "networkidle" });
        await page.waitForSelector(`[data-book-volume="${volume}"]`);
        const kept = await page.locator('[data-book-section="main"]').count();
        if (kept !== main) problems.push(`${vtag}: 새로고침 뒤 펼침 상태가 달라졌습니다 (${kept}/${main})`);
        console.log(`${vtag}: ${chapters}장, 본문 절 ${main}편, 전체 ${all}편`);
      }
    }
  }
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
    await checkBooks(page, width, { mobile: true });
    await checkBookDrawers(page, width);
    await checkArticleNav(page, width, { mobile: true });
    await context.close();
  }
  if (out) {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    await checkBooks(page, 1440, { mobile: false });
    await checkArticleNav(page, 1440, { mobile: false });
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
