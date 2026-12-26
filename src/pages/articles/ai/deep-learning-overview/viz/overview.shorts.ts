import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { box } from "./shortKit.ts";

/**
 * 본문 대응: #overview — 두 스위치 문제는 곱하고 더하는 한 번의 계산으로 풀리지 않아 중간 숫자가 필요하다.
 * 숫자는 본문 1절의 값: (0,0)→0, (0,1)→1, (1,0)→1, (1,1)→0.
 */
export const DLO_OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "dlo-overview",
  tag: "딥러닝 출발점 · 문제",
  question: "두 스위치 문제는 왜 마지막 계산만으로 풀리지 않을까?",
  scenes: [
    {
      label: "문제",
      title: "같으면 0, 다르면 1을 내야 한다",
      subtitle: "네 입력의 요구 답",
      diagram: {
        nodes: [
          box("sw", "스위치 쌍", "(1, 1)", 0, 0, "base"),
          box("ans", "요구 답", "0", 1, 1, "accent"),
        ],
        edges: [{ from: "sw", to: "ans" }],
        pulses: [{ from: "sw", to: "ans", kind: "payload" }],
        marks: [{ x: 144, y: 190, text: "(0,0)→0  (0,1)→1", anchor: "middle" }, { x: 144, y: 214, text: "(1,0)→1  (1,1)→0", anchor: "middle" }],
        highlight: ["sw", "ans"],
      },
      takeaway: "두 스위치가 같으면 **0**, 다르면 1을 낸다",
      narration: "스위치 쌍 (1, 1)을 넣으면 요구 답은 0이다. 네 입력의 요구 답은 (0,0)→0, (0,1)→1, (1,0)→1, (1,1)→0이다.",
      mentions: ["스위치 쌍", "요구 답"],
    },
    {
      label: "한 번 계산",
      title: "곱하고 더하는 계산만으로는 모자라다",
      subtitle: "일정한 수를 곱해 더함",
      diagram: {
        nodes: [
          box("sw", "스위치 쌍", "(1, 1)", 0, 0, "muted"),
          box("ans", "요구 답", "0", 1, 2, "muted"),
          box("once", "한 번 계산", "곱하고 더함", 1, 1, "warn"),
        ],
        edges: [{ from: "sw", to: "once" }, { from: "once", to: "ans", dashed: true }],
        highlight: ["once"],
      },
      takeaway: "곱해 더하기만으로는 **네 답을 다 못 만든다**",
      narration: "스위치 쌍에 일정한 수를 곱하고 더하는 한 번 계산만으로는 네 입력의 요구 답을 모두 만들 수 없다.",
      mentions: ["한 번 계산", "스위치 쌍", "요구 답"],
    },
    {
      label: "중간 숫자",
      title: "마지막 계산이 받는 숫자를 바꾼다",
      subtitle: "앞부분이 차이를 만든다",
      diagram: {
        nodes: [
          box("sw", "스위치 쌍", "(1, 1)", 0, 0, "muted"),
          box("mid", "바꾼 숫자", "앞부분이 만듦", 1, 1, "accent"),
          box("ans", "요구 답", "0", 0, 2, "base"),
        ],
        edges: [{ from: "sw", to: "mid" }, { from: "mid", to: "ans" }],
        pulses: [{ from: "sw", to: "mid", kind: "payload" }, { from: "mid", to: "ans", kind: "payload" }],
        highlight: ["mid"],
      },
      takeaway: "앞부분이 **숫자를 바꾸고** 뒷부분이 답을 읽는다",
      narration: "앞부분이 스위치 쌍에서 쓸모 있는 차이를 만들어 바꾼 숫자로 내보내고, 뒷부분이 그 숫자를 읽어 요구 답을 낸다.",
      mentions: ["바꾼 숫자", "스위치 쌍", "요구 답"],
    },
  ],
};
