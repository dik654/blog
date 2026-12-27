import type { ArticleFlowEntry } from "./ai-articles.ts";

export const BUSINESS_ARTICLE_FLOW: Readonly<Record<string, ArticleFlowEntry>> = {
  "business-model-cashflow": {
    scenes: [
      { target: "overview" },
      { target: "black-box" },
      { target: "case" },
      { target: "picture" },
      { target: "need" },
      { target: "names" },
      { target: "mechanism" },
      { target: "source" },
      { target: "comparison" },
      { target: "limits" },
    ],
  },
  "shop-unit-economics": {
    scenes: [
      { target: "overview" },
      { target: "black-box" },
      { target: "case" },
      { target: "picture" },
      { target: "need" },
      { target: "names" },
      { target: "mechanism" },
      { target: "source" },
      { target: "comparison" },
      { target: "limits" },
    ],
  },
  "shop-site-selection": {
    scenes: [
      { target: "overview" },
      { target: "black-box" },
      { target: "case" },
      { target: "picture" },
      { target: "need" },
      { target: "names" },
      { target: "mechanism" },
      { target: "source" },
      { target: "comparison" },
      { target: "limits" },
    ],
  },
};
