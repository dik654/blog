import type { ArticleFlowEntry } from "./ai-articles.ts";

export const INSTITUTIONS_ARTICLE_FLOW: Readonly<Record<string, ArticleFlowEntry>> = {
  "insurance-risk-pooling": {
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
  "healthcare-payment-systems": {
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
