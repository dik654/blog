import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: clone(복제 불가와 그 귀결). 복사기 = CNOT(0→00, 1→11). 중첩을 넣으면 (00+11)/√2, 원하던 복사본은 네 칸이 모두 ½.
 * 두 상태의 겹침 = (1/√2)(½+½) = 1/√2, 제곱하면 ½이므로 일치 확률 ½.
 */

const IN = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "in", label: "입력", role, x: C[0], y: R[0], tone });
const COPIER: ShortNode = { id: "copier", label: "복사기", role: "0→00, 1→11", x: C[1], y: R[0], tone: "accent" };
const OUT = (role: string, tone: ShortNode["tone"] = "store"): ShortNode => ({ id: "out", label: "출력", role, x: C[1], y: R[1], tone });
const WANT: ShortNode = { id: "want", label: "원하던 것", role: "네 칸 모두 ½", x: C[0], y: R[1], tone: "base" };
const DIFF: ShortNode = { id: "diff", label: "다름", role: "일치 확률은 ½뿐", x: C[0], y: R[2], w: 284, tone: "warn" };

export const NO_CLONING_SHORT: ShortExplainerSpec = {
  id: "no-cloning-linearity",
  tag: "큐비트 여러 개 · 복제 불가",
  question: "큐비트 상태는 왜 복사가 안 되나?",
  scenes: [
    {
      label: "복사기",
      title: "0과 1은 복사됩니다",
      subtitle: "0이면 00, 1이면 11",
      diagram: {
        nodes: [IN("0 또는 1"), COPIER, OUT("00 또는 11")],
        edges: [{ from: "in", to: "copier" }, { from: "copier", to: "out" }],
        pulses: [{ from: "in", to: "copier", kind: "payload" }, { from: "copier", to: "out", kind: "payload", delay: 0.8 }],
        highlight: ["copier"],
      },
      takeaway: "**복사기**는 0과 1을 정확히 복사합니다",
      narration: "복사기는 입력이 0이면 00을, 1이면 11을 내놓습니다. 0과 1만 넣는 동안은 출력이 입력의 복사본입니다.",
      mentions: ["복사기", "입력", "출력"],
    },
    {
      label: "중첩 넣기",
      title: "중첩을 넣으면 00과 11이 한 상태로 묶입니다",
      subtitle: "연산은 진폭마다 따로 적용됩니다",
      diagram: {
        nodes: [IN("0과 1의 중첩"), COPIER, OUT("(00+11)÷√2", "warn")],
        edges: [{ from: "in", to: "copier" }, { from: "copier", to: "out" }],
        pulses: [{ from: "in", to: "copier", kind: "payload" }, { from: "copier", to: "out", kind: "payload", delay: 0.8 }],
        highlight: ["in", "out"],
      },
      takeaway: "중첩을 넣으면 출력은 **00 + 11**입니다",
      narration: "입력이 0과 1의 중첩이면 복사기는 진폭마다 규칙을 적용해 00과 11을 한 상태로 묶어 냅니다. 출력은 두 복사본이 아니라 00과 11의 합입니다.",
      mentions: ["입력", "출력", "복사기"],
    },
    {
      label: "원하던 것",
      title: "진짜 복사본이라면 네 칸이 모두 ½입니다",
      subtitle: "(0+1)(0+1)을 펼친 표",
      diagram: {
        nodes: [IN("0과 1의 중첩", "muted"), COPIER, OUT("(00+11)÷√2", "warn"), WANT],
        edges: [{ from: "in", to: "copier" }, { from: "copier", to: "out" }],
        highlight: ["want"],
      },
      takeaway: "진짜 복사본은 **네 칸 모두 ½**입니다",
      narration: "입력의 복사본 두 개를 나란히 놓은 상태를 펼치면 네 칸에 모두 ½가 들어갑니다. 이것이 복사기가 내놓아야 할 원하던 것입니다.",
      mentions: ["원하던 것", "복사기"],
    },
    {
      label: "비교",
      title: "둘은 다른 상태입니다",
      subtitle: "겹침 0.71, 제곱하면 ½",
      diagram: {
        nodes: [IN("0과 1의 중첩", "muted"), COPIER, OUT("(00+11)÷√2", "muted"), WANT, DIFF],
        edges: [{ from: "in", to: "copier" }, { from: "copier", to: "out" }, { from: "want", to: "out", dir: "both" }],
        highlight: ["diff"],
      },
      takeaway: "출력은 원하던 것과 **일치 확률 ½**뿐입니다",
      narration: "출력과 원하던 것의 겹침은 0.71이고 제곱한 일치 확률은 ½입니다. 두 상태가 다름을 뜻하고, 복사기는 복사가 아니라 얽힘을 만들었습니다.",
      mentions: ["출력", "원하던 것", "다름"],
    },
    {
      label: "귀결",
      title: "복사가 막히면 증폭도 다수결도 막힙니다",
      subtitle: "그래서 설계가 달라집니다",
      diagram: {
        nodes: [IN("0과 1의 중첩", "muted"), COPIER, OUT("(00+11)÷√2", "muted"), WANT, DIFF,
          { id: "amp", label: "증폭기 없음", role: "복사 못 함", x: C[0], y: R[3], tone: "accent" },
          { id: "vote", label: "다수결 불가", role: "복사 대신 얽힘", x: C[1], y: R[3], tone: "accent" }],
        edges: [{ from: "in", to: "copier" }, { from: "copier", to: "out" }, { from: "want", to: "out", dir: "both" }],
        highlight: ["amp", "vote"],
      },
      takeaway: "**증폭기 없음**과 **다수결 불가**가 따라옵니다",
      narration: "복제가 안 되므로 광섬유 중간에 신호를 복사해 다시 보내는 증폭기를 둘 수 없고, 세 번 복사해 다수결로 오류를 고치는 방법도 쓸 수 없습니다. 거리 한계와 오류 정정 설계가 여기서 나옵니다.",
      mentions: ["증폭기 없음", "다수결 불가"],
    },
  ],
};
