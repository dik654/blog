import type { ArticleFlowEntry } from "./ai-articles.ts";

export const MARKET_FAILURE_ARTICLE_FLOW: Readonly<Record<string, ArticleFlowEntry>> = {
  "externalities-and-social-cost": {
    scenes: [
      { target: "overview" },
      { target: "two-costs" },
      { target: "overproduction" },
      { target: "pricing-in" },
      { target: "bargaining" },
      { target: "boundary" },
    ],
  },
  "public-goods-and-commons": {
    scenes: [
      { target: "overview" },
      { target: "vertical-sum" },
      { target: "revelation" },
      { target: "congestion" },
      { target: "excluding" },
      { target: "boundary" },
    ],
  },
  "information-asymmetry": {
    scenes: [
      { target: "overview" },
      { target: "pooling" },
      { target: "unravelling" },
      { target: "signaling" },
      { target: "hidden-action" },
      { target: "boundary" },
    ],
  },
};
