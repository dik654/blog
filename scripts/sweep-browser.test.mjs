import assert from "node:assert/strict";
import test from "node:test";
import { chromium } from "playwright";
import { createSweepBrowser, launchSweepEngine, SweepCleanupError } from "./lib/sweep-browser.mjs";

const stuck = () => new Promise(() => {});
const broken = async () => { throw new Error("context already disconnected"); };

test("정상 종료한 두 화면은 같은 브라우저에서 독립된 탭을 쓴다", async () => {
  const opened = [];
  const contexts = [];
  let closed = 0;
  const runner = createSweepBrowser(async () => {
    opened.push(1);
    return {
      newContext: async (options) => ({ options, close: async () => contexts.push(options.width) }),
      close: async () => { closed += 1; },
    };
  }, assert.fail);
  for (const width of [390, 1440]) {
    const context = await runner.newContext({ width });
    await runner.finishContext(context, "route @" + width);
  }
  await runner.close();
  assert.equal(opened.length, 1);
  assert.equal(closed, 1);
  assert.deepEqual(contexts, [390, 1440]);
});

test("열 번 연속으로 종료가 실패해도 측정을 건너뛰지 않고 해당 주소만 기록한다", { timeout: 5000 }, async () => {
  let launches = 0;
  let closes = 0;
  const log = [];
  const runner = createSweepBrowser(async () => {
    const id = ++launches;
    return {
      newContext: async () => ({ id, close: id % 2 ? stuck : broken }),
      close: async () => { closes += 1; },
    };
  }, (info) => log.push(info), { contextMs: 10 });
  for (let i = 1; i <= 10; i++) {
    const context = await runner.newContext();
    assert.equal(context.id, i);
    await runner.finishContext(context, "article-" + i);
  }
  await runner.close();
  assert.equal(closes, 10);
  assert.equal(log.length, 10);
  assert.deepEqual(log.map((entry) => entry.label), Array.from({ length: 10 }, (_, i) => "article-" + (i + 1)));
  assert.match(log[0].reason, /exceeded/);
  assert.match(log[1].reason, /disconnected/);
});

test("브라우저 자체도 닫히지 않으면 실패를 알리고 종료한다", { timeout: 5000 }, async () => {
  const runner = createSweepBrowser(async () => ({
    newContext: async () => ({ close: stuck }),
    close: stuck,
  }), () => {}, { contextMs: 10, browserMs: 15 });
  const context = await runner.newContext();
  await assert.rejects(runner.finishContext(context, "sample @mobile"), /sample @mobile browser close failed/);
  await runner.close();
});

test("Chromium 탭의 종료 응답이 없으면 다음 화면을 새 브라우저에서 실제로 연다", { timeout: 90_000 }, async (t) => {
  const log = [];
  const browsers = [];
  const runner = createSweepBrowser(async () => {
    const browser = await chromium.launch();
    browsers.push(browser);
    return browser;
  }, (info) => log.push(info), { contextMs: 500 });
  t.after(async () => {
    await runner.close();
    await Promise.all(browsers.map((browser) => browser.close()));
  });
  const first = await runner.newContext({ viewport: { width: 390, height: 800 } });
  const page = await first.newPage();
  await page.setContent("<main>첫 글</main>");
  assert.equal(await page.locator("main").innerText(), "첫 글");
  // 실제 첫 창을 열어 둔 채 종료 응답만 유실시킨다.
  await runner.finishContext({ close: stuck }, "first @mobile");
  assert.equal(browsers[0].isConnected(), false);
  assert.equal(page.isClosed(), true);
  const second = await runner.newContext({ viewport: { width: 1440, height: 900 } });
  const next = await second.newPage();
  await next.setContent("<main>다음 글</main>");
  assert.equal(await next.locator("main").innerText(), "다음 글");
  assert.equal(await next.evaluate(() => innerWidth), 1440);
  await runner.finishContext(second, "next @desktop");
  await runner.close();
  assert.equal(browsers.length, 2);
  assert.deepEqual(log.map((entry) => entry.label), ["first @mobile"]);
  assert.ok(browsers.every((browser) => !browser.isConnected()));
});

test("글 검사 도중 탭 열기나 측정에 실패하면 탭을 정리하고 원인을 전한다", async () => {
  const events = [];
  const runner = createSweepBrowser(async () => ({
    newContext: async ({ label }) => ({
      newPage: async () => {
        if (label === "open") throw new Error("열기 실패");
        return { label };
      },
      close: async () => { events.push("close " + label); },
    }),
    close: async () => { events.push("browser"); },
  }), assert.fail);
  await assert.rejects(runner.withPage("article", { label: "open" }, assert.fail), /열기 실패/);
  await assert.rejects(runner.withPage("book", { label: "measure" }, async () => {
    events.push("inspect");
    throw new Error("측정 실패");
  }), /측정 실패/);
  assert.equal(await runner.withPage("next", { label: "next" }, async (page) => page.label), "next");
  await runner.close();
  assert.deepEqual(events, ["close open", "inspect", "close measure", "close next", "browser"]);
});

test("목차와 글을 번갈아 확인할 때 종료 지연으로 측정 결과가 바뀌지 않는다", { timeout: 5000 }, async () => {
  const log = [];
  let launches = 0;
  const runner = createSweepBrowser(async () => {
    const number = ++launches;
    return {
      newContext: async () => ({ newPage: async () => number, close: number === 1 ? stuck : broken }),
      close: async () => {},
    };
  }, (entry) => log.push(entry.label), { contextMs: 20 });
  assert.equal(await runner.withPage("목차 @320", {}, async (page) => page), 1);
  await assert.rejects(runner.withPage("글 @390", {}, async () => { throw new Error("도착 실패"); }), /도착 실패/);
  await runner.close();
  assert.equal(launches, 2);
  assert.deepEqual(log, ["목차 @320", "글 @390"]);
});

// 타이머가 먼저 끝나면 원래 탭의 늦은 응답으로 다음 측정을 시작하면 안 된다.
test("새 창·새 탭·실측이 각각 멈춰도 실패를 남기고 새 브라우저를 연다", { timeout: 5000 }, async () => {
  for (const stop of ["context", "page", "measure"]) {
    const events = [];
    let release;
    const delayed = new Promise((resolve) => { release = resolve; });
    let count = 0;
    const runner = createSweepBrowser(async () => {
      const id = ++count;
      return {
        newContext: async () => {
          if (id === 1 && stop === "context") await delayed;
          return {
            newPage: async () => {
              events.push("page " + id);
              if (id === 1 && stop === "page") await delayed;
              return id;
            },
            close: async () => events.push("context " + id),
          };
        },
        close: async () => events.push("browser " + id),
      };
    }, (event) => events.push(event.label + " retired"), { measureMs: 20 });
    await assert.rejects(runner.withPage("first", {}, async () => {
      events.push("measure");
      return stuck();
    }), /first measurement exceeded 20ms/);
    release();
    assert.equal(await runner.withPage("second", {}, async (id) => id), 2);
    await runner.close();
    assert.equal(events.filter((s) => s === "measure").length, stop === "measure" ? 1 : 0);
    assert.equal(events.includes("page 1"), stop !== "context");
    assert.deepEqual(events.slice(-5), ["browser 1", "first retired", "page 2", "context 2", "browser 2"]);
  }
});

test("측정이 멈추고 브라우저도 닫히지 않으면 종료 실패를 구분한다", { timeout: 5000 }, async () => {
  const runner = createSweepBrowser(async () => ({
    newContext: async () => ({ newPage: async () => ({}), close: stuck }),
    close: stuck,
  }), assert.fail, { measureMs: 10, browserMs: 15 });
  await assert.rejects(runner.withPage("stalled", {}, stuck), (error) => {
    assert.ok(error instanceof SweepCleanupError);
    assert.match(error.message, /stalled browser close failed/);
    assert.match(error.measurementError.message, /stalled measurement exceeded/);
    assert.match(error.cause.message, /close exceeded/);
    return true;
  });
  await runner.close();
});

test("탭과 브라우저가 함께 응답하지 않으면 직접 연 프로세스를 회수한 뒤 다음 폭을 잰다", async () => {
  let launched = 0;
  const events = [];
  const runner = createSweepBrowser(async () => {
    const first = ++launched === 1;
    return {
      newContext: async () => ({ newPage: async () => ({}), close: first ? stuck : async () => {} }),
      close: first ? stuck : async () => {},
      kill: async () => events.push("kill"),
    };
  }, ({ label }) => events.push(label), { contextMs: 10, browserMs: 15 });
  await assert.rejects(runner.withPage("360", {}, async () => { throw Error("원래 측정 오류"); }), /원래 측정 오류/);
  await runner.withPage("390", {}, async () => events.push("measured"));
  await runner.close();
  assert.equal(launched, 2);
  assert.deepEqual(events, ["360", "kill", "360", "measured"]);
});

test("강제 종료까지 실패하면 계속 실행할 수 없다는 오류와 두 종료 원인이 남는다", async () => {
  const runner = createSweepBrowser(async () => ({
    close: stuck, kill: broken, newContext: async () => ({ close: stuck }),
  }), () => {}, { contextMs: 10, browserMs: 15 });
  await assert.rejects(runner.finishContext(await runner.newContext(), "320"), (err) =>
    err instanceof SweepCleanupError && err.cause?.errors.length === 2 && err.message.includes("recovery"));
  await runner.close();
});

test("실제 Chromium에서 종료 응답이 끊겨도 이전 탭을 닫고 다음 검사에 새 탭을 준다", { timeout: 90_000 }, async () => {
  let open = 0;
  let old;
  const logs = [];
  const runner = createSweepBrowser(async () => {
    const engine = await launchSweepEngine(chromium);
    if (++open === 1) engine.close = stuck;
    return engine;
  }, (event) => logs.push(event), { browserMs: 1800 });
  try {
    const context = await runner.newContext();
    old = await context.newPage();
    await old.setContent("<p>앞 화면</p>");
    await runner.close();
    await runner.withPage("second", {}, async (next) => {
      await next.setContent("<p>다음 화면</p>");
      assert.equal(await next.innerText("p"), "다음 화면");
    });
    assert(old.isClosed());
    assert.equal(open, 2);
    assert.equal(logs.length, 1);
    assert.match(logs[0].reason, /process stopped/);
  } finally {
    await runner.close();
  }
});

test("장면과 종료 처리가 함께 실패하면 세 원인을 모두 보존한다", { timeout: 5000 }, async () => {
  const measurement = new Error("화면을 찾을 수 없다");
  const shutdown = new Error("브라우저를 닫을 수 없다");
  const recovery = new Error("프로세스 종료를 확인할 수 없다");
  const runner = createSweepBrowser(async () => ({
    newContext: async () => ({ newPage: async () => ({}), close: broken }),
    close: async () => { throw shutdown; },
    kill: async () => { throw recovery; },
  }), () => {}, { measureMs: 1000 });
  await assert.rejects(runner.withPage("그림 @390", {}, async () => { throw measurement; }), (error) => {
    assert.ok(error instanceof SweepCleanupError);
    assert.equal(error.measurementError, measurement);
    assert.deepEqual(error.cause.errors, [shutdown, recovery]);
    assert.match(error.message, /화면을 찾을 수 없다/);
    return true;
  });
  await runner.close();
});

test("제한 시간 뒤에 생긴 탭은 다음 화면의 측정에 끼어들지 않는다", { timeout: 5000 }, async () => {
  let created = 0;
  let finishOldPage;
  const latePage = new Promise((resolve) => { finishOldPage = resolve; });
  const measured = [];
  const runner = createSweepBrowser(async () => {
    const id = ++created;
    return {
      newContext: async () => ({
        newPage: async () => id === 1 ? latePage : id,
        close: async () => {},
      }),
      close: async () => {},
    };
  }, (event) => assert.match(event.reason, /measurement exceeded/), { measureMs: 40 });
  try {
    await assert.rejects(runner.withPage("첫 화면", {}, (id) => measured.push(id)), /measurement exceeded/);
    await runner.withPage("다음 화면", {}, async (id) => {
      finishOldPage(1);
      await new Promise((resolve) => setImmediate(resolve));
      measured.push(id);
    });
    assert.deepEqual(measured, [2]);
    assert.equal(created, 2);
  } finally {
    await runner.close();
  }
});

test("창을 열기 전 연결이 끊기면 해당 화면의 오류를 남기고 다음 창은 새 브라우저에서 연다", async () => {
  const closed = [];
  const reports = [];
  const failure = new Error("첫 창을 만들지 못했다");
  let launched = 0;
  const runner = createSweepBrowser(async () => {
    const id = ++launched;
    return {
      newContext: async () => {
        if (id === 1) throw failure;
        return { newPage: async () => id, close: async () => {} };
      },
      close: async () => closed.push(id),
    };
  }, event => reports.push(event));
  try {
    await assert.rejects(runner.withPage("첫 글", {}, assert.fail), error => error === failure);
    assert.equal(await runner.withPage("다음 글", {}, async id => id), 2);
  } finally {
    await runner.close();
  }
  assert.deepEqual(closed, [1, 2]);
  assert.deepEqual(reports.map(event => event.label), ["첫 글"]);
});

test("실제 Chromium이 화면 사이와 측정 도중 종료돼도 다음 화면으로 이어진다", { timeout: 90_000 }, async () => {
  const engines = [];
  const reports = [];
  const runner = createSweepBrowser(async () => {
    const engine = await launchSweepEngine(chromium);
    engines.push(engine);
    return engine;
  }, event => reports.push(event), { measureMs: 15_000 });
  const inspect = (label) => runner.withPage(label, {}, async page => {
    await page.setContent("<h1>" + label + "</h1>");
    return page.innerText("h1");
  });
  try {
    assert.equal(await inspect("처음"), "처음");
    await engines[0].kill();
    assert.equal(await inspect("재개"), "재개");
    const failure = new Error("측정 중 종료");
    await assert.rejects(runner.withPage("중단", {}, async () => {
      await engines[1].kill();
      throw failure;
    }), error => error === failure);
    assert.equal(await inspect("다음"), "다음");
    assert.equal(await inspect("마지막"), "마지막");
    assert.equal(engines.length, 3);
    assert.deepEqual(reports.map(event => event.label), ["재개", "중단"]);
  } finally {
    await runner.close();
  }
});
