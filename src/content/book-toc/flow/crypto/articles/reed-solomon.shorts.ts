import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { overview } from "../number-example.ts";
import { EXAMPLES } from "../reed-solomon-examples.ts";

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "two-records",
  tag: "전송 기록", question: "네 칸 중 두 칸이 비어도 원본을 찾을 수 있을까?",
  scenes: Object.values(EXAMPLES).map(overview),
};
