import type { ArticleFlowEntry } from "./ai-articles.ts";

/**
 * cloud 분류 글의 글 머리 큰 그림 원장. 규칙은 ai-articles.ts와 같고,
 * spec 파일은 `cloud/articles/<slug>.shorts.ts`에 둔다.
 */
export const CLOUD_ARTICLE_FLOW: Readonly<Record<string, ArticleFlowEntry>> = {
  "cloud-certification-roadmap-2026": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "mechanism" }, { target: "source" }, { target: "comparison" }, { target: "limits" }],
  },
  "cloud-foundations-responsibility-regions": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "mechanism" }, { target: "source" }, { target: "comparison" }, { target: "limits" }],
  },
  "cloud-identity-access-hierarchy": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "mechanism" }, { target: "source" }, { target: "comparison" }, { target: "limits" }],
  },
  "cloud-networking-request-path": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "mechanism" }, { target: "source" }, { target: "comparison" }, { target: "limits" }],
  },
};
