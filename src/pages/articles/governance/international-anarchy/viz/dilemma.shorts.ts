import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

// 본문 대응: #security-dilemma 절 머리 그림. 방어 조치가 대응을 부르는 순서와 약해지는 조건. 사례는 본문의 가정이다.
export const DILEMMA_SHORT: ShortExplainerSpec = {
  id: "pl-an-dilemma",
  tag: "2. 안보 딜레마",
  question: "왜 둘 다 불안해질까?",
  scenes: [
    {
      label: "방어",
      title: "밀수를 막으려 두 척을 늘린다",
      subtitle: "A국의 뜻은 방어 (가정)",
      diagram: {
        nodes: [
          { id: "a", x: C[0], y: R[0], label: "A국", role: "순찰선 +2척", tone: "accent" },
          { id: "goal", x: C[1], y: R[0], label: "막을 대상", role: "밀수와 해적", tone: "accent" },
        ],
        edges: [{ from: "a", to: "goal" }],
        pulses: [{ from: "a", to: "goal", kind: "request" }],
        marks: [{ x: 144, y: 100, text: "A국의 뜻은 방어" }],
        highlight: ["a", "goal"],
      },
      takeaway: "**A국**에는 밀수와 해적을 막는 방어다.",
      narration: "A국이 밀수와 해적을 막겠다며 순찰선 두 척을 더 띄운다.",
      mentions: ["A국", "순찰선"],
    },
    {
      label: "상대의 눈",
      title: "같은 배가 다르게 보인다",
      subtitle: "의도는 직접 볼 수 없다",
      diagram: {
        nodes: [
          { id: "a", x: C[0], y: R[0], label: "A국", role: "순찰선 +2척", tone: "base" },
          { id: "goal", x: C[1], y: R[0], label: "막을 대상", role: "밀수와 해적", tone: "base" },
          { id: "see", x: C[1], y: R[1], label: "B국의 눈", role: "항로를 막을 힘", tone: "accent" },
        ],
        edges: [{ from: "a", to: "goal" }, { from: "goal", to: "see" }],
        pulses: [{ from: "goal", to: "see", kind: "request" }],
        highlight: ["see"],
      },
      takeaway: "**B국의 눈**에는 항로를 막을 능력이 커진 일이다.",
      narration: "B국의 눈에는 늘어난 두 척이 항로를 막을 힘으로 보인다. 오늘의 방어 장비가 내일 공격에 쓰이지 않는다고 보장할 수 없다.",
      mentions: ["B국의 눈", "항로를 막을"],
    },
    {
      label: "대응",
      title: "B국도 두 척을 늘린다",
      subtitle: "합리적인 대비",
      diagram: {
        nodes: [
          { id: "a", x: C[0], y: R[0], label: "A국", role: "순찰선 +2척", tone: "base" },
          { id: "goal", x: C[1], y: R[0], label: "막을 대상", role: "밀수와 해적", tone: "base" },
          { id: "see", x: C[1], y: R[1], label: "B국의 눈", role: "항로를 막을 힘", tone: "base" },
          { id: "b", x: C[0], y: R[1], label: "B국", role: "순찰선 +2척", tone: "accent" },
        ],
        edges: [{ from: "a", to: "goal" }, { from: "goal", to: "see" }, { from: "see", to: "b" }],
        pulses: [{ from: "see", to: "b", kind: "request" }],
        highlight: ["b"],
      },
      takeaway: "악의가 없어도 **B국**은 대응할 이유가 생긴다.",
      narration: "B국도 순찰선을 두 척 늘린다. 자신을 지키려는 선택이다.",
      mentions: ["B국", "순찰선"],
    },
    {
      label: "안보 딜레마",
      title: "더 쓰고도 더 불안하다",
      subtitle: "상대 전력도 커졌다",
      diagram: {
        nodes: [
          { id: "a", x: C[0], y: R[0], label: "A국", role: "순찰선 +2척", tone: "base" },
          { id: "goal", x: C[1], y: R[0], label: "막을 대상", role: "밀수와 해적", tone: "base" },
          { id: "see", x: C[1], y: R[1], label: "B국의 눈", role: "항로를 막을 힘", tone: "base" },
          { id: "b", x: C[0], y: R[1], label: "B국", role: "순찰선 +2척", tone: "base" },
          { id: "both", x: C[0], y: R[2], label: "양쪽", role: "더 쓰고 더 불안", tone: "accent" },
        ],
        edges: [{ from: "a", to: "goal" }, { from: "goal", to: "see" }, { from: "see", to: "b" }, { from: "b", to: "both" }],
        pulses: [{ from: "b", to: "both", kind: "request" }],
        marks: [{ x: 216, y: 173, text: "안보 딜레마" }],
        highlight: ["both"],
      },
      takeaway: "서로의 대비가 **양쪽**을 덜 안전하게 만든다.",
      narration: "양쪽은 돈을 전보다 더 쓰면서도 상대 전력이 커져 더 불안하다. 이 구조가 안보 딜레마다.",
      mentions: ["양쪽"],
    },
    {
      label: "약해지는 때",
      title: "방어만 되는 장비라면",
      subtitle: "능력과 배치를 본다",
      diagram: {
        nodes: [
          { id: "a", x: C[0], y: R[0], label: "A국", role: "순찰선 +2척", tone: "base" },
          { id: "goal", x: C[1], y: R[0], label: "막을 대상", role: "밀수와 해적", tone: "base" },
          { id: "see", x: C[1], y: R[1], label: "B국의 눈", role: "항로를 막을 힘", tone: "base" },
          { id: "b", x: C[0], y: R[1], label: "B국", role: "순찰선 +2척", tone: "base" },
          { id: "both", x: C[0], y: R[2], label: "양쪽", role: "더 쓰고 더 불안", tone: "base" },
          { id: "diff", x: C[1], y: R[2], label: "구별되면", role: "딜레마가 약해짐", tone: "accent" },
        ],
        edges: [{ from: "a", to: "goal" }, { from: "goal", to: "see" }, { from: "see", to: "b" }, { from: "b", to: "both" }, { from: "both", to: "diff", dashed: true }],
        marks: [{ x: 216, y: 135, text: "안보 딜레마" }],
        highlight: ["diff"],
      },
      takeaway: "공격과 **구별되면** 딜레마가 약해진다.",
      narration: "먼바다 공격에는 쓸 수 없고 해협 구조에만 맞는 장비라면 위협이 작다. 방어와 공격이 구별되면 딜레마는 약해진다.",
      mentions: ["구별되면", "딜레마"],
    },
  ],
};
