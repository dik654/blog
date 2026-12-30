import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { explain } from "../../../../../content/book-toc/flow/crypto/number-example.ts";
import { EXAMPLES } from "../../../../../content/book-toc/flow/crypto/reed-solomon-examples.ts";

export const OVERVIEW: ShortExplainerSpec = {
  id: "two-records-overview",
  tag: EXAMPLES["overview"].label,
  question: EXAMPLES["overview"].question,
  scenes: explain(EXAMPLES["overview"]),
};

export const BLACK_BOX: ShortExplainerSpec = {
  id: "two-records-black-box",
  tag: EXAMPLES["black-box"].label,
  question: EXAMPLES["black-box"].question,
  scenes: explain(EXAMPLES["black-box"]),
};

export const NEED: ShortExplainerSpec = {
  id: "two-records-need",
  tag: EXAMPLES["need"].label,
  question: EXAMPLES["need"].question,
  scenes: explain(EXAMPLES["need"]),
};

export const NAMES: ShortExplainerSpec = {
  id: "two-records-names",
  tag: EXAMPLES["names"].label,
  question: EXAMPLES["names"].question,
  scenes: explain(EXAMPLES["names"]),
};

export const ENCODING: ShortExplainerSpec = {
  id: "two-records-encoding",
  tag: EXAMPLES["encoding"].label,
  question: EXAMPLES["encoding"].question,
  scenes: explain(EXAMPLES["encoding"]),
};

export const TRACE: ShortExplainerSpec = {
  id: "two-records-trace",
  tag: EXAMPLES["trace"].label,
  question: EXAMPLES["trace"].question,
  scenes: explain(EXAMPLES["trace"]),
};

export const SOURCE: ShortExplainerSpec = {
  id: "two-records-source",
  tag: EXAMPLES["source"].label,
  question: EXAMPLES["source"].question,
  scenes: explain(EXAMPLES["source"]),
};

export const BERLEKAMP_WELCH: ShortExplainerSpec = {
  id: "two-records-berlekamp-welch",
  tag: EXAMPLES["berlekamp-welch"].label,
  question: EXAMPLES["berlekamp-welch"].question,
  scenes: explain(EXAMPLES["berlekamp-welch"]),
};

export const PROFILE: ShortExplainerSpec = {
  id: "two-records-profile",
  tag: EXAMPLES["profile"].label,
  question: EXAMPLES["profile"].question,
  scenes: explain(EXAMPLES["profile"]),
};

export const ZK_CONNECTION: ShortExplainerSpec = {
  id: "two-records-zk-connection",
  tag: EXAMPLES["zk-connection"].label,
  question: EXAMPLES["zk-connection"].question,
  scenes: explain(EXAMPLES["zk-connection"]),
};

export const REED_SOLOMON_RELEASE_GATE: ShortExplainerSpec = {
  id: "two-records-reed-solomon-release-gate",
  tag: EXAMPLES["reed-solomon-release-gate"].label,
  question: EXAMPLES["reed-solomon-release-gate"].question,
  scenes: explain(EXAMPLES["reed-solomon-release-gate"]),
};
