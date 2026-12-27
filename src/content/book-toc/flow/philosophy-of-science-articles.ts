import type { ArticleFlowEntry } from "./ai-articles.ts";

/** philosophy-of-science 분류 글의 글 머리 큰 그림 원장. 규칙은 ai-articles.ts와 같고, spec 파일은 `philosophy-of-science/articles/<slug>.shorts.ts`에 둔다. */
export const PHILOSOPHY_OF_SCIENCE_ARTICLE_FLOW: Readonly<Record<string, ArticleFlowEntry>> = {
  "evidence-models-and-causal-explanation": { scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "mechanism" }, { target: "source" }, { target: "comparison" }, { target: "limits" }] },
};
