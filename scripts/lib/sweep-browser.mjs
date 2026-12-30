// 측정이 끝난 탭의 종료를 무한히 기다리지 않는다. 측정 오류와 종료 지연은 따로 기록한다.
const warn = ({ label, reason }) => console.warn(label + " 브라우저를 교체한다. " + reason);

export class SweepCleanupError extends Error {}

// 검사에서 직접 연 브라우저 프로세스만 대상으로 한다. 연결을 끊은 것과 실제 종료를 구분한다.
export async function launchSweepEngine(engine) {
  const server = await engine.launchServer({ host: "127.0.0.1" });
  try {
    const connection = await engine.connect(server.wsEndpoint(), { timeout: 30_000 });
    const child = server.process();
    const stopped = () => child.exitCode !== null || child.signalCode !== null;
    return {
      // WebKit에서는 자식이 끝난 다음에도 연결 해제 알림이 한 박자 늦을 수 있다.
      isConnected: () => !stopped() && connection.isConnected(),
      newContext: (settings) => connection.newContext(settings),
      close: () => server.close(),
      kill: async () => {
        await server.kill();
        if (!stopped()) {
          throw new Error("브라우저 프로세스의 종료를 확인하지 못했다.");
        }
      },
    };
  } catch (error) {
    await server.kill();
    throw error;
  }
}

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
      // 종료를 확인하지 못한 채 다음 브라우저를 쌓지 않는다.
      if (!previous.kill) throw new SweepCleanupError(label + " browser close failed", { cause: error });
      try {
        await closeWithin({ close: () => previous.kill() }, browserMs);
        report({ label, reason: "browser process stopped after " + String(error).slice(0, 180) });
      } catch (killError) {
        throw new SweepCleanupError(label + " browser recovery failed", {
          cause: new AggregateError([error, killError], "browser close and kill failed"),
        });
      }
    }
  }

  async function acquire(label) {
    // 화면과 화면 사이에 엔진이 종료되면 새 측정에 죽은 연결을 넘기지 않는다.
    if (browser?.isConnected?.() === false) {
      await retire(label);
      report({ label, reason: "browser disconnected before measurement" });
    }
    browser ??= await launch();
    return browser;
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
    const session = await acquire(label);
    let context;
    let timer;
    let expired = false;
    let measurementError;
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
    } catch (error) {
      measurementError = error;
      throw error;
    } finally {
      clearTimeout(timer);
      try {
        if (expired) {
          await retire(label);
          report({ label, reason: String(measurementError).slice(0, 220) });
        } else if (!context || session.isConnected?.() === false) {
          // 새 창을 열기도 전에 실패하면 닫을 탭이 없다. 원인은 호출자가 기록한다.
          await retire(label);
          report({ label, reason: context ? "browser disconnected during measurement" : "could not create context" });
        } else {
          await finishContext(context, label);
        }
      } catch (cleanupError) {
        // 브라우저 종료까지 실패해도 처음 멈춘 화면과 예외를 보존한다.
        if (measurementError && cleanupError instanceof SweepCleanupError) {
          cleanupError.measurementError = measurementError;
          cleanupError.message += " (" + String(measurementError).slice(0, 240) + ")";
        }
        throw cleanupError;
      }
    }
  }

  return {
    async newContext(options) {
      const engine = await acquire("newContext");
      return engine.newContext(options);
    },
    finishContext,
    withPage,
    close: () => retire("sweep"),
  };
}
