import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { overview } from "../number-example.ts";
import { EXAMPLES } from "../karatsuba-examples.ts";

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "whole-product",
  tag: "정수 곱", question: "곱을 하나 줄여도 같은 답이 나올까?",
  scenes: Object.values(EXAMPLES).map(overview),
};
