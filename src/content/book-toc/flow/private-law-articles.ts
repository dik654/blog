import type { ArticleFlowEntry } from "./ai-articles.ts";

/** private-law 분류 글의 글 머리 큰 그림 원장. 규칙은 ai-articles.ts와 같고, spec 파일은 `private-law/articles/<slug>.shorts.ts`에 둔다. */
export const PRIVATE_LAW_ARTICLE_FLOW: Readonly<Record<string, ArticleFlowEntry>> = {
  "tort-and-accident-cost": { scenes: [{ target: "overview" }, { target: "where-loss-sits" }, { target: "how-much-care" }, { target: "which-rule" }, { target: "scope" }, { target: "boundary" }] },
  "contract-and-enforceable-promise": { scenes: [{ target: "overview" }, { target: "which-promises" }, { target: "remedy-choice" }, { target: "damages" }, { target: "incomplete" }, { target: "boundary" }] },
  "property-and-entitlement": { scenes: [{ target: "overview" }, { target: "publicity" }, { target: "bundle" }, { target: "two-protections" }, { target: "forced-transfer" }, { target: "boundary" }] },
};
