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

  await t.test("가로 폰의 글과 장 그림은 두 열을 쓰고 세로·큰 화면은 기존 배치를 따른다", async () => {
    await page.setViewportSize({ width: 568, height: 320 });
    assert.match((await inspect("", true)).join(", "), /장면 조작부/);
    assert.match((await inspect()).join(", "), /배치 오류|글 제목/);
    for (const [width, height] of [[559, 320], [568, 768], [1024, 700], [1440, 900]]) {
      await page.setViewportSize({ width, height });
      assert.deepEqual(await inspect(), []);
      assert.deepEqual(await inspect("", true), []);
    }
  });

  // 위치 띠 위의 장 이름 일부는 데스크톱에서만 보인다. 장면 제목은 화면 아래로 이어져도 된다.
  const landscape = `<!doctype html><meta charset="utf-8"><style>
    body, h1, ol, p { margin: 0; list-style: none; padding: 0; font: 14px/20px sans-serif }
    header { position: fixed; inset: 0 0 auto; height: 48px; background: white; z-index: 3 }
    article { padding: 56px 8px 360px; width: 232px }
    [data-article-head-strip], .links, .row, [data-viz-mobile-controls], [data-article-progress] {
      display: flex; justify-content: space-between; align-items: center;
    }
    .links > a, li span { display: block; line-height: 44px }
    [data-article-head-strip] span { display: block }
    [data-article-progress] { width: 90px }
    [data-article-progress] > div { width: 24px; height: 4px; background: navy }
    button { width: 44px; height: 44px }
    [data-article-head-targets] { margin-top: 300px }
    [data-article-head-targets] button { width: 100px }
    [data-article-scene] svg { position: absolute; top: 58px; left: 252px; width: 292px; height: 210px }
    [data-article-scene] p { margin-top: 64px }
  </style><div id="root"><header>메뉴</header><article><h1>합을 구한다</h1>
    <div data-article-head="ai/tokenizer">
      <nav data-article-head-position>
        <div class="links"><a href="#chapter">1권 1장<span hidden> · 더하기</span></a>
          <ol><li><span aria-current="page">합계</span></li></ol></div>
        <div data-article-head-strip>
          <span><span>입력</span>1과 2</span><span aria-current="step"><span>지금</span><span data-article-head-label>합계</span></span>
          <span><span>출력</span>3</span>
        </div>
      </nav>
      <div data-article-big-picture><figure style="margin:0" data-viz="short-explainer" data-article-player>
        <div data-viz-live-only><div><p>두 수를 더하면?</p></div></div>
        <div class="row">
          <div data-article-progress><span data-scene-count>1/1</span><div></div></div>
          <div data-viz-mobile-controls><button disabled>이전</button><button>재생</button><button disabled>다음</button></div>
        </div>
        <div data-article-scene>
          <svg role="img" viewBox="0 0 292 210"><rect data-se="node" data-id="a" x="5" y="15" width="200" height="65" fill="white"/>
            <text data-se="label" data-owner="a" x="20" y="45" font-size="15">1 + 2 = 3</text></svg>
          <p data-se-text="title">1에 2를 더한다<br>합은 3이다</p>
        </div>
      </figure><div data-article-head-targets><button data-flow-target>합계</button></div></div>
    </div></article></div>`;
  async function wide(css = "", chapter = false) {
    const source = chapter ? landscape
      .replace('data-article-head="ai/tokenizer"', 'data-book-position="ai/tokenizer"')
      .replace("data-article-big-picture", "data-book-position-flow")
      .replace("data-article-player", "data-position-player")
      .replace('<div data-article-progress><span data-scene-count>1/1</span>', '<span data-scene-count>1/1</span><div data-article-progress style="width:55px">')
      .replace('<div data-article-head-targets><button data-flow-target>합계</button></div>', '<span data-flow-target aria-current="page">이 글</span>')
      : landscape;
    await page.setContent(source + "<style>" + css + "</style>");
    return (await page.evaluate(readLayout, { selector, route, href })).issues;
  }
  await t.test("640px 이상도 세 단추와 진행 번호가 같은 줄에 있다", async () => {
    for (const width of [560, 568, 640, 844, 1023]) {
      await page.setViewportSize({ width, height: 320 });
      assert.deepEqual(await wide(), []);
      assert.deepEqual(await wide("", true), []);
    }
  });
  await page.setViewportSize({ width: 667, height: 320 });
  await t.test("제목 둘째 줄이 화면 끝에 1px 미만만 걸쳐도 첫 줄은 온전히 보인다", async () => {
    for (const chapter of [false, true]) {
      assert.deepEqual(await wide("", chapter), []);
      const delta = await page.locator("[data-se-text=title]").evaluate(el => {
        const r = document.createRange();
        r.selectNodeContents(el.lastChild);
        return innerHeight - 0.25 - r.getBoundingClientRect().top;
      });
      assert.deepEqual(await wide(`[data-article-scene] p { transform: translateY(${delta}px) }`, chapter), []);
    }
  });
  for (const [name, css, pattern] of [
    ["고정 헤더 아래로 글 제목이 숨음", "h1 { transform: translateY(-12px) }", /글 제목/],
    ["글 제목 끝이 오른쪽 그림을 침범함", "h1 { width: 252px }", /오른쪽 장면/],
    ["장 링크와 현재 이름이 겹침", ".links a { transform: translateX(170px) }", /장 링크/],
    ["질문이 위치 띠를 침범함", "[data-viz-live-only] p { transform: translateY(-3px) }", /왼쪽 열/],
    ["장 링크와 위치 띠가 겹침", ".links { transform: translateY(2px) }", /왼쪽 열/],
    ["조작부를 가로로 축소함", ".row { transform: scaleX(.9) }", /조작부 잘림/],
    ["진행 번호만 투명함", "[data-scene-count] { opacity: 0 }", /장면 번호/],
    ["진행 번호가 막대 위에 겹침", "[data-scene-count] { transform: translateX(60px) }", /장면 번호/],
    ["번호와 단추가 다른 줄에 놓임", "[data-article-progress] { transform: translateY(33px) }", /장면 번호/],
    ["막대 너비가 사라짐", "[data-article-progress] > div { width: 0 }", /진행 막대/],
    ["단추가 오른쪽 그림에 살짝 겹침", "[data-viz-mobile-controls] { transform: translateX(14px) }", /오른쪽 장면/],
    ["단추 아래가 잘림", "[data-viz-mobile-controls] { height: 40px; overflow: hidden }", /장면 조작부/],
    ["실제 누를 자리를 다른 요소가 가림", ".row { position: relative } .row::after { content: ''; position: absolute; right: 44px; width: 44px; height: 44px }", /장면 조작부/],
    ["재생 단추를 눌러도 입력되지 않음", "[data-viz-mobile-controls] button:nth-child(2) { pointer-events: none }", /장면 조작부/],
    ["단추를 내려야 볼 수 있음", ".row { margin-top: 120px }", /장면 조작부/],
    ["장면 제목만 오른쪽으로 밀림", "[data-article-scene] p { transform: translateX(16px) }", /오른쪽 장면/],
    ["장면 제목과 단추가 겹침", "[data-article-scene] p { margin-top: -4px }", /겹침/],
    ["넓이는 같지만 높이 때문에 그림 글씨가 축소됨", "[data-article-scene] svg { height: 180px }", /그림의 글자가 너무 작음/],
    ["상자 이름만 14px로 축소됨", "[data-se=label] { font-size: 14px }", /그림의 글자가 너무 작음/],
    ["오른쪽 그림이 아래로 밀림", "[data-article-scene] svg { top: 145px }", /장면 잘림/],
    ["장면 제목의 첫 줄이 반만 보임", "[data-article-scene] p { margin-top: 85px }", /장면 제목/],
    ["장면 제목이 전부 화면 밖에 있음", "[data-article-scene] p { margin-top: 130px }", /장면 제목/],
    ["제목 둘째 줄의 보이는 글자가 가려짐", "body::after { content: ''; position: fixed; inset: 310px 50% 0 0; background: white }", /장면 제목/],
    ["화면에 드러난 제목 첫 줄을 덮음", "body::after { content: ''; position: fixed; inset: 280px 50% 0 0; background: white }", /장면 제목/],
    ["오른쪽 그림의 글자가 테두리 밖으로 잘림", "svg text { transform: translateX(-21px) }", /오른쪽 장면/],
    ["오른쪽 그림의 글자만 사라짐", "svg text { opacity: 0 }", /오른쪽 장면/],
  ]) await t.test(name, async () => {
    assert.match((await wide(css)).join(", "), pattern);
    assert.match((await wide(css, true)).join(", "), pattern);
  });
  await t.test("장의 그림도 번호와 단추를 누를 공간이 필요하다", async () => {
    assert.match((await wide("[data-scene-count] { visibility:hidden }", true)).join(", "), /진행 막대/);
    assert.match((await wide("[data-position-player] { display:none }", true)).join(", "), /장면/);
  });
});
