import type { ArticleFlowEntry } from "./ai-articles.ts";

export const MONEY_ARTICLE_FLOW: Readonly<Record<string, ArticleFlowEntry>> = {
  "money-as-a-claim": {
    scenes: [
      { target: "overview" },
      { target: "exchange-problem" },
      { target: "three-functions" },
      { target: "credit-money" },
      { target: "money-aggregates" },
      { target: "boundary" },
    ],
  },
  "time-value-and-discounting": {
    scenes: [
      { target: "overview" },
      { target: "compounding" },
      { target: "discounting" },
      { target: "npv" },
      { target: "irr" },
      { target: "real-rate" },
      { target: "boundary" },
    ],
  },
};
