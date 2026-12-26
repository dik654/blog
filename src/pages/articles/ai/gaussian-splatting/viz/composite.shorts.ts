import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #composite — 세 조각의 앞에서 뒤로 합성. α 0.5, 0.6, 0.9, 색 빨강 (1,0,0)·초록 (0,1,0)·파랑 (0,0,1)(설명용 가정).
 * 빨강: T=1, 기여 0.5. 초록: T=0.5, 기여 0.5 × 0.6 = 0.30. 파랑: T=0.5 × 0.4 = 0.2, 기여 0.2 × 0.9 = 0.18. 남은 빛 0.2 × 0.1 = 0.02.
 * 순서를 파랑·빨강·초록으로 바꾸면 (0.05, 0.03, 0.90).
 */
const RED = (tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "red", label: "빨강 α 0.5", role: "맨 앞, 빛 전부", x: C[0], y: R[0], tone });
const GREEN = (tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "green", label: "초록 α 0.6", role: "빛 0.5가 닿음", x: C[1], y: R[0], tone });
const BLUE = (tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "blue", label: "파랑 α 0.9", role: "빛 0.2가 닿음", x: C[0], y: R[1], tone });
const SUM: ShortNode = { id: "sum", label: "픽셀 색", role: "0.50, 0.30, 0.18", x: C[1], y: R[1], tone: "accent" };
const LEFT = (role: string, tone: ShortNode["tone"] = "store"): ShortNode => ({ id: "left", label: "남은 빛", role, x: C[0], y: R[2], tone });
const SWAP: ShortNode = { id: "swap", label: "순서 바꿈", role: "0.05, 0.03, 0.90", x: C[1], y: R[2], tone: "warn" };

export const GAUSSIAN_COMPOSITE_SHORT: ShortExplainerSpec = {
  id: "gaussian-composite",
  tag: "가우시안 스플래팅",
  question: "한 픽셀을 덮은 세 조각의 색은 어떻게 섞일까?",
  scenes: [
    {
      label: "맨 앞",
      title: "맨 앞 조각에는 빛이 전부 닿는다",
      subtitle: "T = 1",
      diagram: { nodes: [RED("accent"), GREEN("muted"), BLUE("muted")], highlight: ["red"] },
      takeaway: "빨강의 기여는 **1 × 0.5**다",
      narration: "한 픽셀을 가까운 순서로 빨강, 초록, 파랑 조각이 덮고 α가 0.5, 0.6, 0.9라고 가정한다. 맨 앞 빨강에는 빛이 전부 도달해 기여가 0.5다.",
      mentions: ["빨강"],
    },
    {
      label: "둘째",
      title: "앞이 막고 남은 빛 0.5만 초록에 닿는다",
      subtitle: "0.5 × 0.6 = 0.30",
      diagram: { nodes: [RED(), GREEN("accent"), BLUE("muted"), LEFT("0.5가 초록에", "accent")], edges: [{ from: "red", to: "green" }], highlight: ["green", "left"] },
      takeaway: "초록의 기여는 **0.5 × 0.6 = 0.30**이다",
      narration: "빨강이 절반을 막았으므로 초록에는 남은 빛 0.5가 닿고 기여는 0.5 × 0.6 = 0.30이다.",
      mentions: ["초록", "남은 빛"],
    },
    {
      label: "셋째",
      title: "두 조각을 지나고 남은 빛 0.2가 파랑에 닿는다",
      subtitle: "0.2 × 0.9 = 0.18",
      diagram: { nodes: [RED(), GREEN(), BLUE("accent"), LEFT("0.2가 파랑에", "accent")], edges: [{ from: "red", to: "green" }, { from: "green", to: "blue" }], highlight: ["blue", "left"] },
      takeaway: "파랑의 기여는 **0.2 × 0.9 = 0.18**이다",
      narration: "빨강과 초록을 지나고 남은 빛은 0.5 × (1 − 0.6) = 0.2이므로 파랑의 기여는 0.2 × 0.9 = 0.18이다.",
      mentions: ["파랑", "남은 빛"],
    },
    {
      label: "합",
      title: "픽셀 색은 (0.50, 0.30, 0.18)이고 남은 빛은 0.02다",
      subtitle: "넷째 조각은 최대 0.02만 기여",
      diagram: { nodes: [RED(), GREEN(), BLUE(), SUM, LEFT("0.02, 멈춰도 됨")], edges: [{ from: "red", to: "green" }, { from: "green", to: "blue" }, { from: "blue", to: "sum", label: "더함" }], highlight: ["sum", "left"] },
      takeaway: "**픽셀 색**을 더하고 남은 빛 0.02에서 멈춘다",
      narration: "세 기여를 더한 픽셀 색은 (0.50, 0.30, 0.18)이다. 남은 빛이 0.2 × 0.1 = 0.02라서 넷째 조각이 있어도 기여가 작아 이 픽셀은 여기서 멈춰도 된다.",
      mentions: ["픽셀 색", "남은 빛"],
    },
    {
      label: "순서",
      title: "순서를 바꾸면 같은 α로도 전혀 다른 색이 된다",
      subtitle: "파랑, 빨강, 초록 순서",
      diagram: { nodes: [RED(), GREEN(), BLUE(), SUM, LEFT("0.02, 멈춰도 됨"), SWAP], edges: [{ from: "left", to: "swap", dir: "none" }], highlight: ["swap"] },
      takeaway: "**순서 바꿈**이 정렬이 필요한 이유다",
      narration: "파랑, 빨강, 초록 순서로 쌓으면 같은 α로도 (0.05, 0.03, 0.90)에 가까운 전혀 다른 색이 된다. 반투명 합성은 순서에 민감해서 조각을 가까운 순서로 줄 세워야 한다.",
      mentions: ["순서 바꿈"],
    },
  ],
};
