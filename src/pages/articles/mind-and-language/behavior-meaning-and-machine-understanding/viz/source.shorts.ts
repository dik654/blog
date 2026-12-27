/** 본문 대응: #source 절 머리 흐름. 점수와 문항 수는 설명용 가정이다. */
import type { ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

export const MU_SOURCE_SHORT: ShortExplainerSpec = {
  id: "ph-mu-src",
  tag: "1950년 논문",
  question: "생각을 어떻게 시험하나?",
  scenes: [
    {
      label: "물음",
      title: "정의부터 따지면 흔들린다",
      subtitle: "출발한 물음",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "기계가 생각해?", 0, 0, "accent"), N("ask", "넓은 물음", "말뜻부터 다툼", 1, 0, "warn"), N("paper", "튜링 논문", "1950년", 0, 1, "muted")],
        edges: [{ from: "claim", to: "ask", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "ask", kind: "request" }],
        highlight: ["ask"],
      },
      takeaway: "**넓은 물음**은 곧장 정의하기 어렵다.",
      narration: "튜링은 기계가 생각할 수 있는가라는 넓은 물음을 곧장 정의하려 들지 않는다.",
      mentions: ["넓은 물음"],
    },
    {
      label: "게임",
      title: "문자 대화로 바꾼다",
      subtitle: "몸과 목소리를 가린다",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "구별할 수 있나", 0, 0, "accent"), N("ask", "넓은 물음", "바꿔 묻기", 1, 0, "base"), N("game", "모방 게임", "문자 대화", 0, 1, "accent"), N("judge", "판정자", "사람·기계 구별", 1, 1, "accent")],
        edges: [{ from: "claim", to: "game", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "game", kind: "request" }],
        highlight: ["game"],
      },
      takeaway: "**모방 게임**에서 **판정자**가 둘을 구별한다.",
      narration: "튜링은 문자 대화에서 판정자가 사람과 기계를 구별하는 모방 게임을 제안한다. 몸과 목소리를 가리고 지적 행동을 견준다.",
      mentions: ["모방 게임", "판정자"],
    },
    {
      label: "범위",
      title: "통과가 뜻하는 곳까지만",
      subtitle: "과제의 테두리",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "통과=의식?", 0, 0, "accent"), N("ask", "넓은 물음", "바꿔 묻기", 1, 0, "base"), N("game", "모방 게임", "문자 대화", 0, 1, "base"), N("judge", "판정자", "사람·기계 구별", 1, 1, "base"), N("limit", "재는 범위", "의식 증명 아님", 0, 2, "warn")],
        edges: [{ from: "judge", to: "limit", dashed: true, dir: "none" }],
        pulses: [{ from: "judge", to: "limit", kind: "request" }],
        highlight: ["limit"],
      },
      takeaway: "게임의 **재는 범위**를 넘어 넓히지 않는다.",
      narration: "통과를 모든 지능, 의미 이해, 의식의 증명으로 넓히면 원래 과제의 재는 범위를 벗어난다.",
      mentions: ["재는 범위"],
    },
  ],
};
