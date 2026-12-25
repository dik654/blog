import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: quarterly(2절) → same-model(3절).
 * 숫자는 모두 설명용 가정: 문턱 점수 60점을 넘는 가장 싼 모델의 출력 단가 30달러(100만 토큰당), 분기마다 47퍼센트 하락.
 *   30 × 0.53 = 15.9, 15.9 × 0.53 = 8.43, 한 해 30 × 0.53^4 = 2.37, 30 ÷ 2.37 = 12.7배.
 */
export const PRICE_THRESHOLD_SHORT: ShortExplainerSpec = {
  id: "price-same-score",
  tag: "가격 추세 · 같은 점수",
  question: "같은 점수의 값이 해마다 얼마씩 내려가는지 어떻게 잴까?",
  scenes: [
    {
      label: "문턱",
      title: "점수 60을 넘는 모델 가운데 가장 싼 것",
      subtitle: "모델 값이 아니라 문턱의 값을 잽니다",
      diagram: {
        nodes: [
          { id: "bar", label: "문턱 점수", role: "60점", x: C[0], y: R[0], tone: "accent" },
          { id: "cheap", label: "가장 싼 모델", role: "30달러", x: C[1], y: R[0], tone: "base" },
          { id: "rec", label: "해마다 기록", role: "값만 적음", x: C[0], y: R[1], tone: "muted" },
        ],
        edges: [{ from: "bar", to: "cheap" }, { from: "cheap", to: "rec", dir: "none", dashed: true }],
        pulses: [{ from: "bar", to: "cheap", kind: "request" }],
        highlight: ["bar", "cheap"],
      },
      takeaway: "재는 것은 모델 하나가 아니라 **가장 싼 값**입니다",
      narration: "문턱 점수 60을 넘는 모델 가운데 가장 싼 모델의 출력 단가를 해마다 적습니다. 첫 해에는 30달러라고 가정합니다.",
      mentions: ["문턱 점수", "가장 싼 모델", "30달러"],
    },
    {
      label: "한 분기",
      title: "분기마다 47퍼센트씩 내려갑니다",
      subtitle: "30달러가 15.9달러, 8.43달러로",
      diagram: {
        nodes: [
          { id: "cheap", label: "가장 싼 모델", role: "30달러", x: C[0], y: R[0], tone: "muted" },
          { id: "q1", label: "1분기 뒤", role: "15.9달러", x: C[1], y: R[0], tone: "accent" },
          { id: "q2", label: "2분기 뒤", role: "8.43달러", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "cheap", to: "q1" }, { from: "q1", to: "q2" }],
        marks: [{ x: 144, y: R[2] + 24, text: "분기마다 0.53배", tone: "accent", anchor: "middle" }],
        highlight: ["q1", "q2"],
      },
      takeaway: "한 분기마다 값이 **0.53배**가 됩니다",
      narration: "47퍼센트가 내리면 0.53배가 남습니다. 1분기 뒤에는 15.9달러, 2분기 뒤에는 8.43달러가 됩니다.",
      mentions: ["1분기 뒤", "2분기 뒤", "0.53배"],
    },
    {
      label: "한 해",
      title: "네 분기를 곱하면 연 약 13배입니다",
      subtitle: "30 ÷ 2.37 = 12.7",
      diagram: {
        nodes: [
          { id: "cheap", label: "가장 싼 모델", role: "30달러", x: C[0], y: R[0], tone: "muted" },
          { id: "q4", label: "4분기 뒤", role: "2.37달러", x: C[1], y: R[0], tone: "accent" },
          { id: "ratio", label: "연간 배수", role: "약 12.7배", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "cheap", to: "q4" }, { from: "q4", to: "ratio" }],
        marks: [{ x: 144, y: R[2] + 24, text: "0.53를 네 번 곱함", tone: "accent", anchor: "middle" }],
        highlight: ["q4", "ratio"],
      },
      takeaway: "분기 47퍼센트는 연 **약 12.7배**와 같은 말입니다",
      narration: "0.53을 네 번 곱하면 0.079이고 그 역수가 연간 배수 약 12.7배입니다. 30달러가 4분기 뒤 2.37달러가 되는 셈입니다.",
      mentions: ["4분기 뒤", "연간 배수", "약 12.7배"],
    },
    {
      label: "같은 모델",
      title: "모델 하나의 값은 거의 그대로입니다",
      subtitle: "문턱을 새로 넘은 모델이 값을 끌어내립니다",
      diagram: {
        nodes: [
          { id: "cheap", label: "가장 싼 모델", role: "값 그대로", x: C[0], y: R[0], tone: "muted" },
          { id: "new", label: "새 모델", role: "같은 점수", x: C[1], y: R[0], tone: "accent" },
          { id: "cut", label: "문턱의 값", role: "내려감", x: C[0], y: R[1], tone: "base" },
        ],
        edges: [{ from: "cheap", to: "cut", dir: "none" }, { from: "new", to: "cut" }],
        highlight: ["new", "cut"],
      },
      takeaway: "싸진 것은 같은 물건이 아니라 **새로 문턱을 넘은 물건**입니다",
      narration: "가장 싼 모델의 값은 그대로인데 새 모델이 같은 점수를 더 싸게 냅니다. 그래서 문턱의 값이 내려가고, 내 서비스가 새 모델로 옮겨야 그 이득을 받습니다.",
      mentions: ["가장 싼 모델", "새 모델", "문턱의 값"],
    },
  ],
};
