import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { box } from "./shortKit.ts";

/**
 * 본문 대응: #black-box — 관측 → 바꿔 적기 → 답, 그리고 우리가 고를 숫자의 자리.
 * 숫자는 본문 2절의 값: (1,1)→(2,1)→0.
 */
export const DLO_BLACKBOX_SHORT: ShortExplainerSpec = {
  id: "dlo-blackbox",
  tag: "딥러닝 출발점 · 구조",
  question: "입력과 답 사이에 무엇을 놓는가?",
  scenes: [
    {
      label: "관측",
      title: "켜짐과 꺼짐을 숫자로 받는다",
      subtitle: "입력 쪽",
      diagram: {
        nodes: [
          box("sw", "스위치", "켜짐·꺼짐", 0, 0, "muted"),
          box("obs", "관측값", "(1, 1)", 1, 1, "accent"),
        ],
        edges: [{ from: "sw", to: "obs" }],
        pulses: [{ from: "sw", to: "obs", kind: "payload" }],
        highlight: ["obs"],
      },
      takeaway: "먼저 스위치 상태를 **숫자 (1, 1)** 로 받는다",
      narration: "장치는 스위치의 켜짐과 꺼짐을 숫자로 받는다. 지금 관측값은 (1, 1)이다.",
      mentions: ["관측값", "스위치"],
    },
    {
      label: "바꿔 적기",
      title: "가운데에서 다른 숫자 묶음으로 바꾼다",
      subtitle: "(1, 1) → (2, 1)",
      diagram: {
        nodes: [
          box("obs", "관측값", "(1, 1)", 0, 0, "muted"),
          box("mid", "바꿔 적기", "(2, 1)", 1, 1, "accent"),
        ],
        edges: [{ from: "obs", to: "mid" }],
        pulses: [{ from: "obs", to: "mid", kind: "payload" }],
        highlight: ["mid"],
      },
      takeaway: "가운데가 숫자를 **(2, 1)** 로 바꿔 적는다",
      narration: "바꿔 적기 부분이 관측값 (1, 1)을 다른 숫자 묶음 (2, 1)로 바꿔 적는다. 왜 이 숫자인지는 아직 몰라도 된다.",
      mentions: ["관측값", "바꿔 적기"],
    },
    {
      label: "답 읽기",
      title: "마지막에서 답 하나를 계산한다",
      subtitle: "(2, 1) → 0",
      diagram: {
        nodes: [
          box("obs", "관측값", "(1, 1)", 0, 0, "muted"),
          box("mid", "바꿔 적기", "(2, 1)", 1, 1, "base"),
          box("ans", "답", "0", 0, 2, "accent"),
          box("pick", "고를 숫자", "가운데·마지막", 1, 3, "store"),
        ],
        edges: [{ from: "obs", to: "mid" }, { from: "mid", to: "ans" }, { from: "pick", to: "mid", dashed: true, dir: "none" }],
        pulses: [{ from: "mid", to: "ans", kind: "payload" }],
        highlight: ["ans", "pick"],
      },
      takeaway: "우리가 고를 것은 **가운데와 마지막의 숫자**다",
      narration: "마지막 부분이 바꿔 적기 결과 (2, 1)로 답 0을 계산한다. 우리가 고를 숫자는 가운데와 마지막 계산에 쓰이는 숫자이다.",
      mentions: ["답", "고를 숫자", "바꿔 적기"],
    },
  ],
};
