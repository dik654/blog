import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { box } from "./shortKit.ts";

/**
 * 본문 대응: #trace — (1,1)→(2,2)→(2,1)→(2,1)→0, 그리고 (0,1)·(1,0)이 (1,0)으로 합쳐짐.
 */
export const DLO_TRACE_SHORT: ShortExplainerSpec = {
  id: "dlo-trace",
  tag: "딥러닝 출발점 · 한 입력 추적",
  question: "(1, 1)은 어떤 중간값을 거쳐 0이 될까?",
  scenes: [
    {
      label: "합 복사",
      title: "합 2를 두 칸에 복사한다",
      subtitle: "(1, 1) → (2, 2)",
      diagram: {
        nodes: [
          box("in", "스위치 쌍", "(1, 1)", 0, 0, "muted"),
          box("copy", "합 복사", "(2, 2)", 1, 1, "accent"),
        ],
        edges: [{ from: "in", to: "copy" }],
        pulses: [{ from: "in", to: "copy", kind: "payload" }],
        highlight: ["copy"],
      },
      takeaway: "두 입력의 합 2가 **두 칸**에 들어간다",
      narration: "스위치 쌍 (1, 1)의 합은 2이므로 합 복사 결과는 (2, 2)이다.",
      mentions: ["스위치 쌍", "합 복사"],
    },
    {
      label: "1 빼기",
      title: "둘째 칸에서 1을 뺀다",
      subtitle: "(2, 2) → (2, 1)",
      diagram: {
        nodes: [
          box("copy", "합 복사", "(2, 2)", 0, 0, "muted"),
          box("minus", "1 빼기", "(2, 1)", 1, 1, "accent"),
        ],
        edges: [{ from: "copy", to: "minus" }],
        pulses: [{ from: "copy", to: "minus", kind: "payload" }],
        highlight: ["minus"],
      },
      takeaway: "둘째 칸이 **1**이 되어 (2, 1)이 된다",
      narration: "합 복사 결과 (2, 2)에서 둘째 칸의 1을 빼면 1 빼기 결과는 (2, 1)이다.",
      mentions: ["합 복사", "1 빼기"],
    },
    {
      label: "읽어 0",
      title: "음수가 없어 그대로, 마지막 계산이 0을 낸다",
      subtitle: "1×2 + (−2)×1 = 0",
      diagram: {
        nodes: [
          box("minus", "1 빼기", "(2, 1)", 0, 0, "muted"),
          box("relu", "음수 지움", "(2, 1) 그대로", 1, 1, "base"),
          box("out", "답", "1×2+(−2)×1 = 0", 0, 2, "accent", true),
        ],
        edges: [{ from: "minus", to: "relu" }, { from: "relu", to: "out" }],
        pulses: [{ from: "relu", to: "out", kind: "payload" }],
        highlight: ["relu", "out"],
      },
      takeaway: "(1, 1)의 경로는 **0**에서 끝난다",
      narration: "음수 지움은 (2, 1)을 그대로 둔다. 마지막 계산 1×2+(−2)×1이 답 0을 낸다.",
      mentions: ["음수 지움", "답"],
    },
    {
      label: "합쳐짐",
      title: "(0, 1)과 (1, 0)은 같은 중간 표현이 된다",
      subtitle: "둘 다 (1, 0)",
      diagram: {
        nodes: [
          box("ab", "(0, 1)와 (1, 0)", "둘 다 답 1", 0, 0, "muted", true),
          box("same", "같은 표현", "(1, 0)", 0, 1, "accent", true),
        ],
        edges: [{ from: "ab", to: "same" }],
        pulses: [{ from: "ab", to: "same", kind: "payload" }],
        highlight: ["same"],
      },
      takeaway: "정답이 같은 두 입력은 **하나로 합쳐진다**",
      narration: "정답이 같은 (0, 1)과 (1, 0)은 같은 표현 (1, 0)으로 합쳐진다. 이번 목표에는 둘의 차이를 보존할 필요가 없기 때문이다.",
      mentions: ["(0, 1)", "(1, 0)", "같은 표현"],
    },
  ],
};
