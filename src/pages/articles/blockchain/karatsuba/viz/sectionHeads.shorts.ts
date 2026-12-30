import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { explain } from "../../../../../content/book-toc/flow/crypto/number-example.ts";
import { EXAMPLES } from "../../../../../content/book-toc/flow/crypto/karatsuba-examples.ts";

export const OVERVIEW: ShortExplainerSpec = {
  id: "whole-product-overview",
  tag: EXAMPLES["overview"].label,
  question: EXAMPLES["overview"].question,
  scenes: explain(EXAMPLES["overview"]),
};

export const BLACK_BOX: ShortExplainerSpec = {
  id: "whole-product-black-box",
  tag: EXAMPLES["black-box"].label,
  question: EXAMPLES["black-box"].question,
  scenes: explain(EXAMPLES["black-box"]),
};

export const CASE: ShortExplainerSpec = {
  id: "whole-product-case",
  tag: EXAMPLES["case"].label,
  question: EXAMPLES["case"].question,
  scenes: explain(EXAMPLES["case"]),
};

export const NEED: ShortExplainerSpec = {
  id: "whole-product-need",
  tag: EXAMPLES["need"].label,
  question: EXAMPLES["need"].question,
  scenes: explain(EXAMPLES["need"]),
};

export const NAMES: ShortExplainerSpec = {
  id: "whole-product-names",
  tag: EXAMPLES["names"].label,
  question: EXAMPLES["names"].question,
  scenes: explain(EXAMPLES["names"]),
};

export const NAIVE_MUL: ShortExplainerSpec = {
  id: "whole-product-naive-mul",
  tag: EXAMPLES["naive-mul"].label,
  question: EXAMPLES["naive-mul"].question,
  scenes: explain(EXAMPLES["naive-mul"]),
};

export const KARATSUBA_TRICK: ShortExplainerSpec = {
  id: "whole-product-karatsuba-trick",
  tag: EXAMPLES["karatsuba-trick"].label,
  question: EXAMPLES["karatsuba-trick"].question,
  scenes: explain(EXAMPLES["karatsuba-trick"]),
};

export const SOURCE: ShortExplainerSpec = {
  id: "whole-product-source",
  tag: EXAMPLES["source"].label,
  question: EXAMPLES["source"].question,
  scenes: explain(EXAMPLES["source"]),
};

export const BOUNDARIES: ShortExplainerSpec = {
  id: "whole-product-boundaries",
  tag: EXAMPLES["boundaries"].label,
  question: EXAMPLES["boundaries"].question,
  scenes: explain(EXAMPLES["boundaries"]),
};

export const RELEASE: ShortExplainerSpec = {
  id: "whole-product-release",
  tag: EXAMPLES["release"].label,
  question: EXAMPLES["release"].question,
  scenes: explain(EXAMPLES["release"]),
};
