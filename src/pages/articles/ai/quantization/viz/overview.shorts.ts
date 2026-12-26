import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #overview — codebook에 올리는 일과 “4-bit”라는 이름이 말하지 않는 것.
 * x = 0.7, s = 0.5, z = 0은 본문의 예(설명용 가정)다.
 */
const X: ShortNode = { id: "x", label: "실수", role: "x = 0.7", x: C[0], y: R[0], tone: "store" };
const Q: ShortNode = { id: "q", label: "code", role: "q = 1", x: C[1], y: R[0], tone: "accent" };
const BACK: ShortNode = { id: "back", label: "복원값", role: "0.5", x: C[1], y: R[1], tone: "accent" };

export const QUANT_OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "quant-codebook",
  tag: "양자화 · 계약",
  question: "실수는 어떻게 code가 될까?",
  scenes: [
    {
      label: "한 값",
      title: "연속된 실수 하나에서 출발한다",
      subtitle: "s = 0.5, z = 0인 예",
      diagram: {
        nodes: [X, { id: "book", label: "codebook", role: "유한한 code", x: C[1], y: R[0], tone: "base" }],
        edges: [{ from: "x", to: "book" }],
        pulses: [{ from: "x", to: "book", kind: "request" }],
        marks: [{ x: 144, y: R[1] + 24, text: "0.7 ÷ 0.5 = 1.4", tone: "accent", anchor: "middle" }],
        highlight: ["book"],
      },
      takeaway: "실수는 **codebook**의 한 칸에 올라간다",
      narration: "실수 0.7을 유한한 codebook에 올린다. 눈금 한 칸의 폭 s가 0.5이면 0.7은 눈금 좌표 1.4에 놓인다.",
      mentions: ["실수", "codebook"],
    },
    {
      label: "code",
      title: "가까운 code 1을 골라 저장한다",
      subtitle: "round(1.4) = 1",
      diagram: {
        nodes: [X, Q],
        edges: [{ from: "x", to: "q" }],
        pulses: [{ from: "x", to: "q", kind: "payload" }],
        marks: [{ x: 144, y: R[1] + 24, text: "저장: q = 1과 s, z", tone: "accent", anchor: "middle" }],
        highlight: ["q"],
      },
      takeaway: "저장하는 것은 **code**와 s, z다",
      narration: "1.4를 반올림한 code 1을 저장한다. 0.7이라는 원래 값은 남지 않고, 배율 s와 zero-point z를 함께 적어 둔다.",
      mentions: ["code"],
    },
    {
      label: "복원",
      title: "되돌리면 0.5라서 0.2만큼 어긋난다",
      subtitle: "s × (q − z)",
      diagram: {
        nodes: [X, Q, BACK],
        edges: [{ from: "x", to: "q" }, { from: "q", to: "back" }],
        pulses: [{ from: "q", to: "back", kind: "payload" }],
        marks: [{ x: 70, y: R[1] + 24, text: "오차 0.2", tone: "warn", anchor: "middle" }],
        highlight: ["back"],
      },
      takeaway: "**복원값** 0.5는 원래 0.7과 다르다",
      narration: "복원값은 0.5 × 1 = 0.5다. 저장량은 줄었지만 0.7과의 차이 0.2가 근사 오차로 남는다.",
      mentions: ["복원값", "0.2"],
    },
    {
      label: "4-bit",
      title: "bit 수만으로는 나머지를 알 수 없다",
      subtitle: "이름에 담기지 않는 것",
      diagram: {
        nodes: [X, Q, BACK, { id: "bit", label: "4-bit", role: "code 16개", x: C[0], y: R[2], tone: "muted" }],
        edges: [{ from: "x", to: "q" }, { from: "q", to: "back" }],
        marks: [{ x: 144, y: R[3] + 24, text: "범위·반올림·kernel은 따로", tone: "warn", anchor: "middle" }],
        highlight: ["bit"],
      },
      takeaway: "**4-bit**는 code 수만 말한다",
      narration: "4-bit라는 말은 code가 16개라는 뜻일 뿐이다. 배율을 어디까지 함께 쓰는지, 반올림 규칙과 kernel이 무엇인지는 따로 정해야 한다.",
      mentions: ["4-bit"],
    },
  ],
};
