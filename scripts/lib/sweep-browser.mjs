// 측정이 끝난 탭의 종료를 무한히 기다리지 않는다. 측정 오류와 종료 지연은 따로 기록한다.
const warn = ({ label, reason }) => console.warn(label + " 탭 종료 실패로 브라우저를 교체한다. " + reason);

export class SweepCleanupError extends Error {}

export function createSweepBrowser(launch, report = warn, { contextMs = 15_000, browserMs = 30_000, measureMs = 0 } = {}) {
  let browser;

  async function closeWithin(target, ms) {
    let timer;
    try {
      await Promise.race([
        target.close(),
        new Promise((_, reject) => {
          timer = setTimeout(() => reject(new Error("close exceeded " + ms + "ms")), ms);
        }),
      ]);
    } finally {
      clearTimeout(timer);
    }
  }

  async function retire(label) {
    const previous = browser;
    browser = undefined;
    if (!previous) return;
    try {
      await closeWithin(previous, browserMs);
    } catch (error) {
      // 브라우저까지 종료되지 않으면 새 프로세스를 계속 쌓지 않는다.
      throw new SweepCleanupError(label + " browser close failed", { cause: error });
    }
  }

  async function finishContext(context, label) {
    try {
      await closeWithin(context, contextMs);
    } catch (error) {
      report({ label, reason: String(error).slice(0, 220) });
      await retire(label);
    }
  }

  // Playwright가 제한 시간을 넘겨도 WebKit 내부의 명령 취소를 기다리는 경우가 있다.
  // 브라우저 프로세스 바깥에서 탭 생성부터 측정까지 한 번 더 제한한다.
  async function withPage(label, options, measure) {
    browser ??= await launch();
    const session = browser;
    let context;
    let timer;
    let expired = false;
    const inspect = async () => {
      context = await session.newContext(options);
      if (expired) return;
      const page = await context.newPage();
      if (!expired) return measure(page);
    };
    try {
      if (!measureMs) return await inspect();
      return await Promise.race([
        inspect(),
        new Promise((_, reject) => {
          timer = setTimeout(() => {
            expired = true;
            reject(new Error(label + " measurement exceeded " + measureMs + "ms"));
          }, measureMs);
        }),
      ]);
    } finally {
      clearTimeout(timer);
      if (expired) await retire(label);
      else if (context) await finishContext(context, label);
    }
  }

  return {
    async newContext(options) {
      browser ??= await launch();
      return browser.newContext(options);
    },
    finishContext,
    withPage,
    close: () => retire("sweep"),
  };
}
