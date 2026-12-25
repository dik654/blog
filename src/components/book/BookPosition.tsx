import { useState } from "react";
import { Link } from "react-router-dom";
import { bookVolumeHref, findBookNeighbors } from "@/content/book-toc/resolve";
import { getBookFlow } from "@/content/book-toc/flow";
import FlowFigure from "./FlowFigure";

/**
 * 글 머리의 "지금 위치": 권 > 부 > 장 한 줄과, 그 장 흐름 그림에서 이 글이 맡은 장면을 짚은 작은 줄.
 * 장 흐름 그림이 없거나 이 글이 장의 본문 절이 아니면 아무것도 그리지 않으므로 기존 글은 달라지지 않는다.
 * 책 목차의 이전·다음(BookSectionNav)과 같은 원장(book-toc)에서 위치를 읽는다.
 */
export default function BookPosition({ route }: { route: string }) {
  const [open, setOpen] = useState(false);
  const found = findBookNeighbors(route);
  if (!found) return null;
  const { book, volume, part, chapter } = found;
  const entry = getBookFlow(book.category, "chapter", chapter.id);
  if (!entry) return null;
  const toRoute = (target: string) => (target.includes("/") ? target : `${book.category}/${target}`);
  const current = entry.scenes.findIndex((scene) => scene.target !== null && toRoute(scene.target) === route);
  if (current < 0) return null;
  const steps = entry.scenes
    .map((scene, index) => ({ scene, index }))
    .filter(({ scene }) => scene.target !== null);
  const sectionOf = (target: string) => chapter.main.find((section) => section.route === toRoute(target));

  return (
    <div data-book-position className="not-prose mb-6">
    <aside aria-label="이 글의 목차 위치" className="rounded-xl border border-border/70 bg-muted/15 p-3 sm:p-4">
      <p className="text-sm font-semibold text-muted-foreground">지금 위치</p>
      <p className="mt-1 flex flex-wrap items-center gap-x-1 text-base font-bold leading-6">
        <Link
          to={bookVolumeHref(book.category, volume.id)}
          className="inline-flex min-h-11 items-center text-primary hover:underline"
        >
          {volume.number}권 {volume.title}
        </Link>
        <span aria-hidden="true" className="text-muted-foreground">›</span>
        <Link
          to={bookVolumeHref(book.category, volume.id, chapter.id)}
          className="inline-flex min-h-11 items-center text-foreground hover:text-primary hover:underline"
        >
          {part.number}부 {part.title}
        </Link>
        <span aria-hidden="true" className="text-muted-foreground">›</span>
        <Link
          to={bookVolumeHref(book.category, volume.id, chapter.id)}
          className="inline-flex min-h-11 items-center text-foreground hover:text-primary hover:underline"
        >
          {chapter.number}장 {chapter.title}
        </Link>
      </p>
      <ol data-book-position-steps className="mt-1 flex flex-wrap gap-2">
        {steps.map(({ scene, index }) => {
          const section = sectionOf(scene.target as string);
          const here = index === current;
          return (
            <li key={index}>
              <Link
                to={section?.href ?? "#"}
                aria-current={here ? "step" : undefined}
                aria-label={`${section?.number ?? ""} ${section?.title ?? entry.spec.scenes[index].label}${here ? " (지금 읽는 글)" : ""}`}
                className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border px-3 text-base font-bold tabular-nums ${here ? "border-primary bg-primary text-primary-foreground" : "border-border text-foreground hover:border-primary/60"}`}
              >
                {section?.number ?? index + 1}
              </Link>
            </li>
          );
        })}
      </ol>
      <button
        type="button"
        data-book-position-toggle
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="mt-1 inline-flex min-h-11 cursor-pointer items-center rounded-lg px-1 text-base font-bold text-primary hover:underline"
      >
        {open ? "이 장의 흐름 접기" : "이 장의 흐름 펼치기"}
      </button>
    </aside>
      {/* 그림은 안쪽 여백 밖에 둔다. 좁은 화면에서 그림 폭이 줄어 글자가 기준보다 작아지지 않게 한다. */}
      {open && (
        <div data-book-position-flow>
          <FlowFigure entry={entry} book={book} initialScene={current} autoPlay={false} />
        </div>
      )}
    </div>
  );
}
