import {
  bookVolumeHref,
  type ResolvedBook,
  type ResolvedChapter,
  type ResolvedPart,
  type ResolvedVolume,
} from "@/content/book-toc/resolve";
import type { BookFlowEntry } from "@/content/book-toc/flow";

/** 흐름 그림의 장면 하나에서 아래 층(또는 글)으로 들어가는 길. */
export interface FlowTargetInfo {
  /** "1부 서버 한 대" 같은 도착지 이름 */
  label: string;
  /** 도착지를 부르는 말 앞머리. 아래 층이면 "아래 층에서 확대", 글이면 "이 글 읽기" */
  lead: string;
  /** 다른 주소로 가는 길 */
  to?: string;
  /** 같은 화면 안의 요소 id로 내려가는 길 */
  scrollToId?: string;
}

export const PART_ANCHOR_PREFIX = "book-part-";

function routeOf(book: ResolvedBook, target: string) {
  return target.includes("/") ? target : `${book.category}/${target}`;
}

function findVolume(book: ResolvedBook, id: string): ResolvedVolume | undefined {
  return book.volumes.find((volume) => volume.id === id);
}

function findPart(book: ResolvedBook, id: string): { volume: ResolvedVolume; part: ResolvedPart } | undefined {
  for (const volume of book.volumes) {
    const part = volume.parts.find((item) => item.id === id);
    if (part) return { volume, part };
  }
  return undefined;
}

export function findChapter(
  book: ResolvedBook,
  id: string,
): { volume: ResolvedVolume; chapter: ResolvedChapter } | undefined {
  for (const volume of book.volumes) {
    for (const part of volume.parts) {
      const chapter = part.chapters.find((item) => item.id === id);
      if (chapter) return { volume, chapter };
    }
  }
  return undefined;
}

/** 흐름 항목의 장면마다 도착지를 풉니다. 도입·정리 장면(target null)과 못 푼 target은 null입니다. */
export function resolveFlowTargets(book: ResolvedBook, entry: BookFlowEntry): (FlowTargetInfo | null)[] {
  return entry.scenes.map((scene) => {
    const target = scene.target;
    if (target === null) return null;
    if (entry.layer === "book") {
      const volume = findVolume(book, target);
      return volume
        ? { lead: "아래 층에서 확대", label: `${volume.number}권 ${volume.title}`, to: bookVolumeHref(book.category, volume.id) }
        : null;
    }
    if (entry.layer === "volume") {
      const found = findPart(book, target);
      return found
        ? { lead: "아래 층에서 확대", label: `${found.part.number}부 ${found.part.title}`, scrollToId: `${PART_ANCHOR_PREFIX}${found.part.id}` }
        : null;
    }
    if (entry.layer === "part") {
      const found = findChapter(book, target);
      return found
        ? {
            lead: "아래 층에서 확대",
            label: `${found.chapter.number}장 ${found.chapter.title}`,
            to: bookVolumeHref(book.category, found.volume.id, found.chapter.id),
          }
        : null;
    }
    const route = routeOf(book, target);
    const found = findChapter(book, entry.id);
    const section = found?.chapter.main.find((item) => item.route === route);
    return section
      ? { lead: "이 글 읽기", label: `${section.number ?? ""} ${section.title}`.trim(), to: section.href }
      : null;
  });
}
