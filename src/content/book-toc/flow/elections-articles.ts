import type { ArticleFlowEntry } from "./ai-articles.ts";

/** elections 분류 글의 글 머리 큰 그림 원장. 규칙은 ai-articles.ts와 같고, spec 파일은 `elections/articles/<slug>.shorts.ts`에 둔다. */
export const ELECTIONS_ARTICLE_FLOW: Readonly<Record<string, ArticleFlowEntry>> = {
  "parties-and-interest-groups": { scenes: [{ target: "overview" }, { target: "why-parties" }, { target: "competition" }, { target: "who-organizes" }, { target: "rent-seeking" }, { target: "capture" }, { target: "boundary" }] },
  "electoral-systems": { scenes: [{ target: "overview" }, { target: "district-magnitude" }, { target: "plurality" }, { target: "proportional" }, { target: "disproportionality" }, { target: "mixed" }, { target: "boundary" }] },
  "voting-paradoxes": { scenes: [{ target: "overview" }, { target: "cycle" }, { target: "agenda" }, { target: "other-rules" }, { target: "conditions" }, { target: "arrow" }, { target: "median-voter" }, { target: "boundary" }] },
};
