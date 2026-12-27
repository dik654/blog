import type { ArticleFlowEntry } from "./ai-articles.ts";

/** governance 분류 글의 글 머리 큰 그림 원장. 규칙은 ai-articles.ts와 같고, spec 파일은 `governance/articles/<slug>.shorts.ts`에 둔다. */
export const GOVERNANCE_ARTICLE_FLOW: Readonly<Record<string, ArticleFlowEntry>> = {
  "international-anarchy": { scenes: [{ target: "overview" }, { target: "no-sovereign" }, { target: "security-dilemma" }, { target: "shadow" }, { target: "institutions" }, { target: "limits" }, { target: "boundary" }] },
  "bureaucracy-and-implementation": { scenes: [{ target: "overview" }, { target: "why-delegate" }, { target: "agency" }, { target: "rules-or-discretion" }, { target: "measurement" }, { target: "control" }, { target: "boundary" }] },
};
