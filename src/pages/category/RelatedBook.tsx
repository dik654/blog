import { Link } from "react-router-dom";
import type { Category } from "@/content";
import { bookVolumeHref, relatedBookForCategory } from "@/content/book-toc/resolve";
import { getBookFlow } from "@/content/book-toc/flow";
import { categoryHref } from "@/lib/routes";
import FlowFigure from "@/components/book/FlowFigure";

/** 카테고리의 모든 글을 한 권에서 다룰 때만 그 권의 위치를 책 그림으로 보여 준다. */
export default function RelatedBook({ category }: { category: Category }) {
  const related = relatedBookForCategory(category);
  if (!related) return null;
  const { book, volume } = related;
  const entry = getBookFlow(book.category, "book", book.category);
  const scene = entry?.scenes.findIndex(({ target }) => target === volume.id) ?? -1;
  return (
    <section data-related-book={book.category} data-related-volume={volume.id} className="mb-8 min-w-0 [&_[data-flow-figure]>figure]:mt-2">
      <div className="flex flex-wrap items-center justify-between gap-x-4">
        <h2 className="min-w-0 break-keep text-xl font-bold tracking-tight">
          {book.title} {volume.number}권 · {volume.title}
        </h2>
        <Link
          to={categoryHref(book.category)}
          className="inline-flex min-h-11 items-center text-sm font-semibold text-primary hover:underline"
        >
          전체 목차 →
        </Link>
      </div>
      {entry && scene >= 0 ? (
        <FlowFigure key={volume.id} entry={entry} book={book} initialScene={scene} autoPlay={false} />
      ) : (
        <Link
          to={bookVolumeHref(book.category, volume.id)}
          className="inline-flex min-h-11 items-center text-base font-bold text-primary hover:underline"
        >
          {volume.number}권 목차 →
        </Link>
      )}
      <p className="mt-3 break-keep text-base leading-7 text-foreground/75">{volume.question}</p>
    </section>
  );
}
