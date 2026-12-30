import { useLayoutEffect, useRef, useState, type MouseEvent } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

type BookPlace = {
  url: string;
  key: string;
  link: string;
  chapter: string;
  figure: string;
  scene: number;
  fromFigure: boolean;
  open: string[];
  folds: string[];
  top: number;
  width: number;
};

// 같은 권의 같은 장을 두 번 방문해도 누른 글은 서로 다를 수 있다.
// 방문 기록을 갱신할 수 없는 탭에서도 최근 이동은 이어 읽는다.
const recent = new Map<string, BookPlace>();

function readPlace(key: string): BookPlace | undefined {
  const place = recent.get(key) ?? window.history.state?.bookPlace;
  if (!place || place.url !== window.location.href || place.key !== key ||
      typeof place.link !== "string" || typeof place.chapter !== "string" ||
      typeof place.figure !== "string" || typeof place.fromFigure !== "boolean" ||
      !Number.isSafeInteger(place.scene) || place.scene < 0 ||
      !Number.isFinite(place.top) || !Number.isFinite(place.width) ||
      !Array.isArray(place.open) || !Array.isArray(place.folds) ||
      ![...place.open, ...place.folds].every(id => typeof id === "string")) return;
  return place;
}

function chapterOf(element: Element) {
  return element.closest<HTMLElement>("[data-book-chapter]")?.dataset.bookChapter ?? "";
}

function foldId(fold: HTMLDetailsElement) {
  return chapterOf(fold) + "/" + fold.dataset.bookFold;
}

const listLinks = "a[data-book-section],a[data-book-volumes]";

function rememberLink(event: MouseEvent<HTMLElement>, key: string) {
  if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey ||
      event.metaKey || event.shiftKey || !(event.target instanceof Element)) return;
  const link = event.target.closest<HTMLAnchorElement>("a[href]");
  if (!link || link.hasAttribute("download") || (link.target && link.target !== "_self") ||
      link.origin !== window.location.origin || (history.state?.key ?? "default") !== key) return;

  const root = event.currentTarget;
  const from = link.closest<HTMLElement>("[data-flow-figure]");
  const chapter = link.closest<HTMLElement>("[data-book-chapter]");
  // 그림 안의 링크와 아래의 전체 목록을 구별해 누른 곳으로 돌아온다.
  if (!from && !link.matches(listLinks)) {
    recent.delete(key);
    if (history.state?.bookPlace?.key === key) {
      try {
        const state = { ...history.state };
        delete state.bookPlace;
        history.replaceState(state, "");
      } catch {
        // 방문 기록 변경을 막은 탭에서도 링크는 정상적으로 연다.
      }
    }
    return;
  }
  const figure = from ?? chapter?.querySelector<HTMLElement>("[data-flow-figure]");
  const place: BookPlace = {
    key, url: window.location.href, link: link.href,
    chapter: chapterOf(link), fromFigure: Boolean(from),
    figure: figure?.dataset.flowFigure ?? "",
    scene: Number(figure?.dataset.flowActive ?? 0),
    open: Array.from(root.querySelectorAll("[data-book-chapter] > button[aria-expanded=true]"), chapterOf),
    folds: Array.from(root.querySelectorAll<HTMLDetailsElement>("details[data-book-fold][open]"), foldId),
    top: link.getBoundingClientRect().top,
    width: window.innerWidth,
  };
  try {
    history.replaceState({ ...history.state, bookPlace: place }, "");
    recent.delete(key);
  } catch {
    recent.delete(key);
    recent.set(key, place);
    if (recent.size > 16) recent.delete(recent.keys().next().value!);
  }
}

function restoreLink(root: HTMLElement, place: BookPlace) {
  for (const fold of root.querySelectorAll<HTMLDetailsElement>("details[data-book-fold]")) {
    fold.open = place.folds.includes(foldId(fold));
  }
  // 한 글이 그림과 본문 목록 양쪽에 있다. 이전에 누른 링크만 다시 찾는다.
  const selector = place.fromFigure ? "a[data-flow-target],a[data-flow-branch]" : listLinks;
  const origin = Array.from(root.querySelectorAll<HTMLAnchorElement>(selector)).find(link =>
    link.href === place.link && chapterOf(link) === place.chapter &&
    (!place.fromFigure || link.closest<HTMLElement>("[data-flow-figure]")?.dataset.flowFigure === place.figure) &&
    !link.closest("[inert]") && link.getClientRects().length > 0);
  if (!origin) return;

  const inputs = new AbortController();
  const stop = () => inputs.abort();
  for (const event of ["keydown", "pointerdown", "wheel", "touchstart", "popstate"]) {
    window.addEventListener(event, stop, { capture: true, passive: true, signal: inputs.signal });
  }
  const restore = () => {
    if (inputs.signal.aborted || !origin.isConnected || place.url !== window.location.href ||
        (history.state?.key ?? "default") !== place.key ||
        (document.activeElement !== document.body && document.activeElement !== origin)) return;
    const box = origin.getBoundingClientRect();
    const min = (document.querySelector("[data-site-header]")?.getBoundingClientRect().bottom ?? 0) + 8;
    const max = window.innerHeight - box.height - 8;
    const top = place.width === window.innerWidth ? place.top : (max + min) / 2;
    const distance = box.top - Math.max(min, Math.min(max, top));
    if (Math.abs(distance) > 1) window.scrollBy({ top: distance, behavior: "instant" });
    if (document.activeElement !== origin) origin.focus({ preventScroll: true });
  };
  restore();
  // 브라우저의 자체 스크롤 복원이 첫 그리기 직전에 일어나기도 한다.
  const frame = requestAnimationFrame(() => {
    restore();
    stop();
  });
  return () => {
    stop();
    cancelAnimationFrame(frame);
  };
}

export function useBookReturn() {
  const { key } = useLocation();
  const navigation = useNavigationType();
  const ref = useRef<HTMLElement>(null);
  const [place] = useState(() => navigation === "POP" && typeof window !== "undefined" ? readPlace(key) : undefined);
  useLayoutEffect(() => {
    if (place && ref.current) return restoreLink(ref.current, place);
  }, [place]);
  return {
    place,
    capture: { ref, onClickCapture: (event: MouseEvent<HTMLElement>) => rememberLink(event, key) },
  };
}
