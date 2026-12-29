import { getCategoryBySlug, type Category } from "@/content";
import { getDrawerHierarchy } from "@/content/article-reading-stages";
import {
  findSubcategory,
  getArticlesInSubcategory,
} from "@/content/subcategory-navigation";
import { STANDALONE_PAGES } from "@/content/standalone-pages";
import { articleHref, categoryHref } from "@/lib/routes";
import { CATEGORY_BOOKS, getCategoryBook } from "./index";
import type {
  BookChapter,
  BookChapterOpening,
  BookSectionLevel,
} from "./types";

export interface ResolvedSection {
  /** "3.1" 같은 절 번호. 본문 절에만 있습니다. */
  number?: string;
  level: BookSectionLevel;
  route: string;
  category: string;
  slug: string;
  title: string;
  href: string;
}

export interface ResolvedChapterRef {
  id: string;
  /** 같은 권이면 "2장", 다른 권이면 "1권 2장" */
  label: string;
  volumeId: string;
}

export interface ResolvedChapter {
  id: string;
  number: number;
  title: string;
  summary: string;
  opening?: BookChapterOpening;
  skipIf?: string;
  requires: ResolvedChapterRef[];
  main: ResolvedSection[];
  more: ResolvedSection[];
  cases: ResolvedSection[];
}

export interface ResolvedPart {
  id: string;
  number: number;
  title: string;
  summary: string;
  chapters: ResolvedChapter[];
}

export interface ResolvedGuide {
  /** page는 지도 같은 독립 페이지, article은 큰 그림 글 */
  kind: "page" | "article";
  label: string;
  href: string;
}

export interface ResolvedVolume {
  id: string;
  number: number;
  title: string;
  question: string;
  howToRead: readonly string[];
  guides: ResolvedGuide[];
  parts: ResolvedPart[];
  chapterCount: number;
  sectionCount: number;
}

export interface ResolvedBook {
  category: string;
  title: string;
  description: string;
  goals: readonly { goal: string; volume: string }[];
  volumes: ResolvedVolume[];
  /** 원장이 가리키는 글·단계·분류가 없을 때의 문제 목록. 감사가 읽습니다. */
  problems: string[];
}

interface RawSection {
  route: string;
  level: BookSectionLevel;
}

function toRoute(bookCategory: string, slug: string): string {
  return slug.includes("/") ? slug : `${bookCategory}/${slug}`;
}

function rawSections(
  bookCategory: string,
  chapter: BookChapter,
  problems: string[],
): RawSection[] {
  const source = chapter.source;
  const where = `${bookCategory} 목차 ${chapter.id}`;
  if (source.kind === "list") {
    return [
      ...source.main.map((slug) => ({ route: toRoute(bookCategory, slug), level: "main" as const })),
      ...(source.more ?? []).map((slug) => ({ route: toRoute(bookCategory, slug), level: "more" as const })),
      ...(source.cases ?? []).map((slug) => ({ route: toRoute(bookCategory, slug), level: "case" as const })),
    ];
  }

  const omit = new Set(source.omit ?? []);
  let ordered: { slug: string; level: BookSectionLevel }[];
  if (source.kind === "drawer-stage") {
    const found = getDrawerHierarchy(source.subcategory)?.stages.find(
      (item) => item.id === source.stage,
    );
    if (!found) {
      problems.push(`${where}: 단계를 찾을 수 없습니다 (${source.subcategory} · ${source.stage})`);
      return [];
    }
    ordered = found.articles.map((article) => ({
      slug: article.slug,
      level:
        article.depth === "reference"
          ? "case"
          : source.main
            ? "more"
            : article.depth === "backbone"
              ? "main"
              : "more",
    }));
  } else {
    const category = getCategoryBySlug(source.category);
    const subcategory = category
      ? findSubcategory(category.subcategories, source.subcategory)
      : null;
    if (!category || !subcategory) {
      problems.push(`${where}: 분류를 찾을 수 없습니다 (${source.category} · ${source.subcategory})`);
      return [];
    }
    const cases = new Set(source.cases ?? []);
    ordered = getArticlesInSubcategory(category, subcategory).map((article) => ({
      slug: article.slug,
      level: cases.has(article.slug) ? "case" : "more",
    }));
    for (const slug of cases) {
      if (!ordered.some((item) => item.slug === slug)) {
        problems.push(`${where}: 사례로 적은 글이 그 분류에 없습니다 (${slug})`);
      }
    }
  }

  const known = new Set(ordered.map((item) => item.slug));
  for (const slug of [...(source.main ?? []), ...omit]) {
    if (!known.has(slug)) {
      problems.push(`${where}: 그 단계·분류에 없는 글을 적었습니다 (${slug})`);
    }
  }
  const main = source.main ?? [];
  const mainSet = new Set(main);
  const rest = ordered.filter((item) => !omit.has(item.slug) && !mainSet.has(item.slug));
  return [
    // main을 직접 적었으면 그 순서를, 아니면 단계에 적힌 뼈대 순서를 따릅니다.
    ...main
      .filter((slug) => known.has(slug) && !omit.has(slug))
      .map((slug) => ({ route: `${source.category}/${slug}`, level: "main" as const })),
    ...rest.map((item) => ({ route: `${source.category}/${item.slug}`, level: item.level })),
  ];
}

const cache = new Map<string, ResolvedBook | null>();

/** 원장을 화면·사이드바·감사가 함께 쓰는 번호 매긴 목차로 풉니다. */
export function resolveCategoryBook(categorySlug: string): ResolvedBook | null {
  const cached = cache.get(categorySlug);
  if (cached !== undefined) return cached;

  const book = getCategoryBook(categorySlug);
  if (!book) {
    cache.set(categorySlug, null);
    return null;
  }

  const problems: string[] = [];
  const chapterIndex = new Map<string, { volumeId: string; volumeNumber: number; number: number }>();
  book.volumes.forEach((volume, volumeIndex) => {
    let number = book.chapterNumbering === "book" ? chapterIndex.size : 0;
    for (const part of volume.parts) {
      for (const chapter of part.chapters) {
        number += 1;
        if (chapterIndex.has(chapter.id)) {
          problems.push(`${categorySlug} 목차: 장 id 중복 (${chapter.id})`);
        }
        chapterIndex.set(chapter.id, {
          volumeId: volume.id,
          volumeNumber: volumeIndex + 1,
          number,
        });
      }
    }
  });

  const volumes: ResolvedVolume[] = book.volumes.map((volume, volumeIndex) => {
    let sectionCount = 0;
    let chapterCount = 0;
    const parts: ResolvedPart[] = volume.parts.map((part, partIndex) => ({
      id: part.id,
      number: partIndex + 1,
      title: part.title,
      summary: part.summary,
      chapters: part.chapters.map((chapter) => {
        const position = chapterIndex.get(chapter.id);
        const number = position?.number ?? 0;
        chapterCount += 1;
        let mainNumber = 0;
        const sections: ResolvedSection[] = [];
        for (const raw of rawSections(categorySlug, chapter, problems)) {
          const [category, slug] = raw.route.split("/");
          const article = getCategoryBySlug(category)?.articles.find(
            (item) => item.slug === slug,
          );
          if (!article) {
            problems.push(`${categorySlug} 목차 ${chapter.id}: 없는 글 (${raw.route})`);
            continue;
          }
          if (raw.level === "main") mainNumber += 1;
          sections.push({
            number: raw.level === "main" ? `${number}.${mainNumber}` : undefined,
            level: raw.level,
            route: raw.route,
            category,
            slug,
            title: article.title,
            href: articleHref(category, slug),
          });
        }
        sectionCount += sections.length;
        const requires: ResolvedChapterRef[] = [];
        for (const id of chapter.requires ?? []) {
          const target = chapterIndex.get(id);
          if (!target) {
            problems.push(`${categorySlug} 목차 ${chapter.id}: 선행 장을 찾을 수 없습니다 (${id})`);
            continue;
          }
          requires.push({
            id,
            volumeId: target.volumeId,
            label:
              target.volumeId === volume.id
                ? `${target.number}장`
                : `${target.volumeNumber}권 ${target.number}장`,
          });
        }
        return {
          id: chapter.id,
          number,
          title: chapter.title,
          summary: chapter.summary,
          opening: chapter.opening,
          skipIf: chapter.skipIf,
          requires,
          main: sections.filter((section) => section.level === "main"),
          more: sections.filter((section) => section.level === "more"),
          cases: sections.filter((section) => section.level === "case"),
        };
      }),
    }));

    const guides: ResolvedGuide[] = [];
    for (const guide of volume.guides) {
      if (guide.kind === "page") {
        if (!STANDALONE_PAGES.some((page) => page.path === guide.path)) {
          problems.push(`${categorySlug} 목차 ${volume.id}: 없는 지도 페이지 (${guide.path})`);
          continue;
        }
        guides.push({ kind: "page", label: guide.label, href: guide.path });
      } else {
        const [category, slug] = guide.route.split("/");
        if (!getCategoryBySlug(category)?.articles.some((item) => item.slug === slug)) {
          problems.push(`${categorySlug} 목차 ${volume.id}: 권 머리 링크의 글이 없습니다 (${guide.route})`);
          continue;
        }
        guides.push({ kind: "article", label: guide.label, href: articleHref(category, slug) });
      }
    }

    return {
      id: volume.id,
      number: volumeIndex + 1,
      title: volume.title,
      question: volume.question,
      howToRead: volume.howToRead,
      guides,
      parts,
      chapterCount,
      sectionCount,
    };
  });

  const resolved: ResolvedBook = {
    category: book.category,
    title: book.title,
    description: book.description,
    goals: book.goals,
    volumes,
    problems,
  };
  cache.set(categorySlug, resolved);
  return resolved;
}

export interface BookLocation {
  volume: ResolvedVolume;
  part: ResolvedPart;
  chapter: ResolvedChapter;
  section: ResolvedSection;
}

/** 글 하나가 목차의 어느 권·부·장에 있는지 찾습니다. 사이드바가 현재 위치를 펼 때 씁니다. */
export function locateInBook(book: ResolvedBook, route: string): BookLocation | null {
  for (const volume of book.volumes) {
    for (const part of volume.parts) {
      for (const chapter of part.chapters) {
        for (const section of [...chapter.main, ...chapter.more, ...chapter.cases]) {
          if (section.route === route) return { volume, part, chapter, section };
        }
      }
    }
  }
  return null;
}

/** 권 목차 화면 주소. chapterId를 주면 그 장을 펴고 그 자리로 갑니다. */
export function bookVolumeHref(
  bookCategory: string,
  volumeId: string,
  chapterId?: string,
): string {
  const chapter = chapterId ? `&ch=${chapterId}` : "";
  return `${categoryHref(bookCategory)}?vol=${volumeId}${chapter}`;
}

export interface BookNeighbors extends BookLocation {
  book: ResolvedBook;
  previous: ResolvedSection | null;
  next: ResolvedSection | null;
}

/**
 * 글 하나의 목차상 위치와 이전·다음 절을 찾습니다.
 * 글의 카테고리에 책이 없어도 다른 카테고리의 책에 절로 들어가 있으면(예: gpu 글이 ai 2권의 절) 그 책을 씁니다.
 * 순서는 권 → 장 → 본문 절 → 더 읽기 → 사례입니다.
 */
export function findBookNeighbors(route: string): BookNeighbors | null {
  const own = route.split("/")[0];
  const candidates = [own, ...Object.keys(CATEGORY_BOOKS).filter((slug) => slug !== own)];
  for (const slug of candidates) {
    const book = resolveCategoryBook(slug);
    if (!book) continue;
    const location = locateInBook(book, route);
    if (!location) continue;
    const order = book.volumes.flatMap((volume) =>
      volume.parts.flatMap((part) =>
        part.chapters.flatMap((chapter) => [
          ...chapter.main,
          ...chapter.more,
          ...chapter.cases,
        ]),
      ),
    );
    const index = order.findIndex((section) => section.route === route);
    return {
      ...location,
      book,
      previous: index > 0 ? order[index - 1] : null,
      next: index >= 0 && index < order.length - 1 ? order[index + 1] : null,
    };
  }
  return null;
}

/** 별도 카테고리의 모든 글이 다른 책의 같은 권에 들어 있을 때만 그 권을 안내한다. */
export function relatedBookForCategory(category: Category) {
  const first = category.articles[0];
  if (!first) return null;
  const location = findBookNeighbors(`${category.slug}/${first.slug}`);
  if (!location || location.book.category === category.slug) return null;
  const { book, volume } = location;
  const covered = new Set(
    volume.parts.flatMap((part) =>
      part.chapters.flatMap((chapter) =>
        [...chapter.main, ...chapter.more, ...chapter.cases].map((section) => section.route),
      ),
    ),
  );
  if (!category.articles.every((article) => covered.has(`${category.slug}/${article.slug}`))) return null;
  return { book, volume };
}
