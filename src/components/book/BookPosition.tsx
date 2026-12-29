import { findBookNeighbors } from "@/content/book-toc/resolve";
import { getBookFlow } from "@/content/book-toc/flow";
import ChapterPosition from "./ChapterPosition";
import FlowFigure from "./FlowFigure";

/** 글 전체의 그림을 준비하는 동안에도 이 글이 속한 장과 현재 칸을 먼저 보여 준다. */
export default function BookPosition({ route }: { route: string }) {
  const found = findBookNeighbors(route);
  if (!found) return null;
  const { book, chapter, section } = found;
  const entry = getBookFlow(book.category, "chapter", chapter.id);
  const current = entry?.scenes.findIndex(
    ({ target }) => target === route || (book.category === section.category && target === section.slug),
  ) ?? -1;
  if (!entry || current < 0) return <ChapterPosition route={route} />;

  return (
    <div data-book-position={route} className="not-prose mb-6 min-w-0">
      <ChapterPosition route={route} />
      <div data-book-position-flow role="region" aria-label="이 장의 흐름" className="min-w-0">
        <FlowFigure key={route} entry={entry} book={book} initialScene={current} autoPlay={false} />
      </div>
    </div>
  );
}
