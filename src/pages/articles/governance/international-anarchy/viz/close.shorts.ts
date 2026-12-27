import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

// 본문 대응: #boundary 절 머리 그림. 실제 합의를 볼 때 차례로 따질 다섯 가지.
export const CLOSE_SHORT: ShortExplainerSpec = {
  id: "pl-an-close",
  tag: "6. 합의 살피기",
  question: "합의에서 무엇을 볼까?",
  scenes: [
    {
      label: "확인",
      title: "위반을 누가 어떻게 아는가",
      subtitle: "“기구가 강한가”만으로는 부족",
      diagram: {
        nodes: [
          { id: "deal", x: C[0], y: R[0], label: "해협 합의", role: "순찰선 제한", tone: "base" },
          { id: "see", x: C[1], y: R[0], label: "위반 확인", role: "누가, 어떻게", tone: "accent" },
        ],
        edges: [{ from: "deal", to: "see" }],
        pulses: [{ from: "deal", to: "see", kind: "request" }],
        marks: [{ x: 144, y: 100, text: "위반 뒤까지 따진다" }],
        highlight: ["see"],
      },
      takeaway: "**위반 확인**부터 묻는다.",
      narration: "실제 합의를 볼 때는 위반을 누가 어떻게 확인하는지 먼저 따진다. 위반 확인이 안 되면 문턱 계산을 그대로 쓸 수 없다.",
      mentions: ["위반", "확인"],
    },
    {
      label: "대응",
      title: "알았다면 무엇을 할 수 있는가",
      subtitle: "항만 협력 중단·자체 대비",
      diagram: {
        nodes: [
          { id: "deal", x: C[0], y: R[0], label: "해협 합의", role: "순찰선 제한", tone: "base" },
          { id: "see", x: C[1], y: R[0], label: "위반 확인", role: "누가, 어떻게", tone: "base" },
          { id: "act", x: C[1], y: R[1], label: "대응", role: "할 수 있는가", tone: "accent" },
        ],
        edges: [{ from: "deal", to: "see" }, { from: "see", to: "act" }],
        pulses: [{ from: "see", to: "act", kind: "request" }],
        highlight: ["act"],
      },
      takeaway: "알아챈 뒤 **대응**할 길이 있어야 한다.",
      narration: "위반을 확인해도 대응할 수 없으면 약속을 어기는 값은 줄지 않는다.",
      mentions: ["대응", "위반"],
    },
    {
      label: "다음 만남",
      title: "앞으로의 협력이 얼마나 큰가",
      subtitle: "δ와 문턱",
      diagram: {
        nodes: [
          { id: "deal", x: C[0], y: R[0], label: "해협 합의", role: "순찰선 제한", tone: "base" },
          { id: "see", x: C[1], y: R[0], label: "위반 확인", role: "누가, 어떻게", tone: "base" },
          { id: "act", x: C[1], y: R[1], label: "대응", role: "할 수 있는가", tone: "base" },
          { id: "next", x: C[0], y: R[1], label: "다음 만남", role: "얼마나 중요한가", tone: "accent" },
        ],
        edges: [{ from: "deal", to: "see" }, { from: "see", to: "act" }, { from: "act", to: "next" }],
        pulses: [{ from: "act", to: "next", kind: "request" }],
        highlight: ["next"],
      },
      takeaway: "**다음 만남**의 값이 문턱을 넘어야 한다.",
      narration: "다음 만남이 얼마나 중요한지 따진다. 가상 수치의 문턱은 실제 조약의 준수율 예측이 아니다.",
      mentions: ["다음 만남"],
    },
    {
      label: "격차",
      title: "더 얻은 몫이 힘이 되는가",
      subtitle: "상대적 이득",
      diagram: {
        nodes: [
          { id: "deal", x: C[0], y: R[0], label: "해협 합의", role: "순찰선 제한", tone: "base" },
          { id: "see", x: C[1], y: R[0], label: "위반 확인", role: "누가, 어떻게", tone: "base" },
          { id: "act", x: C[1], y: R[1], label: "대응", role: "할 수 있는가", tone: "base" },
          { id: "next", x: C[0], y: R[1], label: "다음 만남", role: "얼마나 중요한가", tone: "base" },
          { id: "gap", x: C[0], y: R[2], label: "이익 격차", role: "힘으로 바뀌는가", tone: "accent" },
        ],
        edges: [{ from: "deal", to: "see" }, { from: "see", to: "act" }, { from: "act", to: "next" }, { from: "next", to: "gap" }],
        pulses: [{ from: "next", to: "gap", kind: "request" }],
        highlight: ["gap"],
      },
      takeaway: "**이익 격차**가 힘이 되면 멈출 수 있다.",
      narration: "둘 다 이익이어도 이익 격차가 미래의 힘으로 바뀐다고 보면 합의를 거부할 수 있다.",
      mentions: ["이익 격차", "힘"],
    },
    {
      label: "비준",
      title: "두 나라 국내를 다 통과하는가",
      subtitle: "정체성·규범은 따로 살핀다",
      diagram: {
        nodes: [
          { id: "deal", x: C[0], y: R[0], label: "해협 합의", role: "순찰선 제한", tone: "base" },
          { id: "see", x: C[1], y: R[0], label: "위반 확인", role: "누가, 어떻게", tone: "base" },
          { id: "act", x: C[1], y: R[1], label: "대응", role: "할 수 있는가", tone: "base" },
          { id: "next", x: C[0], y: R[1], label: "다음 만남", role: "얼마나 중요한가", tone: "base" },
          { id: "gap", x: C[0], y: R[2], label: "이익 격차", role: "힘으로 바뀌는가", tone: "base" },
          { id: "home", x: C[1], y: R[2], label: "국내 비준", role: "범위가 겹치는가", tone: "accent" },
        ],
        edges: [{ from: "deal", to: "see" }, { from: "see", to: "act" }, { from: "act", to: "next" }, { from: "next", to: "gap" }, { from: "gap", to: "home" }],
        pulses: [{ from: "gap", to: "home", kind: "request" }],
        highlight: ["home"],
      },
      takeaway: "**국내 비준** 범위가 겹쳐야 합의가 선다.",
      narration: "각국 국내에서 통과할 범위가 겹치는지 본다. 정체성, 규범, 역사적 기억은 이 모형만으로 다 설명되지 않는다.",
      mentions: ["국내 비준", "범위"],
    },
  ],
};
