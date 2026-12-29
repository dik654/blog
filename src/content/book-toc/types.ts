/**
 * 카테고리 첫 화면을 책 목차 한 장으로 보여 주기 위한 원장 형식입니다.
 *
 * 권 → 부 → 장 → 절(= 글). 글의 주소와 기존 분류(서랍)는 바꾸지 않고,
 * 어떤 글을 어느 장에 몇 번째 절로 놓을지만 여기서 정합니다.
 *
 * - 본문 절(main): 장을 읽으면 반드시 지나가는 글. 장당 8편 이하.
 * - 더 읽기(more): 같은 장에서 더 깊이 들어가는 글. 화면에서는 접혀 있습니다.
 * - 사례(case): 특정 제품·모델·실험을 다룬 글. 화면에서는 접혀 있습니다.
 */
export type BookSectionLevel = "main" | "more" | "case";

/** 권의 첫 장은 실무 장면이나 큰 그림이어야 합니다(감사가 확인). */
export type BookChapterOpening = "practice" | "big-picture";

/**
 * 장의 절을 정하는 방법.
 * slug는 책의 카테고리 글이면 "slug", 다른 카테고리 글이면 "카테고리/slug"로 적습니다.
 */
export type BookChapterSource =
  | {
      /** 글을 직접 고릅니다. 분류 경계를 넘어 고를 수 있습니다. */
      kind: "list";
      main: readonly string[];
      more?: readonly string[];
      cases?: readonly string[];
    }
  | {
      /**
       * 이미 단계가 매겨진 분류(article-reading-stages.ts)의 한 단계를 장으로 옮깁니다.
       * main을 주지 않으면 그 단계의 뼈대 글이 본문 절이 됩니다.
       */
      kind: "drawer-stage";
      category: string;
      subcategory: string;
      stage: string;
      main?: readonly string[];
      omit?: readonly string[];
    }
  | {
      /** 분류 하나를 통째로 장으로 삼습니다. main에 적지 않은 글은 읽기 순서대로 더 읽기가 됩니다. */
      kind: "drawer";
      category: string;
      subcategory: string;
      main: readonly string[];
      cases?: readonly string[];
      omit?: readonly string[];
    };

export interface BookChapter {
  /** 책 안에서 유일한 id. 선행 장 지정과 화면 anchor에 씁니다. */
  id: string;
  title: string;
  /** 장 제목 옆에 붙는 한 줄 설명 */
  summary: string;
  opening?: BookChapterOpening;
  /** 이 장을 읽기 전에 필요한 장의 id. 비어 있으면 바로 읽을 수 있습니다. */
  requires?: readonly string[];
  /** "이미 안다면 건너뛰기" 기준 한 줄 */
  skipIf?: string;
  source: BookChapterSource;
}

export interface BookPart {
  id: string;
  title: string;
  summary: string;
  chapters: readonly BookChapter[];
}

export type BookGuideLink =
  | { kind: "page"; path: string; label: string }
  | { kind: "article"; route: string; label: string };

export interface BookVolume {
  id: string;
  title: string;
  /** 이 권이 답하는 질문 한 줄 */
  question: string;
  /** "이 책을 읽는 법" 2~4줄 */
  howToRead: readonly string[];
  /** 권 머리에 두는 지도·큰 그림 글 링크. 새 지도가 생기면 여기에 더합니다. */
  guides: readonly BookGuideLink[];
  parts: readonly BookPart[];
}

export interface CategoryBook {
  /** 기본은 권마다 1장부터 센다. book은 권이 바뀌어도 앞 권의 장 번호를 잇는다. */
  chapterNumbering?: "volume" | "book";
  category: string;
  title: string;
  description: string;
  /** 권 목록 위에 두는 "하려는 일로 고르기". volume은 권 id. */
  goals: readonly { goal: string; volume: string }[];
  /** 이 카테고리의 글을 다른 책에서 다루는 장. 원래 권·장·절과 글의 소유권은 그대로 둔다. */
  relatedChapters?: readonly {
    book: string;
    volume: string;
    chapters: readonly string[];
  }[];
  volumes: readonly BookVolume[];
}

export const BOOK_MAIN_SECTION_LIMIT = 8;
