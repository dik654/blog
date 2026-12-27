import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const MID = (C[0] + C[1]) / 2;
const formula: ShortNode = { id: "formula", label: "부등식", role: "폭정에도 성립", x: MID, y: R[0] };
const from = [{ from: "formula", to: "keep" }];
const keep: ShortNode = { id: "keep", label: "유지 조건", role: "설명했다", x: C[0], y: R[1], tone: "accent" };
const right: ShortNode = { id: "right", label: "옳은 체제", role: "말 안 했다", x: C[1], y: R[1], tone: "muted" };
const overlap: ShortNode = { id: "overlap", label: "겹치는 이익", role: "조건부", x: MID, y: R[2] };
const bind: ShortNode = { id: "bind", label: "미리 묶기", role: "다음 질문", x: MID, y: R[3], tone: "store" };

export const BOUNDARY_SHORT: ShortExplainerSpec = {
  id: "pl-sl-bound",
  tag: "이 글의 한계",
  question: "작동하면 옳은 걸까?",
  scenes: [
    {
      label: "구분",
      title: "폭정에서도 성립한다",
      subtitle: "부등식이 말하는 범위",
      diagram: { nodes: [formula, keep, right], edges: from },
      takeaway: "**유지 조건**은 옳고 그름을 말하지 않는다.",
      narration: "앞 절의 부등식은 폭정에서도 똑같이 성립한다. 유지 조건을 설명했을 뿐 옳은 체제라고 말하지 않았다.",
      mentions: ["부등식", "유지 조건", "옳은 체제"],
    },
    {
      label: "조건부",
      title: "좁아질 수 있는 구간",
      subtitle: "통치자와 사회의 이익",
      diagram: { nodes: [formula, keep, right, overlap], edges: [...from, { from: "keep", to: "overlap" }], highlight: ["overlap"] },
      takeaway: "**겹치는 이익**은 언제든 좁아질 수 있다.",
      narration: "통치자와 사회의 겹치는 이익은 조건부다. 시간지평이 짧아지거나 순응이 공포로만 유지되면 그 구간은 좁아진다.",
      mentions: ["겹치는 이익", "조건부"],
    },
    {
      label: "다음",
      title: "선의에 기대지 않으려면",
      subtitle: "다음 글의 질문",
      diagram: { nodes: [formula, keep, right, overlap, bind], edges: [...from, { from: "keep", to: "overlap" }, { from: "overlap", to: "bind" }], highlight: ["bind"] },
      takeaway: "힘을 **미리 묶기**가 다음 질문이다.",
      narration: "힘을 쥔 쪽의 선의나 계산에 기대지 않고, 함부로 쓰지 못하도록 미리 묶기가 가능한지가 다음 글의 주제다.",
      mentions: ["미리 묶기"],
    },
  ],
};
