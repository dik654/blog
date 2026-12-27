import type { ArticleFlowEntry } from "./ai-articles.ts";

/** philosophical-traditions 분류 글의 글 머리 큰 그림 원장. 규칙은 ai-articles.ts와 같고, spec 파일은 `philosophical-traditions/articles/<slug>.shorts.ts`에 둔다. */
export const PHILOSOPHICAL_TRADITIONS_ARTICLE_FLOW: Readonly<Record<string, ArticleFlowEntry>> = {
  "buddhist-aggregates-impermanence-and-not-self": { scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "mechanism" }, { target: "source" }, { target: "comparison" }, { target: "limits" }] },
  "daoist-names-noncoercive-action-and-change": { scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "mechanism" }, { target: "source" }, { target: "comparison" }, { target: "limits" }] },
  "akan-personhood-community-and-agency": { scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "mechanism" }, { target: "source" }, { target: "comparison" }, { target: "limits" }] },
  "gita-action-results-and-release": { scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "mechanism" }, { target: "source" }, { target: "comparison" }, { target: "limits" }] },
  "islamic-causation-reason-and-revelation": { scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "mechanism" }, { target: "source" }, { target: "comparison" }, { target: "limits" }] },
  "confucian-ritual-role-and-humane-rule": { scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "mechanism" }, { target: "source" }, { target: "comparison" }, { target: "limits" }] },
};
