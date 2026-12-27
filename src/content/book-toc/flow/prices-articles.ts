import type { ArticleFlowEntry } from "./ai-articles.ts";

export const PRICES_ARTICLE_FLOW: Readonly<Record<string, ArticleFlowEntry>> = {
  "supply-demand-and-equilibrium": {
    scenes: [
      { target: "overview" },
      { target: "demand-side" },
      { target: "supply-side" },
      { target: "adjustment" },
      { target: "shift-vs-move" },
      { target: "boundary" },
    ],
  },
  "surplus-and-efficiency": {
    scenes: [
      { target: "overview" },
      { target: "two-surpluses" },
      { target: "total-surplus" },
      { target: "price-cap" },
      { target: "not-fairness" },
      { target: "boundary" },
    ],
  },
  "prices-as-information": {
    scenes: [
      { target: "overview" },
      { target: "dispersed" },
      { target: "sufficient" },
      { target: "three-roles" },
      { target: "central-calculation" },
      { target: "boundary" },
    ],
  },
};
