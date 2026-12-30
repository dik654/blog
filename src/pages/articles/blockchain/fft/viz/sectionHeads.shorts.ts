import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { explain } from "../../../../../content/book-toc/flow/crypto/number-example.ts";
import { EXAMPLES } from "../../../../../content/book-toc/flow/crypto/fft-examples.ts";

export const OVERVIEW: ShortExplainerSpec = {
  id: "four-places-overview",
  tag: EXAMPLES["overview"].label,
  question: EXAMPLES["overview"].question,
  scenes: explain(EXAMPLES["overview"]),
};

export const BLACK_BOX: ShortExplainerSpec = {
  id: "four-places-black-box",
  tag: EXAMPLES["black-box"].label,
  question: EXAMPLES["black-box"].question,
  scenes: explain(EXAMPLES["black-box"]),
};

export const CASE: ShortExplainerSpec = {
  id: "four-places-case",
  tag: EXAMPLES["case"].label,
  question: EXAMPLES["case"].question,
  scenes: explain(EXAMPLES["case"]),
};

export const NEED: ShortExplainerSpec = {
  id: "four-places-need",
  tag: EXAMPLES["need"].label,
  question: EXAMPLES["need"].question,
  scenes: explain(EXAMPLES["need"]),
};

export const NAMES: ShortExplainerSpec = {
  id: "four-places-names",
  tag: EXAMPLES["names"].label,
  question: EXAMPLES["names"].question,
  scenes: explain(EXAMPLES["names"]),
};

export const DFT: ShortExplainerSpec = {
  id: "four-places-dft",
  tag: EXAMPLES["dft"].label,
  question: EXAMPLES["dft"].question,
  scenes: explain(EXAMPLES["dft"]),
};

export const BUTTERFLY: ShortExplainerSpec = {
  id: "four-places-butterfly",
  tag: EXAMPLES["butterfly"].label,
  question: EXAMPLES["butterfly"].question,
  scenes: explain(EXAMPLES["butterfly"]),
};

export const SOURCE: ShortExplainerSpec = {
  id: "four-places-source",
  tag: EXAMPLES["source"].label,
  question: EXAMPLES["source"].question,
  scenes: explain(EXAMPLES["source"]),
};

export const INTT: ShortExplainerSpec = {
  id: "four-places-intt",
  tag: EXAMPLES["intt"].label,
  question: EXAMPLES["intt"].question,
  scenes: explain(EXAMPLES["intt"]),
};

export const RELEASE: ShortExplainerSpec = {
  id: "four-places-release",
  tag: EXAMPLES["release"].label,
  question: EXAMPLES["release"].question,
  scenes: explain(EXAMPLES["release"]),
};
