import type { ArticleFlowEntry } from "./ai-articles.ts";

export const SAAS_ARTICLE_FLOW: Readonly<Record<string, ArticleFlowEntry>> = {
  "edge-request-defense-pipeline": {
    scenes: [
      { target: "overview" },
      { target: "packet-layer" },
      { target: "request-layer" },
      { target: "client-signals" },
      { target: "origin-protection" },
      { target: "tradeoff-gate" },
    ],
  },
  "anycast-delivery-continuity": {
    scenes: [
      { target: "overview" },
      { target: "anycast-routing" },
      { target: "site-balancing" },
      { target: "health-and-drain" },
      { target: "correlated-change" },
      { target: "continuity-gate" },
    ],
  },
  "private-access-inbound-closure": {
    scenes: [
      { target: "overview" },
      { target: "reach-scope" },
      { target: "outbound-connector" },
      { target: "private-endpoint" },
      { target: "per-request-decision" },
      { target: "access-gate" },
    ],
  },
};
