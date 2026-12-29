import type { ArticleFlowEntry } from "./ai-articles.ts";

export const INFRASTRUCTURE_ARTICLE_FLOW: Readonly<Record<string, ArticleFlowEntry>> = {
  "electricity-grid-and-power": {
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
  "water-utility-and-tariffs": {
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
  "transport-access-and-land-value": {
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
  "food-chain-and-prices": {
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
  "housing-land-and-supply": {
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
