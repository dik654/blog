import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

// 본문 대응: #no-sovereign 절 머리 그림. 최종 집행자가 없으면 남는 것을 순서대로 보인다. 사례는 본문의 가정이다.
export const NO_SOVEREIGN_SHORT: ShortExplainerSpec = {
  id: "pl-an-nosov",
  tag: "1. 국제 무정부",
  question: "마지막 집행자가 있을까?",
  scenes: [
    {
      label: "위반 주장",
      title: "A국이 B국의 위반을 말한다",
      subtitle: "순찰선 제한 (가정)",
      diagram: {
        nodes: [
          { id: "a", x: C[0], y: R[0], label: "A국", role: "위반이라 주장", tone: "accent" },
          { id: "b", x: C[1], y: R[0], label: "B국", role: "순찰선 제한", tone: "accent" },
        ],
        edges: [{ from: "a", to: "b" }],
        pulses: [{ from: "a", to: "b", kind: "request" }],
        marks: [{ x: 144, y: 100, text: "해협 순찰선 합의" }],
        highlight: ["a", "b"],
      },
      takeaway: "“어겼다”는 **주장**만으로는 다툼이 끝나지 않는다.",
      narration: "A국이 B국이 순찰선 제한을 어겼다고 주장해도 그 말이 곧 판정이 되지는 않는다.",
      mentions: ["A국", "B국"],
    },
    {
      label: "빈자리",
      title: "위에서 끝내 줄 곳이 없다",
      subtitle: "국내 법원과 다른 점",
      diagram: {
        nodes: [
          { id: "a", x: C[0], y: R[0], label: "A국", role: "위반이라 주장", tone: "base" },
          { id: "b", x: C[1], y: R[0], label: "B국", role: "순찰선 제한", tone: "base" },
          { id: "top", x: C[1], y: R[1], label: "최종 집행자", role: "두 나라 위에 없다", tone: "accent" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "top", to: "b", dashed: true }],
        highlight: ["top"],
      },
      takeaway: "재판·중재는 있어도 **최종 집행자**는 자동으로 서지 않는다.",
      narration: "국제재판과 중재가 있어도 당사국이 관할과 절차를 받아들이는 범위가 중요하다. 마지막 말이 되는 최종 집행자의 자리는 비어 있다.",
      mentions: ["최종 집행자"],
    },
    {
      label: "자력구제",
      title: "마지막에는 스스로 지킨다",
      subtitle: "A국의 대비",
      diagram: {
        nodes: [
          { id: "a", x: C[0], y: R[0], label: "A국", role: "위반이라 주장", tone: "base" },
          { id: "b", x: C[1], y: R[0], label: "B국", role: "순찰선 제한", tone: "base" },
          { id: "top", x: C[1], y: R[1], label: "최종 집행자", role: "두 나라 위에 없다", tone: "base" },
          { id: "self", x: C[0], y: R[1], label: "자력구제", role: "스스로 대비", tone: "accent" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "top", to: "b", dashed: true }, { from: "top", to: "self" }],
        pulses: [{ from: "top", to: "self", kind: "request" }],
        highlight: ["self"],
      },
      takeaway: "기댈 곳이 자신뿐인 상태가 **자력구제**다.",
      narration: "지금 B국에 공격 의도가 없어도 다음 정부까지 같으리라는 보장은 없다. 그래서 A국은 자력구제를 염두에 둔다.",
      mentions: ["A국", "자력구제"],
    },
    {
      label: "남는 대비",
      title: "합의를 지켜도 남겨 둔다",
      subtitle: "늘 전쟁이라는 뜻은 아니다",
      diagram: {
        nodes: [
          { id: "a", x: C[0], y: R[0], label: "A국", role: "위반이라 주장", tone: "base" },
          { id: "b", x: C[1], y: R[0], label: "B국", role: "순찰선 제한", tone: "base" },
          { id: "top", x: C[1], y: R[1], label: "최종 집행자", role: "두 나라 위에 없다", tone: "base" },
          { id: "self", x: C[0], y: R[1], label: "자력구제", role: "스스로 대비", tone: "base" },
          { id: "gear", x: C[0], y: R[2], label: "감시 장비", role: "최소 순찰 전력", tone: "accent" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "top", to: "b", dashed: true }, { from: "top", to: "self" }, { from: "self", to: "gear" }],
        pulses: [{ from: "self", to: "gear", kind: "request" }],
        highlight: ["gear"],
      },
      takeaway: "**감시 장비**를 두는 것이 곧 공격하겠다는 뜻은 아니다.",
      narration: "B국이 합의를 지켜도 A국은 감시 장비와 최소 순찰 전력을 남겨 둔다. 마지막 안전장치를 남에게 온전히 맡길 수 없기 때문이다.",
      mentions: ["감시 장비", "최소 순찰 전력"],
    },
  ],
};
