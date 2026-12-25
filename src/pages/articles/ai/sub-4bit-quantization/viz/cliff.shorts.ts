import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: cliff(4절). 수치는 저자 보고(ParetoQ, 8개 과제 평균 정확도, 표 2~5): LLaMA 3B 16비트 65.2, 4비트 65.4, 3비트 64.5, 2비트 63.2, 삼진 61.9.
 *   MobileLLM-1B 2비트 61.0, MobileLLM-600M 4비트 59.2, 1.8점 차(1B 2비트 0.25GB, 600M 4비트 0.30GB: 파라미터 × 비트 ÷ 8).
 *   가중치 변화 3·4비트 약 10~20퍼센트, 1·1.58·2비트 약 40퍼센트. 미세조정 포화 3·4비트 약 10B 토큰, 그 아래 약 30B 토큰.
 */
export const SUB4_CLIFF_SHORT: ShortExplainerSpec = {
  id: "sub4-compensation",
  tag: "4비트 아래 · 학습 전이",
  question: "3비트와 2비트 사이에서 무엇이 달라질까?",
  scenes: [
    {
      label: "시작",
      title: "미리 학습된 가중치에서 출발합니다",
      subtitle: "16비트로 학습한 모델을 격자에 옮기는 경우",
      diagram: {
        nodes: [
          { id: "fp", label: "16비트 모델", role: "미리 학습", x: C[0], y: R[0], tone: "accent" },
          { id: "qat", label: "재학습", role: "격자 안에서", x: C[1], y: R[0], tone: "base" },
          { id: "move", label: "이동량", role: "얼마나 옮기나", x: C[0], y: R[1], tone: "muted" },
        ],
        edges: [{ from: "fp", to: "qat" }, { from: "qat", to: "move" }],
        highlight: ["fp", "qat"],
      },
      takeaway: "재학습이 가중치를 **얼마나 옮기는지**가 갈림길입니다",
      narration: "16비트 모델을 낮은 비트 격자 안에서 재학습할 때 가중치가 원래 자리에서 얼마나 움직이는지, 그 이동량을 봅니다.",
      mentions: ["16비트 모델", "재학습", "이동량"],
    },
    {
      label: "3~4비트",
      title: "3비트 이상은 조금만 움직입니다",
      subtitle: "가중치 변화 약 10~20퍼센트",
      diagram: {
        nodes: [
          { id: "fp", label: "16비트 모델", role: "미리 학습", x: C[0], y: R[0], tone: "muted" },
          { id: "q34", label: "3~4비트", role: "10~20퍼센트", x: C[1], y: R[0], tone: "accent" },
          { id: "tok", label: "포화까지", role: "약 10B 토큰", x: C[0], y: R[1], tone: "base" },
        ],
        edges: [{ from: "fp", to: "q34" }],
        highlight: ["q34", "tok"],
      },
      takeaway: "3~4비트는 원래 분포를 **보정**합니다",
      narration: "3~4비트에서는 가중치가 약 10~20퍼센트만 움직이고 포화까지 약 10B 토큰이 듭니다. 저자는 이를 보정이라 불렀습니다.",
      mentions: ["3~4비트", "포화까지", "약 10B 토큰"],
    },
    {
      label: "2비트 이하",
      title: "2비트 이하는 크게 움직입니다",
      subtitle: "가중치 변화 약 40퍼센트",
      diagram: {
        nodes: [
          { id: "q34", label: "3~4비트", role: "10~20퍼센트", x: C[0], y: R[0], tone: "muted" },
          { id: "q2", label: "2비트 이하", role: "약 40퍼센트", x: C[1], y: R[0], tone: "warn" },
          { id: "tok", label: "포화까지", role: "약 30B 토큰", x: C[1], y: R[1], tone: "warn" },
        ],
        edges: [{ from: "q34", to: "q2", dir: "none", dashed: true }],
        highlight: ["q2", "tok"],
      },
      takeaway: "2비트 이하는 표현을 **다시 짓습니다**",
      narration: "2비트 이하에서는 가중치가 약 40퍼센트 움직이고 포화까지 약 30B 토큰이 듭니다. 저자는 이를 재구성이라 불렀습니다.",
      mentions: ["2비트 이하", "포화까지", "약 30B 토큰"],
    },
    {
      label: "3~4비트 점수",
      title: "3B에서 4비트와 3비트는 거의 그대로입니다",
      subtitle: "16비트 기준 65.2",
      diagram: {
        nodes: [
          { id: "q34", label: "3~4비트", role: "10~20퍼센트", x: C[0], y: R[0], tone: "muted" },
          { id: "a4", label: "4비트", role: "65.4", x: C[1], y: R[0], tone: "base" },
          { id: "a3", label: "3비트", role: "64.5", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "q34", to: "a4" }, { from: "a4", to: "a3" }],
        marks: [{ x: 144, y: R[2] + 24, text: "16비트 기준 65.2", tone: "muted", anchor: "middle" }],
        highlight: ["a4", "a3"],
      },
      takeaway: "3~4비트에서는 점수가 **거의 같습니다**",
      narration: "같은 3B 모델에서 4비트는 65.4, 3비트는 64.5로 16비트 65.2와 거의 같거나 1점 안쪽입니다.",
      mentions: ["4비트", "3비트"],
    },
    {
      label: "2비트 점수",
      title: "2비트부터 점수가 내려갑니다",
      subtitle: "16비트 65.2에서 삼진 61.9까지",
      diagram: {
        nodes: [
          { id: "a4", label: "4비트", role: "65.4", x: C[0], y: R[0], tone: "muted" },
          { id: "a3", label: "3비트", role: "64.5", x: C[1], y: R[0], tone: "muted" },
          { id: "a2", label: "2비트", role: "63.2", x: C[0], y: R[1], tone: "accent" },
          { id: "a158", label: "삼진", role: "61.9", x: C[1], y: R[1], tone: "warn" },
        ],
        edges: [{ from: "a4", to: "a3" }, { from: "a2", to: "a158" }],
        marks: [{ x: 144, y: R[2] + 24, text: "16비트 기준 65.2", tone: "muted", anchor: "middle" }],
        highlight: ["a2", "a158"],
      },
      takeaway: "같은 크기에서 **내려갈수록** 점수가 낮습니다",
      narration: "같은 3B 모델에서 2비트는 63.2, 삼진은 61.9입니다. 16비트 65.2와 비교하면 삼진이 3.3점 낮습니다.",
      mentions: ["2비트", "삼진"],
    },
    {
      label: "크기",
      title: "그래도 같은 바이트에서는 이길 수 있습니다",
      subtitle: "2비트 1B 대 4비트 600M",
      diagram: {
        nodes: [
          { id: "a2", label: "2비트", role: "63.2", x: C[0], y: R[0], tone: "muted" },
          { id: "b2", label: "2비트 1B", role: "61.0점·0.25GB", x: C[1], y: R[0], tone: "accent" },
          { id: "b4", label: "4비트 600M", role: "59.2점·0.30GB", x: C[1], y: R[1], tone: "muted" },
        ],
        edges: [{ from: "a2", to: "b2", dir: "none" }, { from: "b2", to: "b4", dir: "none" }],
        marks: [{ x: 144, y: R[2] + 24, text: "더 작은데 1.8점 높음", tone: "accent", anchor: "middle" }],
        highlight: ["b2", "b4"],
      },
      takeaway: "바이트가 같다면 **큰 모델을 낮은 비트로** 쓰는 쪽이 이깁니다",
      narration: "2비트 1B는 10억 × 2 ÷ 8 = 0.25GB이고 4비트 600M은 0.30GB입니다. 저자는 더 작은 2비트 1B가 1.8점 높았다고 보고했습니다.",
      mentions: ["2비트 1B", "4비트 600M"],
    },
  ],
};
