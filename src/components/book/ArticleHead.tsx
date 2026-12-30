import { useEffect, useLayoutEffect, useRef, useState } from "react";
import ArticleLoadBoundary from "@/components/articles/article-load-boundary";
import { useLocation, useNavigate, useNavigationType } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { getArticleFlow, loadArticleSpec } from "@/content/book-toc/flow/article-flow-loader";
import ChapterPosition from "./ChapterPosition";
import BookPosition, { ChapterFlow } from "./BookPosition";

/**
 * 글 머리: 제목 바로 아래에 두 그림을 접지 않고 기본으로 보인다.
 *  1. 위치 띠(낮은 한 줄): 장 흐름 그림에서 이 글이 맡은 칸이 켜져 있고, 앞 칸과 다음 칸이 양옆에 보인다.
 *  2. 이 글의 큰 그림: 켜진 칸을 확대한 ShortExplainer. 장면 하나가 본문 절 하나이고, 장면에서 그 절로 내려갈 수 있다.
 * 글 머리 원장에 없는 글은 위치와 장의 흐름을 보여 준다. 글 자체의 큰 그림과 구별한다.
 * 모든 장면의 "절로 내려가기" 줄을 한 칸에 겹쳐 가장 높은 줄 기준으로 높이를 잡으므로, 장면을 넘겨도 아래가 움직이지 않는다.
 */

const LINK_CLASS =
  "flex min-h-11 w-full min-w-0 items-center gap-2 rounded-lg border border-primary/40 bg-primary/5 px-3 py-2 text-left text-base font-bold leading-6 text-foreground hover:border-primary";

function focusSection(id: string) {
  const section = document.querySelector<HTMLElement>(`#root [data-article-content] #${CSS.escape(id)}`);
  const target = section?.querySelector<HTMLElement>("h2") ?? section;
  if (target) {
    if (!target.hasAttribute("tabindex")) {
      target.tabIndex = -1;
      target.addEventListener("blur", () => target.removeAttribute("tabindex"), { once: true });
    }
    target.focus({ preventScroll: true });
  }
}

function BigPicture({ category, slug, route }: { category: string; slug: string; route: string }) {
  const [spec, setSpec] = useState<ShortExplainerSpec | null>(null);
  const [status, setStatus] = useState<"loading" | "slow" | "failed" | "retrying">("loading");
  const [attempt, setAttempt] = useState(0);
  const restore = useRef<{ href: string; top: number } | null>(null);
  const [active, setActive] = useState(0);
  const playback = useRef<{ pause: () => void }>(null);
  const origin = useRef<{ key: string; button: HTMLButtonElement } | null>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const navigation = useNavigationType();
  useLayoutEffect(() => {
    // 같은 글에서 뒤로·앞으로를 반복해도 보이는 위치부터 탭으로 읽게 한다.
    // 외부에서 연 주소나 목차를 따라간 절은 이 그림이 초점을 바꾸지 않는다.
    if (navigation !== "POP") return;
    const id: unknown = location.state?.articleHeadTarget;
    if (typeof id === "string" && location.hash === `#${id}`) {
      focusSection(id);
      return;
    }
    const from = origin.current;
    if (!from || from.key !== location.key || location.hash) return;
    if (from.button.isConnected && !from.button.closest("[inert]")) from.button.focus({ preventScroll: true });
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
    // 직접 택한 절에만 초점을 보낸다. 스크롤과 기기별 머리글 높이는 ArticleHashAnchor가 처리한다.
    focusSection(id);
    const hash = `#${id}`;
    if (!location.hash) origin.current = { key: location.key, button };
    navigate(
      { pathname: location.pathname, search: location.search, hash },
      { replace: window.location.hash === hash, state: { articleHeadTarget: id } },
    );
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
