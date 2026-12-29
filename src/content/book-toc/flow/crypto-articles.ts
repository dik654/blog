import type { ArticleFlowEntry } from "./ai-articles.ts";

export const CRYPTO_ARTICLE_FLOW: Readonly<Record<string, ArticleFlowEntry>> = {
  "pq-certificates-and-signature-size": {
    scenes: [
      { target: "overview" },
      { target: "count" },
      { target: "bytes" },
      { target: "why-slow" },
      { target: "options" },
      { target: "mtc" },
      { target: "elsewhere" },
      { target: "standards" },
      { target: "order" },
    ],
  },
  "pqc-migration-timelines-and-inventory": {
    scenes: [
      { target: "overview" },
      { target: "numbers" },
      { target: "inequality" },
      { target: "order" },
      { target: "layers" },
      { target: "agility" },
      { target: "immutable" },
      { target: "ask" },
    ],
  },
};
