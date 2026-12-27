/** 본문 대응: #source 절 머리 흐름. 사례의 수는 설명용 가정이다. */
import type { ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

export const AE_SOURCE_SHORT: ShortExplainerSpec = {
  id: "ph-ae-src",
  tag: "흄의 기준",
  question: "누가 잘 판단하나?",
  scenes: [
    {
      label: "다양성",
      title: "감정은 사람마다 다르다",
      subtitle: "흄의 출발점",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "느낌은 제각각", 0, 0, "accent"), N("many", "감정", "서로 다름", 0, 1, "accent")],
        edges: [{ from: "claim", to: "many", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "many", kind: "request" }],
        highlight: ["many"],
      },
      takeaway: "흄은 **감정**의 다양성을 인정한다.",
      narration: "흄은 감정이 사람마다 다르다는 것을 인정한다.",
      mentions: ["감정"],
    },
    {
      label: "조건",
      title: "좋은 판단자에게 필요한 것",
      subtitle: "다수결이 아닌 기준",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "누구를 믿나", 0, 0, "accent"), N("many", "감정", "서로 다름", 0, 1, "base"), N("cond", "판단자 조건", "감각·연습", 1, 1, "accent"), N("joint", "공동 판단", "기준의 자리", 1, 2, "store")],
        edges: [{ from: "claim", to: "cond", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "cond", kind: "request" }],
        highlight: ["cond"],
      },
      takeaway: "**판단자 조건**을 갖춘 이들의 **공동 판단**이다.",
      narration: "판단자 조건은 섬세한 감각, 연습, 비교, 편견에서 벗어남, 건전한 이해다. 흄은 그런 감상자의 공동 판단에서 기준을 찾으려 했다.",
      mentions: ["판단자 조건", "공동 판단"],
    },
    {
      label: "점검",
      title: "명단 대신 과정을 검사한다",
      subtitle: "배제의 반복",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "누가 빠졌나", 0, 0, "accent"), N("cond", "판단자 조건", "감각·연습", 1, 1, "base"), N("ex", "배제", "접근 불평등", 0, 2, "warn"), N("proc", "과정 점검", "질문으로 씀", 0, 1, "accent")],
        edges: [{ from: "claim", to: "proc", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "proc", kind: "request" }],
        highlight: ["proc"],
      },
      takeaway: "흄의 조건은 **과정 점검**의 질문으로 쓴다.",
      narration: "교육과 접근이 불평등하면 전문가 합의가 배제를 되풀이할 수 있다. 판단자 조건은 과정 점검에 쓰는 편이 낫다.",
      mentions: ["배제", "과정 점검", "판단자 조건"],
    },
  ],
};
