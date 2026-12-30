import type { ArticleFlowEntry } from "./ai-articles.ts";

export const TEE_ARTICLE_FLOW: Readonly<Record<string, ArticleFlowEntry>> = {
  "hw-security": {
    scenes: [
      { target: "overview" },
      { target: "threat-properties" },
      { target: "roots-resilience" },
      { target: "memory-boot-attestation" },
      { target: "release-gate" },
    ],
  },
  "tee-tcb": {
    scenes: [
      { target: "overview" },
      { target: "tcb-closure" },
      { target: "secure-measured-boot" },
      { target: "pcr-log-appraisal" },
      { target: "release-gate" },
    ],
  },
  "tee-memory": {
    scenes: [
      { target: "overview" },
      { target: "private-shared" },
      { target: "encryption-integrity" },
      { target: "platform-boundaries" },
      { target: "release-gate" },
    ],
  },
  "tee-attestation": {
    scenes: [
      { target: "overview" },
      { target: "roles-artifacts" },
      { target: "freshness-binding" },
      { target: "vendor-appraisal" },
      { target: "release-gate" },
    ],
  },
  "tee-sealing": {
    scenes: [
      { target: "overview" },
      { target: "identity-policy" },
      { target: "blob-migration" },
      { target: "release-gate" },
    ],
  },
  "intel-sgx": {
    scenes: [
      { target: "overview" },
      { target: "architecture" },
      { target: "memory-lifecycle" },
      { target: "measurement-attestation" },
      { target: "release-gate" },
    ],
  },
  "intel-tdx": {
    scenes: [
      { target: "overview" },
      { target: "architecture" },
      { target: "memory-lifecycle" },
      { target: "measurement-attestation" },
      { target: "release-gate" },
    ],
  },
  "amd-sev": {
    scenes: [
      { target: "overview" },
      { target: "architecture" },
      { target: "memory-lifecycle" },
      { target: "measurement-attestation" },
      { target: "release-gate" },
    ],
  },
  "op-tee": {
    scenes: [
      { target: "overview" },
      { target: "execution-boundary" },
      { target: "identity-key" },
      { target: "release-gate" },
    ],
  },
  "arm-cca": {
    scenes: [
      { target: "overview" },
      { target: "architecture" },
      { target: "memory-lifecycle" },
      { target: "measurement-attestation" },
      { target: "release-gate" },
    ],
  },
  "keylime": {
    scenes: [
      { target: "overview" },
      { target: "quote-policy" },
      { target: "ima-measured-boot" },
      { target: "release-gate" },
    ],
  },
  "oasis": {
    scenes: [
      { target: "overview" },
      { target: "execution-boundary" },
      { target: "identity-key" },
      { target: "release-gate" },
    ],
  },
  "phala": {
    scenes: [
      { target: "overview" },
      { target: "execution-boundary" },
      { target: "identity-key" },
      { target: "release-gate" },
    ],
  },
  "dstack": {
    scenes: [
      { target: "overview" },
      { target: "execution-boundary" },
      { target: "identity-key" },
      { target: "release-gate" },
    ],
  },
};
