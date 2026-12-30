import assert from "node:assert/strict";
import test from "node:test";
import { chromium } from "playwright";
import { mainSectionIds } from "./lib/article-section-ids.mjs";
import { checkArticleSectionNumber, createArticleHeadChecks } from "./lib/article-head-dom.mjs";

const expected = { input: "받은 값", label: "값 갱신", output: "다음 상태" };
const html = `<!DOCTYPE html>
<style>
  body { margin: 0; padding-top: 64px }
  header { position: fixed; height: 64px; top: 0 }
  section { scroll-margin-top: 80px; min-height: 900px }
  h2 { margin: 0 } .stack { display: grid } .stack > * { grid-area: 1/1 }
  .off { visibility: hidden } [data-article-head-strip] { display: flex; gap: 8px }
  figure { margin: 10px } .stage svg { width: 220px; height: 130px }
</style>
<div id="root"><header>메뉴</header><article><h1>글</h1>
<div data-article-head="ai/test">
  <nav data-article-head-position>
    <ol><li><span aria-current="page">값 갱신</span></li></ol>
    <div data-article-head-strip>
      <span><b>입력</b> 받은 값</span><svg width="12" height="10" aria-hidden="true"></svg>
      <span aria-current="step">지금 <span data-article-head-label>값 갱신</span></span>
      <svg width="12" height="10" aria-hidden="true"></svg><span><b>출력</b> 다음 상태</span>
    </div>
  </nav>
  <div data-article-big-picture="sample">
    <figure data-viz="short-explainer" data-short-id="sample">
      <div class="stack stage">
        <svg role="img" aria-label="글 — 장면 1: 첫 장면"><rect data-se="node" width="90" height="50"/></svg>
        <svg role="img" aria-label="글 — 장면 2: 둘째 장면" class="off"><rect data-se="node" width="90" height="50"/></svg>
      </div>
      <div class="stack"><p data-se-text="title">첫 장면</p><p class="off" data-se-text="title">둘째 장면</p></div>
      <button data-scene-ref="S-sample-1">참조</button>
    </figure>
    <div data-article-head-targets class="stack">
      <div><button data-flow-target>첫 장면</button></div><div class="off"><button data-flow-target>둘째 장면</button></div>
    </div>
  </div>
</div>
<div data-article-content>
  <aside><h2>보조 제목</h2></aside>
  <section id="first"><div><h2><span>첫 절</span></h2></div>
    <div><figure><figcaption>캡션</figcaption><div data-viz-canvas><div>1 → 2</div></div></figure></div><p>본문</p>
  </section>
  <section id="second"><h2>둘째 절</h2><table><tr><td>값</td></tr></table></section>
  <section id="sources"><h2>공통 절</h2></section>
</div></article></div>`;

test("공통 용어집과 id가 같은 이용 조건도 본문의 순서대로 센다", () => {
  for (const [slug, before, after] of [
    ["image-lora-dataset-and-captions", "grid", "sources-check"],
    ["response-distillation-practice", "human-eval", "wins"],
  ]) {
    const ids = mainSectionIds("src/pages/articles/ai/" + slug + ".tsx");
    const index = ids.indexOf("terms");
    assert.ok(index > 0);
    assert.deepEqual(ids.slice(index - 1, index + 2), [before, "terms", after]);
  }
});

test("글 머리와 절 이동을 실제 DOM에서 검사한다", async (t) => {
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage({ viewport: { width: 390, height: 800 }, reducedMotion: "reduce" });
  const setup = async (change) => {
    await page.setContent(html);
    await page.evaluate(() => scrollTo(0, 0));
    if (change) await page.evaluate(change);
    return page.evaluateHandle(createArticleHeadChecks);
  };
  const position = (dom) => dom.evaluate((checks, data) => checks.position(data), expected);
  const scene = (dom) => dom.evaluate((checks) => checks.scene(0));
  const sections = (dom) => dom.evaluate((checks) => checks.sections());
  const arrival = (dom, id = "first") => dom.evaluate((checks, target) => {
    location.hash = target;
    document.getElementById(target).scrollIntoView();
    return checks.arrival(target);
  }, id);

  await t.test("정상 장면, 중첩 래퍼, HTML 그림과 표를 인정하고 보조 제목을 제외한다", async () => {
    const dom = await setup();
    assert.deepEqual((await position(dom)).issues, []);
    assert.equal((await scene(dom)).ref, "S-sample-1");
    assert.deepEqual((await sections(dom)).sectionIds, ["first", "second"]);
    assert.equal((await arrival(dom)).titleTop, 80);
    assert.equal((await arrival(dom, "second")).target, "second");
  });
  await t.test("이웃 글의 짧은 이름으로도 링크를 찾을 수 있어야 한다", async () => {
    const dom = await setup(() => {
      document.querySelector("nav ol").insertAdjacentHTML("beforeend",
        '<li><a href="/next" aria-label="1.3 Sampling">샘플링</a></li>');
    });
    assert.ok((await position(dom)).issues.some((issue) => issue.includes("샘플링")));
    await page.evaluate(() => document.querySelector("nav a").setAttribute("aria-label", "샘플링 1.3 Sampling"));
    assert.deepEqual((await position(dom)).issues, []);
  });
  await t.test("terms가 본문 절이면 그림과 이동을 확인하고 공통 용어집은 제외한다", async () => {
    const main = await setup(() => {
      const entry = document.getElementById("second");
      entry.id = "terms";
      entry.setAttribute("data-article-main", "");
    });
    assert.deepEqual((await sections(main)).sectionIds, ["first", "terms"]);
    assert.equal((await sections(main)).sectionsWithoutHeadViz, 0);
    assert.equal((await arrival(main, "terms")).target, "terms");
    const glossary = await setup(() => { document.getElementById("second").id = "terms"; });
    assert.deepEqual((await sections(glossary)).sectionIds, ["first"]);
  });
  await t.test("표시된 절 번호를 실제 이동한 본문과 대조한다", async () => {
    const dom = await setup(() => {
      document.querySelector("figure").insertAdjacentHTML("beforeend", '<p data-se-text="subtitle">3절 · 연설</p>');
      document.querySelector("#first h2").textContent = "부품 2. 연설을 기록하는 법";
    });
    const box = await scene(dom);
    const landed = await arrival(dom);
    assert.equal(box.sectionNumber, 3);
    assert.equal(landed.sectionNumber, 2);
    assert.throws(() => checkArticleSectionNumber(box, landed), /3절.*2절/);
  });
  await t.test("두 자리 표지의 00은 번호로 읽고 소수는 번호에서 제외한다", async () => {
    const dom = await setup(() => {
      document.querySelector("figure").insertAdjacentHTML("beforeend", '<p data-se-text="subtitle">00절 · 도입</p>');
      const title = document.querySelector("#first h2");
      title.textContent = "1.5초가 걸리는 과정";
      title.insertAdjacentHTML("beforebegin", "<span>00 · 첫 질문</span>");
    });
    const box = await scene(dom);
    const landed = await arrival(dom);
    assert.equal(box.sectionNumber, 0);
    assert.equal(landed.sectionNumber, 0);
    checkArticleSectionNumber(box, landed);
    await page.locator("#first h2").evaluate((h) => h.previousElementSibling.remove());
    assert.equal((await arrival(dom)).sectionNumber, null);
    checkArticleSectionNumber({ sectionNumber: null }, landed);
  });
  await t.test("미등록 글에는 위치 띠를 요구하지 않는다", async () => {
    const dom = await setup(() => document.querySelector("[data-article-head]").remove());
    assert.deepEqual((await position(dom)).issues, []);
  });
  const chapterPosition = async (change) => {
    const dom = await setup(() => {
      const head = document.querySelector("[data-article-head]");
      head.removeAttribute("data-article-head");
      head.dataset.bookPosition = "ai/test";
      const flow = head.querySelector("[data-article-big-picture]");
      flow.removeAttribute("data-article-big-picture");
      flow.dataset.bookPositionFlow = "";
      flow.querySelector("[data-flow-target]").setAttribute("aria-current", "page");
    });
    if (change) await page.evaluate(change);
    return dom.evaluate((checks, data) => checks.position(data, { route: "ai/test", id: "sample", index: 0 }), expected);
  };
  await t.test("글의 장면 대신 상위 장의 현재 칸을 펼쳐 보인다", async () => {
    const result = await chapterPosition();
    assert.deepEqual(result.issues, []);
    assert.equal(result.current, true);
  });
  for (const [name, change] of [
    ["고정 메뉴에 가린 위치 띠", () => document.querySelector("header").style.height = "210px"],
    ["위치 그림 앞의 본문", () => document.querySelector("h1").insertAdjacentHTML("afterend", "<p>먼저 읽으세요</p>")],
    ["위치 그림 앞의 접힌 상자", () => document.querySelector("h1").insertAdjacentHTML("afterend", "<details><summary>요약</summary></details>")],
    ["보조 기술에서 숨긴 현재 칸", () => document.querySelector("[data-article-head-label]").setAttribute("aria-hidden", "true")],
    ["장의 그림이 접힘", () => document.querySelector("[data-book-position-flow]").hidden = true],
    ["다른 칸을 표시", () => document.querySelector("[data-scene-ref]").dataset.sceneRef = "S-sample-2"],
    ["현재 글 표시 없음", () => document.querySelector("[data-flow-target]").removeAttribute("aria-current")],
    ["장 그림이 첫 화면을 벗어남", () => document.querySelector("[data-book-position-flow]").style.marginTop = "900px"],
    ["장 그림이 다른 글을 가리킴", () => document.querySelector("[data-book-position]").dataset.bookPosition = "ai/other"],
  ]) await t.test(name, async () => assert.ok((await chapterPosition(change)).issues.length));

  for (const [name, change] of [
    ["위치 띠 숨김", () => document.querySelector("[data-article-head-strip]").style.display = "none"],
    ["잘못된 입력", () => document.querySelector("[data-article-head-strip] span").innerText = "입력 다른 값"],
    ["투명한 입력", () => document.querySelector("[data-article-head-strip] span").innerHTML = '<b>입력</b> <em style="opacity:0">받은 값</em>'],
    ["입력 칸 안의 잘림", () => document.querySelector("[data-article-head-strip] span").style.cssText = "width:2px;overflow:hidden"],
    ["빈 출력", () => document.querySelector("[data-article-head-strip] span:last-child").innerText = "출력"],
    ["틀린 그림 식별자", () => document.querySelector("[data-short-id]").dataset.shortId = "wrong"],
    ["중복 위치", () => { const el = document.querySelector("nav"); el.after(el.cloneNode(true)); }],
    ["처음부터 스크롤됨", () => scrollTo(0, 750)],
  ]) await t.test(name, async () => assert.ok((await position(await setup(change))).issues.length));

  for (const [name, change, reason] of [
    ["투명 무대", () => document.querySelector(".stage").style.opacity = "0", /그림/],
    ["조상에 잘린 무대", () => document.querySelector(".stage").style.cssText = "height:8px;overflow:hidden", /그림/],
    ["겹친 두 장면", () => document.querySelector("svg.off").classList.remove("off"), /그림/],
    ["무대 수평 이탈", () => document.querySelector(".stage").style.transform = "translateX(-300px)", /그림/],
    ["겹친 설명", () => document.querySelector("p.off").classList.remove("off"), /제목/],
    ["잘못된 참조 코드", () => document.querySelector("[data-scene-ref]").dataset.sceneRef = "S-sample-2", /참조/],
    ["겹친 절 버튼", () => document.querySelector("[data-article-head-targets] .off").classList.remove("off"), /버튼/],
  ]) await t.test(name, async () => assert.rejects(scene(await setup(change)), reason));

  await t.test("제목 뒤 div의 일반 글", async () => {
    const dom = await setup(() => document.querySelector("#first h2").insertAdjacentHTML("afterend", "<div>선행 글</div>"));
    assert.deepEqual((await sections(dom)).sectionsWithoutHeadVizIds, ["first"]);
  });
  await t.test("소유 절이 없는 본문 제목", async () => {
    const dom = await setup(() => document.querySelector("[data-article-content]").insertAdjacentHTML("beforeend", "<h2>빠진 절</h2>"));
    assert.deepEqual((await sections(dom)).unowned, ["빠진 절"]);
  });
  for (const [name, change] of [
    ["절 상단만 보이고 제목은 밖에 있음", () => document.querySelector("#first").style.paddingTop = "920px"],
    ["캡션만 남음", () => document.querySelector("[data-viz-canvas]").hidden = true],
    ["보이지 않는 제목", () => document.querySelector("#first h2").style.opacity = "0"],
    ["숨은 도형만 남음", () => document.querySelector("[data-viz-canvas]").innerHTML = '<svg width="90" height="60"><rect width="40" height="40" opacity="0"/></svg>'],
    ["중복 절", () => { const el = document.querySelector("#first"); el.after(el.cloneNode(true)); }],
  ]) await t.test(name, async () => assert.equal(await arrival(await setup(change)), null));
});
