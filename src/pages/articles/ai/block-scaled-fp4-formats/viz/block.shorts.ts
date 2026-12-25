import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: block-size(이웃의 큰 값이 작은 값을 지우는 예). 값은 설명용 가정이다.
 * 같은 블록에 이웃 이상치 3.0이 있으면 배율이 0.5가 된다(부동소수 배율 3.0 ÷ 6, 2의 거듭제곱 규칙 2 ÷ 4 모두 0.5).
 *   0.30 블록 값 (0.02, 0.11, −0.30, 0.07) → ÷0.5 = (0.04, 0.22, −0.6, 0.14) → 눈금 (0, 0, −0.5, 0) → 복원 (0, 0, −0.25, 0), 오차 (0.02, 0.11, 0.05, 0.07).
 *   자기 블록(배율 0.05)의 오차 제곱합 1.5e-4, 이웃과 같은 블록의 오차 제곱합 1.99e-2 → 약 133배.
 */

export const FP4_BLOCK_SIZE_SHORT: ShortExplainerSpec = {
  id: "fp4-neighbor-outlier",
  tag: "4비트 부동소수 · 블록 크기",
  question: "블록이 크면 이웃의 큰 값 하나가 왜 문제일까?",
  scenes: [
    {
      label: "이웃",
      title: "같은 블록에 큰 값 3.0이 들어 있습니다",
      subtitle: "배율은 블록 안 최댓값이 정합니다",
      diagram: {
        nodes: [
          { id: "mine", label: "내 값 4개", role: "최댓값 0.30", x: C[0], y: R[0], tone: "store" },
          { id: "nb", label: "이웃 값", role: "이상치 3.0", x: C[1], y: R[0], tone: "warn" },
        ],
        edges: [{ from: "mine", to: "nb", dir: "none" }],
        marks: [{ x: 144, y: R[1] + 24, text: "한 블록이면 배율 3.0 ÷ 6 = 0.5", tone: "warn", anchor: "middle" }],
        highlight: ["nb"],
      },
      takeaway: "이웃의 **이상치**가 배율을 0.5로 끌어올립니다",
      narration: "내 값 4개와 이웃의 3.0이 한 블록이면 최댓값 3.0이 배율을 정해 0.5가 됩니다. 내 값의 최댓값은 0.30뿐인데도 배율은 이웃 때문에 커집니다.",
      mentions: ["이상치", "내 값 4개"],
    },
    {
      label: "눈금",
      title: "작은 값이 눈금 사이로 떨어집니다",
      subtitle: "눈금 최소 간격이 0.5입니다",
      diagram: {
        nodes: [
          { id: "mine", label: "내 값 4개", role: "최댓값 0.30", x: C[0], y: R[0], tone: "muted" },
          { id: "nb", label: "이웃 값", role: "이상치 3.0", x: C[1], y: R[0], tone: "muted" },
        ],
        edges: [{ from: "mine", to: "nb", dir: "none" }],
        marks: [
          { x: 144, y: R[1] + 24, text: "÷0.5: 0.04 0.22 −0.6 0.14", tone: "muted", anchor: "middle" },
          { x: 144, y: R[2] + 24, text: "눈금: 0 0 −0.5 0", tone: "warn", anchor: "middle" }, { x: 144, y: R[3] + 24, text: "0~0.5 눈금 사이는 0으로", tone: "warn", anchor: "middle" },
        ],
        highlight: ["mine"],
      },
      takeaway: "나눈 값이 **눈금 사이**라 세 값이 0으로 갑니다",
      narration: "0.5로 나누면 0.04, 0.22, −0.6, 0.14입니다. 눈금은 0과 0.5 사이가 비어 있어서 0.04, 0.22, 0.14가 0으로 반올림됩니다.",
      mentions: ["눈금 사이", "0.5"],
    },
    {
      label: "복원",
      title: "복원하면 세 값이 지워져 있습니다",
      subtitle: "오차 제곱합 약 133배",
      diagram: {
        nodes: [
          { id: "mine", label: "내 값 4개", role: "최댓값 0.30", x: C[0], y: R[0], tone: "warn" },
          { id: "nb", label: "이웃 값", role: "이상치 3.0", x: C[1], y: R[0], tone: "muted" },
        ],
        edges: [{ from: "mine", to: "nb", dir: "none" }],
        marks: [
          { x: 144, y: R[1] + 24, text: "복원: 0 0 −0.25 0", tone: "warn", anchor: "middle" },
          { x: 144, y: R[2] + 24, text: "오차 0.02 0.11 0.05 0.07", tone: "warn", anchor: "middle" }, { x: 144, y: R[3] + 24, text: "오차 제곱합 약 133배", tone: "warn", anchor: "middle" },
        ],
        highlight: ["mine"],
      },
      takeaway: "오차 제곱합이 자기 블록의 **약 133배**입니다",
      narration: "복원 값은 0, 0, −0.25, 0이고 오차는 0.02, 0.11, 0.05, 0.07입니다. 자기 블록에서 배율 0.05를 쓸 때의 오차 제곱합보다 약 133배 큽니다.",
      mentions: ["약 133배", "복원"],
    },
    {
      label: "분리",
      title: "블록을 작게 나누면 이웃이 갈라집니다",
      subtitle: "이상치는 자기 블록만 망칩니다",
      diagram: {
        nodes: [
          { id: "mine", label: "내 값 4개", role: "배율 0.05", x: C[0], y: R[0], tone: "accent" },
          { id: "nb", label: "이웃 값", role: "배율 0.5", x: C[1], y: R[0], tone: "base" },
        ],
        edges: [{ from: "mine", to: "nb", dir: "none", dashed: true }],
        marks: [{ x: 144, y: R[1] + 24, text: "이상치는 자기 블록만 거칠게", tone: "accent", anchor: "middle" }, { x: 144, y: R[2] + 24, text: "배율이 늘어난 만큼 비트가 듦", tone: "muted", anchor: "middle" }],
        highlight: ["mine"],
      },
      takeaway: "작은 블록은 **이상치**의 피해를 자기 블록에 가둡니다",
      narration: "내 값 네 개가 따로 배율 0.05를 갖고 이웃은 0.5를 쓰면 이상치가 이웃만 거칠게 만듭니다. 대신 블록이 작을수록 배율을 더 자주 저장해야 합니다.",
      mentions: ["이상치", "배율 0.05"],
    },
  ],
};
