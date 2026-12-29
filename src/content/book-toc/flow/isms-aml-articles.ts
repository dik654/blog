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
  "isms-security-infra": {
    scenes: [
      { target: "overview" },
      { target: "zone-flow-policy" },
      { target: "detect-enforce-observe" },
      { target: "infra-release" },
    ],
  },
  "isms-dev-security": {
    scenes: [
      { target: "overview" },
      { target: "secure-development" },
      { target: "build-deploy-gate" },
      { target: "change-release" },
    ],
  },
  "isms-encryption": {
    scenes: [
      { target: "overview" },
      { target: "data-password-boundary" },
      { target: "key-lifecycle" },
      { target: "release-gate" },
    ],
  },
  "isms-incident-response": {
    scenes: [
      { target: "overview" },
      { target: "triage-containment" },
      { target: "evidence-recovery" },
      { target: "incident-release" },
    ],
  },
  "isms-backup-recovery": {
    scenes: [
      { target: "overview" },
      { target: "bia-rpo-rto" },
      { target: "backup-restore" },
      { target: "recovery-release" },
    ],
  },
  "isms-privacy-policy": {
    scenes: [
      { target: "overview" },
      { target: "notice-consent-boundary" },
      { target: "sharing-cookie-controls" },
      { target: "policy-release" },
    ],
  },
  "isms-privacy-lifecycle": {
    scenes: [
      { target: "overview" },
      { target: "purpose-retention-ledger" },
      { target: "deletion-derived-data" },
      { target: "lifecycle-release" },
    ],
  },
  "aml-compliance": {
    scenes: [
      { target: "overview" },
      { target: "aml-control-system" },
      { target: "cdd-monitor-str" },
      { target: "aml-release" },
    ],
  },
  "aml-rba-deep": {
    scenes: [
      { target: "overview" },
      { target: "risk-model-input" },
      { target: "proportional-controls" },
      { target: "rba-release" },
    ],
  },
  "aml-cdd-deep": {
    scenes: [
      { target: "overview" },
      { target: "identity-beneficial-owner" },
      { target: "risk-refresh-edd" },
      { target: "cdd-release" },
    ],
  },
  "aml-fds-deep": {
    scenes: [
      { target: "overview" },
      { target: "signal-case-pipeline" },
      { target: "rules-model-chain" },
      { target: "fds-release" },
    ],
  },
  "aml-str-reporting": {
    scenes: [
      { target: "overview" },
      { target: "alert-case-decision" },
      { target: "report-evidence-confidentiality" },
      { target: "str-release" },
    ],
  },
  "vasp-wallet-security": {
    scenes: [
      { target: "overview" },
      { target: "key-signing-boundary" },
      { target: "withdrawal-operations" },
      { target: "wallet-release" },
    ],
  },
  "vasp-custody-management": {
    scenes: [
      { target: "overview" },
      { target: "asset-liability-control" },
      { target: "proof-withdrawal-boundary" },
      { target: "custody-release" },
    ],
  },
  "vasp-unfair-trading": {
    scenes: [
      { target: "overview" },
      { target: "information-order-boundary" },
      { target: "manipulation-surveillance-case" },
      { target: "market-release" },
    ],
  },
};
