import type { ArticleFlowEntry } from "./ai-articles.ts";

/** devices 분류 글의 글 머리 큰 그림 원장. 규칙은 ai-articles.ts와 같고, spec 파일은 `devices/articles/<slug>.shorts.ts`에 둔다. */
export const DEVICES_ARTICLE_FLOW: Readonly<Record<string, ArticleFlowEntry>> = {
  "mos-capacitor-and-inversion": { scenes: [{ target: "overview" }, { target: "outside" }, { target: "case" }, { target: "picture" }, { target: "why" }, { target: "stack" }, { target: "states" }, { target: "numbers" }, { target: "source-supply" }, { target: "limits" }, { target: "handoff" }] },
  "mosfet-regions-and-transfer": { scenes: [{ target: "overview" }, { target: "outside" }, { target: "case" }, { target: "picture" }, { target: "why" }, { target: "terminals" }, { target: "channel" }, { target: "states" }, { target: "current" }, { target: "source-limit" }, { target: "limits" }, { target: "handoff" }] },
  "pn-junction-and-rectification": { scenes: [{ target: "overview" }, { target: "outside" }, { target: "case" }, { target: "picture" }, { target: "why" }, { target: "diffusion" }, { target: "bias" }, { target: "calculation" }, { target: "ratio" }, { target: "limits" }, { target: "handoff" }] },
  "switching-energy-and-leakage": { scenes: [{ target: "overview" }, { target: "outside" }, { target: "case" }, { target: "picture" }, { target: "why" }, { target: "two-paths" }, { target: "energy-ledger" }, { target: "source-integral" }, { target: "activity" }, { target: "limits" }, { target: "handoff" }] },
};
