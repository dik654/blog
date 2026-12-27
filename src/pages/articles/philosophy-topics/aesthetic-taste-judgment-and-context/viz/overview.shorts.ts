/** 본문 대응: #overview 절 머리 흐름. 사례의 수는 설명용 가정이다. */
import type { ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

export const AE_OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "ph-ae-ov",
  tag: "갈린 평가",
  question: "표가 알려 주는 건?",
  scenes: [
    {
      label: "표",
      title: "100명이 둘로 갈린다",
      subtitle: "첫 감상 (가정)",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "좋은 공연?", 0, 0, "accent"), N("like", "호감", "60명", 0, 1, "accent"), N("dislike", "비호감", "40명", 1, 1, "base")],
        edges: [{ from: "claim", to: "like", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "like", kind: "request" }],
        highlight: ["like"],
      },
      takeaway: "**호감** 60명, **비호감** 40명이다.",
      narration: "새 음악 공연을 본 100명의 호감은 60명, 비호감은 40명이라고 하자.",
      mentions: ["호감", "비호감"],
    },
    {
      label: "모르는 것",
      title: "표는 이유를 말하지 않는다",
      subtitle: "인기와 판정",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "소수가 틀렸나", 0, 0, "accent"), N("like", "호감", "60명", 0, 2, "base"), N("dislike", "비호감", "40명", 1, 1, "base"), N("why", "이유", "표에 없음", 0, 1, "warn")],
        edges: [{ from: "claim", to: "why", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "why", kind: "request" }],
        highlight: ["why"],
      },
      takeaway: "60 대 40에는 좋고 나쁜 **이유**가 없다.",
      narration: "이 표는 인기를 보여 주지만 좋은 이유도, 소수의 판단이 틀렸는지도 알려 주지 않는다.",
      mentions: ["이유"],
    },
    {
      label: "갈린 귀",
      title: "같은 박자가 표현도 실수도 된다",
      subtitle: "특징·경험·맥락",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "실수일까", 0, 0, "accent"), N("why", "이유", "박자를 듣는다", 0, 2, "base"), N("know", "전통 아는 이", "표현으로 봄", 0, 1, "accent"), N("new", "처음 듣는 이", "실수로 봄", 1, 1, "base")],
        edges: [{ from: "claim", to: "know", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "know", kind: "request" }],
        highlight: ["know"],
      },
      takeaway: "**전통 아는 이**에게 늦춘 박자는 표현이다.",
      narration: "일부러 늦춘 박자를 전통 아는 이는 표현으로, 처음 듣는 이는 실수로 볼 수 있다. 판단은 느낌에서 출발해 이유를 끌어온다.",
      mentions: ["전통 아는 이", "처음 듣는 이", "이유"],
    },
  ],
};
