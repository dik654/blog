import { getCategoryBySlug } from "@/content";
import { getCategoryBook } from "./index";
import {
  resolveCategoryBook,
  type BookLocation,
  type ResolvedBook,
  type ResolvedChapter,
  type ResolvedPart,
  type ResolvedVolume,
} from "./resolve";

export type SectionWithBook = BookLocation & { book: ResolvedBook };

interface RelatedVolume {
  book: ResolvedBook;
  name: string;
  volume: ResolvedVolume;
  parts: {
    part: ResolvedPart;
    chapters: { chapter: ResolvedChapter; count: number }[];
  }[];
  count: number;
}

/**
 * 다른 책에서 명시한 장만 펼친다. 그 장이 여러 카테고리의 글을 담아도
 * 현재 카테고리의 글만 센다. 관련 장을 다시 따라가지 않으므로 참조가 소유권을 만들지 않는다.
 */
export function resolveRelatedChapters(category: string) {
  const volumes: RelatedVolume[] = [];
  const locations = new Map<string, SectionWithBook>();
  const problems: string[] = [];
  const seenVolumes = new Set<string>();

  for (const ref of getCategoryBook(category)?.relatedChapters ?? []) {
    const key = `${ref.book}/${ref.volume}`;
    const where = `${category} 목차의 관련 장 ${key}`;
    if (ref.book === category) {
      problems.push(`${where}: 자기 책을 참조합니다.`);
      continue;
    }
    if (seenVolumes.has(key)) {
      problems.push(`${where}: 같은 권을 두 번 참조합니다.`);
      continue;
    }
    seenVolumes.add(key);
    const book = resolveCategoryBook(ref.book);
    const volume = book?.volumes.find((item) => item.id === ref.volume);
    if (!book || !volume) {
      problems.push(`${where}: 없는 책 또는 권입니다.`);
      continue;
    }

    const pending = new Set(ref.chapters);
    if (!pending.size) problems.push(`${where}: 참조한 장이 없습니다.`);
    if (pending.size !== ref.chapters.length) problems.push(`${where}: 참조한 장 id가 중복됩니다.`);
    const group: RelatedVolume = {
      book,
      name: getCategoryBySlug(book.category)?.name ?? book.title,
      volume,
      parts: [],
      count: 0,
    };
    // 장 번호와 표시 순서는 해당 책의 목차를 따른다.
    for (const part of volume.parts) {
      const chapters = [];
      for (const chapter of part.chapters) {
        if (!pending.delete(chapter.id)) continue;
        const sections = [...chapter.main, ...chapter.more, ...chapter.cases]
          .filter((section) => section.category === category);
        if (!sections.length) {
          problems.push(`${where}/${chapter.id}: ${category} 글이 없습니다.`);
          continue;
        }
        for (const section of sections) {
          if (locations.has(section.route)) {
            problems.push(`${where}/${chapter.id}: 관련 장에 같은 글이 두 번 있습니다 (${section.route}).`);
            continue;
          }
          locations.set(section.route, { book, volume, part, chapter, section });
        }
        chapters.push({ chapter, count: sections.length });
        group.count += sections.length;
      }
      if (chapters.length) group.parts.push({ part, chapters });
    }
    for (const id of pending) problems.push(`${where}: 없는 장입니다 (${id}).`);
    if (group.count) volumes.push(group);
  }

  return { volumes, locations, problems };
}
