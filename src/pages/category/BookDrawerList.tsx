import { useState } from "react";
import { Link } from "react-router-dom";
import { getCategoryBySlug, type Article } from "@/content";
import { resolveRelatedChapters, type SectionWithBook } from "@/content/book-toc/related-chapters";
import {
  bookVolumeHref,
  locateInBook,
  resolveCategoryBook,
  type BookLocation,
} from "@/content/book-toc/resolve";
import { cn } from "@/lib/utils";
import ArticleCard from "./ArticleCard";

/** 분류마다 따로 두지 않습니다. 한 번 고른 보기 방식이 다른 분류에도 이어집니다. */
const STORAGE_KEY = "blog:book-main-only";

function readStoredChoice(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function sectionLabel(location: BookLocation): string {
  const { section } = location;
  if (section.number) return section.number;
  return section.level === "case" ? "사례" : "더 읽기";
}

interface Props {
  categorySlug: string;
  /** 이 분류에 속한 글 */
  articles: readonly Article[];
}

/**
 * 책 목차가 있는 카테고리의 분류 목록 화면.
 * 같은 분류의 글을 목차 순서로 놓고, 목차의 어느 권·장에 있는지로 묶어 보여 줍니다.
 */
export default function BookDrawerList({ categorySlug, articles }: Props) {
  const [mainOnly, setMainOnly] = useState(readStoredChoice);
  const book = resolveCategoryBook(categorySlug);
  if (!book) return null;

  const related = resolveRelatedChapters(categorySlug);
  const groups: { key: string; location: SectionWithBook; items: { article: Article; location: SectionWithBook }[] }[] = [];
  const unplaced: Article[] = [];
  const located = articles
    .map((article) => {
      const route = `${categorySlug}/${article.slug}`;
      const local = locateInBook(book, route);
      const location = local ? { ...local, book } : related.locations.get(route);
      return { article, location };
    })
    .filter((item): item is { article: Article; location: SectionWithBook } => {
      if (!item.location) unplaced.push(item.article);
      return item.location !== undefined;
    });
  const levelRank = { main: 0, more: 1, case: 2 } as const;
  const sectionRank = (location: BookLocation) =>
    [...location.chapter.main, ...location.chapter.more, ...location.chapter.cases].findIndex(
      (section) => section.route === location.section.route,
    );
  located.sort(
    (left, right) =>
      Number(left.location.book.category !== categorySlug) - Number(right.location.book.category !== categorySlug) ||
      left.location.book.category.localeCompare(right.location.book.category) ||
      left.location.volume.number - right.location.volume.number ||
      left.location.chapter.number - right.location.chapter.number ||
      levelRank[left.location.section.level] - levelRank[right.location.section.level] ||
      sectionRank(left.location) - sectionRank(right.location),
  );
  for (const item of located) {
    const key = `${item.location.book.category}/${item.location.volume.id}/${item.location.chapter.id}`;
    const last = groups[groups.length - 1];
    if (last?.key === key) last.items.push(item);
    else groups.push({ key, location: item.location, items: [item] });
  }
  const mainCount = located.filter((item) => item.location.section.level === "main").length;

  const toggle = () => {
    setMainOnly((current) => {
      try {
        window.localStorage.setItem(STORAGE_KEY, current ? "0" : "1");
      } catch {
        // 저장에 실패해도 이번 화면의 선택은 그대로 적용됩니다.
      }
      return !current;
    });
  };

  return (
    <div data-book-drawer-list className="min-w-0">
      <div className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-lg border border-border/70 bg-card px-4 py-3">
        <button
          type="button"
          role="switch"
          aria-checked={mainOnly}
          onClick={toggle}
          data-main-only-toggle
          className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md border border-border px-3 text-sm font-bold text-foreground transition-colors hover:bg-accent/50 sm:text-xs"
        >
          <span
            aria-hidden
            className={cn(
              "relative h-4 w-7 shrink-0 rounded-full transition-colors",
              mainOnly ? "bg-primary" : "bg-muted-foreground/30",
            )}
          >
            <span
              className={cn(
                "absolute top-0.5 h-3 w-3 rounded-full bg-background transition-[left]",
                mainOnly ? "left-3.5" : "left-0.5",
              )}
            />
          </span>
          본문 절만 보기
        </button>
        <p className="min-w-0 text-sm leading-5 text-muted-foreground sm:text-xs">
          본문 절 {mainCount}편 · 더 읽기와 사례 {located.length - mainCount}편
        </p>
      </div>

      <ol className="space-y-8">
        {groups.map((group) => {
          const { book: owner, volume, chapter } = group.location;
          const visible = mainOnly
            ? group.items.filter((item) => item.location.section.level === "main")
            : group.items;
          const hidden = group.items.length - visible.length;
          return (
            <li key={group.key} data-book-drawer-chapter={chapter.id} className="min-w-0">
              <Link
                to={bookVolumeHref(owner.category, volume.id, chapter.id)}
                className="mb-3 flex min-h-11 flex-col justify-center border-l-2 border-primary/50 pl-3 hover:border-primary"
              >
                <span className="text-sm font-bold text-primary sm:text-xs">
                  {owner.category !== categorySlug && `${getCategoryBySlug(owner.category)?.name} `}
                  {volume.number}권 {volume.title} · {chapter.number}장
                </span>
                <span
                  data-drawer-chapter-title
                  className="break-keep text-lg font-bold leading-7 text-foreground sm:text-base sm:leading-6"
                >
                  {chapter.title}
                </span>
              </Link>
              {visible.length > 0 && (
                <div className="space-y-2">
                  {visible.map((item, index) => (
                    <ArticleCard
                      key={item.article.slug}
                      article={item.article}
                      categorySlug={categorySlug}
                      index={index}
                      bookLabel={sectionLabel(item.location)}
                    />
                  ))}
                </div>
              )}
              {mainOnly && hidden > 0 && (
                <p className="mt-2 text-sm leading-6 text-muted-foreground sm:text-xs sm:leading-5">
                  더 읽기·사례 {hidden}편이 접혀 있습니다.
                </p>
              )}
            </li>
          );
        })}
      </ol>

      {unplaced.length > 0 && (
        <div className="mt-8 space-y-2">
          {unplaced.map((article, index) => (
            <ArticleCard
              key={article.slug}
              article={article}
              categorySlug={categorySlug}
              index={index}
            />
          ))}
        </div>
      )}
    </div>
  );
}
