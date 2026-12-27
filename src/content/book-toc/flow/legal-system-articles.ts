import type { ArticleFlowEntry } from "./ai-articles.ts";

/** legal-system 분류 글의 글 머리 큰 그림 원장. 규칙은 ai-articles.ts와 같고, spec 파일은 `legal-system/articles/<slug>.shorts.ts`에 둔다. */
export const LEGAL_SYSTEM_ARTICLE_FLOW: Readonly<Record<string, ArticleFlowEntry>> = {
  "rules-standards-and-interpretation": { scenes: [{ target: "overview" }, { target: "two-timings" }, { target: "cost-comparison" }, { target: "interpretation" }, { target: "gaps-and-analogy" }, { target: "boundary" }] },
  "precedent-and-legal-change": { scenes: [{ target: "overview" }, { target: "what-binds" }, { target: "why-follow" }, { target: "distinguishing" }, { target: "when-to-overrule" }, { target: "boundary" }] },
  "what-makes-law-law": { scenes: [{ target: "overview" }, { target: "command-vs-law" }, { target: "validity-chain" }, { target: "form-conditions" }, { target: "why-form-matters" }, { target: "boundary" }, { target: "review" }] },
};
