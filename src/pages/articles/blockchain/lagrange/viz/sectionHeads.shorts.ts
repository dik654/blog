import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { explain } from "../../../../../content/book-toc/flow/crypto/number-example.ts";
import { EXAMPLES } from "../../../../../content/book-toc/flow/crypto/lagrange-examples.ts";

export const OVERVIEW: ShortExplainerSpec = {
  id: "table-rule-overview",
  tag: EXAMPLES["overview"].label,
  question: EXAMPLES["overview"].question,
  scenes: explain(EXAMPLES["overview"]),
};

export const BLACK_BOX: ShortExplainerSpec = {
  id: "table-rule-black-box",
  tag: EXAMPLES["black-box"].label,
  question: EXAMPLES["black-box"].question,
  scenes: explain(EXAMPLES["black-box"]),
};

export const CASE: ShortExplainerSpec = {
  id: "table-rule-case",
  tag: EXAMPLES["case"].label,
  question: EXAMPLES["case"].question,
  scenes: explain(EXAMPLES["case"]),
};

export const NEED: ShortExplainerSpec = {
  id: "table-rule-need",
  tag: EXAMPLES["need"].label,
  question: EXAMPLES["need"].question,
  scenes: explain(EXAMPLES["need"]),
};

export const NAMES: ShortExplainerSpec = {
  id: "table-rule-names",
  tag: EXAMPLES["names"].label,
  question: EXAMPLES["names"].question,
  scenes: explain(EXAMPLES["names"]),
};

export const SOURCE: ShortExplainerSpec = {
  id: "table-rule-source",
  tag: EXAMPLES["source"].label,
  question: EXAMPLES["source"].question,
  scenes: explain(EXAMPLES["source"]),
};

export const USAGE: ShortExplainerSpec = {
  id: "table-rule-usage",
  tag: EXAMPLES["usage"].label,
  question: EXAMPLES["usage"].question,
  scenes: explain(EXAMPLES["usage"]),
};

export const VANISHING: ShortExplainerSpec = {
  id: "table-rule-vanishing",
  tag: EXAMPLES["vanishing"].label,
  question: EXAMPLES["vanishing"].question,
  scenes: explain(EXAMPLES["vanishing"]),
};

export const RELEASE: ShortExplainerSpec = {
  id: "table-rule-release",
  tag: EXAMPLES["release"].label,
  question: EXAMPLES["release"].question,
  scenes: explain(EXAMPLES["release"]),
};
