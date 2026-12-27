import type { ArticleFlowEntry } from "./ai-articles.ts";

/** dispute-resolution 분류 글의 글 머리 큰 그림 원장. 규칙은 ai-articles.ts와 같고, spec 파일은 `dispute-resolution/articles/<slug>.shorts.ts`에 둔다. */
export const DISPUTE_RESOLUTION_ARTICLE_FLOW: Readonly<Record<string, ArticleFlowEntry>> = {
  "settlement-and-access": { scenes: [{ target: "overview" }, { target: "settlement-range" }, { target: "no-overlap" }, { target: "selection" }, { target: "shadow" }, { target: "access" }, { target: "procedure" }, { target: "boundary" }] },
};
