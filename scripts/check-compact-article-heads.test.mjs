import assert from "node:assert/strict";
import test from "node:test";
import { chromium } from "playwright";
import { readLayout } from "./lib/compact-article-head-dom.mjs";

// 두 장면을 겹쳐 두고 두 번째 장면을 표시한다. 절 버튼은 첫 화면 아래에 둔다.
const html = `<!doctype html><meta charset="utf-8">
<style>
  body, ol, figure, p { margin: 0; padding: 0; list-style: none; font: 14px/20px sans-serif }
  #root { padding: 56px 8px 400px }
  header { position: fixed; inset: 0 0 auto; height: 48px; background: white; z-index: 2 }
  [data-article-head-strip], .controls { display: flex; justify-content: space-between }
  [data-article-head-strip] span { display: block }
  .stack { display: grid; position: relative }
  .stack > * { grid-area: 1/1 }
  .off { visibility: hidden }
  svg { display: block; width: 100%; height: 128px }
  button { min-width: 44px; min-height: 44px }
  [data-article-head-targets] { margin-top: 400px }
</style>
<div id="root"><header>메뉴</header>
  <nav data-article-head-position>
    <ol><li><span aria-current="page">합계</span></li></ol>
    <div data-article-head-strip>
      <span><span>입력</span><b>1과 2</b></span>
      <span aria-current="step"><span>지금</span><span data-article-head-label>합계</span></span>
      <span><span>출력</span>3</span>
    </div>
  </nav>
  <div data-article-big-picture>
    <figure data-viz="short-explainer" data-article-player>
      <div class="stack stage">
        <svg role="img" aria-hidden="true" class="off"><text y="22">1과 2</text></svg>
        <svg role="img"><text y="22">1 + 2 = 3</text></svg>
      </div>
      <div class="controls">
        <div data-article-progress><span data-scene-count>2/2</span></div>
        <div data-viz-mobile-controls><button>이전</button><button disabled>재생</button><button disabled>다음</button></div>
      </div>
      <div class="stack" data-article-scene>
        <p data-se-text="title" class="off">두 수</p><p data-se-text="title">합계</p>
      </div>
    </figure>
    <div class="stack" data-article-head-targets>
      <button data-flow-target class="off">두 수</button><button data-flow-target>합계</button>
    </div>
  </div>
</div>`;

test("좁은 화면에서 위치와 활성 장면, 절 이동 버튼을 검사한다", async (t) => {
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage({ viewport: { width: 320, height: 568 }, reducedMotion: "reduce", offline: true });
  const selector = '#root figure[data-viz="short-explainer"] svg[role="img"]';
  const route = "ai/tokenizer";
  const href = "about:blank";
  async function inspect(css = "", chapter = false, start = 0) {
    await page.setContent(html + "<style>" + css + "</style>");
    await page.locator("#root > div").first().evaluate((node, { chapter, route }) => {
      node.setAttribute(chapter ? "data-book-position" : "data-article-head", route);
    }, { chapter, route });
    if (chapter) await page.evaluate(() => {
      const block = document.querySelector("[data-article-big-picture]");
      block.removeAttribute("data-article-big-picture");
      block.setAttribute("data-book-position-flow", "");
      block.querySelector("[data-article-head-targets]").remove();
    });
    await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), start);
    const result = await page.evaluate(readLayout, { selector, route, href });
    assert.equal(await page.evaluate(() => scrollY), start, "검사 전의 스크롤 위치를 복원해야 한다");
    return result.issues;
  }

  await t.test("아래로 스크롤하면 닿는 절 버튼을 인정한다", async () => {
    assert.deepEqual(await inspect(), []);
    assert.ok(await page.locator("[data-article-head-targets]").evaluate(el => el.getBoundingClientRect().top > innerHeight));
  });
  await t.test("장 그림만 있으면 절 버튼이 필요 없다", async () => {
    assert.deepEqual(await inspect("", true), []);
  });

  await t.test("장면 수가 같아도 다른 글이나 주소, 다른 배포 파일은 통과하지 않는다", async () => {
    for (const chapter of [false, true]) {
      assert.deepEqual(await inspect("", chapter), []);
      const run = (extra) => page.evaluate(readLayout, { selector, route, href, ...extra });
      assert.deepEqual((await run({ route: "ai/bert" })).issues, ["화면에 열린 글 불일치"]);
      assert.deepEqual((await run({ href: "about:blank#other" })).issues, ["화면에 열린 글 불일치"]);
      assert.deepEqual((await run({ asset: "/blog/assets/index-current.js" })).issues, ["배포 파일 불일치"]);
      await page.evaluate(() => {
        const other = document.createElement("div");
        other.dataset.articleHead = "ai/tokenizer";
        document.querySelector("#root").append(other);
      });
      assert.deepEqual((await run({})).issues, ["화면에 열린 글 불일치"]);
    }
  });

  // 그림은 y=116~244, 메뉴 하단은 48px이다. 버튼을 330px 띄우면 y=574~618에 놓인다.
  const below = ".controls { margin-top: 330px }";
  await t.test("첫 화면 아래의 조작부와 절 버튼을 따로 확인하고 진입 위치로 돌아온다", async () => {
    assert.deepEqual(await inspect(below, false, 90), []);
    assert.ok(await page.locator("[data-viz-mobile-controls]").evaluate(el => el.getBoundingClientRect().top + scrollY > innerHeight));
  });
  await t.test("화면 하단에 걸친 비활성 버튼도 내려서 확인한다", async () => {
    assert.deepEqual(await inspect(".controls { margin-top: 300px }"), []);
  });

  await t.test("그림이 메뉴 아래에 고정되면 실제로 남은 위치를 본다", async () => {
    assert.deepEqual(await inspect(".stage { position: sticky; top: 56px } .controls { margin-top: 360px }"), []);
  });

  const cover = "::after { content: ''; position: absolute; inset: 0; background: white }";
  for (const [name, css, problem] of [
    ["위치 띠가 투명함", "nav { opacity: 0 }", /위치/],
    ["입력 값만 사라짐", "b { opacity: 0 }", /현재 위치/],
    ["현재 칸의 이름이 가려짐", "[data-article-head-label] { visibility: hidden }", /현재 위치/],
    ["출력 값이 부모에 잘림", "[data-article-head-strip] > span:last-child { height: 20px; overflow: clip }", /현재 위치/],
    ["숨은 장면도 함께 그려짐", "svg.off { visibility: visible }", /장면 중복/],
    ["장면 위를 덮음", ".stage" + cover, /장면 가림/],
    ["조작부 전체를 덮음", ".controls { position: relative } .controls" + cover, /장면 조작부 잘림 또는 가림/],
    ["이전 버튼만 덮음", ".controls { position: relative } .controls::after { content: ''; position: absolute; right: 88px; width: 44px; height: 44px; background: white }", /장면 조작부 잘림 또는 가림/],
    ["재생 버튼만 투명함", "[data-viz-mobile-controls] button:nth-child(2) { opacity: 0 }", /장면 조작부 잘림 또는 가림/],
    ["다음 버튼만 숨김", "[data-viz-mobile-controls] button:last-child { visibility: hidden }", /장면 조작부 잘림 또는 가림/],
    ["부모 요소가 버튼 아래를 자름", ".controls { min-height: 44px } [data-viz-mobile-controls] { height: 32px; overflow: clip }", /장면 조작부 잘림 또는 가림/],
    ["내려도 고정 요소가 버튼을 덮음", below + " body::after { content: ''; position: fixed; inset: auto 0 0; height: 44px; background: white }", /장면 조작부 잘림 또는 가림/],
    ["조작부를 보려고 내리면 메뉴가 그림을 덮음", ".controls { margin-top: 360px }", /장면 전환 시 그림 상단 가림/],
    ["절 버튼이 모두 숨겨짐", "[data-article-head-targets] { opacity: 0 }", /절 이동/],
    ["절 버튼이 겹침", "button.off { visibility: visible }", /절 이동/],
    ["다른 장면의 절 버튼만 보임", "[data-flow-target] { visibility: hidden } button.off { visibility: visible }", /절 이동/],
    ["스크롤해도 절 버튼이 가려짐", "[data-article-head-targets]" + cover, /절 이동 버튼 잘림 또는 가림/],
  ]) await t.test(name, async () => assert.match((await inspect(css)).join(", "), problem));
});
