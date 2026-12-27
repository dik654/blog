/** 본문 대응: #need 절 머리 흐름. 사례의 수는 설명용 가정이다. */
import type { ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

export const AE_NEED_SHORT: ShortExplainerSpec = {
  id: "ph-ae-need",
  tag: "결정의 자리",
  question: "취향이면 끝일까?",
  scenes: [
    {
      label: "결정",
      title: "고르고 지원하는 일은 피할 수 없다",
      subtitle: "편집·기획·보존·교육",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "무엇을 고를까", 0, 0, "accent"), N("pick", "선택·자원", "결정해야 함", 0, 1, "accent")],
        edges: [{ from: "claim", to: "pick", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "pick", kind: "request" }],
        highlight: ["pick"],
      },
      takeaway: "**선택·자원**의 이유를 물을 수 있어야 한다.",
      narration: "편집·공연 기획·보존·교육은 선택·자원 문제를 결정해야 한다.",
      mentions: ["선택·자원"],
    },
    {
      label: "두 지름길",
      title: "한 가지 기준에 맡기면 놓친다",
      subtitle: "기분·다수결·전문가",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "누구 말대로?", 0, 0, "accent"), N("pick", "선택·자원", "결정해야 함", 0, 2, "base"), N("vote", "다수결만", "낯선 것 소멸", 0, 1, "warn"), N("exp", "전문가 절대", "배제를 놓침", 1, 2, "warn")],
        edges: [{ from: "claim", to: "vote", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "vote", kind: "request" }],
        highlight: ["vote"],
      },
      takeaway: "**다수결만**도 **전문가 절대**도 놓치는 게 있다.",
      narration: "기분에만 맡기면 이유를 공개하기 어렵다. 다수결만 따르면 낯선 작품이 사라질 수 있고, 전문가 절대는 누가 배제됐는지 놓친다.",
      mentions: ["다수결만", "전문가 절대"],
    },
    {
      label: "절차",
      title: "절차에 사람과 권력까지 넣는다",
      subtitle: "이유를 주고받기",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "무엇을 따질까", 0, 0, "accent"), N("pick", "선택·자원", "결정해야 함", 0, 2, "base"), N("work", "작품 특징", "확인할 것", 1, 1, "base"), N("who", "판단자", "경험·권력", 0, 1, "accent")],
        edges: [{ from: "claim", to: "who", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "who", kind: "request" }],
        highlight: ["who"],
      },
      takeaway: "**작품 특징**만 아니라 **판단자**도 따진다.",
      narration: "절차에는 작품 특징뿐 아니라 판단자의 경험과 비교 범위, 이해관계, 역사적 권력이 들어간다.",
      mentions: ["작품 특징", "판단자"],
    },
  ],
};
