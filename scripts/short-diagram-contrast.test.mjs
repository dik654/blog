import assert from "node:assert/strict";
import test from "node:test";
import { chromium } from "playwright";
import { inspectShortContrast } from "./lib/short-diagram-contrast.mjs";

test("장면은 노드 안팎의 색과 선을 실제 렌더 결과에서 읽는다", async (t) => {
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage();
  const sample = ({ label = "#7f91ad", line = "#7188a4", node = "#0d1626", caption = "#94a3b8" } = {}) =>
    `<figure data-viz="short-explainer" data-short-id="example">
       <div data-viz-live-only style="background:#0b1220">
         <svg role="img">
           <marker id="arrow"><path fill="${line}" d="M0,0L10,5L0,10Z" /></marker>
           <rect data-se="node" data-id="n" fill="${node}" stroke="#586a83" />
           <line data-se="edge" stroke="${line}" />
           <text data-se="label" data-owner="n" fill="${label}">다음 단계</text>
           <text data-se="role" data-owner="n" fill="#94a3b8">출력</text>
         </svg>
         <p data-se-text="small" style="color:${caption}">그림의 출처</p>
         <span data-se-text="small" style="background:white;color:black">2/3</span>
       </div>
     </figure>`;
  const run = async (options) => {
    await page.setContent(`<aside id="noscript-article">${sample({ label: "black" })}</aside>` + sample(options));
    return page.evaluate(inspectShortContrast);
  };
  const good = await run();
  assert.deepEqual(good.issues, []);
  assert.deepEqual(good.counts, { text: 4, diagram: 3 });
  assert.ok(good.minima.text > 5.6 && good.minima.text < 5.7);
  assert.ok(good.minima.diagram > 3.3 && good.minima.diagram < 3.4);
  const corner = async (attrs, width = 1.25) => {
    const box = sample().replace('data-id="n"', 'data-id="n" width="100" height="45" stroke-width="' + width + '"');
    await page.setContent(box.replace("<line", '<path data-emphasis="n" d="M0,7a7,7 0 0 1 7,-7h2l-9,9Z" ' + attrs + '/><line'));
    return (await page.evaluate(inspectShortContrast)).issues;
  };
  assert.deepEqual(await corner('fill="#fbbf24"'), []);
  assert.match((await corner('fill="#0d1626"')).join(), /모서리.*대비/);
  assert.match((await corner('fill="#fbbf24" opacity="0"')).join(), /모서리.*보이지/);
  assert.match((await corner('fill="#fbbf24"', 1)).join(), /모서리와 테두리/);
  await page.setContent(sample().replace('data-id="n"', 'data-id="n" stroke-width="1.25"'));
  assert.match((await page.evaluate(inspectShortContrast)).issues.join(), /모서리와 테두리/);
  const old = await run({ label: "#64748b", line: "#475569", caption: "#64748b" });
  assert.equal(old.issues.length, 4);
  for (const label of ["다음 단계", "그림의 출처", "연결선", "화살촉"]) {
    assert.ok(old.issues.some((message) => message.includes(label)), label);
  }
  const light = await run({ node: "#fff" });
  assert.equal(light.issues.length, 2);
  assert.ok(light.issues.every((message) => message.includes("다음 단계") || message.includes("출력")));
  const alpha = await run({ label: "rgba(255,255,255,0.15)" });
  assert.equal(alpha.issues.length, 1);
  assert.match(alpha.issues[0], /다음 단계/);
});
