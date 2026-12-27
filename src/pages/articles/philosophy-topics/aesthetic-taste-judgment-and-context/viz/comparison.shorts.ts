/** 본문 대응: #comparison 절 머리 흐름. 사례의 수는 설명용 가정이다. */
import type { ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

export const AE_COMPARE_SHORT: ShortExplainerSpec = {
  id: "ph-ae-cmp",
  tag: "현대 미학",
  question: "조건으로 정해질까?",
  scenes: [
    {
      label: "성질",
      title: "미적 성질은 감각 조건과 이어진다",
      subtitle: "시블리 1959",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "이건 긴장인가", 0, 0, "accent"), N("low", "색·소리", "비미적 조건", 0, 1, "base"), N("high", "균형·긴장", "미적 성질", 1, 1, "accent")],
        edges: [{ from: "claim", to: "high", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "high", kind: "request" }],
        highlight: ["high"],
      },
      takeaway: "**균형·긴장**은 **색·소리**와 이어진다.",
      narration: "시블리는 균형·긴장 같은 미적 성질이 색·소리·구성과 연결된다고 본다. 다만 그 조건의 확인만으로 적용이 정해지지는 않는다.",
      mentions: ["균형·긴장", "색·소리"],
    },
    {
      label: "다른 갈래",
      title: "무관심에서 출발하는 물음도 있다",
      subtitle: "칸트 1790",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "무엇이 판단인가", 0, 0, "accent"), N("kant", "무관심", "칸트 1790", 0, 1, "accent"), N("ask", "쾌·주의", "사회적 실천", 1, 2, "base")],
        edges: [{ from: "claim", to: "kant", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "kant", kind: "request" }],
        highlight: ["kant"],
      },
      takeaway: "**무관심**에서 **쾌·주의** 문제로 이어 묻는다.",
      narration: "다른 논의는 칸트의 무관심에서 출발해 쾌·주의 방식이나 사회적 실천이 미적 판단을 이루는지 묻는다.",
      mentions: ["무관심", "쾌·주의"],
    },
    {
      label: "매체",
      title: "한 목록이 다 설명하지는 않는다",
      subtitle: "음악·그림·건축·음식",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "하나의 기준?", 0, 0, "accent"), N("kant", "무관심", "칸트 1790", 1, 1, "muted"), N("media", "매체별 특징", "감각·맥락", 1, 2, "base"), N("keep", "공통 개념", "함께 쓰기", 0, 1, "accent")],
        edges: [{ from: "claim", to: "keep", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "keep", kind: "request" }],
        highlight: ["keep"],
      },
      takeaway: "**공통 개념**을 써도 **매체별 특징**은 남긴다.",
      narration: "음악의 시간 구조, 그림의 화면, 건축의 사용성, 음식의 맛은 서로 다르다. 공통 개념을 쓰되 매체별 특징을 지우지 않는다.",
      mentions: ["공통 개념", "매체별 특징"],
    },
  ],
};
