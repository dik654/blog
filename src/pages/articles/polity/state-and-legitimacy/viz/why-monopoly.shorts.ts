import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_COL3 as T, SHORT_COL3_W as TW, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const MID = (C[0] + C[1]) / 2;
const groups: ShortNode[] = ["집단 A", "집단 B", "집단 C"].map((label, i) => ({
  id: `g${i}`, label, role: "걷는다", x: T[i], y: R[0], w: TW, tone: "warn",
}));
const people = (role: string): ShortNode => ({ id: "people", label: "같은 주민", role, x: MID, y: R[1] });
const clash: ShortNode = { id: "clash", label: "규칙 충돌", role: "따를 곳 미정", x: MID, y: R[2], tone: "warn" };
const fromGroups = groups.map((g) => ({ from: g.id, to: "people" }));
const one: ShortNode = { id: "one", label: "한 곳의 힘", role: "주권", x: MID, y: R[0], tone: "accent" };

export const WHY_MONOPOLY_SHORT: ShortExplainerSpec = {
  id: "pl-sl-monopoly",
  tag: "강제력의 독점",
  question: "강제하는 곳이 셋이면?",
  scenes: [
    {
      label: "세 번",
      title: "한 사람이 세 번 걷힌다",
      subtitle: "강제 집단 셋 (가정)",
      diagram: { nodes: [...groups, people("세 번 낸다")], edges: fromGroups, highlight: ["people"] },
      takeaway: "**같은 주민**이 세 번 걷힌다.",
      narration: "한 지역에서 집단 A, 집단 B, 집단 C가 각자 세금을 걷고 규칙을 정한다면 같은 주민이 세 번 낸다.",
      mentions: ["같은 주민", "세 번"],
    },
    {
      label: "충돌",
      title: "어느 규칙을 따를까",
      subtitle: "판정할 곳이 없다",
      diagram: { nodes: [...groups, people("세 번 낸다"), clash], edges: [...fromGroups, { from: "people", to: "clash" }], highlight: ["clash"] },
      takeaway: "**규칙 충돌**을 끝낼 곳이 없다.",
      narration: "규칙 충돌이 생겨도 어느 쪽을 따라야 할지 정해지지 않는다. 결국 힘으로 겨루게 되고 그동안 생산은 멈춘다.",
      mentions: ["규칙 충돌"],
    },
    {
      label: "한 곳",
      title: "더 올라갈 데 없는 자리",
      subtitle: "최종 판정",
      diagram: {
        nodes: [one, people("판정을 따른다"), { ...clash, label: "다툼", role: "여기서 끝", tone: "base" }],
        edges: [{ from: "one", to: "people" }, { from: "people", to: "clash" }],
        highlight: ["one"],
      },
      takeaway: "**주권**은 다툼이 멈출 자리를 만든다.",
      narration: "한 영토 안에서 강제력을 독점하고 최종 판정을 내리는 지위가 주권이다. 좋은 일이어서가 아니라 다툼이 어딘가에서 멈춰야 해서 생기는 구조다.",
      mentions: ["주권", "다툼"],
    },
    {
      label: "세 조건",
      title: "선언만으로는 모자라다",
      subtitle: "성립 여부를 보는 기준",
      diagram: {
        nodes: [one, people("판정을 따른다"), { ...clash, label: "다툼", role: "여기서 끝", tone: "base" }],
        edges: [{ from: "one", to: "people" }, { from: "people", to: "clash" }],
        marks: [
          { x: 144, y: R[3] - 6, text: "경쟁 없음 · 판정 승복" },
          { x: 144, y: R[3] + 16, text: "영토 범위가 분명함" },
        ],
      },
      takeaway: "**경쟁 없음**, 승복, 영토 범위를 함께 본다.",
      narration: "경쟁 없음, 판정 승복, 영토 범위가 함께 있어야 독점이 성립한다. 완전한 독점은 드물어 정도의 문제로 본다.",
      mentions: ["경쟁 없음", "승복", "영토 범위"],
    },
  ],
};
