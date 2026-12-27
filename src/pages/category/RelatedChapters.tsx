import { Link } from "react-router-dom";
import { bookVolumeHref } from "@/content/book-toc/resolve";
import type { resolveRelatedChapters } from "@/content/book-toc/related-chapters";

type Volumes = ReturnType<typeof resolveRelatedChapters>["volumes"];

export function RelatedChapterLinks({ volumes }: { volumes: Volumes }) {
  if (!volumes.length) return null;
  return (
    <div className="mt-2 flex flex-wrap gap-x-4">
      {volumes.map(({ book, name, volume, count }) => (
        <a
          key={book.category + "/" + volume.id}
          href={`#related-${book.category}-${volume.id}`}
          className="inline-flex min-h-11 items-center break-keep text-sm font-semibold text-primary hover:underline"
        >
          {name} {volume.number}권 {volume.title} · 관련 글 {count}편의 목차 ↓
        </a>
      ))}
    </div>
  );
}

/** 책마다 번호를 새로 붙이지 않고 해당 권의 부와 장 번호를 그대로 쓴다. */
export default function RelatedChapters({ volumes }: { volumes: Volumes }) {
  return volumes.map(({ book, name, volume, count, parts }) => (
    <section
      key={book.category + "/" + volume.id}
      id={`related-${book.category}-${volume.id}`}
      data-related-chapters={book.category}
      aria-label={`${name} ${volume.number}권에서 이어 읽기`}
      className="mt-8 scroll-mt-20 border-t border-border/60 pt-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-4">
        <h3 className="min-w-0 break-keep text-lg font-bold leading-7">
          {name} {volume.number}권 · {volume.title}
        </h3>
        <Link
          to={bookVolumeHref(book.category, volume.id)}
          className="inline-flex min-h-11 items-center text-sm font-semibold text-primary hover:underline"
        >
          이 권의 전체 목차 →
        </Link>
      </div>
      <p className="mb-4 text-sm text-muted-foreground">
        관련 {parts.reduce((sum, item) => sum + item.chapters.length, 0)}개 장 · 글 {count}편
      </p>
      <div className="grid min-w-0 gap-5 lg:grid-cols-2">
        {parts.map(({ part, chapters }) => (
          <div key={part.id} className="min-w-0">
            <h4 className="mb-1 break-keep text-base font-bold">
              {part.number}부 · {part.title}
            </h4>
            <ol className="divide-y divide-border/50">
              {chapters.map(({ chapter, count: sectionCount }) => (
                <li key={chapter.id}>
                  <Link
                    data-related-chapter={chapter.id}
                    to={bookVolumeHref(book.category, volume.id, chapter.id)}
                    className="flex min-h-11 items-center gap-2 py-2 text-sm leading-5 hover:text-primary"
                  >
                    <span className="w-8 shrink-0 font-semibold tabular-nums text-primary">{chapter.number}장</span>
                    <span className="min-w-0 flex-1 break-keep">{chapter.title}</span>
                    <span className="shrink-0 text-muted-foreground">{sectionCount}편 →</span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </section>
  ));
}
