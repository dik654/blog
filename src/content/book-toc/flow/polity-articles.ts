import type { ArticleFlowEntry } from "./ai-articles.ts";

/** polity 분류 글의 글 머리 큰 그림 원장. 규칙은 ai-articles.ts와 같고, spec 파일은 `polity/articles/<slug>.shorts.ts`에 둔다. */
export const POLITY_ARTICLE_FLOW: Readonly<Record<string, ArticleFlowEntry>> = {
  "state-and-legitimacy": { scenes: [{ target: "overview" }, { target: "why-monopoly" }, { target: "protection-or-predation" }, { target: "legitimacy" }, { target: "state-capacity" }, { target: "boundary" }] },
  "collective-choice-problem": { scenes: [{ target: "overview" }, { target: "two-kinds-of-choice" }, { target: "free-riding" }, { target: "self-governance" }, { target: "coercion" }, { target: "boundary" }] },
};
