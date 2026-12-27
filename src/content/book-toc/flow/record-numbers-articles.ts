import type { ArticleFlowEntry } from "./ai-articles.ts";

/** record-numbers 분류 글의 글 머리 큰 그림 원장. 규칙은 ai-articles.ts와 같고, spec 파일은 `record-numbers/articles/<slug>.shorts.ts`에 둔다. */
export const RECORD_NUMBERS_ARTICLE_FLOW: Readonly<Record<string, ArticleFlowEntry>> = {
  "how-the-army-was-counted": { scenes: [{ target: "overview" }, { target: "two-numbers" }, { target: "procedure" }, { target: "what-was-counted" }, { target: "where-it-slips" }, { target: "handoff" }] },
  "what-the-total-cannot-tell": { scenes: [{ target: "overview" }, { target: "ingredients" }, { target: "tags" }, { target: "last-digits" }, { target: "the-check" }, { target: "handoff" }] },
  "numbers-that-command": { scenes: [{ target: "overview" }, { target: "rungs" }, { target: "same-ladder" }, { target: "four-kinds" }, { target: "reading-prices" }, { target: "handoff" }] },
};
