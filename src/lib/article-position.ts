import { focusArticleSection } from "./article-focus";

// 문서가 바뀔 때 브라우저는 정적 사본의 높이까지만 위치를 돌려놓을 수 있다.
// 본문이 늦게 나타나면 복습 영역이 밀린 거리만큼 화면도 움직일 수 있다.
// 같은 주소를 여러 번 열어도 각 방문에 해당하는 위치만 사용한다.
type ReadingPlace = {
  path: string;
  top: number;
  width: number;
  section?: string;
  offset?: number;
  bookNeighbor?: string;
};

// 같은 탭에서 저장 전에 이동했거나 마지막 저장이 실패한 경우에 쓴다. history.state를 매
// 프레임 바꾸면 브라우저의 기록 갱신 제한에 걸려 다음 링크도 열리지 않는다.
const recent = new Map<string, ReadingPlace>();

function readingLine() {
  const header = document.querySelector("#root header");
  return Math.max(90, (header?.getBoundingClientRect().height ?? 0) + 16);
}

function placeFor(body: HTMLElement): ReadingPlace {
  const line = readingLine();
  const sections = Array.from(body.querySelectorAll<HTMLElement>("[data-article-content] section[id]"));
  const section = sections.find((item) => {
    const box = item.getBoundingClientRect();
    return box.top <= line && box.bottom > line;
  });
  return {
    path: location.pathname + location.search,
    top: window.scrollY,
    width: window.innerWidth,
    section: section?.id,
    offset: section && line - section.getBoundingClientRect().top,
  };
}

export function keepArticlePosition(body: HTMLElement, returning: boolean, fromBookNeighbor?: "title" | "chapter") {
  const path = location.pathname + location.search;
  const entry = history.state?.key ?? "default";
  const events = new AbortController();
  const sameEntry = () => !location.hash && path === location.pathname + location.search &&
    entry === (history.state?.key ?? "default");
  const cache = (place: ReadingPlace) => {
    recent.delete(entry);
    recent.set(entry, place);
    if (recent.size > 16) recent.delete(recent.keys().next().value!);
  };
  // 본문이 뜨기 전에는 브라우저가 임시로 맞춘 높이를 저장하지 않는다.
  // 복원을 직접 취소한 독자가 옮긴 위치만 다음 방문 기록에 남긴다.
  let inputTop: number | undefined;
  let movedDuringLoad = false;
  const remember = (link?: HTMLAnchorElement | null) => {
    if (!sameEntry()) return;
    const loading = body.querySelector("[data-article-loading]");
    if (loading ? !movedDuringLoad : !body.querySelector("[data-article-content]")) return;
    const place: ReadingPlace = loading ? { path, top: window.scrollY, width: window.innerWidth } : placeFor(body);
    if (link?.matches("[data-book-section-nav] a[data-book-neighbor]")) {
      place.bookNeighbor = link.href;
    }
    try {
      history.replaceState({ ...history.state, articlePlace: place }, "");
      recent.delete(entry);
    } catch {
      cache(place);
    }
  };
  const { signal } = events;
  // WebKit에서 pagehide 시점의 history.state는 이미 돌아갈 글의 기록일 수 있다.
  // 다른 글을 열기 직전 또는 직접 읽던 화면이 멈췄을 때만 현재 기록을 갱신한다.
  let saving = 0;
  let restoring = false;
  let lastTop = window.scrollY;
  let lastWidth = window.innerWidth;
  const clear = () => {
    window.clearTimeout(saving);
    saving = 0;
  };
  const leaving = () => {
    // popstate가 오면 history.state는 이미 다른 주소를 가리킨다.
    if (saving) {
      // 이전 본문과 마지막으로 읽던 화면이 그대로면 회전 뒤에 찾을 절도 남긴다.
      const place = body.isConnected && lastWidth === window.innerWidth && Math.abs(window.scrollY - lastTop) <= 1 &&
        !body.querySelector("[data-article-loading]") ? placeFor(body) : undefined;
      cache({ ...place, path, top: lastTop, width: lastWidth });
    }
    clear();
  };
  const detach = () => {
    // 라우터가 popstate 처리 도중 이전 글을 먼저 정리할 수도 있다.
    if (!sameEntry()) leaving();
    else clear();
    events.abort();
  };
  window.addEventListener("scroll", () => {
    clear();
    lastTop = window.scrollY;
    if (restoring || !sameEntry()) return;
    if (body.querySelector("[data-article-loading]")) {
      if (inputTop === undefined || (!movedDuringLoad && lastTop === inputTop)) return;
      movedDuringLoad = true;
    }
    lastWidth = window.innerWidth;
    saving = window.setTimeout(() => {
      saving = 0;
      remember();
    }, 300);
  }, { passive: true, signal });
  window.addEventListener("pagehide", leaving, { capture: true, signal });
  window.addEventListener("popstate", leaving, { capture: true, signal });
  // 같은 글의 절로 이동해도 뒤로 가면 지금 읽던 위치로 돌아온다.
  // 문서의 링크 처리기와 글 머리 버튼이 방문 기록을 바꾸기 전에 저장한다.
  window.addEventListener("click", (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest<HTMLAnchorElement>("a[href]");
    if (link) {
      if (link.hasAttribute("download") || (link.target && link.target !== "_self")) return;
      if (link.origin === location.origin && link.pathname + link.search === path && !link.hash) return;
    } else if (!event.target.closest("[data-article-head-targets] button[data-flow-target]")) {
      return;
    }
    clear();
    remember(link);
  }, { capture: true, signal });

  const saved = recent.get(entry);
  const place: ReadingPlace | undefined = saved?.path === path ? saved : history.state?.articlePlace;
  // 하단 링크로 새 글을 열거나 기록에서 그 첫 화면으로 돌아왔다면 제목부터 읽는다.
  // 본문 중간에서 돌아온 경우에는 저장한 위치를 우선한다.
  if (fromBookNeighbor && !location.hash && (!returning || place?.path !== path || place.top <= 1)) {
    const article = body.closest("article");
    const chapter = article?.querySelector<HTMLAnchorElement>("[data-article-head-position] a[href]");
    const title = article?.querySelector("h1");
    if (fromBookNeighbor === "chapter" && chapter) chapter.focus({ preventScroll: true });
    else if (title) focusArticleSection(title);
  }
  if (!returning || location.hash || place?.path !== path || !Number.isFinite(place.top)) {
    return detach;
  }

  restoring = true;
  const inputs = new AbortController();
  let frame = 0;
  let settle = 0;
  // 검색창을 열면 복원은 중단되지만 그 뒤에 독자가 직접 옮긴 위치도 남겨야 한다.
  // 검색이나 링크 클릭만으로는 짧은 임시 본문에 맞춰진 위치를 저장하지 않는다.
  const pending = body.querySelector("[data-article-loading]");
  if (pending) {
    const track = (event: Event) => {
      if (!event.isTrusted || !pending.isConnected || !sameEntry()) return;
      if (event instanceof KeyboardEvent) {
        if (!["Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", " "].includes(event.key) ||
            (event.target instanceof Element && event.target.closest("input, textarea, select, [contenteditable]"))) return;
        inputTop = window.scrollY;
        // 이미 맨 위라면 Home을 눌러도 scroll 이벤트가 오지 않는다.
        if (event.key === "Home" && inputTop === 0) {
          movedDuringLoad = true;
          remember();
        }
      } else {
        if (event instanceof WheelEvent && (event.ctrlKey || !event.deltaY)) return;
        if (event instanceof PointerEvent && event.clientX < document.documentElement.clientWidth) return;
        // wheel이 전달되기 전에 화면이 움직일 수 있어 직전 scroll을 기준으로 삼는다.
        inputTop = lastTop;
        if (window.scrollY !== inputTop) movedDuringLoad = true;
      }
    };
    for (const type of ["keydown", "wheel", "touchmove", "pointerdown"]) {
      window.addEventListener(type, track, { capture: true, passive: true, signal });
    }
  }
  const active = document.activeElement;
  const originButton = !place.section && !place.bookNeighbor &&
    active?.matches("[data-article-head-targets] button[data-flow-target]") &&
    body.closest("article")?.contains(active) ? active : null;
  const headButton = place.width !== window.innerWidth ? originButton : null;
  const stop = (event?: Event) => {
    // 원래 폭으로 돌아올 때도 브라우저가 직전 보정값을 적용할 수 있다.
    // 같은 방문의 해시가 지워져도 원래 위치를 복원할 때까지 기다린다.
    if (event?.type === "hashchange" && originButton && sameEntry()) return;
    restoring = false;
    inputs.abort();
    sizes.disconnect();
    cancelAnimationFrame(frame);
    clearTimeout(settle);
  };
  const restore = () => {
    if (inputs.signal.aborted || !sameEntry()) return;
    clearTimeout(settle);
    if (body.querySelector("[data-article-loading]") || !body.querySelector("[data-article-content]")) return;
    const section = place.section && body.querySelector<HTMLElement>("section#" + CSS.escape(place.section));
    let top = place.top;
    if (place.width !== window.innerWidth && section) {
      const rect = section.getBoundingClientRect();
      top = window.scrollY + rect.top - readingLine() + Math.min(place.offset ?? 0, Math.max(0, rect.height - 1));
    } else if (headButton && document.activeElement === headButton) {
      // 글 머리에는 절 위치가 없다. 폭이 바뀌어 가려진 버튼만 최소한으로 옮긴다.
      const rect = headButton.getBoundingClientRect();
      const bar = document.querySelector("#root header")?.getBoundingClientRect().bottom ?? 0;
      const first = Math.ceil(window.scrollY + rect.bottom - window.innerHeight);
      const last = Math.floor(window.scrollY + rect.top - bar);
      if (rect.height > 0) top = Math.min(last, Math.max(first, top));
      // 한 번 맞춘 뒤에는 주소창 높이만 달라져도 위치를 다시 바꾸지 않는다.
      sizes.disconnect();
    }
    if (Math.abs(window.scrollY - top) > (headButton ? 0.5 : 1)) window.scrollTo({ top, behavior: "instant" });
    if (!body.closest("article")?.querySelector("[data-article-head-loading]")) {
      // 돌아온 뒤 같은 링크가 실제로 보일 때만 그 자리에서 탐색을 잇는다.
      const article = body.closest("article");
      if (place.bookNeighbor && article &&
          (document.activeElement === document.body || article.contains(document.activeElement))) {
        const links = article.querySelectorAll<HTMLAnchorElement>("[data-book-section-nav] a[data-book-neighbor]");
        const origin = Array.from(links).find((link) => link.href === place.bookNeighbor);
        if (origin) {
          // 회전하면 같은 스크롤 높이에 전혀 다른 문장이 올 수 있다.
          if (place.width !== window.innerWidth) origin.scrollIntoView({ block: "center", behavior: "instant" });
          const rect = origin.getBoundingClientRect();
          if (rect.top >= readingLine() && rect.bottom <= window.innerHeight + 1) {
            origin.focus({ preventScroll: true });
            if (inputs.signal.aborted) return;
          }
        }
      } else if (fromBookNeighbor && !place.bookNeighbor && place.top > 1 && document.activeElement === document.body) {
        // 이웃 글의 절 제목이 보이는 위치로 돌아왔다면 그 아래에서 Tab 탐색을 잇는다.
        const line = readingLine();
        const title = Array.from(body.querySelectorAll("[data-article-content] section[id] h2")).find((heading) => {
          const rect = heading.getBoundingClientRect();
          return Math.abs(rect.top - line) <= 1 && rect.bottom <= window.innerHeight;
        });
        if (title instanceof HTMLElement) {
          focusArticleSection(title);
          if (inputs.signal.aborted) return;
        }
      }
      // 아직 짧은 본문 끝에 걸렸을 때만 다음 높이 변화를 더 기다린다.
      settle = window.setTimeout(stop, top > window.scrollY + 1 ? 2500 : 900);
    }
  };
  const schedule = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(restore);
  };
  const sizes = new ResizeObserver(schedule);
  sizes.observe(body);
  sizes.observe(body.closest("article") ?? body);
  for (const type of ["pointerdown", "keydown", "touchstart", "wheel", "focusin", "pagehide", "popstate", "hashchange"]) {
    window.addEventListener(type, stop, { capture: true, passive: true, signal: inputs.signal });
  }
  schedule();
  return () => {
    stop();
    detach();
  };
}
