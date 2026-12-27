import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

// 본문 대응: #limits 절 머리 그림. 상대적 이득과 국내 비준 범위. 4·8·2~4척·3~5척은 본문의 가상 값이다.
export const LIMITS_SHORT: ShortExplainerSpec = {
  id: "pl-an-limits",
  tag: "5. 남는 한계",
  question: "둘 다 이익이면 끝일까?",
  scenes: [
    {
      label: "두 이익",
      title: "둘 다 이익인 합의",
      subtitle: "항만 공동 사용을 붙이면 (가정)",
      diagram: {
        nodes: [
          { id: "a", x: C[0], y: R[0], label: "A국", role: "추가 이익 4", tone: "accent" },
          { id: "b", x: C[1], y: R[0], label: "B국", role: "추가 이익 8", tone: "accent" },
        ],
        marks: [{ x: 144, y: 100, text: "항만 공동 사용" }],
        highlight: ["a", "b"],
      },
      takeaway: "**A국** 4, B국 8이면 둘 다 이익이다.",
      narration: "항만 공동 사용을 붙여 A국은 4, B국은 8의 추가 이익을 얻는다고 가정한다.",
      mentions: ["A국", "4", "8"],
    },
    {
      label: "격차",
      title: "상대가 4를 더 얻는다",
      subtitle: "상대적 이득",
      diagram: {
        nodes: [
          { id: "a", x: C[0], y: R[0], label: "A국", role: "추가 이익 4", tone: "base" },
          { id: "b", x: C[1], y: R[0], label: "B국", role: "추가 이익 8", tone: "base" },
          { id: "gap", x: C[1], y: R[1], label: "격차 4", role: "해군력이 될까", tone: "accent" },
        ],
        edges: [{ from: "b", to: "gap" }],
        pulses: [{ from: "b", to: "gap", kind: "request" }],
        highlight: ["gap"],
      },
      takeaway: "**격차**가 힘이 된다고 보면 망설일 수 있다.",
      narration: "B국이 더 얻는 4가 미래의 해군력이 된다고 믿으면 A국은 합의를 망설인다. 동맹이거나 힘으로 바뀌기 어려우면 격차의 무게는 줄 수 있다.",
      mentions: ["격차", "해군력"],
    },
    {
      label: "A국 국내",
      title: "의회가 받는 범위",
      subtitle: "순찰선 상한 (가정)",
      diagram: {
        nodes: [
          { id: "a", x: C[0], y: R[0], label: "A국", role: "추가 이익 4", tone: "base" },
          { id: "b", x: C[1], y: R[0], label: "B국", role: "추가 이익 8", tone: "base" },
          { id: "gap", x: C[1], y: R[1], label: "격차 4", role: "해군력이 될까", tone: "base" },
          { id: "pa", x: C[0], y: R[2], label: "A국 의회", role: "2~4척", tone: "accent" },
        ],
        edges: [{ from: "b", to: "gap" }],
        highlight: ["pa"],
      },
      takeaway: "**A국 의회**는 2~4척만 받아들인다.",
      narration: "합의는 국내 비준도 통과해야 한다. A국 의회는 순찰선 상한 2~4척만 받아들인다.",
      mentions: ["A국 의회", "2~4척"],
    },
    {
      label: "B국 국내",
      title: "연립정부가 받는 범위",
      subtitle: "두 수준 게임",
      diagram: {
        nodes: [
          { id: "a", x: C[0], y: R[0], label: "A국", role: "추가 이익 4", tone: "base" },
          { id: "b", x: C[1], y: R[0], label: "B국", role: "추가 이익 8", tone: "base" },
          { id: "gap", x: C[1], y: R[1], label: "격차 4", role: "해군력이 될까", tone: "base" },
          { id: "pa", x: C[0], y: R[2], label: "A국 의회", role: "2~4척", tone: "base" },
          { id: "pb", x: C[1], y: R[2], label: "B국 연립정부", role: "3~5척", tone: "accent" },
        ],
        edges: [{ from: "b", to: "gap" }, { from: "pa", to: "pb" }],
        pulses: [{ from: "pa", to: "pb", kind: "request" }],
        highlight: ["pb"],
      },
      takeaway: "**B국 연립정부**의 범위는 3~5척이다.",
      narration: "B국 연립정부는 3~5척만 받아들인다. 협상 대표는 바깥 협상과 안의 비준을 함께 치른다.",
      mentions: ["B국 연립정부", "3~5척"],
    },
    {
      label: "겹침",
      title: "겹치는 곳에서만 합의한다",
      subtitle: "겹침이 없으면 불가능",
      diagram: {
        nodes: [
          { id: "a", x: C[0], y: R[0], label: "A국", role: "추가 이익 4", tone: "base" },
          { id: "b", x: C[1], y: R[0], label: "B국", role: "추가 이익 8", tone: "base" },
          { id: "gap", x: C[1], y: R[1], label: "격차 4", role: "해군력이 될까", tone: "base" },
          { id: "pa", x: C[0], y: R[2], label: "A국 의회", role: "2~4척", tone: "base" },
          { id: "pb", x: C[1], y: R[2], label: "B국 연립정부", role: "3~5척", tone: "base" },
          { id: "ok", x: C[1], y: R[3], label: "합의 가능", role: "3~4척", tone: "accent" },
        ],
        edges: [{ from: "b", to: "gap" }, { from: "pa", to: "pb" }, { from: "pb", to: "ok" }],
        pulses: [{ from: "pb", to: "ok", kind: "request" }],
        highlight: ["ok"],
      },
      takeaway: "**합의 가능** 범위는 겹치는 3~4척이다.",
      narration: "두 범위가 겹치는 3~4척만 합의 가능하다. A국이 2척만, B국이 5척만 받는다면 합의할 수 없다.",
      mentions: ["합의 가능", "3~4척"],
    },
  ],
};
