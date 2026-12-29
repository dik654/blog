import { findBookNeighbors } from "@/content/book-toc/resolve";
import { getBookFlow } from "@/content/book-toc/flow";
import ChapterPosition from "./ChapterPosition";
import FlowFigure from "./FlowFigure";

/** 곁가지 글은 상위 장의 특정 칸과 일치하지 않으므로 위치 띠만 남긴다. */
export function ChapterFlow({ route }: { route: string }) {
  const found = findBookNeighbors(route);
  if (!found) return null;
  const { book, chapter, section } = found;
  const entry = getBookFlow(book.category, "chapter", chapter.id);
  const current = entry?.scenes.findIndex(
    ({ target }) => target === route || (book.category === section.category && target === section.slug),
  ) ?? -1;
  if (!entry || current < 0) return null;

  return (
    <div data-book-position-flow role="region" aria-label="이 장의 흐름" className="min-w-0">
      <FlowFigure key={route} entry={entry} book={book} initialScene={current} autoPlay={false} />
    </div>
  );
}

export default function BookPosition({ route }: { route: string }) {
  return (
    <div data-book-position={route} className="not-prose mb-6 min-w-0">
      <ChapterPosition route={route} />
      <ChapterFlow route={route} />
    </div>
  );
}
