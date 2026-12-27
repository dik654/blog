import type { ArticleFlowEntry } from "./ai-articles.ts";

/** constitution 분류 글의 글 머리 큰 그림 원장. 규칙은 ai-articles.ts와 같고, spec 파일은 `constitution/articles/<slug>.shorts.ts`에 둔다. */
export const CONSTITUTION_ARTICLE_FLOW: Readonly<Record<string, ArticleFlowEntry>> = {
  "government-forms": { scenes: [{ target: "overview" }, { target: "two-axes" }, { target: "presidential" }, { target: "parliamentary" }, { target: "power-index" }, { target: "semi-presidential" }, { target: "boundary" }] },
  "constitutionalism-and-separation": { scenes: [{ target: "overview" }, { target: "why-paper-binds" }, { target: "separation" }, { target: "checks" }, { target: "entrenchment" }, { target: "boundary" }] },
};
