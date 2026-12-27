/** 본문 대응: #overview 절 머리 흐름. 점수와 문항 수는 설명용 가정이다. */
import type { ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

export const MU_OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "ph-mu-ov",
  tag: "대화와 이해",
  question: "누가 무엇을 알까?",
  scenes: [
    {
      label: "점수",
      title: "밖에서는 90점이 보인다",
      subtitle: "채점자의 자리",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "90점=이해?", 0, 0, "accent"), N("score", "중국어 90점", "밖의 채점자", 1, 0, "accent"), N("q", "중국어 질문", "100문항", 0, 1, "muted")],
        edges: [{ from: "claim", to: "score", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "score", kind: "request" }],
        highlight: ["score"],
      },
      takeaway: "채점자에게는 **중국어 90점**이 보인다.",
      narration: "중국어 질문 100개 가운데 90개에 알맞은 답이 나온다. 채점자가 보는 것은 중국어 90점이다.",
      mentions: ["중국어 90점"],
    },
    {
      label: "방 안",
      title: "안의 사람은 뜻을 모른다",
      subtitle: "규칙표를 따르는 자리",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "누가 이해하나", 0, 0, "accent"), N("score", "중국어 90점", "밖의 채점자", 1, 0, "base"), N("q", "중국어 질문", "100문항", 0, 1, "muted"), N("in", "방 안 사람", "뜻을 모른다", 1, 1, "warn")],
        edges: [{ from: "claim", to: "in", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "in", kind: "request" }],
        highlight: ["in"],
      },
      takeaway: "점수를 낸 **방 안 사람**은 뜻을 모른다.",
      narration: "방 안 사람은 거대한 규칙표를 따를 뿐 글자의 뜻을 모른다고 말한다.",
      mentions: ["방 안 사람"],
    },
    {
      label: "갈라 묻기",
      title: "한 질문을 여러 주장으로 나눈다",
      subtitle: "능력에서 경험까지",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "증거가 닿는 곳", 0, 0, "accent"), N("score", "중국어 90점", "행동 능력", 1, 0, "store"), N("in", "방 안 사람", "기호 처리", 1, 1, "base"), N("rest", "남는 주장", "학습·세계·경험", 0, 1, "accent")],
        edges: [{ from: "claim", to: "rest", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "rest", kind: "request" }],
        highlight: ["rest"],
      },
      takeaway: "행동 능력 밖의 **남는 주장**은 따로 묻는다.",
      narration: "행동 능력과 기호 처리 말고도 학습, 세계와의 연결, 주관적 경험이 남는 주장이다. 증거마다 뒷받침하는 주장이 다르다.",
      mentions: ["남는 주장"],
    },
  ],
};
