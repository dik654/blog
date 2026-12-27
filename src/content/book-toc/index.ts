import { AI_BOOK } from "./ai";
import { CLOUD_BOOK } from "./cloud";
import type { CategoryBook } from "./types";

/** 책 목차로 첫 화면을 여는 카테고리. 원장은 이 폴더 한 곳입니다. */
export const CATEGORY_BOOKS: Readonly<Partial<Record<string, CategoryBook>>> = {
  ai: AI_BOOK,
  cloud: CLOUD_BOOK,
};

export function getCategoryBook(category: string): CategoryBook | undefined {
  return CATEGORY_BOOKS[category];
}

export * from "./types";
