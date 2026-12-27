import type { ArticleFlowEntry } from "./ai-articles.ts";

export const ISMS_AML_ARTICLE_FLOW: Readonly<Record<string, ArticleFlowEntry>> = {
  "isms-overview": {
    scenes: [
      { target: "overview" },
      { target: "asset-risk" },
      { target: "protection-measures" },
      { target: "audit-remediation" },
    ],
  },
  "isms-audit-checklist": {
    scenes: [
      { target: "overview" },
      { target: "scope-population-sample" },
      { target: "trace-findings-remediation" },
      { target: "audit-release" },
    ],
  },
  "isms-practical-guide": {
    scenes: [
      { target: "overview" },
      { target: "crypto-auth" },
      { target: "access-db" },
      { target: "webapp-security" },
      { target: "wallet-ops" },
      { target: "audit-evidence" },
    ],
  },
};
