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
  await t.test("장 그림은 가로 화면의 위치 띠 옆에 완전히 들어와야 한다", async () => {
    const size = page.viewportSize();
    try {
      await page.setViewportSize({ width: 667, height: 375 });
      const sideways = () => {
        document.querySelector("[data-article-head-position]").style.width = "350px";
        document.querySelector("[data-book-position-flow]").style.cssText =
          "position:absolute;left:375px;top:80px;width:260px;";
      };
      const beside = await chapterPosition(sideways);
      assert.deepEqual(beside.issues, []);
      assert.ok((await chapterPosition()).issues.some(s => s.includes("오른쪽")));
      const overlapped = await chapterPosition(() => {
        document.querySelector("[data-article-head-position]").style.width = "400px";
        document.querySelector("[data-book-position-flow]").style.cssText =
          "position:absolute;left:375px;top:80px;width:260px;";
      });
      assert.ok(overlapped.issues.some(s => s.includes("오른쪽")));
    } finally {
      await page.setViewportSize(size);
    }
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
    ["장 그림의 도형이 무대 밖", () => {
      const svg = document.querySelector("[data-book-position-flow] svg");
      svg.querySelector("rect").setAttribute("x", "500");
    }],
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
    ["모든 도형이 무대 밖", () => document.querySelector(".stage rect").setAttribute("x", "500"), /그림/],
    ["채우기와 윤곽이 모두 투명한 도형", () => document.querySelector(".stage rect").setAttribute("fill", "none"), /그림/],
    ["겹친 설명", () => document.querySelector("p.off").classList.remove("off"), /제목/],
    ["잘못된 참조 코드", () => document.querySelector("[data-scene-ref]").dataset.sceneRef = "S-sample-2", /참조/],
    ["겹친 절 버튼", () => document.querySelector("[data-article-head-targets] .off").classList.remove("off"), /버튼/],
  ]) await t.test(name, async () => assert.rejects(scene(await setup(change)), reason));

  // 실제 ShortExplainer는 상자의 data-id와 이름의 data-owner를 같은 값으로 묶는다.
  const labeledScene = () => setup(() => {
    document.querySelector(".stage svg").innerHTML = `
      <g>
        <rect data-se="node" data-id="a" x="10" y="10" width="120" height="60" fill="#acf"/>
        <text data-se="label" data-owner="a" x="40" y="45">1 → 2</text>
      </g>`;
  });
  await t.test("무대 여백만 잘리고 상자와 이름이 보이면 인정한다", async () => {
    const dom = await labeledScene();
    await page.evaluate(() => { document.querySelector(".stage g").style.clipPath = "inset(2px)"; });
    assert.equal((await scene(dom)).ref, "S-sample-1");
  });
  await t.test("입력과 출력이 함께 보이면 통과하고 출력의 이름이나 수치만 숨으면 실패한다", async () => {
    const dom = await labeledScene();
    await page.locator(".stage g").evaluate(g => g.insertAdjacentHTML("beforeend", `
      <rect data-se="node" data-id="b" x="140" y="10" width="76" height="66"/>
      <text data-se="label" data-owner="b" x="148" y="34" fill="white">출력</text>
      <text data-se="role" data-owner="b" x="148" y="58" fill="white">20</text>`));
    assert.equal((await scene(dom)).ref, "S-sample-1");
    for (const kind of ["label", "role"]) {
      const text = page.locator(`.stage text[data-se="${kind}"][data-owner="b"]`);
      await text.evaluate(el => el.style.opacity = "0");
      await assert.rejects(scene(dom), /그림/);
      await text.evaluate(el => el.style.opacity = "1");
    }
  });
  for (const [name, change] of [
    ["무대의 왼쪽만 남아 이름 중간이 잘리면 거절한다", () => {
      document.querySelector(".stage svg").style.clipPath = "inset(0 160px 0 0)";
    }],
    ["상자를 가리지 않고 이름의 오른쪽만 잘라도 거절한다", () => {
      document.querySelector(".stage text").style.clipPath = "inset(0 40% 0 0) fill-box";
    }],
    ["상자와 이름을 남기고 수치만 일부 잘라도 거절한다", () => {
      document.querySelector(".stage g").insertAdjacentHTML("beforeend",
        '<text data-se="role" data-owner="a" x="40" y="63" style="clip-path:inset(0 0 0 45%) fill-box">2500</text>');
    }],
    ["큰 그림의 SVG 안에서 상자와 이름이 모두 잘리면 거절한다", () => {
      document.querySelector(".stage g").style.clipPath = "inset(100%)";
    }],
    ["큰 그림에서 상자가 사라지고 이름만 남으면 거절한다", () => {
      document.querySelector(".stage rect").style.opacity = "0";
    }],
    ["큰 그림에서 이름이 사라지고 빈 상자만 남으면 거절한다", () => {
      document.querySelector(".stage text").style.opacity = "0";
    }],
    ["입력 칸만 보이고 출력 칸이 사라지면 거절한다", () => {
      document.querySelector(".stage g").insertAdjacentHTML("beforeend", `
        <rect data-se="node" data-id="b" x="140" y="10" width="70" height="60" opacity="0"/>
        <text data-se="label" data-owner="b" x="145" y="45">출력</text>`);
    }],
    ["완전한 입력 칸 옆에서 다른 칸의 끝만 보이면 거절한다", () => {
      document.querySelector(".stage g").insertAdjacentHTML("beforeend", `
        <rect data-se="node" data-id="b" x="219" y="10" width="50" height="60"/>
        <text data-se="label" data-owner="b" x="219" y="45">출력</text>`);
    }],
  ]) await t.test(name, async () => {
    const dom = await labeledScene();
    await page.evaluate(change);
    await assert.rejects(scene(dom), /그림/);
  });

  const clippedFigure = () => setup(() => {
    document.querySelector("#first [data-viz-canvas]").innerHTML =
      '<svg width="140" height="72"><g style="clip-path:inset(100%)"><rect width="126" height="52"/></g></svg>';
  });
  await t.test("절 그림의 SVG 안에서 도형 일부가 보이면 도착으로 인정한다", async () => {
    const dom = await clippedFigure();
    await page.evaluate(() => { document.querySelector("#first g").style.clipPath = "inset(8px)"; });
    assert.equal((await arrival(dom)).target, "first");
  });
  await t.test("절 그림의 SVG 안에서 도형이 전부 잘리면 도착으로 보지 않는다", async () => {
    assert.equal(await arrival(await clippedFigure()), null);
  });

  const loadingFigure = () => setup(() => {
    document.querySelector("#first [data-viz-canvas]").innerHTML = `
      <div role="status" aria-busy="true">그림을 불러오는 중</div>
      <svg style="display:none" width="140" height="72"></svg>`;
  });
  await t.test("로딩 안내 옆에 실제 값이 보이면 도착으로 인정한다", async () => {
    const dom = await loadingFigure();
    await page.evaluate(() => {
      document.querySelector("#first [data-viz-canvas]").insertAdjacentHTML("beforeend", "<span>0</span>");
    });
    assert.equal((await arrival(dom)).target, "first");
  });
  await t.test("절 그림 대신 로딩 안내만 보이면 도착으로 보지 않는다", async () => {
    assert.equal(await arrival(await loadingFigure()), null);
  });

  for (const [name, change] of [
    ["절 제목의 글자만 투명하면 도착으로 보지 않는다", () => {
      document.querySelector("#first h2 span").style.opacity = "0";
    }],
    ["절 제목 안에서 글자만 불투명한 요소로 덮으면 도착으로 보지 않는다", () => {
      const span = document.querySelector("#first h2 span");
      span.style.position = "relative";
      span.insertAdjacentHTML("beforeend", '<i style="position:absolute;inset:-3px;background:white"></i>');
    }],
  ]) await t.test(name, async () => {
    assert.equal(await arrival(await setup(change)), null);
  });

  await t.test("절 번호와 가운뎃점을 붙여 쓴 제목도 장면의 절 번호와 대조한다", async () => {
    const dom = await setup(() => {
      document.querySelector("figure").insertAdjacentHTML("beforeend", '<p data-se-text="subtitle">1절 · 확인</p>');
      document.querySelector("#first h2 span").textContent = "2절·확인";
    });
    const box = await scene(dom);
    const landed = await arrival(dom);
    assert.equal(box.sectionNumber, 1);
    assert.equal(landed.sectionNumber, 2);
    assert.throws(() => checkArticleSectionNumber(box, landed), /1절.*2절/);
  });

  await t.test("무대 안에 보이는 도형이 있으면 보조 도형이 바깥에 있어도 된다", async () => {
    const dom = await setup(() => {
      const rect = document.querySelector(".stage rect");
      const outside = rect.cloneNode();
      outside.setAttribute("x", "500");
      rect.before(outside);
    });
    assert.equal((await scene(dom)).ref, "S-sample-1");
  });
  await t.test("한 방향 길이가 0인 선도 색과 두께가 있으면 그림으로 센다", async () => {
    const dom = await setup(() => {
      document.querySelector("[data-viz-canvas]").innerHTML = '<svg width="90" height="60"><line x2="48" y1="20" y2="20" stroke="black"/></svg>';
    });
    assert.equal((await arrival(dom)).target, "first");
  });
  await t.test("이름과 색이 있는 HTML 격자는 서로 다른 두 칸 이상 보여야 한다", async () => {
    const dom = await setup(() => {
      document.querySelector("[data-viz-canvas]").innerHTML = `
        <div role="img" aria-label="두 칸" id="tiles" style="display:grid;grid-template-columns:24px 24px">
          <span style="height:24px"></span><span style="height:24px"></span>
        </div>`;
    });
    const grid = page.locator("#tiles");
    assert.equal(await arrival(dom), null);
    await grid.evaluate(e => { e.children[0].style.background = "blue"; });
    assert.equal(await arrival(dom), null);
    await grid.evaluate(e => { e.children[1].style.cssText = "height:24px;background:orange;opacity:0"; });
    assert.equal(await arrival(dom), null);
    await grid.evaluate(e => { e.children[1].style.opacity = "1"; });
    assert.equal((await arrival(dom)).target, "first");
    await grid.evaluate(e => { e.children[1].style.transform = "translateX(-24px)"; });
    assert.equal(await arrival(dom), null);
    await grid.evaluate(e => { e.children[1].style.transform = ""; e.removeAttribute("aria-label"); });
    assert.equal(await arrival(dom), null);
  });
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
    ["절 그림을 감싼 상자가 안의 글을 전부 자른다", () => {
      const box = document.querySelector("[data-viz-canvas]");
      box.style.cssText = "overflow:clip;height:24px";
      box.firstElementChild.style.transform = "translateY(80px)";
    }],
    ["절 그림의 SVG 내용이 모두 밖에 있다", () => {
      document.querySelector("[data-viz-canvas]").innerHTML = '<svg width="90" height="60"><rect x="160" width="80" height="30"/></svg>';
    }],
    ["절 그림의 설명이 스크롤 영역 밖에 있다", () => {
      const box = document.querySelector("[data-viz-canvas]");
      box.style.cssText = "overflow:auto;width:180px;height:50px";
      box.firstElementChild.style.marginLeft = "290px";
    }],
    ["숨은 도형만 남음", () => document.querySelector("[data-viz-canvas]").innerHTML = '<svg width="90" height="60"><rect width="40" height="40" opacity="0"/></svg>'],
    ["중복 절", () => { const el = document.querySelector("#first"); el.after(el.cloneNode(true)); }],
  ]) await t.test(name, async () => assert.equal(await arrival(await setup(change)), null));

  await t.test("320px에서 머리글 뒤에 걸린 장면을 확인하고 조작 위치로 돌아온다", async () => {
    const size = page.viewportSize();
    try {
      await page.setViewportSize({ width: 320, height: 568 });
      const dom = await setup(() => {
        document.querySelector("header").style.cssText = "width:100%;z-index:9;background:white";
        for (const s of [".stage svg", "[data-se-text=title]", "[data-article-head-targets] > div"]) {
          document.querySelectorAll(s).forEach((node, i) => node.classList.toggle("off", !i));
        }
        document.querySelector("[data-scene-ref]").dataset.sceneRef = "S-sample-2";
        const stage = document.querySelector(".stage");
        stage.insertAdjacentHTML("afterend", '<div data-viz-controls><div data-viz-mobile-controls><button>다음 장면</button></div></div>');
        scrollBy(0, stage.getBoundingClientRect().top - 10);
      });
      const read = () => dom.evaluate((checks) => checks.scene(1));
      const y = await page.evaluate(() => scrollY);
      assert.ok(y > 0);
      await assert.rejects(read(), /그림/); // 실제 도형은 머리글 뒤에 있다.
      const button = page.locator("[data-viz-controls] button");
      await button.hover();
      assert.equal((await read()).ref, "S-sample-2");
      assert.equal(await page.evaluate(() => scrollY), y);
      await page.mouse.move(0, 0);
      await button.focus();
      assert.equal((await read()).ref, "S-sample-2");
      assert.equal(await page.evaluate(() => scrollY), y);
      assert.equal(await page.locator("[data-viz-controls] button:focus").count(), 1);
      await page.evaluate(() => scrollBy(0, 1000));
      await assert.rejects(read(), /그림/); // 초점만 남은 화면 밖 조작부로 되돌아가지 않는다.
      assert.equal(await page.evaluate(() => scrollY), y + 1000);
      await page.evaluate(top => scrollTo(0, top), y);
      await page.evaluate(() => {
        document.querySelector(".stage").insertAdjacentHTML("afterend", '<div style="position:fixed;inset:0 0 auto;height:146px;background:white;z-index:10"></div>');
      });
      await assert.rejects(read(), /그림/);
      assert.equal(await page.evaluate(() => scrollY), y, "검사에 실패해도 원래 지점을 유지한다");
    } finally {
      await page.setViewportSize(size);
    }
  });

  await t.test("320px에서 절 제목과 질문만 보이고 그림은 화면 밖이면 거절한다", async () => {
    const size = page.viewportSize();
    try {
      await page.setViewportSize({ width: 320, height: 568 });
      const dom = await setup(() => {
        document.getElementById("first").style.marginTop = "12000px";
        const box = document.querySelector("[data-viz-canvas]");
        box.closest("figure").dataset.viz = "short-explainer";
        box.innerHTML = '<span data-se-text="small">질문</span><svg style="display:block;margin-top:440px" role="img" width="200" height="80"><rect data-se="node" width="50" height="40"/></svg>';
      });
      assert.equal(await arrival(dom), null, "도착한 첫 화면에 그림이 있어야 한다");
      const y = await page.evaluate(() => scrollY);
      assert.ok(y > 10000);
      assert.ok(await page.locator("#first svg").evaluate(el => el.getBoundingClientRect().top >= innerHeight));
      await page.locator("#first svg").evaluate(el => { el.style.marginTop = "12px"; });
      assert.equal((await arrival(dom)).titleTop, 80);
      await page.locator("#first svg rect").evaluate(el => el.remove());
      assert.equal(await arrival(dom), null, "질문만으로 빈 그림을 인정하지 않는다");
      assert.equal(await page.evaluate(() => scrollY), y);
    } finally {
      await page.setViewportSize(size);
    }
  });

  await t.test("긴 절 그림은 첫 칸이 온전히 보이면 다음 칸이 화면 아래로 이어져도 된다", async () => {
    const dom = await setup(() => {
      const box = document.querySelector("#first [data-viz-canvas]");
      box.closest("figure").dataset.viz = "short-explainer";
      box.innerHTML = `<svg role="img" width="220" height="1800">
        <rect data-se="node" data-id="a" x="5" y="5" width="120" height="56"/>
        <text data-se="label" data-owner="a" x="24" y="43" fill="white">첫 칸</text>
        <rect data-se="node" data-id="b" x="5" y="1680" width="120" height="56"/>
        <text data-se="label" data-owner="b" x="24" y="1714" fill="white">다음 칸</text>
      </svg>`;
    });
    assert.equal((await arrival(dom)).target, "first");
    assert.ok(await page.locator("#first [data-id=b]").evaluate(el => el.getBoundingClientRect().top >= innerHeight));
  });

  await t.test("토크나이저의 다섯 단계를 휴대폰에서도 모두 읽을 수 있어야 한다", async () => {
    const dom = await setup(() => {
      document.querySelector("#first [data-viz-canvas]").innerHTML = `
        <div data-viz-canvas role="group" data-viz="token-pipeline">
          <div data-pipeline-stages>
            ${Array.from({ length: 5 }, (_, i) => `<button><strong>단계 ${i + 1}</strong><span>값 ${i + 1}</span></button>`).join("")}
          </div>
          <p>이 장면에서 원문을 읽는다.</p>
        </div>`;
    });
    assert.equal((await arrival(dom)).target, "first");
    await page.locator("[data-pipeline-stages] button").last().evaluate(el => el.lastElementChild.style.opacity = "0");
    assert.equal(await arrival(dom), null);
    await page.locator("[data-pipeline-stages]").evaluate(el => el.hidden = true);
    assert.equal(await arrival(dom), null);
  });

  await t.test("장면 이름과 아래 주석은 본그림을 대신하지 않는다", async () => {
    const dom = await setup(() => {
      document.querySelector("[data-viz-canvas]").innerHTML = `
        <div data-viz-canvas role="group">
          <div><div aria-hidden="false"><div><h4>둘째 장면</h4><span>요약</span></div></div></div>
          <div id="diagram"></div>
          <div><div aria-hidden="false"><p>주석</p></div></div>
          <div data-viz-controls><button>다음 장면</button></div>
        </div>`;
    });
    assert.equal(await arrival(dom), null);
    await page.locator("#diagram").evaluate(el => el.innerHTML = "<pre><code>x += 1</code></pre>");
    assert.equal((await arrival(dom)).target, "first");
  });

  await t.test("2차원 캔버스에 실제로 그린 뒤에만 통과한다", async () => {
    const dom = await setup(() => {
      document.querySelector("[data-viz-canvas]").innerHTML = '<canvas width="80" height="40"></canvas>';
    });
    assert.equal(await arrival(dom), null);
    await page.locator("canvas").evaluate(canvas => canvas.getContext("2d").fillRect(1, 2, 40, 1));
    assert.equal((await arrival(dom)).target, "first");
  });

  await t.test("SVG 안의 HTML은 빈 칸과 실제 글자를 구별한다", async () => {
    const dom = await setup(() => {
      document.querySelector("[data-viz-canvas]").innerHTML =
        '<svg width="120" height="60"><foreignObject width="100" height="45" pointer-events="none"><div id="number"></div></foreignObject></svg>';
    });
    assert.equal(await arrival(dom), null);
    await page.locator("#number").evaluate(el => el.textContent = "2");
    assert.equal((await arrival(dom)).target, "first");
  });

  await t.test("고정 조작부에 가린 본문 그림을 거절한다", async () => {
    for (const diagram of ['<span>1 → 2</span>', '<svg width="120" height="35"><rect width="100" height="35"/></svg>']) {
      const dom = await setup();
      await page.locator("[data-viz-canvas]").evaluate((box, markup) => {
        box.style.position = "relative";
        box.innerHTML = markup + '<div data-viz-controls style="position:absolute;inset:0;background:white;z-index:2">이전 · 다음</div>';
      }, diagram);
      assert.equal(await arrival(dom), null);
      await page.locator("[data-viz-controls]").evaluate(el => el.style.width = "3px");
      assert.equal((await arrival(dom)).target, "first");
    }
  });

  await t.test("투명 글자만 남았을 때는 거절하고 한 글자짜리 값도 인정한다", async () => {
    const dom = await setup(() => {
      document.querySelector("[data-viz-canvas]").innerHTML = '<span style="color:transparent">0</span>';
    });
    assert.equal(await arrival(dom), null);
    await page.locator("[data-viz-canvas] span").evaluate(el => el.style.color = "black");
    assert.equal((await arrival(dom)).target, "first");
  });
});
