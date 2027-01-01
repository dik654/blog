import { Navigate, useParams, useLocation, useNavigationType } from "react-router-dom";
import { Suspense, createElement, useLayoutEffect, useRef, type RefObject } from "react";
import { categories, getArticle } from "@/content";
import ArticleLayout from "@/components/ArticleLayout";
import { keepArticlePosition } from "@/lib/article-position";
import { articleAnchorPosition, focusArticleSection } from "@/lib/article-focus";
import ArticleEvidenceRail from "@/components/articles/article-evidence-rail";
import ArticleOnboarding from "@/components/ArticleOnboarding";
import ArticleLearningContractView, {
  ArticleLessonPrimer,
} from "@/components/ArticleLearningContract";
import { ARTICLE_EVIDENCE } from "@/content/article-evidence";
import { ARTICLE_LEARNING } from "@/content/article-learning";
import { getArticleConceptFlow } from "@/content/article-guidance";
import { useDenseTermFlow } from "@/components/articles/dense-term-flow";
import { domainOf } from "@/content/domains";
import { articleHref } from "@/lib/routes";
import { lazyWithReload } from "@/lib/lazy-with-reload";
import ArticleLoadBoundary from "@/components/articles/article-load-boundary";
import { standalonePagesForArticle } from "@/content/standalone-pages";
import StandalonePageLink from "@/components/StandalonePageLink";
import BookSectionNav from "@/components/BookSectionNav";
import ArticleHead from "@/components/book/ArticleHead";

const articleComponents = new Map(
  categories.flatMap((category) =>
    category.articles.map(
      (article) =>
        [
          `${category.slug}/${article.slug}`,
          lazyWithReload(article.component, `${category.slug}/${article.slug}`),
        ] as const,
    ),
  ),
);

// 다른 글에서 기록으로 돌아오면 교체된 본문의 탭 시작점이 사라질 수 있다.
// 첫 입력이 Tab이고 아직 초점이 없을 때만 복귀한 절에서 탐색을 잇는다.
function useArticleReturn() {
  const { pathname, hash, key } = useLocation();
  const navigation = useNavigationType();
  const previous = useRef(pathname);
  const pending = useRef(false);

  useLayoutEffect(() => {
    const changed = previous.current !== pathname;
    previous.current = pathname;
    if (!changed || navigation !== "POP" || !hash) return;

    const inputs = new AbortController();
    pending.current = true;
    const stop = () => {
      pending.current = false;
      inputs.abort();
    };
    const options = { capture: true, signal: inputs.signal };
    for (const event of ["wheel", "touchstart", "pointerdown", "focusin"]) {
      window.addEventListener(event, stop, { ...options, passive: true });
    }
    window.addEventListener("keydown", (event) => {
      // WebKit에서는 키보드 설정에 따라 Option+Tab으로 버튼을 찾는다.
      if (event.key === "Alt") return;
      stop();
      if (event.key !== "Tab" || event.shiftKey || event.ctrlKey || event.metaKey) return;
      if (event.defaultPrevented || document.activeElement !== document.body) return;

      const section = articleTarget(hash);
      if (!section?.matches("section, aside, h2") || !section.closest("[data-article-content]")) return;
      const top = section.getBoundingClientRect().top;
      if (top < 0 || top >= window.innerHeight) return;

      focusArticleSection(section);
    }, options);
    return stop;
  }, [pathname, navigation, hash, key]);
  return pending;
}

function articleTarget(hash: string) {
  try {
    const id = decodeURIComponent(hash.slice(1));
    return id ? document.getElementById("root")?.querySelector<HTMLElement>(`#${CSS.escape(id)}`) : null;
  } catch {
    return null;
  }
}

function ArticleHashAnchor({ returning }: { returning: RefObject<boolean> }) {
  const { hash, key, state } = useLocation();
  const navigation = useNavigationType();
  const fromHead = state?.articleHeadTarget != null;
  const sceneReturn = navigation === "POP" && fromHead;
  const openedFromHead = navigation !== "POP" && fromHead;
  const touched = useRef<string | null>(null);
  const stopAlignment = useRef<(() => void) | null>(null);

  useLayoutEffect(() => {
    // 주소는 바뀌었지만 화면에 반영되기 전인 입력도 새 방문의 입력으로 기억한다.
    const inputs = new AbortController();
    const touch = () => {
      touched.current = history.state?.key ?? null;
      stopAlignment.current?.();
    };
    for (const event of ["wheel", "touchstart", "pointerdown", "keydown"]) {
      window.addEventListener(event, touch, { capture: true, passive: true, signal: inputs.signal });
    }
    return () => inputs.abort();
  }, []);

  useLayoutEffect(() => {
    // 글 머리 버튼은 클릭한 순간 이미 제목에 도착했다. 그 뒤 독자가 움직였다면 되돌리지 않는다.
    const moved = openedFromHead && touched.current === key;
    touched.current = null;
    if (!hash || moved) return;
    // 본문이 나타난 뒤에만 실행한다. 정적 사본에도 같은 id가 있을 수 있다.
    const root = document.getElementById("root");
    const target = articleTarget(hash);
    if (!root || !target) return;
    const header = root.querySelector("header");
    // 본문이 자체 <article>을 쓰기도 한다. 그 바깥의 글 머리까지 관찰해야
    // 앞 글로 돌아왔을 때 큰 그림이 뒤늦게 나타나도 목표가 밀리지 않는다.
    const article = (target.closest("[data-article-body]") ?? target).closest("article");
    let previousTop: number | undefined;
    let stopped = false;
    let timer: number | undefined;
    const head = article?.querySelector("[data-article-head]");
    const loading = head?.querySelector("[data-article-head-loading]");

    const align = () => {
      if (stopped || !target.isConnected) return;
      // 느린 연결에서는 글의 큰 그림이 본문보다 몇 초 뒤에 열린다.
      // 그림이나 대체 화면이 자리 잡은 시점부터 보정 종료 시간을 센다.
      if (timer === undefined && !(loading?.isConnected && loading.hasAttribute("data-article-head-loading"))) {
        timer = window.setTimeout(stop, 2500);
      }
      const { bar, y, top } = articleAnchorPosition(target, header);
      // 정적 본문이 앱으로 바뀌면 제목이 상단 메뉴 뒤로 밀리기도 한다.
      // 다른 글에서 돌아올 때는 WebKit이 이전 스크롤을 늦게 복원해 제목이
      // 화면 아래로 밀릴 수 있다. 이때에도 독자의 첫 입력 전까지만 보정한다.
      const belowOnReturn = (returning.current || sceneReturn) && y >= window.innerHeight;
      if (top === previousTop && y > bar && !belowOnReturn) return;
      previousTop = top;
      window.scrollTo({ top, behavior: "instant" });
    };

    // 위쪽 그림이나 글꼴이 늦게 자리 잡을 때만 위치를 보정한다.
    const sizes = new ResizeObserver(align);
    sizes.observe(target);
    if (header) sizes.observe(header);
    if (article) sizes.observe(article);
    const changes = new MutationObserver(align);
    const attributes = { attributeFilter: ["class", "style", "hidden", "open"] };
    if (header) changes.observe(header, attributes);
    // 절을 별도 컨테이너로 묶은 글에서는 그 컨테이너 앞의 그림도 제목을 밀 수 있다.
    // 본문까지 올라가며 앞쪽 형제만 살펴보고 그림 내부의 애니메이션은 건드리지 않는다.
    for (let node: Element | null = target; node && node !== article && node !== root; node = node.parentElement) {
      if (node.parentElement) changes.observe(node.parentElement, { childList: true });
      for (let prev = node.previousElementSibling; prev; prev = prev.previousElementSibling) {
        changes.observe(prev, attributes);
        sizes.observe(prev);
      }
    }
    if (head && loading) {
      changes.observe(head, { ...attributes, childList: true });
      changes.observe(loading, { attributeFilter: ["data-article-head-loading"] });
    }
    const inputs = new AbortController();
    const stop = () => {
      stopped = true;
      stopAlignment.current = null;
      sizes.disconnect();
      changes.disconnect();
      inputs.abort();
      window.clearTimeout(timer);
    };

    stopAlignment.current = stop;
    window.addEventListener("scroll", align, { passive: true, signal: inputs.signal });
    align();
    void document.fonts.ready.then(align);
    return stop;
    // 같은 장면을 다시 눌러 해시가 그대로인 경우에도 새 위치에서 출발한다.
  }, [hash, key, returning, sceneReturn, openedFromHead]);

  return null;
}

export default function ArticlePage({ domain }: { domain: string }) {
  const returning = useArticleReturn();
  const navigation = useNavigationType();
  const entry = useLocation();
  const { search, hash } = entry;
  const { category, article: articleSlug } = useParams<{
    category: string;
    article: string;
  }>();

  const result = getArticle(category ?? "", articleSlug ?? "");
  // 대분류가 틀린 주소(/finance/polity/...)도 라우트에는 걸리므로, 같은 글이
  // 여러 주소에서 열리지 않도록 정본 주소로 보낸다.
  const canonicalDomain = result ? domainOf(result.category.slug) : undefined;
  const isWrongDomain = Boolean(canonicalDomain && canonicalDomain !== domain);
  const articleBodyRef = useRef<HTMLDivElement>(null);
  const pendingChapterTab = useRef<string | null>(null);
  useLayoutEffect(() => {
    const body = articleBodyRef.current;
    const advance = pendingChapterTab.current === entry.key && navigation === "PUSH";
    pendingChapterTab.current = null;
    if (!body || entry.hash) return;
    const start = advance ? "chapter" : "title";
    return keepArticlePosition(body, navigation === "POP", entry.state?.fromBookNeighbor === true ? start : undefined);
  }, [navigation, entry.key, entry.pathname, entry.search, entry.hash, entry.state]);
  useDenseTermFlow(articleBodyRef, `${category ?? ""}/${articleSlug ?? ""}`);

  const ArticleComponent = articleComponents.get(
    `${category ?? ""}/${articleSlug ?? ""}`,
  );

  if (isWrongDomain && result) {
    return (
      <Navigate
        to={`${articleHref(result.category.slug, result.article.slug)}${search}${hash}`}
        replace
      />
    );
  }

  if (!result || !ArticleComponent) {
    return <p className="text-muted-foreground">글을 찾을 수 없습니다.</p>;
  }

  const route = `${result.category.slug}/${result.article.slug}`;
  const conceptFlow = getArticleConceptFlow(result.category, result.article);
  const evidence =
    ARTICLE_EVIDENCE[route];
  const learning =
    ARTICLE_LEARNING[route];

  return (
    <ArticleLayout title={result.article.title}>
      <ArticleHead route={route} />
      {standalonePagesForArticle(route).map((page) => (
        <StandalonePageLink key={page.path} page={page} lead="이 글이 전체 중 어디인지 먼저 보려면" />
      ))}
      <ArticleOnboarding
        category={result.category}
        article={result.article}
        flow={conceptFlow}
      />
      <div ref={articleBodyRef} data-article-body>
        <ArticleLoadBoundary key={`${category}/${articleSlug}`}>
          <Suspense
            fallback={
              <p data-article-loading className="text-muted-foreground animate-pulse">로딩 중...</p>
            }
          >
            <div data-article-content>{createElement(ArticleComponent)}</div>
            <ArticleHashAnchor returning={returning} />
          </Suspense>
        </ArticleLoadBoundary>
      </div>
      {learning && <ArticleLessonPrimer contract={learning} />}
      {learning && <ArticleLearningContractView contract={learning} />}
      {evidence && (
        <ArticleEvidenceRail
          items={evidence}
          paperReadings={learning?.papers}
        />
      )}
      <BookSectionNav
        key={route}
        route={route}
        onKeyDown={(event) => {
          // 주소가 먼저 바뀌고 이전 글의 링크가 잠시 남는다. 이때 Tab을 누르면
          // 브라우저 창이나 이전 글의 다른 링크로 초점이 빠질 수 있다.
          const link = event.target;
          if (!(link instanceof HTMLAnchorElement) || link !== document.activeElement || !link.hasAttribute("data-book-neighbor")) return;
          if (event.defaultPrevented || event.nativeEvent.isComposing || event.shiftKey || event.metaKey || event.ctrlKey) return;
          if (event.key !== "Tab" && (event.key !== "Enter" || event.altKey)) return;
          const nextKey = history.state?.key;
          if (typeof nextKey !== "string" || nextKey === entry.key || link.href !== location.href) return;
          // Enter로 같은 주소를 두 번 열지 않는다. Tab은 그 방문에서만 한 번 잇는다.
          event.preventDefault();
          if (event.key === "Tab") pendingChapterTab.current = nextKey;
        }}
      />
    </ArticleLayout>
  );
}
