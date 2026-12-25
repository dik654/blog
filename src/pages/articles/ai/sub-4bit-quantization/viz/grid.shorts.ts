import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: grid(3절). 값은 모두 설명용 가정이다. 행 (0.02, 0.11, −0.30, 0.07)은 block-scaled-fp4-formats의 같은 블록이다.
 *   4비트 부동소수 블록 배율: 오차 제곱합 1.5e-4 (앞 글 3절).
 *   2비트 균등 격자 (−0.3, −0.1, 0.1, 0.3), 배율 0.2 = 0.30 ÷ 1.5: 복원 (0.1, 0.1, −0.3, 0.1), 오차 (0.08, 0.01, 0, 0.03), 제곱합 0.0074 → 약 49배.
 *   삼진 평균 절댓값 배율 (0.02+0.11+0.30+0.07) ÷ 4 = 0.125: 나눈 값 (0.16, 0.88, −2.4, 0.56) → (0, 1, −1, 1) → 복원 (0, 0.125, −0.125, 0.125),
 *   오차 (0.02, 0.015, 0.175, 0.055), 제곱합 0.0343 → 약 228배.
 */
export const SUB4_GRID_SHORT: ShortExplainerSpec = {
  id: "sub4-grid-error",
  tag: "4비트 아래 · 격자 오차",
  question: "같은 가중치 네 개를 2비트와 삼진 격자에 옮기면 오차가 얼마나 커질까?",
  scenes: [
    {
      label: "원래 값",
      title: "가중치 네 개가 한 줄에 있습니다",
      subtitle: "0.02, 0.11, −0.30, 0.07",
      diagram: {
        nodes: [
          { id: "row", label: "가중치 행", role: "네 값", x: C[0], y: R[0], tone: "accent" },
          { id: "g4", label: "4비트 격자", role: "눈금 여덟 개", x: C[1], y: R[0], tone: "muted" },
          { id: "g2", label: "2비트 격자", role: "눈금 네 개", x: C[0], y: R[1], tone: "muted" },
          { id: "g3", label: "삼진 격자", role: "값 세 개", x: C[1], y: R[1], tone: "muted" },
        ],
        edges: [{ from: "row", to: "g4" }, { from: "row", to: "g2" }, { from: "row", to: "g3" }],
        marks: [{ x: 144, y: R[2] + 24, text: "0.02  0.11  −0.30  0.07", tone: "accent", anchor: "middle" }],
        highlight: ["row"],
      },
      takeaway: "앞 글의 **같은 네 값**으로 격자만 바꿔 봅니다",
      narration: "4비트 글에서 쓴 블록과 같은 가중치 행입니다. 이 행을 4비트 격자, 2비트 격자, 삼진 격자에 옮겨 봅니다.",
      mentions: ["가중치 행", "4비트 격자", "2비트 격자", "삼진 격자"],
    },
    {
      label: "4비트",
      title: "4비트 블록 배율은 오차 제곱합 0.00015",
      subtitle: "눈금이 여덟 개, 배율 0.05",
      diagram: {
        nodes: [
          { id: "row", label: "가중치 행", role: "네 값", x: C[0], y: R[0], tone: "muted" },
          { id: "g4", label: "4비트 격자", role: "오차 0.00015", x: C[1], y: R[0], tone: "accent" },
          { id: "g2", label: "2비트 격자", role: "눈금 네 개", x: C[0], y: R[1], tone: "muted" },
          { id: "g3", label: "삼진 격자", role: "값 세 개", x: C[1], y: R[1], tone: "muted" },
        ],
        edges: [{ from: "row", to: "g4" }],
        highlight: ["g4"],
      },
      takeaway: "기준은 오차 제곱합 **0.00015**입니다",
      narration: "앞 글에서 계산한 값으로, 4비트 격자는 눈금이 여덟 개라 작은 값도 거의 살아남습니다.",
      mentions: ["4비트 격자", "0.00015"],
    },
    {
      label: "2비트",
      title: "2비트는 눈금이 넷이라 약 49배 커집니다",
      subtitle: "눈금 −0.3, −0.1, 0.1, 0.3",
      diagram: {
        nodes: [
          { id: "row", label: "가중치 행", role: "네 값", x: C[0], y: R[0], tone: "muted" },
          { id: "g4", label: "4비트 격자", role: "오차 0.00015", x: C[1], y: R[0], tone: "muted" },
          { id: "g2", label: "2비트 격자", role: "약 49배", x: C[0], y: R[1], tone: "warn" },
          { id: "g3", label: "삼진 격자", role: "값 세 개", x: C[1], y: R[1], tone: "muted" },
        ],
        edges: [{ from: "row", to: "g2" }],
        marks: [{ x: 144, y: R[2] + 24, text: "복원 0.1  0.1  −0.3  0.1", tone: "warn", anchor: "middle" }],
        highlight: ["g2"],
      },
      takeaway: "2비트는 같은 행에서 오차가 **약 49배**입니다",
      narration: "2비트 격자에는 0이 없어 0.02도 0.1로 올라가고, 오차 제곱합이 0.0074로 약 49배입니다.",
      mentions: ["2비트 격자", "약 49배"],
    },
    {
      label: "삼진",
      title: "삼진은 값이 셋뿐이라 약 228배입니다",
      subtitle: "−1, 0, +1에 배율 0.125",
      diagram: {
        nodes: [
          { id: "row", label: "가중치 행", role: "네 값", x: C[0], y: R[0], tone: "muted" },
          { id: "g4", label: "4비트 격자", role: "오차 0.00015", x: C[1], y: R[0], tone: "muted" },
          { id: "g2", label: "2비트 격자", role: "약 49배", x: C[0], y: R[1], tone: "muted" },
          { id: "g3", label: "삼진 격자", role: "약 228배", x: C[1], y: R[1], tone: "warn" },
        ],
        edges: [{ from: "row", to: "g3" }],
        marks: [{ x: 144, y: R[2] + 24, text: "복원 0  0.125  −0.125  0.125", tone: "warn", anchor: "middle" }],
        highlight: ["g3"],
      },
      takeaway: "삼진은 −0.30이 −0.125로 줄어 **약 228배**입니다",
      narration: "평균 절댓값 0.125를 배율로 삼으면 정수 0, 1, −1, 1이 되고, 가장 큰 값 −0.30이 −0.125로 줄어 삼진 격자의 오차가 약 228배입니다.",
      mentions: ["삼진 격자", "약 228배"],
    },
    {
      label: "읽는 법",
      title: "반올림만으로는 막힙니다",
      subtitle: "그래서 학습으로 가중치를 옮깁니다",
      diagram: {
        nodes: [
          { id: "round", label: "반올림만", role: "오차 수십 배", x: C[0], y: R[0], tone: "warn" },
          { id: "train", label: "재학습", role: "격자 안에서", x: C[1], y: R[0], tone: "accent" },
          { id: "row", label: "가중치 행", role: "자리를 옮김", x: C[1], y: R[1], tone: "base" },
        ],
        edges: [{ from: "round", to: "train" }, { from: "train", to: "row" }],
        highlight: ["train", "row"],
      },
      takeaway: "4비트 아래는 **재학습으로 메워야** 합니다",
      narration: "반올림만 하면 오차가 수십 배에서 수백 배로 커집니다. 그래서 2비트 이하는 격자 안에서 재학습해 가중치를 옮깁니다.",
      mentions: ["반올림만", "재학습", "가중치"],
    },
  ],
};
