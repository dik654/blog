import type { ArticleFlowEntry } from "./ai-articles.ts";

/** inference-from-sources 분류 글의 글 머리 큰 그림 원장. 규칙은 ai-articles.ts와 같고, spec 파일은 `inference-from-sources/articles/<slug>.shorts.ts`에 둔다. */
export const INFERENCE_FROM_SOURCES_ARTICLE_FLOW: Readonly<Record<string, ArticleFlowEntry>> = {
  "ruins-mislead": { scenes: [{ target: "overview" }, { target: "two-cities" }, { target: "what-remains" }, { target: "the-rule" }, { target: "using-the-rule" }, { target: "handoff" }] },
  "the-gap-was-made": { scenes: [{ target: "overview" }, { target: "how-it-vanished" }, { target: "the-numbering" }, { target: "what-was-lost" }, { target: "copies" }, { target: "handoff" }] },
  "naming-the-past": { scenes: [{ target: "overview" }, { target: "four-names" }, { target: "what-the-name-adds" }, { target: "imposed-structure" }, { target: "translated-words" }, { target: "handoff" }] },
};
