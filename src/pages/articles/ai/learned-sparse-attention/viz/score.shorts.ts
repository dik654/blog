import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: scoring(과거 8칸 중 2칸 손계산). 숫자는 ../../learned-sparse-attention.tsx 머리 주석과 Scoring.tsx 표의 가정값이다.
 *   헤드 A 내적 (0.2, −0.5, 0.9, 0.1, −0.2, 0.6, 0, 0.3) 가중치 1.0 / 헤드 B (−0.4, 0.8, 0.5, −0.3, 0.1, 0.7, 0.2, −0.6) 가중치 0.5
 *   ReLU 뒤 가중: A (0.2, 0, 0.9, 0.1, 0, 0.6, 0, 0.3), B (0, 0.4, 0.25, 0, 0.05, 0.35, 0.1, 0) → 합 (0.2, 0.4, 1.15, 0.1, 0.05, 0.95, 0.1, 0.3) → 3번·6번.
 */

const HEAD_A = (tone: ShortNode["tone"] = "store"): ShortNode => ({ id: "ha", label: "헤드 A", role: "가중치 1.0", x: C[0], y: R[0], tone });
const HEAD_B = (tone: ShortNode["tone"] = "store"): ShortNode => ({ id: "hb", label: "헤드 B", role: "가중치 0.5", x: C[1], y: R[0], tone });
const RELU = (tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "relu", label: "ReLU", role: "음수는 0으로", x: C[0], y: R[1], tone });
const SUM = (tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "sum", label: "점수", role: "A와 B의 합", x: C[1], y: R[1], tone });

export const LEARNED_SPARSE_SCORE_SHORT: ShortExplainerSpec = {
  id: "learned-sparse-score",
  tag: "긴 문맥 · 점수 손계산",
  question: "헤드 두 개의 내적에서 어떻게 상위 2칸이 나올까?",
  scenes: [
    {
      label: "헤드 A",
      title: "헤드 A가 8칸에 내적을 낸다",
      subtitle: "칸 1번부터 8번까지",
      diagram: {
        nodes: [HEAD_A()],
        marks: [{ x: 144, y: R[1] + 24, text: "0.2 −0.5 0.9 0.1 −0.2 0.6 0 0.3", tone: "accent", anchor: "middle" }, { x: 144, y: R[2] + 24, text: "칸마다 내적 하나", tone: "muted", anchor: "middle" }],
        highlight: ["ha"],
      },
      takeaway: "**헤드 A**는 3번 칸에 0.9를 준다",
      narration: "헤드 A는 쿼리와 키의 내적을 칸마다 하나씩 낸다. 3번 칸이 0.9로 가장 높고 2번과 5번은 음수다.",
      mentions: ["헤드 A", "내적"],
    },
    {
      label: "헤드 B",
      title: "헤드 B는 다른 칸을 좋아한다",
      subtitle: "가중치는 0.5",
      diagram: {
        nodes: [HEAD_A("muted"), HEAD_B()],
        edges: [{ from: "ha", to: "hb", dir: "none" }],
        marks: [{ x: 144, y: R[1] + 24, text: "−0.4 0.8 0.5 −0.3 0.1 0.7 0.2 −0.6", tone: "accent", anchor: "middle" }, { x: 144, y: R[2] + 24, text: "2번과 6번이 높음", tone: "muted", anchor: "middle" }],
        highlight: ["hb"],
      },
      takeaway: "**헤드 B**는 2번과 6번을 높게 본다",
      narration: "헤드 B는 2번 칸에 0.8, 6번 칸에 0.7을 준다. 두 헤드가 서로 다른 칸을 좋아하므로 합쳐야 순위가 정해진다.",
      mentions: ["헤드 B"],
    },
    {
      label: "ReLU",
      title: "음수 내적은 0으로 누른다",
      subtitle: "한 헤드의 반대가 다른 헤드를 못 지운다",
      diagram: {
        nodes: [HEAD_A("muted"), HEAD_B("muted"), RELU()],
        edges: [{ from: "ha", to: "relu" }, { from: "hb", to: "relu" }],
        marks: [{ x: 144, y: R[2] + 24, text: "A 뒤: 0.2 0 0.9 0.1 0 0.6 0 0.3", tone: "accent", anchor: "middle" }, { x: 144, y: R[3] + 24, text: "B 뒤: 0 0.4 0.25 0 0.05 0.35 0.1 0", tone: "accent", anchor: "middle" }],
        highlight: ["relu"],
      },
      takeaway: "**ReLU**가 음수를 0으로 만든다",
      narration: "ReLU는 음수를 0으로 누르고, 헤드 B의 값에는 가중치 0.5를 곱한다. A의 −0.5가 사라지고 B의 0.8은 0.4가 된다.",
      mentions: ["ReLU"],
    },
    {
      label: "점수",
      title: "두 헤드를 더하면 칸 점수다",
      subtitle: "3번 1.15, 6번 0.95",
      diagram: {
        nodes: [HEAD_A("muted"), HEAD_B("muted"), RELU("muted"), SUM()],
        edges: [{ from: "ha", to: "relu" }, { from: "hb", to: "relu" }, { from: "relu", to: "sum" }],
        pulses: [{ from: "relu", to: "sum", kind: "payload" }],
        marks: [{ x: 144, y: R[2] + 24, text: "0.2 0.4 1.15 0.1 0.05 0.95 0.1 0.3", tone: "accent", anchor: "middle" }, { x: 144, y: R[3] + 24, text: "3번 1.15 · 6번 0.95", tone: "accent", anchor: "middle" }],
        highlight: ["sum"],
      },
      takeaway: "**점수**가 가장 높은 칸은 3번과 6번이다",
      narration: "칸마다 두 헤드의 값을 더하면 점수가 나온다. 3번이 1.15, 6번이 0.95로 가장 높다.",
      mentions: ["점수"],
    },
    {
      label: "고르기",
      title: "상위 2칸만 본 어텐션으로 보낸다",
      subtitle: "나머지 6칸은 읽지 않는다",
      diagram: {
        nodes: [RELU("muted"), SUM("muted"), { id: "pick", label: "상위 2칸", role: "3번 · 6번", x: C[0], y: R[2], tone: "accent" }, { id: "rest", label: "나머지 6칸", role: "읽지 않음", x: C[1], y: R[2], tone: "muted" }],
        edges: [{ from: "sum", to: "pick" }, { from: "sum", to: "rest", dashed: true }],
        pulses: [{ from: "sum", to: "pick", kind: "request" }],
        marks: [{ x: 144, y: R[3] + 24, text: "창(7·8번)이었다면 놓칠 칸", tone: "warn", anchor: "middle" }],
        highlight: ["pick"],
      },
      takeaway: "**상위 2칸**을 고르고 나머지는 읽지 않는다",
      narration: "본 어텐션은 상위 2칸인 3번과 6번만 읽고 나머지 6칸은 읽지 않는다. 최근 2칸 창이었다면 3번과 6번은 읽을 수 없었다.",
      mentions: ["상위 2칸", "나머지 6칸"],
    },
  ],
};
