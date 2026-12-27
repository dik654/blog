import { Link } from "react-router-dom";
import { getCategoryBySlug, type Category } from "@/content";
import { resolveRelatedChapters } from "@/content/book-toc/related-chapters";
import { CATEGORY_READING_PATHS } from "@/content/category-reading-paths";
import { findSubcategory } from "@/content/subcategory-navigation";
import SubcategoryItem from "./SubcategoryItem";
import { categoryHref } from "@/lib/routes";
import { cn } from "@/lib/utils";
import {
  bookVolumeHref,
  locateInBook,
  type ResolvedBook,
  type ResolvedSection,
} from "@/content/book-toc/resolve";

interface NavProps {
  book?: ResolvedBook;
  category: Category;
  activeArticle?: string;
  expanded: Record<string, boolean>;
  onToggle: (key: string) => void;
}

function BookSectionRow({
  section,
  active,
}: {
  section: ResolvedSection;
  active: boolean;
}) {
  return (
    <Link
      to={section.href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex min-h-11 items-center gap-2 rounded-md px-2 py-1.5 text-sm leading-5 transition-colors lg:min-h-0 lg:text-xs",
        active
          ? "bg-primary/10 font-semibold text-primary"
          : "text-muted-foreground hover:bg-accent/60 hover:text-foreground",
      )}
    >
      <span className="w-8 shrink-0 tabular-nums opacity-70">
        {section.number ?? "·"}
      </span>
      <span className="min-w-0 flex-1 truncate">{section.title}</span>
    </Link>
  );
}

/** 책 목차가 있는 카테고리의 사이드바: 권 → 부 → 장 → 절. 첫 화면 목차와 같은 원장을 읽습니다. */
function BookCategoryNav({
  book,
  viaRelatedChapter,
  category,
  activeArticle,
  expanded,
  onToggle,
}: NavProps & { book: ResolvedBook; viaRelatedChapter: boolean }) {
  const activeRoute = activeArticle ? `${category.slug}/${activeArticle}` : null;
  const here = activeRoute ? locateInBook(book, activeRoute) : null;
  const ownerName = viaRelatedChapter ? getCategoryBySlug(book.category)?.name ?? book.title : book.title;
  const scope = viaRelatedChapter ? `${category.slug}/book/${book.category}` : `${category.slug}/book`;

  return (
    <div
      data-sidebar-book
      data-owner-book={book.category}
      className="mt-2 overflow-hidden rounded-xl border border-border/65 bg-primary/[0.025]"
    >
      {viaRelatedChapter && here && (
        <div className="border-b border-border/55 px-3 py-1">
          <Link
            data-sidebar-related-chapter={here.chapter.id}
            to={bookVolumeHref(book.category, here.volume.id, here.chapter.id)}
            className="flex min-h-11 items-center break-keep text-sm font-bold text-primary hover:underline"
          >
            {ownerName} {here.volume.number}권 · {here.chapter.number}장 {here.chapter.title}
          </Link>
          <Link
            to={categoryHref(category.slug)}
            className="flex min-h-11 items-center text-sm font-semibold text-muted-foreground hover:underline"
          >
            ← {category.name} 목차
          </Link>
        </div>
      )}
      <ol className="px-1.5 py-2">
        {book.volumes.map((volume) => {
          const volumeKey = `${scope}/${volume.id}`;
          const volumeOpen = expanded[volumeKey] ?? here?.volume.id === volume.id;
          return (
            <li key={volume.id}>
              <button
                type="button"
                aria-expanded={volumeOpen}
                onClick={() => {
                  // 현재 글이 있는 권은 기본으로 열려 있으므로, 첫 클릭이 닫기가 되도록 값을 먼저 맞춥니다.
                  if (expanded[volumeKey] === undefined && volumeOpen) {
                    onToggle(volumeKey);
                  }
                  onToggle(volumeKey);
                }}
                className="flex min-h-11 w-full cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm font-bold text-foreground hover:bg-accent/60 lg:min-h-9 lg:text-[13px]"
              >
                <span className="shrink-0 text-primary">{volume.number}권</span>
                <span className="min-w-0 flex-1 truncate">{volume.title}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "shrink-0 text-muted-foreground transition-transform",
                    volumeOpen && "rotate-90",
                  )}
                >
                  ›
                </span>
              </button>
              {volumeOpen &&
                volume.parts.map((part) => (
                  <div key={part.id} className="mb-2 ml-2 border-l border-border pl-2">
                    <p className="px-2 pb-1 pt-2 text-sm font-semibold leading-5 text-foreground/60 lg:text-[11px]">
                      {part.number}부 · {part.title}
                    </p>
                    {part.chapters.map((chapter) => {
                      const chapterKey = `${volumeKey}/${chapter.id}`;
                      const chapterOpen =
                        expanded[chapterKey] ?? here?.chapter.id === chapter.id;
                      return (
                        <div key={chapter.id}>
                          <button
                            type="button"
                            aria-expanded={chapterOpen}
                            onClick={() => {
                              if (expanded[chapterKey] === undefined && chapterOpen) {
                                onToggle(chapterKey);
                              }
                              onToggle(chapterKey);
                            }}
                            className={cn(
                              "flex min-h-11 w-full cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm leading-5 hover:bg-accent/60 lg:min-h-0 lg:text-xs",
                              here?.chapter.id === chapter.id
                                ? "font-bold text-foreground"
                                : "font-medium text-foreground/85",
                            )}
                          >
                            <span className="w-8 shrink-0 tabular-nums text-primary">
                              {chapter.number}장
                            </span>
                            <span className="min-w-0 flex-1 truncate">
                              {chapter.title}
                            </span>
                          </button>
                          {chapterOpen && (
                            <div className="mb-1 ml-2">
                              {chapter.main.map((section) => (
                                <BookSectionRow
                                  key={section.route}
                                  section={section}
                                  active={section.route === activeRoute}
                                />
                              ))}
                              {chapter.more.length > 0 && (
                                <p className="px-2 pt-1 text-sm font-semibold text-muted-foreground/80 lg:text-[11px]">
                                  더 읽기
                                </p>
                              )}
                              {chapter.more.map((section) => (
                                <BookSectionRow
                                  key={section.route}
                                  section={section}
                                  active={section.route === activeRoute}
                                />
                              ))}
                              {chapter.cases.length > 0 && (
                                <p className="px-2 pt-1 text-sm font-semibold text-muted-foreground/80 lg:text-[11px]">
                                  사례
                                </p>
                              )}
                              {chapter.cases.map((section) => (
                                <BookSectionRow
                                  key={section.route}
                                  section={section}
                                  active={section.route === activeRoute}
                                />
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ))}
            </li>
          );
        })}
      </ol>

      <Link
        to={categoryHref(book.category)}
        className="flex min-h-11 items-center justify-between border-t border-border/55 px-3 py-2.5 text-sm font-bold text-muted-foreground transition-colors hover:bg-background/70 hover:text-primary lg:min-h-0 lg:text-[11px]"
      >
        {category.slug === book.category ? "전체 목차" : `${ownerName} 전체 목차`}
        <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}

export default function TopDownCategoryNav({
  book,
  category,
  activeArticle,
  expanded,
  onToggle,
}: NavProps) {
  if (book) {
    const related = activeArticle && book.category === category.slug
      ? resolveRelatedChapters(category.slug).locations.get(`${category.slug}/${activeArticle}`)
      : undefined;
    return (
      <BookCategoryNav
        book={related?.book ?? book}
        viaRelatedChapter={Boolean(related)}
        category={category}
        activeArticle={activeArticle}
        expanded={expanded}
        onToggle={onToggle}
      />
    );
  }
  const path = CATEGORY_READING_PATHS[category.slug];
  if (!path) return null;

  return (
    <div className="mt-2 overflow-hidden rounded-xl border border-border/65 bg-primary/[0.025]">
      <div className="border-b border-border/55 px-3 py-3">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-primary text-[10px] font-black text-primary-foreground">
            ↓
          </span>
          <div className="min-w-0">
            <p className="text-[9px] font-black tracking-[0.14em] text-primary">
              TOP-DOWN READING
            </p>
            <p className="mt-0.5 text-[10px] font-semibold leading-4 text-foreground/70">
              개념에서 구현·운영 순서
            </p>
          </div>
        </div>
      </div>

      <ol className="space-y-3 px-2 py-3">
        {path.stages.map((stage, stageIndex) => {
          const entries = stage.subcategories
            .map((slug) => findSubcategory(category.subcategories, slug))
            .filter((subcategory) => subcategory !== null);

          return (
            <li key={stage.eyebrow} className="relative pl-6">
              {stageIndex < path.stages.length - 1 && (
                <span className="absolute bottom-[-0.75rem] left-[0.68rem] top-5 w-px bg-border" />
              )}
              <span className="absolute left-0 top-0.5 flex h-[1.35rem] w-[1.35rem] items-center justify-center rounded-full border border-primary/25 bg-background text-[8px] font-black tabular-nums text-primary">
                {String(stageIndex + 1).padStart(2, "0")}
              </span>
              <div className="mb-1.5 pr-1">
                <p className="text-[10px] font-black leading-4 text-foreground">
                  {stage.title}
                </p>
                <p className="line-clamp-2 text-[9px] leading-4 text-muted-foreground">
                  {stage.description}
                </p>
              </div>
              <div className="space-y-0.5">
                {entries.map((subcategory) => (
                  <SubcategoryItem
                    key={subcategory.slug}
                    categorySlug={category.slug}
                    subcategory={subcategory}
                    allArticles={category.articles}
                    isExpanded={
                      expanded[`${category.slug}/${subcategory.slug}`] ?? false
                    }
                    activeArticle={activeArticle}
                    expanded={expanded}
                    onToggle={onToggle}
                    compact
                  />
                ))}
              </div>
            </li>
          );
        })}
      </ol>

      <Link
        to={categoryHref(category.slug)}
        className="flex items-center justify-between border-t border-border/55 px-3 py-2.5 text-[10px] font-bold text-muted-foreground transition-colors hover:bg-background/70 hover:text-primary"
      >
        전체 학습 지도
        <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}
