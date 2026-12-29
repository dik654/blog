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
  question: "아무 상태나 복사할 수 있을까?",
  scenes: [
    {
      label: "복사기",
      title: "0과 1은 정확히 복사할 수 있다",
      subtitle: "0이면 00, 1이면 11",
      diagram: {
        nodes: [IN("0 또는 1"), COPIER, OUT("00 또는 11")],
        edges: [{ from: "in", to: "copier" }, { from: "copier", to: "out" }],
        pulses: [{ from: "in", to: "copier", kind: "payload" }, { from: "copier", to: "out", kind: "payload", delay: 0.8 }],
        highlight: ["copier"],
      },
      takeaway: "**복사기**는 0과 1을 정확히 복사한다",
      narration: "복사기는 입력이 0이면 00을, 1이면 11을 내놓는다. 두 입력에 한해 출력은 같은 값 두 개다.",
      mentions: ["복사기", "입력", "출력"],
    },
    {
      label: "중첩 넣기",
      title: "중첩을 넣으면 00과 11만 남는다",
      subtitle: "각 항에 복사 규칙을 적용한다",
      diagram: {
        nodes: [IN("0과 1의 중첩"), COPIER, OUT("(00+11)÷√2", "warn")],
        edges: [{ from: "in", to: "copier" }, { from: "copier", to: "out" }],
        pulses: [{ from: "in", to: "copier", kind: "payload" }, { from: "copier", to: "out", kind: "payload", delay: 0.8 }],
        highlight: ["in", "out"],
      },
      takeaway: "중첩을 넣은 출력은 **(00+11)÷√2**다",
      narration: "입력이 (0+1)÷√2일 때도 복사기는 각 항에 같은 규칙을 적용한다. 출력은 00과 11의 진폭만 남은 벨 상태다.",
      mentions: ["입력", "출력", "복사기"],
    },
    {
      label: "원하던 것",
      title: "두 복사본이라면 네 칸이 모두 ½이다",
      subtitle: "(0+1)(0+1)÷2를 펼친 표",
      diagram: {
        nodes: [IN("0과 1의 중첩", "muted"), COPIER, OUT("(00+11)÷√2", "warn"), WANT],
        edges: [{ from: "in", to: "copier" }, { from: "copier", to: "out" }],
        highlight: ["want"],
      },
      takeaway: "두 복사본의 진폭은 **네 칸 모두 ½**이다",
      narration: "복사기로 원하던 것은 같은 입력 두 벌이다. 그런 상태의 표를 직접 채우면 네 칸에 모두 ½이 들어간다.",
      mentions: ["원하던 것", "복사기"],
    },
    {
      label: "비교",
      title: "겹침의 크기를 제곱해 두 상태를 비교한다",
      subtitle: "겹침 0.71, 제곱하면 ½",
      diagram: {
        nodes: [IN("0과 1의 중첩", "muted"), COPIER, OUT("(00+11)÷√2", "muted"), WANT, DIFF],
        edges: [{ from: "in", to: "copier" }, { from: "copier", to: "out" }, { from: "want", to: "out", dir: "both" }],
        highlight: ["diff"],
      },
      takeaway: "원하는 상태인지 확인하면 **일치 확률은 ½**이다",
      narration: "출력과 원하던 것의 겹침은 약 0.71이다. 반올림 전에 제곱하면 ½이어서 두 상태가 다름을 알 수 있다. 실제 출력은 얽힌 상태다.",
      mentions: ["출력", "원하던 것", "다름"],
    },
    {
      label: "중계기",
      title: "똑같이 복사한 뒤 고치는 방법은 쓸 수 없다",
      subtitle: "중계와 오류 정정",
      diagram: {
        nodes: [IN("0과 1의 중첩", "muted"), COPIER, OUT("(00+11)÷√2", "muted"), WANT, DIFF,
          { id: "amp", label: "고전 중계", role: "임의 복제 불가", x: C[0], y: R[3], tone: "accent" },
          { id: "vote", label: "세 벌 복사", role: "얽어서 보호", x: C[1], y: R[3], tone: "accent" }],
        edges: [{ from: "in", to: "copier" }, { from: "copier", to: "out" }, { from: "want", to: "out", dir: "both" }],
        highlight: ["amp", "vote"],
      },
      takeaway: "**세 벌 복사**를 전제로 한 다수결도 막힌다",
      narration: "모르는 상태를 읽고 똑같이 증폭하는 고전 중계 방식은 쓸 수 없다. 세 벌 복사 후 다수결로 오류를 고칠 수도 없다. 그래서 중계와 오류 정정에 얽힘을 활용한다.",
      mentions: ["고전 중계", "세 벌 복사"],
    },
  ],
};
