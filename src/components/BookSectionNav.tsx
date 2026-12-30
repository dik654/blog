import type { KeyboardEventHandler } from "react";
import { Link } from "react-router-dom";
import {
  bookVolumeHref,
  findBookNeighbors,
  type ResolvedSection,
} from "@/content/book-toc/resolve";

function sectionLabel(section: ResolvedSection): string {
  if (section.number) return section.number;
  return section.level === "case" ? "사례" : "더 읽기";
}

function NeighborLink({
  section,
  direction,
}: {
  section: ResolvedSection | null;
  direction: "previous" | "next";
}) {
  if (!section) return <span className="hidden sm:block" />;
  const next = direction === "next";
  return (
    <Link
      to={section.href}
      state={{ fromBookNeighbor: true }}
      data-book-neighbor={direction}
      className={`flex min-h-11 min-w-0 flex-col justify-center gap-0.5 rounded-lg border border-border/70 px-3 py-2.5 transition-colors hover:border-primary/50 ${next ? "sm:items-end sm:text-right" : ""}`}
    >
      <span className="text-sm font-semibold text-muted-foreground">
        {next ? "다음 절" : "이전 절"} · {sectionLabel(section)}
      </span>
      <span className="break-keep text-base font-bold leading-6 text-foreground [overflow-wrap:anywhere]">
        {next ? `${section.title} →` : `← ${section.title}`}
      </span>
    </Link>
  );
}

/**
 * 글 하단의 "이전 절 / 다음 절". 책 목차(src/content/book-toc)의 순서를 그대로 따릅니다.
 * 목차 어디에도 없는 글에는 아무것도 그리지 않습니다.
 */
export default function BookSectionNav({ route, onKeyDown }: {
  route: string;
  onKeyDown?: KeyboardEventHandler<HTMLElement>;
}) {
  const found = findBookNeighbors(route);
  if (!found) return null;
  const { book, volume, chapter, section, previous, next } = found;
  return (
    <nav
      data-book-section-nav
      onKeyDown={onKeyDown}
      aria-label="목차에서 이전·다음 글"
      className="not-prose mt-10 border-t border-border/60 pt-5"
    >
      <Link
        to={bookVolumeHref(book.category, volume.id, chapter.id)}
        state={{ bookArticle: route }}
        data-book-chapter-link
        className="inline-flex min-h-11 flex-wrap items-center gap-x-2 text-base leading-6 text-foreground hover:text-primary"
      >
        <span className="font-bold text-primary">
          {volume.number}권 {chapter.number}장
        </span>
        <span className="break-keep font-semibold">{chapter.title}</span>
        <span className="text-sm text-muted-foreground">
          · {sectionLabel(section)} · 목차에서 보기 →
        </span>
      </Link>
      <div className="mt-2 grid grid-cols-[minmax(0,1fr)] gap-2 sm:grid-cols-2">
        <NeighborLink section={previous} direction="previous" />
        <NeighborLink section={next} direction="next" />
      </div>
    </nav>
  );
}
