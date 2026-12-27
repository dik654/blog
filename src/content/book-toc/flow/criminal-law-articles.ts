import type { ArticleFlowEntry } from "./ai-articles.ts";

/** criminal-law 분류 글의 글 머리 큰 그림 원장. 규칙은 ai-articles.ts와 같고, spec 파일은 `criminal-law/articles/<slug>.shorts.ts`에 둔다. */
export const CRIMINAL_LAW_ARTICLE_FLOW: Readonly<Record<string, ArticleFlowEntry>> = {
  "crime-and-punishment-purpose": { scenes: [{ target: "overview" }, { target: "four-reasons" }, { target: "deterrence" }, { target: "why-severity-fails" }, { target: "legality" }, { target: "boundary" }] },
  "procedure-and-proof": { scenes: [{ target: "overview" }, { target: "two-errors" }, { target: "threshold" }, { target: "burden" }, { target: "how-evidence" }, { target: "boundary" }] },
};
