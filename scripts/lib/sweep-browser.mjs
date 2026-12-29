// 측정이 끝난 탭의 종료를 무한히 기다리지 않는다. 측정 오류와 종료 지연은 따로 기록한다.
const warn = ({ label, reason }) => console.warn(label + " 탭 종료 실패로 브라우저를 교체한다. " + reason);

export function createSweepBrowser(launch, report = warn, { contextMs = 15_000, browserMs = 30_000 } = {}) {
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
      throw new Error(label + " browser close failed", { cause: error });
    }
  }

  return {
    async newContext(options) {
      browser ??= await launch();
      return browser.newContext(options);
    },
    async finishContext(context, label) {
      try {
        await closeWithin(context, contextMs);
      } catch (error) {
        report({ label, reason: String(error).slice(0, 220) });
        await retire(label);
      }
    },
    async withPage(label, options, measure) {
      const context = await this.newContext(options);
      try {
        const page = await context.newPage();
        return await measure(page);
      } finally {
        await this.finishContext(context, label);
      }
    },
    close: () => retire("sweep"),
  };
}
