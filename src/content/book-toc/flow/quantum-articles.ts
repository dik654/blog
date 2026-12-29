import type { ArticleFlowEntry } from "./ai-articles.ts";

export const QUANTUM_ARTICLE_FLOW: Readonly<Record<string, ArticleFlowEntry>> = {
  "qubit-amplitude-phase-measurement": {
    scenes: [
      { target: "overview" },
      { target: "black-box" },
      { target: "case" },
      { target: "phase" },
      { target: "global" },
      { target: "bloch" },
      { target: "basis" },
      { target: "collapse" },
      { target: "mistakes" },
    ],
  },
  "entanglement-no-cloning-teleportation": {
    scenes: [
      { target: "overview" },
      { target: "black-box" },
      { target: "table" },
      { target: "product" },
      { target: "bell" },
      { target: "measure" },
      { target: "nosignal" },
      { target: "clone" },
      { target: "teleport" },
      { target: "limits" },
    ],
  },
};
