import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import {
  SHORT_COL3 as C3,
  SHORT_COL3_W as W3,
  SHORT_COL as C,
  SHORT_ROW as R,
} from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: visible-loss. 가중 = λ ÷ √거리, λ = 0.5·오차 0.6·거리 1, 4, 9는 모두 설명용 (가정)이다.
 * 계산: 0.5÷1 = 0.50, 0.5÷2 = 0.25, 0.5÷3 ≈ 0.17. 기여 0.30, 0.15, 0.10. 합 0.55.
 */
export const JEPA_CTX_LOSS_SHORT: ShortExplainerSpec = {
  id: "jepa-ctx-loss",
  tag: "V-JEPA 2.1 · 맥락 손실",
  question: "보이는 조각의 손실은 거리에 따라 얼마나 세게 걸릴까?",
  scenes: [
    {
      label: "원래",
      title: "원래 손실은 가린 조각에만 걸린다",
      subtitle: "보이는 조각 셋에는 손실이 없다",
      diagram: {
        nodes: [
          { id: "masked", label: "가린 조각 묶음", role: "손실은 여기만", x: C[0], y: R[0], w: 284, tone: "accent" },
          { id: "a", label: "조각 A", role: "거리 1", x: C3[0], y: R[1], w: W3, tone: "muted" },
          { id: "b", label: "조각 B", role: "거리 4", x: C3[1], y: R[1], w: W3, tone: "muted" },
          { id: "c", label: "조각 C", role: "거리 9", x: C3[2], y: R[1], w: W3, tone: "muted" },
        ],
        edges: [{ from: "a", to: "masked", dir: "none" }],
        marks: [{ x: 144, y: 134, text: "거리 = 가린 곳까지 블록 수(가정)", anchor: "middle" }],
        highlight: ["masked"],
      },
      takeaway: "보이는 조각 셋은 **손실 밖**에 있다",
      narration: "가린 조각 묶음 하나에만 손실이 걸린다. 조각 A는 거리 1, 조각 B는 거리 4, 조각 C는 거리 9블록인데도 손실이 없다.",
      mentions: ["가린 조각 묶음", "조각 A", "조각 B", "조각 C"],
    },
    {
      label: "가중",
      title: "거리의 제곱근으로 나눠 가중을 정한다",
      subtitle: "λ ÷ √거리, λ는 0.5(가정)",
      diagram: {
        nodes: [
          { id: "masked", label: "가린 조각 묶음", role: "손실은 여기만", x: C[0], y: R[0], w: 284, tone: "muted" },
          { id: "a", label: "조각 A", role: "가중 0.50", x: C3[0], y: R[1], w: W3, tone: "accent" },
          { id: "b", label: "조각 B", role: "가중 0.25", x: C3[1], y: R[1], w: W3, tone: "accent" },
          { id: "c", label: "조각 C", role: "가중 0.17", x: C3[2], y: R[1], w: W3, tone: "accent" },
        ],
        marks: [
          { x: 144, y: 134, text: "0.5÷√1, 0.5÷√4, 0.5÷√9", anchor: "middle" },
        ],
        highlight: ["a", "b", "c"],
      },
      takeaway: "가까운 조각일수록 **가중**이 크다",
      narration: "조각 A는 거리 1이라 가중 0.50, 조각 B는 거리 4라 0.25, 조각 C는 거리 9라 약 0.17이다. 거리가 9배 멀어져도 가중은 3분의 1만 줄어든다.",
      mentions: ["조각 A", "조각 B", "조각 C", "가중"],
    },
    {
      label: "오차",
      title: "조각마다 오차에 가중을 곱해 더한다",
      subtitle: "오차 0.6은 모두 같다고 가정",
      diagram: {
        nodes: [
          { id: "a", label: "조각 A", role: "기여 0.30", x: C3[0], y: R[0], w: W3, tone: "base" },
          { id: "b", label: "조각 B", role: "기여 0.15", x: C3[1], y: R[0], w: W3, tone: "base" },
          { id: "c", label: "조각 C", role: "기여 0.10", x: C3[2], y: R[0], w: W3, tone: "base" },
          { id: "sum", label: "맥락 손실", role: "합 0.55", x: C[0], y: R[1], w: 284, tone: "accent" },
        ],
        edges: [{ from: "b", to: "sum", label: "더한다" }],
        pulses: [{ from: "b", to: "sum", kind: "payload" }],
        marks: [{ x: 144, y: 134, text: "0.30 + 0.15 + 0.10", anchor: "middle" }],
        highlight: ["sum"],
      },
      takeaway: "세 조각이 **0.55**를 만든다",
      narration: "오차 0.6에 가중을 곱하면 기여가 0.30, 0.15, 0.10이고 더한 맥락 손실은 0.55다. 가중 없이 0.5를 똑같이 걸었다면 0.9였다.",
      mentions: ["기여", "맥락 손실", "0.55"],
    },
    {
      label: "깊이",
      title: "같은 두 손실을 인코더 네 수준에 건다",
      subtitle: "중간 블록 셋과 마지막 출력",
      diagram: {
        nodes: [
          { id: "sum", label: "맥락 손실", role: "가린 곳 손실과 한 쌍", x: C[0], y: R[0], w: 284, tone: "base" },
          { id: "mid", label: "중간 블록 셋", role: "마지막과 이어 붙임", x: C[0], y: R[1], tone: "accent" },
          { id: "lv", label: "네 수준", role: "손실을 각각 건다", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "mid", to: "lv" }],
        pulses: [{ from: "mid", to: "lv", kind: "payload" }],
        marks: [{ x: 144, y: 134, text: "교사는 여전히 느린 복사본", anchor: "middle" }],
        highlight: ["mid", "lv"],
      },
      takeaway: "층마다 **직접 신호**를 받게 한다",
      narration: "중간 블록 셋의 출력을 마지막 출력과 이어 붙여 MLP로 합치고, 네 수준의 출력마다 맥락 손실과 가린 곳 손실을 건다. 교사는 여전히 학생의 느린 복사본이다.",
      mentions: ["중간 블록 셋", "네 수준", "맥락 손실"],
    },
  ],
};
