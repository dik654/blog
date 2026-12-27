import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const stay = (role: string): ShortNode => ({ id: "stay", label: "머무는 쪽", role, x: C[0], y: R[0] });
const leave = (role: string): ShortNode => ({ id: "leave", label: "떠나는 쪽", role, x: C[1], y: R[0], tone: "warn" });
const goods: ShortNode = { id: "goods", label: "재물", role: "저항이 어렵다", x: (C[0] + C[1]) / 2, y: R[1], tone: "store" };
const taken: ShortNode = { id: "taken", label: "오늘 전부", role: "빼앗고 감", x: C[1], y: R[1], tone: "warn" };
const less: ShortNode = { id: "less", label: "덜 걷는다", role: "내년을 남김", x: C[0], y: R[1] };
const road: ShortNode = { id: "road", label: "도로·치안", role: "생산이 는다", x: C[0], y: R[2], tone: "store" };

export const PROTECTION_SHORT: ShortExplainerSpec = {
  id: "pl-sl-stay",
  tag: "보호와 약탈",
  question: "왜 다 빼앗지 않을까?",
  scenes: [
    {
      label: "닮은 형식",
      title: "둘 다 힘으로 가져간다",
      subtitle: "국가와 강도 집단",
      diagram: { nodes: [stay("힘으로 걷음"), leave("힘으로 뺏음"), goods], edges: [{ from: "stay", to: "goods" }, { from: "leave", to: "goods" }] },
      takeaway: "**머무는 쪽**과 떠나는 쪽은 시간이 다르다.",
      narration: "둘 다 힘으로 재물을 가져가고 저항하기 어렵다. 머무는 쪽과 떠나는 쪽을 가르는 한 가지 차이는 시간이다.",
      mentions: ["재물", "머무는 쪽", "떠나는 쪽"],
    },
    {
      label: "떠남",
      title: "오늘 다 가져간다",
      subtitle: "지나가는 강도",
      diagram: { nodes: [stay("힘으로 걷음"), leave("힘으로 뺏음"), taken], edges: [{ from: "leave", to: "taken" }], highlight: ["taken"] },
      takeaway: "떠난다면 **오늘 전부** 빼앗아도 그만이다.",
      narration: "지나가는 강도에게는 내년이 없으니 오늘 전부 빼앗고 떠난다.",
      mentions: ["오늘 전부"],
    },
    {
      label: "머묾",
      title: "남겨야 또 걷는다",
      subtitle: "계속 머물 작정",
      diagram: {
        nodes: [stay("힘으로 걷음"), leave("힘으로 뺏음"), taken, less, road],
        edges: [{ from: "leave", to: "taken" }, { from: "stay", to: "less" }, { from: "less", to: "road" }],
        highlight: ["road"],
      },
      takeaway: "**덜 걷는다** 해도 내년 몫은 커질 수 있다.",
      narration: "머무는 쪽은 덜 걷는다. 도로·치안까지 제공하면 생산이 늘어 내년에 걷을 것도 늘어난다. 자기 이익을 위한 선택이 공공재 공급이 된다.",
      mentions: ["덜 걷는다", "도로·치안"],
    },
    {
      label: "조건부",
      title: "시간지평이 짧아지면",
      subtitle: "국가가 좋다는 증명이 아니다",
      diagram: {
        nodes: [stay("힘으로 걷음"), leave("힘으로 뺏음"), taken, less, road],
        edges: [{ from: "leave", to: "taken" }, { from: "stay", to: "less" }, { from: "less", to: "road" }],
        marks: [{ x: 144, y: R[3] + 10, text: "머물 뜻이 줄면 다시 약탈" }],
      },
      takeaway: "같은 계산이 **약탈** 쪽으로 다시 기운다.",
      narration: "통치자의 시간지평이 짧아지면 같은 논리가 약탈 쪽으로 기운다. 두 이익이 겹치는 구간이 있다는 말이지 일치한다는 뜻은 아니다.",
      mentions: ["약탈"],
    },
  ],
};
