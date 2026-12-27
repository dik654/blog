import { useParams, useSearchParams, Link, Navigate } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { getCategoryBySlug } from "@/content";
import SubcategoryCard from "./category/SubcategoryCard";
import {
  findSubcategory,
  getArticlesInSubcategory,
  getDirectArticlesInSubcategory,
  sortSubcategoriesForReading,
} from "@/content/subcategory-navigation";
import ArticleCard from "./category/ArticleCard";
import CategoryReadingMap, { FeaturedArticles } from "./category/CategoryReadingMap";
import BookDrawerList from "./category/BookDrawerList";
import BookToc from "./category/BookToc";
import RelatedBook from "./category/RelatedBook";
import { getCategoryBook } from "@/content/book-toc";
import DrawerStageList from "./category/DrawerStageList";
import { getDrawerHierarchy } from "@/content/article-reading-stages";
import { articleHref, categoryHref } from "@/lib/routes";
import { domainOf } from "@/content/domains";
import { standalonePagesForCategory } from "@/content/standalone-pages";
import StandalonePageLink from "@/components/StandalonePageLink";

export default function CategoryPage({ domain }: { domain: string }) {
  const { category } = useParams<{ category: string }>();
  const [searchParams] = useSearchParams();
  const reducedMotion = useReducedMotion();
  const subSlug = searchParams.get("sub");
  const cat = getCategoryBySlug(category ?? "");
  if (!cat)
    return (
      <p className="text-muted-foreground">카테고리를 찾을 수 없습니다.</p>
    );
  // 대분류가 틀린 주소도 라우트에는 걸리므로 정본 주소로 보낸다.
  if (domainOf(cat.slug) !== domain) {
    return <Navigate to={categoryHref(cat.slug)} replace />;
  }

  const activeSub = subSlug
    ? findSubcategory(cat.subcategories, subSlug)
    : null;

  if (!activeSub) {
    // 책 목차가 있는 카테고리는 첫 화면이 권 목록이고, vol이 있으면 그 권의 목차만 보여 줍니다.
    const book = getCategoryBook(cat.slug);
    const openVolume = Boolean(
      book?.volumes.some((volume) => volume.id === searchParams.get("vol")),
    );
    return (
      <div className="max-w-4xl">
        <motion.div
          className={book ? "mb-4" : "mb-8"}
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-2xl font-bold tracking-tight mb-1">{cat.name}</h1>
          {!openVolume && <p className="text-sm text-muted-foreground">{cat.description}</p>}
        </motion.div>
        {!book && <RelatedBook category={cat} />}
        {/* 책 목차가 있으면 지도 링크는 해당 권 카드와 권 머리에 있으므로 맨 위 카드를 두지 않습니다. */}
        {!book &&
          standalonePagesForCategory(cat.slug).map((page) => (
            <StandalonePageLink key={page.path} page={page} lead="글을 고르기 전에" />
          ))}
        {book ? <BookToc category={cat} /> : <CategoryReadingMap category={cat} />}
        {!openVolume && (
          <section data-book-drawers={book ? "" : undefined}>
            {book && (
              <div className="mb-4 border-t border-border/60 pt-6">
                <h2 className="text-lg font-bold text-foreground">분류별로 보기</h2>
                <p className="mt-1 break-keep text-[0.9375rem] leading-6 text-muted-foreground sm:text-sm">
                  같은 글을 주제 분류로 묶은 목록입니다. 글의 주소는 목차와 같습니다.
                </p>
              </div>
            )}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {sortSubcategoriesForReading(cat, cat.subcategories).map((sub, i) => (
                <motion.div
                  key={sub.slug}
                  initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <SubcategoryCard cat={cat} sub={sub} />
                </motion.div>
              ))}
            </div>
            {book && (
              <details
                data-book-featured
                className="group/featured mt-6 overflow-hidden rounded-xl border border-border/70"
              >
                <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 px-4 text-base font-bold text-foreground sm:text-sm [&::-webkit-details-marker]:hidden">
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform group-open/featured:rotate-90"
                  >
                    ›
                  </span>
                  원 논문·테크 리포트에서 시작하는 글
                </summary>
                <FeaturedArticles category={cat} />
              </details>
            )}
          </section>
        )}
      </div>
    );
  }

  const allArticles = getArticlesInSubcategory(cat, activeSub);
  const directArticles = getDirectArticlesInSubcategory(cat, activeSub);
  const visibleArticles = activeSub.children ? directArticles : allArticles;
  // 단계·깊이 원장이 있는 서랍만 단계 묶음으로 보여 줍니다. 없으면 기존 한 줄 목록입니다.
  // 책 목차가 있는 카테고리는 단계 표시 대신 "목차의 어느 장에 있는지"로 보여 줍니다.
  const bookDrawer = Boolean(getCategoryBook(cat.slug));
  const hierarchy =
    activeSub.children || bookDrawer
      ? undefined
      : getDrawerHierarchy(activeSub.slug);

  if (allArticles.length === 1) {
    return <Navigate to={articleHref(cat.slug, allArticles[0].slug)} replace />;
  }

  return (
    <div className="max-w-4xl">
      <motion.div
        className="mb-10"
        initial={reducedMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Link
          to={categoryHref(cat.slug)}
          className="inline-flex min-h-11 items-center text-sm text-muted-foreground transition-colors hover:text-foreground sm:min-h-0 sm:text-xs"
        >
          ← {cat.name}
        </Link>
        <h1 className="text-2xl font-bold tracking-tight mt-2 mb-1">
          {activeSub.name}
        </h1>
        <p className="text-[0.9375rem] leading-6 text-muted-foreground sm:text-sm sm:leading-5">
          {activeSub.description ?? `${allArticles.length}개의 글`}
        </p>
        {bookDrawer && !activeSub.children && (
          <p className="mt-3 max-w-2xl text-[0.9375rem] leading-6 text-foreground/70 sm:text-xs sm:leading-5">
            이 분류의 글을 목차 순서로 놓았습니다. 글 위의 제목은 그 글들이 목차의
            몇 권 몇 장에 있는지이고, 누르면 그 장으로 갑니다.
          </p>
        )}
        {!bookDrawer && !activeSub.children && allArticles.length > 1 && !hierarchy && (
          <p className="mt-3 max-w-2xl text-[0.9375rem] leading-6 text-foreground/70 sm:text-xs sm:leading-5">
            아래 글은 게시 시각이 아니라 선수 개념에서 구현·평가로 이어지는
            실제 읽기 순서입니다. 이미 아는 단계는 건너뛰어도 됩니다.
          </p>
        )}
        {hierarchy && (
          <p className="mt-3 max-w-2xl text-[0.9375rem] leading-6 text-foreground/70 sm:text-xs sm:leading-5">
            실제로 하는 일을 먼저 두고, 왜 그렇게 되는지는 그 뒤 단계에
            두었습니다. 단계마다 답하는 질문을 보고 필요한 곳부터 읽어도 됩니다.
          </p>
        )}
        {activeSub.children && (
          <p className="mt-3 max-w-2xl text-[0.9375rem] leading-6 text-foreground/70 sm:text-xs sm:leading-5">
            이 페이지는 여러 세부 주제를 묶는 입구입니다. 아래에서 먼저 읽을
            소주제를 고르세요. 각 소주제의 글을 이 페이지에 다시 나열하지 않아
            같은 글이 여러 경로에 중복되어 보이지 않습니다.
          </p>
        )}
      </motion.div>
      {activeSub.children && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
          {activeSub.children.map((child, i) => (
            <motion.div
              key={child.slug}
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
            >
              <SubcategoryCard cat={cat} sub={child} />
            </motion.div>
          ))}
        </div>
      )}
      {visibleArticles.length === 0 && !activeSub.children ? (
        <p className="text-sm text-muted-foreground/60 py-4">
          아직 작성된 글이 없습니다.
        </p>
      ) : bookDrawer && visibleArticles.length > 0 ? (
        <BookDrawerList categorySlug={cat.slug} articles={visibleArticles} />
      ) : hierarchy && visibleArticles.length > 0 ? (
        <DrawerStageList
          hierarchy={hierarchy}
          articles={visibleArticles}
          categorySlug={cat.slug}
        />
      ) : visibleArticles.length > 0 ? (
        <>
          {activeSub.children && (
            <h2 className="mb-3 text-sm font-bold text-foreground">
              이 묶음의 공통 글
            </h2>
          )}
          <div className="space-y-2">
            {visibleArticles.map((article, i) => (
              <ArticleCard
                key={article.slug}
                article={article}
                categorySlug={cat.slug}
                index={i}
              />
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}
