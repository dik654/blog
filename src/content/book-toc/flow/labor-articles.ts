import type { ArticleFlowEntry } from "./ai-articles.ts";

export const LABOR_ARTICLE_FLOW: Readonly<Record<string, ArticleFlowEntry>> = {
  "wage-floor-natural-experiment": {
    scenes: [
      { target: "overview" },
      { target: "black-box" },
      { target: "case" },
      { target: "picture" },
      { target: "why" },
      { target: "names" },
      { target: "two-counts" },
      { target: "many-buyers" },
      { target: "one-buyer" },
      { target: "two-predictions" },
      { target: "finite-units" },
      { target: "what-happened" },
      { target: "comparison-conditions" },
      { target: "prices-and-models" },
      { target: "measurement-and-reanalysis" },
      { target: "limits" },
      { target: "handoff" },
    ],
  },
  "measuring-the-spread": {
    scenes: [
      { target: "overview" },
      { target: "why-tables-fail" },
      { target: "cumulate-and-draw" },
      { target: "one-number" },
      { target: "what-one-number-loses" },
      { target: "where-the-spread-comes-from" },
      { target: "handoff" },
    ],
  },
};
