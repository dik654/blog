import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

// 본문 대응: #shadow 절 머리 그림. 두 선택의 값 → 발각 뒤 → δ → 문턱 → 대입. R=3, T=5, P=1은 본문의 가상 값이다.
export const SHADOW_SHORT: ShortExplainerSpec = {
  id: "pl-an-shadow",
  tag: "3. 반복 협력",
  question: "지킬까, 한 번 어길까?",
  scenes: [
    {
      label: "두 선택",
      title: "올해만 보면 어기는 쪽이 크다",
      subtitle: "해마다 만나는 두 나라 (가정)",
      diagram: {
        nodes: [
          { id: "keep", x: C[0], y: R[0], label: "계속 지키기", role: "해마다 3", tone: "accent" },
          { id: "cheat", x: C[1], y: R[0], label: "한 번 어기기", role: "올해 5", tone: "accent" },
        ],
        marks: [{ x: 144, y: 100, text: "해마다 같은 선택" }],
        highlight: ["keep", "cheat"],
      },
      takeaway: "올해만 보면 **5**가 3보다 크다.",
      narration: "둘 다 제한을 지키면 각각 3을 얻는다. 혼자 몰래 늘리면 올해 5를 얻는다.",
      mentions: ["3", "5"],
    },
    {
      label: "발각 뒤",
      title: "다음 해부터는 둘 다 늘린다",
      subtitle: "대응이 가능하다는 가정",
      diagram: {
        nodes: [
          { id: "keep", x: C[0], y: R[0], label: "계속 지키기", role: "해마다 3", tone: "base" },
          { id: "cheat", x: C[1], y: R[0], label: "한 번 어기기", role: "올해 5", tone: "base" },
          { id: "after", x: C[1], y: R[1], label: "발각 뒤", role: "해마다 1", tone: "accent" },
        ],
        edges: [{ from: "cheat", to: "after" }],
        pulses: [{ from: "cheat", to: "after", kind: "request" }],
        highlight: ["after"],
      },
      takeaway: "**발각 뒤**에는 해마다 1만 남는다.",
      narration: "위반이 발각되면 상대도 순찰선을 늘려, 발각 뒤에는 해마다 1만 얻는다.",
      mentions: ["발각 뒤"],
    },
    {
      label: "미래의 값",
      title: "앞으로의 1을 오늘 얼마로 볼까",
      subtitle: "δ(델타)",
      diagram: {
        nodes: [
          { id: "keep", x: C[0], y: R[0], label: "계속 지키기", role: "해마다 3", tone: "base" },
          { id: "cheat", x: C[1], y: R[0], label: "한 번 어기기", role: "올해 5", tone: "base" },
          { id: "after", x: C[1], y: R[1], label: "발각 뒤", role: "해마다 1", tone: "base" },
          { id: "delta", x: C[0], y: R[1], label: "다음 만남", role: "가치 δ", tone: "accent" },
        ],
        edges: [{ from: "cheat", to: "after" }, { from: "after", to: "delta" }],
        pulses: [{ from: "after", to: "delta", kind: "request" }],
        highlight: ["delta"],
      },
      takeaway: "**다음 만남**이 클수록 잃을 것도 커진다.",
      narration: "다음 만남의 가치를 δ라고 쓴다. 0에 가까우면 다음 해를 거의 보지 않고 1에 가까우면 먼 미래까지 크게 본다.",
      mentions: ["다음 만남", "δ"],
    },
    {
      label: "문턱",
      title: "두 장부가 같아지는 곳",
      subtitle: "(5−3)÷(5−1)",
      diagram: {
        nodes: [
          { id: "keep", x: C[0], y: R[0], label: "계속 지키기", role: "해마다 3", tone: "base" },
          { id: "cheat", x: C[1], y: R[0], label: "한 번 어기기", role: "올해 5", tone: "base" },
          { id: "after", x: C[1], y: R[1], label: "발각 뒤", role: "해마다 1", tone: "base" },
          { id: "delta", x: C[0], y: R[1], label: "다음 만남", role: "가치 δ", tone: "base" },
          { id: "gate", x: C[0], y: R[2], label: "문턱", role: "δ=0.5", tone: "accent" },
        ],
        edges: [{ from: "cheat", to: "after" }, { from: "after", to: "delta" }, { from: "delta", to: "gate" }],
        pulses: [{ from: "delta", to: "gate", kind: "request" }],
        highlight: ["gate"],
      },
      takeaway: "**문턱** 0.5보다 크면 지키는 편이 유리하다.",
      narration: "문턱은 (5−3)÷(5−1)로 0.5다. δ가 이보다 크면 계속 지키는 값이 크고, 작으면 어기는 값이 크다.",
      mentions: ["문턱", "0.5"],
    },
    {
      label: "크게 볼 때",
      title: "δ=0.8로 놓아 보면",
      subtitle: "0.3일 때는 4.29 대 5.43",
      diagram: {
        nodes: [
          { id: "keep", x: C[0], y: R[0], label: "계속 지키기", role: "해마다 3", tone: "base" },
          { id: "cheat", x: C[1], y: R[0], label: "한 번 어기기", role: "올해 5", tone: "base" },
          { id: "after", x: C[1], y: R[1], label: "발각 뒤", role: "해마다 1", tone: "base" },
          { id: "delta", x: C[0], y: R[1], label: "다음 만남", role: "가치 δ", tone: "base" },
          { id: "gate", x: C[0], y: R[2], label: "문턱", role: "δ=0.5", tone: "base" },
          { id: "big", x: C[1], y: R[2], label: "δ=0.8", role: "15 대 9", tone: "accent" },
        ],
        edges: [{ from: "cheat", to: "after" }, { from: "after", to: "delta" }, { from: "delta", to: "gate" }, { from: "gate", to: "big" }],
        pulses: [{ from: "gate", to: "big", kind: "request" }],
        highlight: ["big"],
      },
      takeaway: "**0.8**이면 지키기 15, 어기기 9다.",
      narration: "δ가 0.8이면 계속 지킬 때 15, 한 번 어길 때 9다. 위반을 볼 수 없거나 대응할 수 없으면 이 비교는 쓸 수 없다.",
      mentions: ["0.8", "15", "9"],
    },
  ],
};
