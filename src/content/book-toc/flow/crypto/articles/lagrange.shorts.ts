import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { overview } from "../number-example.ts";
import { EXAMPLES } from "../lagrange-examples.ts";

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "table-rule",
  tag: "세 점", question: "세 줄만 남은 표에서 원래 식을 어떻게 찾을까?",
  scenes: Object.values(EXAMPLES).map(overview),
};
