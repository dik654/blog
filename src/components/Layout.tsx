import { useEffect, useRef, useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Sidebar from "./Sidebar";
import SearchDialog from "./SearchDialog";
import DomainNav from "./DomainNav";

export default function Layout() {
  const location = useLocation();
  // 메뉴는 열었던 화면에서만 보인다. 같은 주소를 다시 방문해도 닫혀 있다.
  const [openedOn, setOpenedOn] = useState<typeof location | null>(null);
  const mobileSidebarOpen = openedOn === location;
  const mobileSidebarRef = useRef<HTMLElement>(null);
  const mobileSidebarCloseRef = useRef<HTMLButtonElement>(null);
  const homeRef = useRef<HTMLAnchorElement>(null);
  const mobileSidebarTriggerRef = useRef<HTMLButtonElement>(null);
  const layoutRef = useRef<HTMLDivElement>(null);

  // @property가 없는 환경에서도 화면 폭이 바뀌면 32vw 상한을 길이로 전달한다.
  useEffect(() => {
    const layout = layoutRef.current;
    const cap = "--article-rail-cap";
    if (!layout || !getComputedStyle(layout).getPropertyValue(cap).trim().endsWith("vw")) return;
    const sync = () => layout.style.setProperty(cap, `${window.innerWidth * 0.32}px`);
    sync();
    window.addEventListener("resize", sync);
    return () => {
      window.removeEventListener("resize", sync);
      layout.style.removeProperty(cap);
    };
  }, []);

  useEffect(() => {
    if (!mobileSidebarOpen) return;

    // 라우터가 뒤로 가기 직후 메뉴보다 먼저 복귀할 절에 초점을 보낼 수 있다.
    const openedAt = window.location.href;
    const previousOverflow = document.body.style.overflow;
    const trigger = mobileSidebarTriggerRef.current;
    const home = homeRef.current;
    const desktopMedia = window.matchMedia("(min-width: 64rem)");
    document.body.style.overflow = "hidden";
    const focusFrame = requestAnimationFrame(() => {
      if (window.location.href !== openedAt) return;
      mobileSidebarCloseRef.current?.focus();
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpenedOn(null);
        return;
      }
      if (event.key !== "Tab") return;

      const drawer = mobileSidebarRef.current;
      const focusable = mobileSidebarRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!drawer?.contains(document.activeElement)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    const onFocusIn = (event: FocusEvent) => {
      if (window.location.href !== openedAt) return;
      const target = event.target as Node | null;
      if (
        target &&
        !mobileSidebarRef.current?.contains(target) &&
        target !== mobileSidebarTriggerRef.current
      ) {
        mobileSidebarCloseRef.current?.focus();
      }
    };
    const onDesktopViewport = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setOpenedOn(null);
      }
    };

    // 뒤로·앞으로 갈 때는 닫힌 메뉴가 복귀한 글의 초점을 가져가지 않게 한다.
    let returnFocus = true;
    const closeOnTraversal = () => {
      returnFocus = false;
      setOpenedOn(null);
    };

    window.addEventListener("popstate", closeOnTraversal, true);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("focusin", onFocusIn);
    desktopMedia.addEventListener("change", onDesktopViewport);
    return () => {
      cancelAnimationFrame(focusFrame);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("popstate", closeOnTraversal, true);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("focusin", onFocusIn);
      desktopMedia.removeEventListener("change", onDesktopViewport);
      if (returnFocus && window.location.href === openedAt) {
        // 화면을 넓혀 메뉴 버튼이 사라졌다면 같은 머리글의 홈 링크로 돌아간다.
        const target = trigger?.getClientRects().length ? trigger : home;
        target?.focus({ preventScroll: true });
      }
    };
  }, [mobileSidebarOpen]);

  return (
    <div ref={layoutRef} data-site-layout className="min-h-svh bg-background overscroll-none">
      <header data-site-header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 @container/site-bar">
        <div className="flex h-14 items-center px-4 sm:px-6 lg:@max-[48rem]/site-bar:px-2 @max-[13rem]/site-bar:px-1">
          <button
            ref={mobileSidebarTriggerRef}
            data-mobile-sidebar-trigger
            type="button"
            aria-label={mobileSidebarOpen ? "카테고리 메뉴 닫기" : "카테고리 메뉴 열기"}
            aria-expanded={mobileSidebarOpen}
            aria-controls="mobile-category-sidebar"
            onClick={() => setOpenedOn(mobileSidebarOpen ? null : location)}
            className="mr-2 flex size-11 shrink-0 items-center justify-center rounded-md border text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 lg:hidden"
          >
            {mobileSidebarOpen ? (
              <X className="size-4.5" aria-hidden="true" />
            ) : (
              <Menu className="size-4.5" aria-hidden="true" />
            )}
          </button>
          <Link
            ref={homeRef}
            to="/"
            className="mr-2 flex min-h-11 min-w-0 items-center truncate whitespace-nowrap text-base font-semibold tracking-tight sm:mr-10 sm:text-lg lg:@max-[48rem]/site-bar:mr-2"
          >
            Dylan's Study Notes
          </Link>
          <DomainNav />
          <div className="ml-auto">
            <SearchDialog />
          </div>
        </div>
      </header>

      {mobileSidebarOpen && (
        <>
          <div
            aria-hidden="true"
            data-mobile-sidebar-backdrop
            className="fixed inset-x-0 bottom-0 top-14 z-40 bg-foreground/25 lg:hidden"
            onClick={() => setOpenedOn(null)}
          />
          <aside
            id="mobile-category-sidebar"
            ref={mobileSidebarRef}
            data-mobile-sidebar-dialog
            role="dialog"
            aria-modal="true"
            aria-label="전체 카테고리"
            className="fixed bottom-0 left-0 top-14 z-50 flex w-[calc(100vw-3rem)] max-w-80 flex-col border-r bg-background shadow-sm lg:hidden"
          >
            <div className="flex h-12 shrink-0 items-center justify-between border-b px-4">
              <p className="text-sm font-bold text-foreground">전체 카테고리</p>
              <button
                ref={mobileSidebarCloseRef}
                type="button"
                aria-label="카테고리 메뉴 닫기"
                onClick={() => setOpenedOn(null)}
                className="flex size-11 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
              >
                <X className="size-4.5" aria-hidden="true" />
              </button>
            </div>
            <div className="min-h-0 flex-1">
              <Sidebar
                onNavigate={() => setOpenedOn(null)}
              />
            </div>
          </aside>
        </>
      )}

      <aside className="fixed bottom-0 left-0 top-14 z-40 hidden w-(--article-rail) overflow-hidden border-r bg-background lg:block">
        <Sidebar />
      </aside>
      <div className="lg:pl-(--article-rail)">
        <main className="mx-auto max-w-[1400px] px-4 py-8 sm:px-8 lg:px-[min(2rem,4vw)]">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
