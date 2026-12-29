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
};
