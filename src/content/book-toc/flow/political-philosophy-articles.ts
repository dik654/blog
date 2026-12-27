import type { ArticleFlowEntry } from "./ai-articles.ts";

/** political-philosophy 분류 글의 글 머리 큰 그림 원장. 규칙은 ai-articles.ts와 같고, spec 파일은 `political-philosophy/articles/<slug>.shorts.ts`에 둔다. */
export const POLITICAL_PHILOSOPHY_ARTICLE_FLOW: Readonly<Record<string, ArticleFlowEntry>> = {
  "consent-liberty-and-legitimate-power": { scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "mechanism" }, { target: "source" }, { target: "comparison" }, { target: "limits" }] },
};
