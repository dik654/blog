import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { overview } from "../number-example.ts";
import { EXAMPLES } from "../fft-examples.ts";

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "four-places",
  tag: "네 위치", question: "네 계수를 네 값으로 어떻게 바꿀까?",
  scenes: Object.values(EXAMPLES).map(overview),
};
