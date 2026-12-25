import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: hand-calc(3절) → success(4절) → latency(5절).
 * 숫자는 모두 설명용 가정: 입력 2,000·답 500, 큰 모델 입력 5달러·출력 25달러(100만 토큰당), 작은 모델 0.5달러·2달러,
 * 큰 모델 생각 1,000, 작은 모델 생각 12,000, 속도 60·100토큰/초, 성공률 0.9·0.7.
 */
export const COST_PER_TASK_SHORT: ShortExplainerSpec = {
  id: "cost-per-solved-task",
  tag: "과제당 비용 · 어느 쪽이 싼가",
  question: "단가가 12.5배 싼 모델이 늘 더 쌀까?",
  scenes: [
    {
      label: "큰 모델",
      title: "큰 모델은 짧게 생각해서 0.0475달러",
      subtitle: "입력 2,000, 생각 1,000, 답 500",
      diagram: {
        nodes: [
          { id: "big", label: "큰 모델", role: "생각 1,000", x: C[0], y: R[0], tone: "base" },
          { id: "c1", label: "한 건 값", role: "0.0475달러", x: C[1], y: R[0], tone: "accent" },
          { id: "in", label: "입력 값", role: "0.010달러", x: C[0], y: R[1], tone: "muted" },
          { id: "out", label: "출력 값", role: "0.0375달러", x: C[1], y: R[1], tone: "muted" },
        ],
        edges: [{ from: "big", to: "c1" }, { from: "in", to: "out", dir: "none" }],
        pulses: [{ from: "big", to: "c1", kind: "payload" }],
        highlight: ["c1"],
      },
      takeaway: "큰 모델은 한 건에 **0.0475달러**입니다",
      narration: "입력 2,000토큰은 0.010달러, 생각과 답 1,500토큰은 출력 단가로 0.0375달러라서 합이 0.0475달러입니다.",
      mentions: ["큰 모델", "0.0475달러", "입력", "출력"],
    },
    {
      label: "작은 모델",
      title: "작은 모델은 길게 생각해도 0.026달러",
      subtitle: "단가가 싸서 긴 생각을 감당합니다",
      diagram: {
        nodes: [
          { id: "big", label: "큰 모델", role: "생각 1,000", x: C[0], y: R[0], tone: "muted" },
          { id: "c1", label: "한 건 값", role: "0.0475달러", x: C[1], y: R[0], tone: "muted" },
          { id: "small", label: "작은 모델", role: "생각 12,000", x: C[0], y: R[1], tone: "accent" },
          { id: "c2", label: "한 건 값", role: "0.026달러", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "big", to: "c1" }, { from: "small", to: "c2" }],
        pulses: [{ from: "small", to: "c2", kind: "payload" }],
        highlight: ["small", "c2"],
      },
      takeaway: "작은 모델은 **0.026달러**로 더 쌉니다",
      narration: "입력은 0.001달러이고 생각 12,000에 답 500을 더한 출력이 0.025달러라서 합이 0.026달러입니다. 단가가 낮은 만큼 긴 생각을 감당하는 셈입니다.",
      mentions: ["작은 모델", "0.026달러", "생각 12,000"],
    },
    {
      label: "더 길게",
      title: "생각이 22,750토큰을 넘으면 뒤집힙니다",
      subtitle: "작은 모델이 30,000토큰을 쓰면 0.062달러",
      diagram: {
        nodes: [
          { id: "big", label: "큰 모델", role: "생각 1,000", x: C[0], y: R[0], tone: "muted" },
          { id: "c1", label: "한 건 값", role: "0.0475달러", x: C[1], y: R[0], tone: "muted" },
          { id: "small", label: "작은 모델", role: "생각 30,000", x: C[0], y: R[1], tone: "warn" },
          { id: "c2", label: "한 건 값", role: "0.062달러", x: C[1], y: R[1], tone: "warn" },
        ],
        edges: [{ from: "big", to: "c1" }, { from: "small", to: "c2" }],
        marks: [{ x: 144, y: 190, text: "손익분기 22,750", anchor: "middle", tone: "warn" }],
        highlight: ["small", "c2"],
      },
      takeaway: "손익분기는 생각 **22,750토큰**입니다",
      narration: "큰 모델의 0.0475달러에서 입력비 0.001달러를 빼고 작은 모델의 출력 단가로 나누면 출력 23,250토큰이고, 답 500을 빼면 생각 22,750토큰입니다. 30,000토큰이면 0.062달러가 됩니다.",
      mentions: ["작은 모델", "0.062달러"],
    },
    {
      label: "성공률",
      title: "성공한 한 건으로 세면 순서가 또 달라질 수 있습니다",
      subtitle: "실패한 시도도 값을 냅니다",
      diagram: {
        nodes: [
          { id: "big", label: "큰 모델", role: "성공률 0.9", x: C[0], y: R[0], tone: "muted" },
          { id: "c1", label: "성공 한 건", role: "0.0528달러", x: C[1], y: R[0], tone: "accent" },
          { id: "small", label: "작은 모델", role: "성공률 0.7", x: C[0], y: R[1], tone: "muted" },
          { id: "c2", label: "성공 한 건", role: "0.0371달러", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "big", to: "c1" }, { from: "small", to: "c2" }],
        highlight: ["c1", "c2"],
      },
      takeaway: "**성공 하나당**으로 나눠서 비교합니다",
      narration: "큰 모델은 0.0475를 0.9로 나눈 0.0528달러, 작은 모델은 0.026을 0.7로 나눈 0.0371달러입니다. 작은 모델의 성공률이 0.6이면 생각 약 14,800토큰에서 뒤집힙니다.",
      mentions: ["큰 모델", "작은 모델", "0.0528달러", "0.0371달러"],
    },
    {
      label: "시간",
      title: "값이 싸도 기다리는 시간은 다릅니다",
      subtitle: "출력 속도 60토큰/초 대 100토큰/초",
      diagram: {
        nodes: [
          { id: "big", label: "큰 모델", role: "25초", x: C[0], y: R[0], tone: "accent" },
          { id: "c1", label: "출력 속도", role: "60토큰/초", x: C[1], y: R[0], tone: "muted" },
          { id: "small", label: "작은 모델", role: "125초", x: C[0], y: R[1], tone: "warn" },
          { id: "c2", label: "출력 속도", role: "100토큰/초", x: C[1], y: R[1], tone: "muted" },
        ],
        edges: [{ from: "big", to: "c1", dir: "none" }, { from: "small", to: "c2", dir: "none" }],
        highlight: ["big", "small"],
      },
      takeaway: "지연은 단가와 무관하게 **생각 길이에 비례**합니다",
      narration: "큰 모델은 1,500토큰을 60토큰 속도로 25초, 작은 모델은 12,500토큰을 100토큰 속도로 125초가 걸립니다. 값이 싸도 다섯 배 오래 기다립니다.",
      mentions: ["25초", "125초", "큰 모델", "작은 모델"],
    },
  ],
};
