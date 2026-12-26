import { Navigate, useParams, useLocation } from "react-router-dom";
import { Suspense, createElement, useEffect, useRef } from "react";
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
import { getArticleFlow } from "@/content/book-toc/flow/article-flow-loader";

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

function ArticleHashAnchor({ hash }: { hash: string }) {
  useEffect(() => {
    if (!hash) return;
    let id: string;
    try {
      id = decodeURIComponent(hash.slice(1));
    } catch {
      return;
    }
    if (!id) return;

    let cancelled = false;
    let frame = 0;
    // Suspense 본문이 commit된 뒤 글꼴 배치까지 기다린다. 정적 fallback의
    // 같은 ID를 잡지 않도록 React가 렌더한 #root 안에서만 찾는다.
    void document.fonts.ready.then(() => {
      if (cancelled) return;
      frame = requestAnimationFrame(() => {
        if (cancelled) return;
        const root = document.getElementById("root");
        const target = root
          ?.querySelector<HTMLElement>(`#${CSS.escape(id)}`);
        if (!target) return;
        const margin = Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
        const headerHeight = root?.querySelector("header")?.getBoundingClientRect().height || 0;
        window.scrollTo({
          top: window.scrollY + target.getBoundingClientRect().top - Math.max(margin, headerHeight + 16),
          behavior: "instant",
        });
      });
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
  }, [hash]);

  return null;
}

export default function ArticlePage({ domain }: { domain: string }) {
  const { category, article: articleSlug } = useParams<{
    category: string;
    article: string;
  }>();

  const result = getArticle(category ?? "", articleSlug ?? "");
  // 대분류가 틀린 주소(/finance/polity/...)도 라우트에는 걸리므로, 같은 글이
  // 여러 주소에서 열리지 않도록 정본 주소로 보낸다.
  const canonicalDomain = result ? domainOf(result.category.slug) : undefined;
  const isWrongDomain = Boolean(canonicalDomain && canonicalDomain !== domain);
  const { hash } = useLocation();
  const articleBodyRef = useRef<HTMLDivElement>(null);
  useDenseTermFlow(articleBodyRef, `${category ?? ""}/${articleSlug ?? ""}`);

  const ArticleComponent = articleComponents.get(
    `${category ?? ""}/${articleSlug ?? ""}`,
  );

  if (isWrongDomain && result) {
    return (
      <Navigate
        to={`${articleHref(result.category.slug, result.article.slug)}${hash}`}
        replace
      />
    );
  }

  if (!result || !ArticleComponent) {
    return <p className="text-muted-foreground">글을 찾을 수 없습니다.</p>;
  }

  const route = `${result.category.slug}/${result.article.slug}`;
  const hasArticleHead = !!getArticleFlow(route);
  const conceptFlow = getArticleConceptFlow(result.category, result.article);
  const evidence =
    ARTICLE_EVIDENCE[route];
  const learning =
    ARTICLE_LEARNING[route];

  return (
    <ArticleLayout title={result.article.title}>
      {/* 글 머리 그림이 있는 글은 위치·큰 그림을 제목 바로 아래에 두고 안내 링크는 그 아래로 보낸다. */}
      {hasArticleHead && (
        <ArticleHead route={route} />
      )}
      {standalonePagesForArticle(route).map((page) => (
        <StandalonePageLink key={page.path} page={page} lead="이 글이 전체 중 어디인지 먼저 보려면" />
      ))}
      {!hasArticleHead && (
        <ArticleHead route={route} />
      )}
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
            <ArticleHashAnchor hash={hash} />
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
