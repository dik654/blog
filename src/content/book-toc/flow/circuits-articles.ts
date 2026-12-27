import type { ArticleFlowEntry } from "./ai-articles.ts";

/** circuits 분류 글의 글 머리 큰 그림 원장. 규칙은 ai-articles.ts와 같고, spec 파일은 `circuits/articles/<slug>.shorts.ts`에 둔다. */
export const CIRCUITS_ARTICLE_FLOW: Readonly<Record<string, ArticleFlowEntry>> = {
  "feedback-gain-and-stability": { scenes: [{ target: "overview" }, { target: "outside" }, { target: "case" }, { target: "picture" }, { target: "why" }, { target: "names" }, { target: "loop" }, { target: "source-gain" }, { target: "delay" }, { target: "margin" }, { target: "limits" }] },
  "frequency-shaping-and-bode": { scenes: [{ target: "overview" }, { target: "outside" }, { target: "case" }, { target: "picture" }, { target: "why" }, { target: "names" }, { target: "corner" }, { target: "db" }, { target: "plot" }, { target: "other-output" }, { target: "limits" }] },
  "lumped-circuit-and-conservation": { scenes: [{ target: "overview" }, { target: "outside" }, { target: "case" }, { target: "picture" }, { target: "why" }, { target: "small-circuit" }, { target: "solve" }, { target: "junction" }, { target: "loop" }, { target: "power" }, { target: "limits" }, { target: "handoff" }] },
  "resistance-and-power-dissipation": { scenes: [{ target: "overview" }, { target: "outside" }, { target: "case" }, { target: "picture" }, { target: "why" }, { target: "names" }, { target: "two-paths" }, { target: "heat" }, { target: "rating" }, { target: "limits" }] },
  "steady-state-and-impedance": { scenes: [{ target: "overview" }, { target: "outside" }, { target: "case" }, { target: "picture" }, { target: "why" }, { target: "wave" }, { target: "trace" }, { target: "complex" }, { target: "divider" }, { target: "limits" }, { target: "handoff" }] },
  "storage-elements-and-transients": { scenes: [{ target: "overview" }, { target: "outside" }, { target: "case" }, { target: "picture" }, { target: "why" }, { target: "capacitor" }, { target: "trace" }, { target: "rc" }, { target: "inductor" }, { target: "boundary" }, { target: "handoff" }] },
};
