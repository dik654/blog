import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import { getCategoryBySlug, type Category } from "@/content";
import {
  bookVolumeHref,
  locateInBook,
  resolveCategoryBook,
  type ResolvedBook,
  type ResolvedChapter,
  type ResolvedSection,
  type ResolvedVolume,
} from "@/content/book-toc/resolve";
import { categoryHref } from "@/lib/routes";
import { resolveRelatedChapters } from "@/content/book-toc/related-chapters";
import RelatedChapters, { RelatedChapterLinks } from "./RelatedChapters";
import { chapterFromArticle } from "@/content/book-toc/flow/article-origin";
import { useBookReturn } from "./useBookReturn";
import FlowFigure from "@/components/book/FlowFigure";
import { PART_ANCHOR_PREFIX } from "@/components/book/flow-targets";
import { getBookFlow, type FlowLayer } from "@/content/book-toc/flow";

/**
 * 카테고리 첫 화면의 책 목차.
 * 주소에 vol이 없으면 권 목록, 있으면 그 권의 전체 목차(부 → 장 → 절)를 보여 줍니다.
 */

function lastReadKey(categorySlug: string) {
  return `blog:book-toc:${categorySlug}:last`;
}

function openChaptersKey(categorySlug: string, volumeId: string) {
  return `blog:book-toc:${categorySlug}:${volumeId}:open`;
}

function readStorage(key: string): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // 저장이 막힌 브라우저에서는 기억하지 않을 뿐 목차는 그대로 동작합니다.
  }
}

type Mark = ReturnType<typeof useBookReturn>["place"];

/** 목차에서 선택한 칸은 뒤로 온 직후에도 그 자리에 멈춰 둔다. */
function FlowSlot({ book, layer, id, place, fromRoute }: {
  book: ResolvedBook;
  layer: FlowLayer;
  id: string;
  place: Mark;
  fromRoute?: string;
}) {
  const entry = getBookFlow(book.category, layer, id);
  const arrived = useMemo(
    () => entry && fromRoute ? chapterFromArticle(entry, book.category, fromRoute) : undefined,
    [entry, book.category, fromRoute],
  );
  if (!entry) return null;
  const resume = place?.figure === `${layer}:${id}` && place.scene < entry.scenes.length;
  return (
    <div data-book-flow={`${layer}:${id}`} className={layer === "chapter" ? "mb-2" : "mt-2"}>
      <FlowFigure
        inToc
        currentRoute={fromRoute}
        onRead={layer === "chapter" ? route => writeStorage(lastReadKey(book.category), route) : undefined}
        entry={arrived?.entry ?? entry}
        book={book}
        initialScene={resume ? place.scene : arrived?.index ?? 0}
        autoPlay={!resume && !arrived}
      />
    </div>
  );
}

function ResumeLink({ book }: { book: ResolvedBook }) {
  const [route] = useState(() => readStorage(lastReadKey(book.category)));
  const location = route ? locateInBook(book, route) : null;
  if (!location) return null;
  const { volume, chapter, section } = location;
  return (
    <Link
      to={section.href}
      data-book-resume
      className="mt-4 flex min-h-11 flex-col justify-center gap-0.5 rounded-lg border border-primary/40 bg-primary/5 px-3 py-2 hover:border-primary"
    >
      <span className="text-sm font-semibold text-primary sm:text-xs">
        읽던 곳 · {volume.number}권 {section.number ?? `${chapter.number}장`}
      </span>
      <span className="break-keep text-base font-bold leading-6 sm:text-sm">
        {section.title} →
      </span>
    </Link>
  );
}

function VolumeList({ book }: { book: ResolvedBook }) {
  const { place, capture } = useBookReturn();
  const related = resolveRelatedChapters(book.category);
  return (
    <section
      {...capture}
      data-book-toc="volumes"
      aria-label={book.title}
      className="mb-10"
    >
      <h2 className="text-xl font-bold tracking-tight text-foreground">
        {book.title}
      </h2>
      <FlowSlot book={book} place={place} layer="book" id={book.category} />
      <p className="mt-2 max-w-3xl break-keep text-base leading-6 text-foreground/70 sm:text-sm">
        {book.description}
      </p>
      <RelatedChapterLinks volumes={related.volumes} />
      <ResumeLink book={book} />

      <div className="mt-5 rounded-xl border border-border/70 bg-muted/15 p-3 sm:p-4">
        <h3 className="text-base font-bold text-foreground sm:text-sm">
          하려는 일로 고르기
        </h3>
        <ul className="mt-1 grid gap-x-4 sm:grid-cols-2">
          {book.goals.map((goal) => {
            const volume = book.volumes.find((item) => item.id === goal.volume);
            if (!volume) return null;
            return (
              <li key={goal.goal}>
                <Link
                  to={bookVolumeHref(book.category, volume.id)}
                  data-book-goal={volume.id}
                  className="flex min-h-11 items-center justify-between gap-3 border-b border-border/50 py-2 text-base leading-6 text-foreground hover:text-primary sm:text-sm"
                >
                  <span className="break-keep">{goal.goal}</span>
                  <span className="shrink-0 text-sm font-bold text-primary sm:text-xs">
                    {volume.number}권 →
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      <ol className="mt-5 grid gap-4 lg:grid-cols-2">
        {book.volumes.map((volume) => (
          <li
            key={volume.id}
            className="flex min-w-0 flex-col rounded-xl border border-border/70 bg-card transition-colors hover:border-primary/45"
          >
            <Link
              to={bookVolumeHref(book.category, volume.id)}
              data-book-volume-card={volume.id}
              className="group flex flex-1 flex-col p-4 sm:p-5"
            >
              <span className="text-sm font-black tracking-wide text-primary">
                {volume.number}권
              </span>
              <span
                data-volume-title
                className="mt-1 break-keep text-xl font-bold leading-7 text-foreground group-hover:text-primary"
              >
                {volume.title}
              </span>
              <span
                data-volume-question
                className="mt-1 break-keep text-base leading-6 text-foreground/75 sm:text-sm"
              >
                {volume.question}
              </span>
              <ol className="mt-3 space-y-1 border-t border-border/50 pt-3">
                {volume.parts.map((part) => (
                  <li
                    key={part.id}
                    data-volume-part
                    className="flex gap-2 text-base leading-6 text-foreground/85 sm:text-sm"
                  >
                    <span className="w-9 shrink-0 font-bold tabular-nums text-muted-foreground">
                      {part.number}부
                    </span>
                    <span className="min-w-0 break-keep">{part.title}</span>
                  </li>
                ))}
              </ol>
              <span className="mt-auto pt-3 text-sm font-semibold text-muted-foreground sm:text-xs">
                {volume.chapterCount}장 · 글 {volume.sectionCount}편 · 목차 열기 →
              </span>
            </Link>
            {volume.guides
              .filter((guide) => guide.kind === "page")
              .map((guide) => (
                <Link
                  key={guide.href}
                  to={guide.href}
                  data-book-guide
                  className="mx-4 mb-4 inline-flex min-h-11 items-center rounded-lg border border-primary/40 bg-primary/5 px-3 py-2 text-base font-bold leading-6 text-primary hover:border-primary sm:mx-5 sm:mb-5 sm:text-sm"
                >
                  <span className="break-keep">{guide.label} →</span>
                </Link>
              ))}
          </li>
        ))}
      </ol>
      <RelatedChapters volumes={related.volumes} />
    </section>
  );
}

function SectionLink({
  section,
  categorySlug,
  fromRoute,
}: {
  section: ResolvedSection;
  categorySlug: string;
  fromRoute?: string;
}) {
  return (
    <Link
      to={section.href}
      data-book-section={section.level}
      aria-current={fromRoute === section.route ? "location" : undefined}
      onClick={() => writeStorage(lastReadKey(categorySlug), section.route)}
      className="group flex min-h-11 items-start gap-3 rounded-md px-2 py-2.5 text-base leading-6 text-foreground hover:bg-primary/[0.05] hover:text-primary sm:min-h-0 sm:py-1.5 sm:text-sm"
    >
      <span className="w-10 shrink-0 font-semibold tabular-nums text-muted-foreground group-hover:text-primary">
        {section.number ?? "·"}
      </span>
      <span className="min-w-0 break-keep">
        {section.title}
        {section.category !== categorySlug && (
          <span className="ml-2 inline-block max-w-[calc(100%-0.5rem)] rounded border border-border px-1.5 py-0.5 align-baseline text-sm font-semibold leading-5 text-muted-foreground [overflow-wrap:anywhere] sm:text-xs">
            {getCategoryBySlug(section.category)?.name ?? section.category}
          </span>
        )}
      </span>
    </Link>
  );
}

function Fold({
  label,
  sections,
  categorySlug,
  fromRoute,
}: {
  label: string;
  sections: ResolvedSection[];
  categorySlug: string;
  fromRoute?: string;
}) {
  if (sections.length === 0) return null;
  return (
    <details
      data-book-fold={label}
      open={sections.some(section => section.route === fromRoute) || undefined}
      className="group/fold mt-1"
    >
      <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-md px-2 text-sm font-semibold text-muted-foreground hover:text-foreground sm:min-h-9 sm:text-xs [&::-webkit-details-marker]:hidden">
        <span
          aria-hidden="true"
          className="inline-block w-10 transition-transform group-open/fold:rotate-90"
        >
          ›
        </span>
        {label} {sections.length}편
      </summary>
      <ul>
        {sections.map((section) => (
          <li key={section.route}>
            <SectionLink section={section} categorySlug={categorySlug} fromRoute={fromRoute} />
          </li>
        ))}
      </ul>
    </details>
  );
}

function ChapterBlock({
  book,
  chapter,
  place,
  fromRoute,
  categorySlug,
  open,
  onToggle,
}: {
  book: ResolvedBook;
  chapter: ResolvedChapter;
  place: Mark;
  fromRoute?: string;
  categorySlug: string;
  open: boolean;
  onToggle: () => void;
}) {
  const summary = (
    <span data-chapter-summary className="mt-0.5 block break-keep text-base leading-6 text-foreground/70 sm:text-sm">
      {chapter.summary}
    </span>
  );
  const readingNotes = (chapter.requires.length > 0 || chapter.skipIf) && (
    <div className="mb-2 space-y-1 pl-[3.75rem] text-sm leading-6 text-muted-foreground sm:text-xs sm:leading-5">
      {chapter.requires.length > 0 && (
        <p data-chapter-requires className="flex flex-wrap items-center gap-x-1">
          <span>이 장을 읽기 전에:</span>
          {chapter.requires.map((required, index) => (
            <span key={required.id} className="inline-flex items-center">
              <Link
                to={bookVolumeHref(categorySlug, required.volumeId, required.id)}
                className="inline-flex min-h-11 items-center px-1 font-bold text-primary underline-offset-2 hover:underline sm:min-h-0"
              >
                {required.label}
              </Link>
              {index < chapter.requires.length - 1 && <span>,</span>}
            </span>
          ))}
        </p>
      )}
      {chapter.skipIf && (
        <p data-chapter-skip className="break-keep">
          {chapter.skipIf}
        </p>
      )}
    </div>
  );

  const panelId = `book-chapter-${chapter.id}-sections`;
  const flow = getBookFlow(book.category, "chapter", chapter.id);
  return (
    <li
      id={`book-chapter-${chapter.id}`}
      data-book-chapter={chapter.id}
      className="scroll-mt-20 border-t border-border/60 first:border-t-0"
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        data-flow-toggle={flow ? chapter.id : undefined}
        onClick={onToggle}
        className="flex min-h-11 w-full cursor-pointer items-start gap-3 py-3 text-left"
      >
        <span
          data-chapter-number
          className="w-12 shrink-0 text-base font-black tabular-nums leading-7 text-primary"
        >
          {chapter.number}장
        </span>
        <span className="min-w-0 flex-1">
          <span
            data-chapter-title
            className="block break-keep text-base font-bold leading-7 text-foreground"
          >
            {chapter.title}
          </span>
          {!open && summary}
        </span>
        <span
          aria-hidden="true"
          className={`mt-1 shrink-0 text-lg leading-none text-muted-foreground transition-transform ${open ? "rotate-90" : ""}`}
        >
          ›
        </span>
      </button>

      {!open && readingNotes}
      {open && (
        <div id={panelId} className="pb-3 pl-0 sm:pl-[3rem]">
          {flow && <FlowSlot book={book} place={place} fromRoute={fromRoute} layer="chapter" id={chapter.id} />}
          {summary}
          {readingNotes}
          <ol>
            {chapter.main.map((section) => (
              <li key={section.route}>
                <SectionLink section={section} categorySlug={categorySlug} fromRoute={fromRoute} />
              </li>
            ))}
          </ol>
          <Fold fromRoute={fromRoute} label="더 읽기" sections={chapter.more} categorySlug={categorySlug} />
          <Fold fromRoute={fromRoute} label="사례" sections={chapter.cases} categorySlug={categorySlug} />
        </div>
      )}
    </li>
  );
}

function initialOpenChapters(categorySlug: string, volume: ResolvedVolume): Set<string> {
  const stored = readStorage(openChaptersKey(categorySlug, volume.id));
  if (stored !== null) {
    try {
      const ids: unknown = JSON.parse(stored);
      if (Array.isArray(ids)) return new Set(ids.filter((id) => typeof id === "string"));
    } catch {
      // 깨진 값이면 기본값으로 돌아갑니다.
    }
  }
  // 좁은 화면에서는 장 번호·제목·설명만 보이게 접어 두고, 넓은 화면에서는 본문 절까지 펼칩니다.
  const wide =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(min-width: 640px)").matches;
  if (!wide) return new Set();
  return new Set(volume.parts.flatMap((part) => part.chapters.map((chapter) => chapter.id)));
}

function VolumeToc({
  book,
  volume,
  focusChapter,
}: {
  book: ResolvedBook;
  volume: ResolvedVolume;
  focusChapter: string | null;
}) {
  const { place, capture } = useBookReturn();
  const [open, setOpen] = useState(() => place ? new Set(place.open) : initialOpenChapters(book.category, volume));
  const allIds = useMemo(
    () => volume.parts.flatMap((part) => part.chapters.map((chapter) => chapter.id)),
    [volume],
  );

  const update = (next: Set<string>) => {
    setOpen(next);
    writeStorage(openChaptersKey(book.category, volume.id), JSON.stringify([...next]));
  };

  // 같은 장 링크도 다시 누르면 새로 펼친다. 사용자가 직접 접을 때는 그대로 둔다.
  const { key, state } = useLocation();
  const source = typeof state?.bookArticle === "string" ? locateInBook(book, state.bookArticle) : null;
  const fromRoute = source && source.volume.id === volume.id && source.chapter.id === focusChapter
    ? source.section.route : undefined;
  const destination = !place && focusChapter ? `${key}:${focusChapter}` : null;
  const [appliedFocus, setAppliedFocus] = useState<string | null>(null);
  if (destination !== appliedFocus) {
    setAppliedFocus(destination);
    if (focusChapter && allIds.includes(focusChapter) && !open.has(focusChapter)) {
      setOpen(new Set(open).add(focusChapter));
    }
  }
  useEffect(() => {
    if (place || !focusChapter || !allIds.includes(focusChapter)) return;
    const frame = window.requestAnimationFrame(() => {
      // 긴 목차에서도 문서의 부드러운 스크롤이 끝나기를 기다리지 않도록 한다.
      document
        .getElementById(`book-chapter-${focusChapter}`)
        ?.scrollIntoView({ block: "start", behavior: "instant" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [allIds, focusChapter, key, place]);

  const allOpen = allIds.every((id) => open.has(id));

  return (
    <section
      {...capture}
      data-book-toc="volume"
      data-book-volume={volume.id}
      aria-label={`${volume.number}권 ${volume.title} 목차`}
      className="mb-10"
    >
      <Link
        data-book-volumes
        to={categoryHref(book.category)}
        className="inline-flex min-h-11 items-center text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        ← 권 목록
      </Link>
      <h2
        data-volume-title
        className="mt-1 break-keep text-2xl font-bold tracking-tight text-foreground"
      >
        <span className="mr-2 text-primary">{volume.number}권</span>
        {volume.title}
      </h2>
      <FlowSlot book={book} place={place} layer="volume" id={volume.id} />
      <p
        data-volume-question
        className="mt-1 break-keep text-base leading-7 text-foreground/75"
      >
        {volume.question}
      </p>

      <div
        data-book-how-to-read
        className="mt-4 rounded-xl border border-border/70 bg-muted/15 p-4"
      >
        <h3 className="text-base font-bold text-foreground sm:text-sm">
          이 권을 읽는 법
        </h3>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-base leading-6 text-foreground/80 sm:text-sm">
          {volume.howToRead.map((line) => (
            <li key={line} className="break-keep">
              {line}
            </li>
          ))}
        </ul>
        <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          {volume.guides.map((guide) => (
            <Link
              key={guide.href}
              to={guide.href}
              data-book-guide
              className="inline-flex min-h-11 items-center rounded-lg border border-primary/40 bg-background px-3 py-2 text-base font-bold leading-6 text-primary hover:border-primary sm:text-sm"
            >
              <span className="break-keep">{guide.label} →</span>
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground sm:text-xs">
          {volume.chapterCount}장 · 글 {volume.sectionCount}편
        </p>
        <button
          type="button"
          data-book-toggle-all
          onClick={() => update(allOpen ? new Set() : new Set(allIds))}
          className="inline-flex min-h-11 cursor-pointer items-center rounded-lg border border-border px-3 text-sm font-semibold text-foreground hover:border-primary/50 sm:min-h-9 sm:text-xs"
        >
          {allOpen ? "장 모두 접기" : "장 모두 펼치기"}
        </button>
      </div>

      {volume.parts.map((part) => (
        <div key={part.id} id={`${PART_ANCHOR_PREFIX}${part.id}`} data-book-part={part.id} className="mt-7 scroll-mt-20">
          <h3
            data-part-title
            className="break-keep border-b-2 border-foreground/80 pb-2 text-lg font-bold leading-7 text-foreground"
          >
            <span className="mr-2 text-primary">{part.number}부</span>
            {part.title}
          </h3>
          <FlowSlot book={book} place={place} layer="part" id={part.id} />
          <p className="mt-2 break-keep text-base leading-6 text-foreground/70 sm:text-sm">
            {part.summary}
          </p>
          <ol className="mt-1">
            {part.chapters.map((chapter) => (
              <ChapterBlock
                key={chapter.id}
                book={book}
                chapter={chapter}
                place={place}
                fromRoute={chapter.id === focusChapter ? fromRoute : undefined}
                categorySlug={book.category}
                open={open.has(chapter.id)}
                onToggle={() => {
                  const next = new Set(open);
                  if (next.has(chapter.id)) next.delete(chapter.id);
                  else next.add(chapter.id);
                  update(next);
                }}
              />
            ))}
          </ol>
        </div>
      ))}
    </section>
  );
}

export default function BookToc({ category }: { category: Category }) {
  const [searchParams] = useSearchParams();
  const { key } = useLocation();
  const book = resolveCategoryBook(category.slug);
  if (!book) return null;
  const volume = book.volumes.find((item) => item.id === searchParams.get("vol"));
  if (!volume) return <VolumeList key={key} book={book} />;
  return (
    <VolumeToc
      key={key}
      book={book}
      volume={volume}
      focusChapter={searchParams.get("ch")}
    />
  );
}
