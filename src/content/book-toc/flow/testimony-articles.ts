import type { ArticleFlowEntry } from "./ai-articles.ts";

/** testimony 분류 글의 글 머리 큰 그림 원장. 규칙은 ai-articles.ts와 같고, spec 파일은 `testimony/articles/<slug>.shorts.ts`에 둔다. */
export const TESTIMONY_ARTICLE_FLOW: Readonly<Record<string, ArticleFlowEntry>> = {
  "speeches-were-reconstructed": { scenes: [{ target: "overview" }, { target: "two-kinds" }, { target: "speeches" }, { target: "events" }, { target: "why-they-diverge" }, { target: "handoff" }] },
  "told-but-not-believed": { scenes: [{ target: "overview" }, { target: "three-accounts" }, { target: "tags" }, { target: "two-duties" }, { target: "scope" }, { target: "handoff" }] },
  "the-writer-was-there": { scenes: [{ target: "overview" }, { target: "not-enough" }, { target: "own-position" }, { target: "split" }, { target: "hostile-witness" }, { target: "audience" }, { target: "handoff" }] },
};
