import type { ArticleFlowEntry } from "./ai-articles.ts";

export const SCARCITY_ARTICLE_FLOW: Readonly<Record<string, ArticleFlowEntry>> = {
  "scarcity-and-opportunity-cost": {
    scenes: [
      { target: "overview" },
      { target: "why-choose" },
      { target: "opportunity-cost" },
      { target: "margin" },
      { target: "sunk" },
      { target: "boundary" },
    ],
  },
  "gains-from-trade": {
    scenes: [
      { target: "overview" },
      { target: "two-advantages" },
      { target: "trade-range" },
      { target: "where-gain-comes-from" },
      { target: "transaction-cost" },
      { target: "boundary" },
    ],
  },
};
