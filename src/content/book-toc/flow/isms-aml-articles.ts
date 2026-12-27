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
  "isms-auth-management": {
    scenes: [
      { target: "overview" },
      { target: "password-policy" },
      { target: "account-lifecycle" },
    ],
  },
  "isms-access-control": {
    scenes: [
      { target: "overview" },
      { target: "network-segmentation" },
      { target: "db-access-control" },
    ],
  },
  "sender-bound-tokens-dpop-mtls": {
    scenes: [
      { target: "overview" },
      { target: "bearer-weakness" },
      { target: "dpop-proof" },
      { target: "dpop-replay" },
      { target: "mtls" },
      { target: "choosing" },
    ],
  },
};
