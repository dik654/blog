import type { ArticleFlowEntry } from "./ai-articles.ts";

export const MARKETS_ARTICLE_FLOW: Readonly<Record<string, ArticleFlowEntry>> = {
  "bond-pricing-and-yield-curve": {
    scenes: [
      { target: "overview" },
      { target: "cashflow-to-price" },
      { target: "ytm" },
      { target: "duration" },
      { target: "yield-curve" },
      { target: "boundary" },
    ],
  },
  "equity-claims-and-valuation": {
    scenes: [
      { target: "overview" },
      { target: "residual-claim" },
      { target: "leverage" },
      { target: "ddm" },
      { target: "multiples" },
      { target: "boundary" },
    ],
  },
  "financial-products-and-claims": {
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
  "funds-etfs-and-etns": {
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
  "securitization-and-tranches": {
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
