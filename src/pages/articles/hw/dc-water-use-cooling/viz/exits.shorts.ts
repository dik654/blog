import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

/** 본문 대응: black-box. 냉각탑에서 물이 빠지는 세 길과 농축 배수. */
export const EXITS_HEAD_SHORT: ShortExplainerSpec = {
  id: "dcw-exits",
  tag: "물 사용량",
  question: "물은 어디로 빠질까?",
  scenes: [
    {
      label: "증발",
      title: "증발이 열을 가져간다",
      subtitle: "줄일 수 없는 몫",
      diagram: {
        nodes: [N("make", "보충수", "새로 넣음", C[0], R[0]), N("tower", "냉각탑", "바람을 붐", C[1], R[0], "accent"), N("evap", "증발", "순수한 물만", C[1], R[1], "accent")],
        edges: [{ from: "make", to: "tower" }, { from: "tower", to: "evap" }],
        pulses: [{ from: "tower", to: "evap", kind: "payload" }],
        highlight: ["evap"],
      },
      takeaway: "**증발**은 열을 버리는 일 그 자체다",
      narration: "냉각탑은 데워진 물에 바람을 불어 일부를 증발시키고, 그만큼 보충수를 새로 넣는다.",
      mentions: ["냉각탑", "증발", "보충수"],
    },
    {
      label: "비산",
      title: "물방울도 바람에 실려 날아간다",
      subtitle: "이 글의 계산에서는 뺀다",
      diagram: {
        nodes: [N("make", "보충수", "새로 넣음", C[0], R[0]), N("tower", "냉각탑", "바람을 붐", C[1], R[0]), N("evap", "증발", "순수한 물만", C[1], R[1]), N("drift", "비산", "작게 보고 뺌", C[0], R[1], "muted")],
        edges: [{ from: "make", to: "tower" }, { from: "tower", to: "evap" }, { from: "tower", to: "drift" }],
        pulses: [{ from: "tower", to: "drift", kind: "payload" }],
        highlight: ["drift"],
      },
      takeaway: "**비산**은 작다고 보고 뺀다",
      narration: "바람에 실려 날아가는 물방울이 비산이다. 냉각탑에서 빠지는 물의 한 길이지만 이 글의 계산에서는 작다고 보고 뺀다.",
      mentions: ["비산", "냉각탑"],
    },
    {
      label: "블로다운",
      title: "진해진 물은 일부러 버린다",
      subtitle: "광물은 탑 안에 남는다",
      diagram: {
        nodes: [N("make", "보충수", "새로 넣음", C[0], R[0]), N("tower", "냉각탑", "광물 농축", C[1], R[0], "warn"), N("evap", "증발", "순수한 물만", C[1], R[1], "muted"), N("blow", "블로다운", "진한 물 버림", C[0], R[1], "accent")],
        edges: [{ from: "make", to: "tower" }, { from: "tower", to: "evap" }, { from: "tower", to: "blow" }],
        pulses: [{ from: "tower", to: "blow", kind: "payload" }],
        highlight: ["blow"],
      },
      takeaway: "**블로다운**이 설계로 조절하는 몫이다",
      narration: "증발하면 광물이 남아 냉각탑의 물이 진해지고 스케일과 부식이 생긴다. 그래서 일부를 버리는데, 이것이 블로다운이다.",
      mentions: ["블로다운", "냉각탑"],
    },
    {
      label: "농축 배수",
      title: "얼마나 진해질 때까지 쓸지가 농축 배수다",
      subtitle: "많은 설비 2~4, 6 이상도 가능",
      diagram: {
        nodes: [N("make", "새 물 농도", "1배", C[0], R[0]), N("tower", "버리는 농도", "4배", C[1], R[0], "warn"), N("c", "농축 배수", "4 = 4 ÷ 1", C[1], R[1], "accent"), N("blow", "블로다운", "진한 물 버림", C[0], R[1], "muted")],
        edges: [{ from: "make", to: "tower" }, { from: "tower", to: "c" }],
        pulses: [{ from: "tower", to: "c", kind: "payload" }],
        highlight: ["c"],
      },
      takeaway: "**농축 배수**는 버리는 물과 새 물의 농도 비다",
      narration: "버려지는 물의 고형물 농도를 새 물 농도로 나눈 값이 농축 배수다. 4라면 새 물보다 네 배 진해질 때까지 쓰고 버린다.",
      mentions: ["농축 배수", "새 물 농도"],
    },
  ],
};
