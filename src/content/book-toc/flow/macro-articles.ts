import type { ArticleFlowEntry } from "./ai-articles.ts";

export const MACRO_ARTICLE_FLOW: Readonly<Record<string, ArticleFlowEntry>> = {
  "aggregation-and-composition": {
    scenes: [
      { target: "overview" },
      { target: "spending-is-income" },
      { target: "thrift" },
      { target: "multiplier" },
      { target: "aggregates-hide" },
      { target: "boundary" },
    ],
  },
  "why-per-head-stalls": {
    scenes: [
      { target: "overview" },
      { target: "two-ratios" },
      { target: "per-head" },
      { target: "the-check" },
      { target: "what-broke" },
      { target: "what-it-leaves" },
      { target: "handoff" },
    ],
  },
  "what-the-price-level-hides": {
    scenes: [
      { target: "overview" },
      { target: "two-sides" },
      { target: "velocity" },
      { target: "four-knobs" },
      { target: "not-a-cause" },
      { target: "what-to-ask" },
      { target: "handoff" },
    ],
  },
  "who-counts-as-unemployed": {
    scenes: [
      { target: "overview" },
      { target: "three-conditions" },
      { target: "denominator" },
      { target: "four-measures" },
      { target: "moving-the-line" },
      { target: "how-to-read" },
      { target: "handoff" },
    ],
  },
  "what-ricardo-assumed": {
    scenes: [
      { target: "overview" },
      { target: "inside-vs-outside" },
      { target: "the-assumption" },
      { target: "if-it-moves" },
      { target: "what-he-leaned-on" },
      { target: "handoff" },
    ],
  },
  "global-capital-and-policy": {
    scenes: [
      { target: "overview" },
      { target: "black-box" },
      { target: "case" },
      { target: "picture" },
      { target: "need" },
      { target: "names" },
      { target: "mechanism" },
      { target: "source" },
      { target: "comparison" },
      { target: "limits" },
    ],
  },
  "narratives-and-market-regimes": {
    scenes: [
      { target: "overview" },
      { target: "black-box" },
      { target: "case" },
      { target: "picture" },
      { target: "need" },
      { target: "names" },
      { target: "mechanism" },
      { target: "source" },
      { target: "comparison" },
      { target: "limits" },
    ],
  },
};
