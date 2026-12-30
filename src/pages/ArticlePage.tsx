import { Navigate, useParams, useLocation } from "react-router-dom";
import { Suspense, createElement, useLayoutEffect, useRef } from "react";
import { categories, getArticle } from "@/content";
import ArticleLayout from "@/components/ArticleLayout";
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

function ArticleHashAnchor() {
  const { hash, key } = useLocation();

  useLayoutEffect(() => {
    if (!hash) return;
    let id: string;
    try {
      id = decodeURIComponent(hash.slice(1));
    } catch {
      return;
    }
    if (!id) return;

    // 본문이 나타난 뒤에만 실행한다. 정적 사본에도 같은 id가 있을 수 있다.
    const root = document.getElementById("root");
    const target = root?.querySelector<HTMLElement>(`#${CSS.escape(id)}`);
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
      const margin = Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
      const bar = header?.getBoundingClientRect().height ?? 0;
      const y = target.getBoundingClientRect().top;
      const top = Math.round(window.scrollY + y - Math.max(margin, bar + 16));
      // 정적 본문에서 앱으로 바뀔 때 브라우저가 뒤늦게 스크롤을 보정하면
      // 같은 문서 좌표의 제목이 상단 메뉴 뒤나 화면 위쪽 바깥까지 밀릴 수 있다.
      // 제목이 메뉴 아래에 있거나 사용자가 직접 이동한 경우에는 개입하지 않는다.
      if (top === previousTop && y > bar) return;
      previousTop = top;
      window.scrollTo({ top, behavior: "instant" });
    };

    // 위쪽 그림이나 글꼴이 늦게 자리 잡을 때만 위치를 보정한다.
    const sizes = new ResizeObserver(align);
    sizes.observe(target);
    if (header) sizes.observe(header);
    if (article) sizes.observe(article);
    // 절을 접고 펴거나 바로 앞 내용이 뒤늦게 삽입되면 다음 화면을 그리기 전에 맞춘다.
    // 그림 안의 매 프레임 애니메이션은 관찰하지 않는다.
    const changes = new MutationObserver(align);
    const attributes = { attributeFilter: ["class", "style", "hidden", "open"] };
    if (header) changes.observe(header, attributes);
    if (head && loading) {
      changes.observe(head, { childList: true });
      changes.observe(loading, { attributeFilter: ["data-article-head-loading"] });
    }
    if (target.parentElement) changes.observe(target.parentElement, { childList: true });
    for (let prev = target.previousElementSibling; prev; prev = prev.previousElementSibling) {
      changes.observe(prev, attributes);
      sizes.observe(prev);
    }
    const inputs = new AbortController();
    const stop = () => {
      stopped = true;
      sizes.disconnect();
      changes.disconnect();
      inputs.abort();
      window.clearTimeout(timer);
    };

    for (const event of ["wheel", "touchstart", "pointerdown", "keydown"]) {
      window.addEventListener(event, stop, { capture: true, passive: true, signal: inputs.signal });
    }
    window.addEventListener("scroll", align, { passive: true, signal: inputs.signal });
    align();
    void document.fonts.ready.then(align);
    return stop;
    // 같은 장면을 다시 눌러 해시가 그대로인 경우에도 새 위치에서 출발한다.
  }, [hash, key]);

  return null;
}

export default function ArticlePage({ domain }: { domain: string }) {
  const { search, hash } = useLocation();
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
            <ArticleHashAnchor />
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
      <BookSectionNav route={route} />
    </ArticleLayout>
  );
}
