import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { articleAnchorPosition, focusArticleSection } from "@/lib/article-focus";
import ArticleLoadBoundary from "@/components/articles/article-load-boundary";
import { useLocation, useNavigate, useNavigationType } from "react-router-dom";
import ShortExplainer, { type ShortExplainerPlayback } from "@/components/viz/ShortExplainer";
import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { getArticleFlow, loadArticleSpec } from "@/content/book-toc/flow/article-flow-loader";
import ChapterPosition from "./ChapterPosition";
import BookPosition, { ChapterFlow } from "./BookPosition";

/**
 * 글 머리: 제목 바로 아래에 두 그림을 접지 않고 기본으로 보인다.
 *  1. 위치 띠의 위쪽 줄은 같은 장의 글을 목차 순서로 보여 준다. 아래쪽은 이 글의 입력, 지금 글, 출력을 잇는다.
 *  2. 이 글의 큰 그림: 켜진 칸을 확대한 ShortExplainer. 장면 하나가 본문 절 하나이고, 장면에서 그 절로 내려갈 수 있다.
 * 글 머리 원장에 없는 글은 위치와 장의 흐름을 보여 준다. 글 자체의 큰 그림과 구별한다.
 * 모든 장면의 "절로 내려가기" 줄을 한 칸에 겹쳐 가장 높은 줄 기준으로 높이를 잡으므로, 장면을 넘겨도 아래가 움직이지 않는다.
 */

const LINK_CLASS =
  "flex min-h-11 w-full min-w-0 items-center gap-2 rounded-lg border border-primary/40 bg-primary/5 px-3 py-2 text-left text-base font-bold leading-6 text-foreground hover:border-primary";

function focusSection(id: string) {
  const section = document.querySelector<HTMLElement>(`#root [data-article-content] #${CSS.escape(id)}`);
  if (section) focusArticleSection(section);
  return section;
}

function BigPicture({ category, slug, route }: { category: string; slug: string; route: string }) {
  const [spec, setSpec] = useState<ShortExplainerSpec | null>(null);
  const [status, setStatus] = useState<"loading" | "slow" | "failed" | "retrying">("loading");
  const [attempt, setAttempt] = useState(0);
  const restore = useRef<{ href: string; top: number } | null>(null);
  const [active, setActive] = useState(0);
  const playback = useRef<ShortExplainerPlayback>(null);
  const origin = useRef<{ key: string; href: string; index: number; button: HTMLButtonElement } | null>(null);
  const pending = useRef<HTMLButtonElement | null>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const navigation = useNavigationType();
  useLayoutEffect(() => {
    // 주소가 반영되자마자 돌아오면 라우터가 중간 화면을 생략한다.
    // 처음 떠난 방문 기록으로 돌아오는 순간을 브라우저에서 직접 확인한다.
    const back = (event: PopStateEvent) => {
      pending.current = null;
      const from = origin.current;
      if (!from || from.key !== (event.state?.key ?? "default") ||
          from.href !== window.location.href || !from.button.isConnected) return;
      if (from.button.closest("[inert]")) {
        pending.current = from.button;
        playback.current?.select(from.index);
      } else {
        from.button.focus({ preventScroll: true });
      }
    };
    window.addEventListener("popstate", back);
    return () => window.removeEventListener("popstate", back);
  }, []);
  useLayoutEffect(() => {
    // 도중에 다른 장면을 골랐다면 원래 단추가 다시 활성화된 뒤에 초점을 준다.
    const button = pending.current;
    if (!button || button.closest("[inert]")) return;
    pending.current = null;
    if (button.isConnected) button.focus({ preventScroll: true });
  }, [active]);
  useLayoutEffect(() => {
    // 해시가 바뀌면 브라우저가 초점을 초기화할 수 있다. 직접 고른 절만 복원한다.
    const id: unknown = location.state?.articleHeadTarget;
    if (navigation !== "POP" || typeof id !== "string" || location.hash !== `#${id}`) return;
    const previous = document.activeElement;
    const frame = requestAnimationFrame(() => {
      if (window.location.hash === location.hash &&
          (document.activeElement === previous || document.activeElement === document.body)) focusSection(id);
    });
    return () => cancelAnimationFrame(frame);
  }, [location.key, location.hash, location.state, navigation]);
  useEffect(() => {
    const controller = new AbortController();
    const entry = getArticleFlow(route)?.entry;
    if (!entry) return;
    const timer = window.setTimeout(() => setStatus("slow"), 4000);
    loadArticleSpec(category, slug, entry, attempt ? controller.signal : undefined)
      .then((value) => {
        if (controller.signal.aborted) return;
        setSpec(value);
      })
      .catch(() => {
        if (!controller.signal.aborted) setStatus("failed");
      })
      .finally(() => window.clearTimeout(timer));
    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [category, slug, route, attempt]);

  useEffect(() => {
    const previous = restore.current;
    if (!spec || !previous) return;
    restore.current = null;
    // 요청을 기다리는 사이 다른 곳으로 이동한 독자의 스크롤 위치는 유지한다.
    if (previous.href === window.location.href && location.hash && Math.abs(window.scrollY - previous.top) < 3) {
      navigate({ pathname: location.pathname, search: location.search, hash: location.hash }, { replace: true });
    }
  }, [spec, location, navigate]);
  const found = getArticleFlow(route);
  if (!found) return null;
  if (!spec) {
    const failed = status === "failed";
    const retrying = status === "retrying";
    return (
      <div data-article-head-loading={failed ? undefined : ""} className={`not-prose mb-6 min-w-0 ${status === "loading" ? "min-h-[34rem]" : ""}`}>
        {status !== "loading" && <ChapterFlow route={route} />}
        <p role="status" className="mt-2 text-base text-muted-foreground">
          {failed ? "이 글의 큰 그림을 불러오지 못했습니다. 본문은 아래에서 읽을 수 있습니다." : "이 글의 큰 그림을 불러오는 중입니다."}
        </p>
        {status !== "loading" && (
          <button
            type="button"
            data-article-head-retry={status}
            disabled={retrying}
            className="mt-2 min-h-11 cursor-pointer rounded-lg border border-primary px-4 py-2 font-semibold text-primary"
            onClick={() => {
              restore.current = { href: window.location.href, top: window.scrollY };
              setStatus("retrying");
              setAttempt((count) => count + 1);
            }}
          >
            {retrying ? "그림을 다시 받는 중…" : "그림 다시 불러오기"}
          </button>
        )}
      </div>
    );
  }
  const scenes = found.entry.scenes;
  const goTo = (id: string, button: HTMLButtonElement) => {
    playback.current?.pause();
    // 바로 이어지는 Tab도 이 절에서 시작한다.
    const section = focusSection(id);
    const hash = `#${id}`;
    if (!location.hash) origin.current = { key: location.key, href: window.location.href, index: active, button };
    navigate(
      { pathname: location.pathname, search: location.search, hash },
      { replace: window.location.hash === hash, state: { articleHeadTarget: id } },
    );
    // 떠나는 방문 기록의 위치를 보존하려고 주소가 바뀐 뒤에 움직인다.
    // 다음 렌더가 늦어져도 클릭한 순간에 제목과 초점이 함께 도착한다.
    if (section?.isConnected && window.location.hash === hash) {
      const { top } = articleAnchorPosition(section, document.querySelector("#root header"));
      window.scrollTo({ top, behavior: "instant" });
    }
  };
  return (
    <div data-article-big-picture={spec.id} className="min-w-0 [&>figure]:mb-3 [&>figure]:mt-0">
      <ShortExplainer articleHead spec={spec} onSceneChange={setActive} playbackRef={playback} />
      <div
        data-article-head-targets
        className="mb-6 grid min-w-0"
        onFocus={() => playback.current?.pause()}
        onPointerDown={() => playback.current?.pause()}
      >
        {scenes.map((scene, index) => (
          <div
            key={index}
            className="col-start-1 row-start-1 min-w-0 aria-hidden:pointer-events-none"
            aria-hidden={index === active ? undefined : true}
            inert={index !== active}
          >
            {scene.target ? (
              <button
                type="button"
                data-flow-target
                tabIndex={index === active ? undefined : -1}
                onClick={(event) => goTo(scene.target as string, event.currentTarget)}
                className={`${LINK_CLASS} cursor-pointer ${index === active ? "" : "invisible"}`}
              >
                <span className="min-w-0 flex-1 break-keep">
                  <span className="block text-sm font-semibold text-primary">이 장면의 절로 내려가기</span>
                  {spec.scenes[index].title}
                </span>
                <span aria-hidden="true" className="text-primary">↓</span>
              </button>
            ) : (
              <span aria-hidden="true" className={`${LINK_CLASS} !border-transparent !bg-transparent invisible`} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ArticleHead({ route }: { route: string }) {
  const found = getArticleFlow(route);
  if (!found) return <BookPosition route={route} />;
  return (
    <div data-article-head={route} className="mb-2">
      <ChapterPosition route={route} />
      <ArticleLoadBoundary
        key={route}
        fallback={
          <>
            <ChapterFlow route={route} />
            <p role="status">이 글의 그림을 표시할 수 없습니다. 아래에서 본문을 읽을 수 있습니다.</p>
          </>
        }
      >
        <BigPicture category={found.category} slug={found.slug} route={route} />
      </ArticleLoadBoundary>
    </div>
  );
}
