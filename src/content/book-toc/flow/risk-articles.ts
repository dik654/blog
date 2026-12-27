import type { ArticleFlowEntry } from "./ai-articles.ts";

export const RISK_ARTICLE_FLOW: Readonly<Record<string, ArticleFlowEntry>> = {
  "risk-diversification-and-pricing": {
    scenes: [
      { target: "overview" },
      { target: "measuring-risk" },
      { target: "covariance" },
      { target: "systematic-risk" },
      { target: "capm" },
      { target: "boundary" },
    ],
  },
  "capital-requirements-and-systemic-risk": {
    scenes: [
      { target: "overview" },
      { target: "why-regulate" },
      { target: "loss-absorption" },
      { target: "rwa" },
      { target: "liquidity" },
      { target: "boundary" },
    ],
  },
  "margin-collateral-and-leverage": {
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
