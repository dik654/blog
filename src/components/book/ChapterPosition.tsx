import { Link } from "react-router-dom";
import { getBookFlow } from "@/content/book-toc/flow";
import { bookVolumeHref, findBookNeighbors } from "@/content/book-toc/resolve";
import { BOOK_BRANCHES } from "@/content/book-toc/flow/branches";

// 장의 읽기 순서와 실제 데이터가 흐르는 방향은 다를 수 있다.
// 위쪽 링크는 목차 순서로, 아래쪽 화살표는 지금 읽는 글의 입력과 출력 사이에만 놓는다.
function Connector() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 16" width="24" height="16" className="justify-self-center text-[#94a3b8]">
      <path d="M1 8H22M16 3L22 8L16 13" fill="none" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

export default function ChapterPosition({ route }: { route: string }) {
  const found = findBookNeighbors(route);
  if (!found) return null;
  const { book, volume, part, chapter, section } = found;
  const entry = getBookFlow(book.category, "chapter", chapter.id);
  const scene = entry?.scenes.find(({ target }) => target === route || (book.category === section.category && target === section.slug));
  const branch = scene ? undefined : BOOK_BRANCHES[route];
  const step = scene?.position ?? branch?.position;
  if (!step) return null;
  const index = chapter.main.findIndex((s) => s.route === route);
  const start = Math.max(0, Math.min(index - 1, chapter.main.length - 3));
  // 곁가지 글은 갈라져 나온 본문 글과 지금 글만 보인다.
  const nearby = branch
    ? [...chapter.main.filter((s) => s.route === branch.parent), section]
    : chapter.main.slice(start, start + 3);
  return (
    <nav aria-label="이 글의 위치" data-article-head-position className="not-prose mb-2 min-w-0">
      <div className="flex items-center justify-between gap-2 text-sm font-semibold @max-[15.75rem]/article:flex-wrap">
        <Link
          to={bookVolumeHref(book.category, volume.id, chapter.id)}
          state={{ bookArticle: route }}
          aria-label={`${volume.number}권 ${part.number}부 ${chapter.number}장 ${chapter.title} 목차`}
          className="flex min-h-11 shrink-0 items-center leading-5 hover:underline max-w-full"
        >
          {volume.number}권 {part.number}부 {chapter.number}장
          <span className="hidden lg:inline"> · {chapter.title}</span>
        </Link>
        <ol className="flex min-w-0 flex-1 items-center justify-end gap-1 sm:gap-3 @max-[15.75rem]/article:flex-auto @max-[15.75rem]/article:flex-wrap">
          {nearby.map((item) => {
            const active = item.route === route;
            const cell = entry?.scenes.find(({ target }) => target === item.route || (book.category === item.category && target === item.slug));
            const label = active ? step.label : cell?.position?.label ?? item.number;
            return (
              <li key={item.route} className="min-w-0 text-center">
                {active ? (
                  <span aria-current="page" className="inline-flex min-h-11 items-center break-keep font-bold text-foreground">
                    <span aria-hidden="true" className="mr-1 size-2 shrink-0 rounded-full bg-[#d97706]" />{label}
                  </span>
                ) : (
                  <Link
                    to={item.href}
                    title={item.title}
                    aria-label={[
                      label && label !== item.number && !item.title.includes(label) ? label : null,
                      item.number ?? "곁가지",
                      item.title,
                    ].filter(Boolean).join(" ")}
                    className="inline-flex min-h-11 min-w-11 items-center justify-center break-keep text-muted-foreground hover:underline"
                  >
                    {label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </div>
      <div
        data-article-head-strip
        className="grid grid-cols-[minmax(0,1fr)_24px_minmax(0,1.25fr)_24px_minmax(0,1fr)] items-center rounded-lg bg-[#0b1220] px-2 py-2 text-center text-[15px] font-bold leading-5 text-[#e2e8f0] sm:px-5"
      >
        <span className="flex flex-col items-center gap-1 break-keep">
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#cbd5e1]">
            <span aria-hidden="true" className="size-2.5 rounded-full border border-[#f472b6]" />입력
          </span>
          {step.input}
        </span>
        <Connector />
        <span aria-current="step" className="flex min-h-14 flex-col justify-center rounded-lg border border-[#fbbf24] bg-[#111c2e] px-1 text-[#fbbf24]">
          <span className="text-sm font-semibold">{section.number ? `지금 ${section.number}` : "지금 곁가지"}</span>
          <span data-article-head-label className="break-keep text-base leading-5">{step.label}</span>
        </span>
        <Connector />
        <span className="flex flex-col items-center gap-1 break-keep">
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#cbd5e1]">
            <span aria-hidden="true" className="size-2 bg-[#38bdf8]" />출력
          </span>
          {step.output}
        </span>
      </div>
    </nav>
  );
}
