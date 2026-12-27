import type { ArticleFlowEntry } from "./ai-articles.ts";

/** epistemology 분류 글의 글 머리 큰 그림 원장. 규칙은 ai-articles.ts와 같고, spec 파일은 `epistemology/articles/<slug>.shorts.ts`에 둔다. */
export const EPISTEMOLOGY_ARTICLE_FLOW: Readonly<Record<string, ArticleFlowEntry>> = {
  "knowledge-belief-and-luck": { scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "mechanism" }, { target: "source" }, { target: "comparison" }, { target: "limits" }] },
};
