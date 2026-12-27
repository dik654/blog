/** 본문 대응: #need 절 머리 흐름. 점수와 문항 수는 설명용 가정이다. */
import type { ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

export const MU_NEED_SHORT: ShortExplainerSpec = {
  id: "ph-mu-need",
  tag: "두 물음",
  question: "무엇을 정할 수 있나?",
  scenes: [
    {
      label: "성능",
      title: "관찰되는 성능을 견준다",
      subtitle: "제품을 고를 때",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "어느 쪽을 쓸까", 0, 0, "accent"), N("perf", "관찰 성능", "오류율·안전", 1, 0, "accent"), N("kind", "제품 선택", "시스템 비교", 0, 1, "muted")],
        edges: [{ from: "claim", to: "perf", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "perf", kind: "request" }],
        highlight: ["perf"],
      },
      takeaway: "제품은 **관찰 성능**으로 견줄 수 있다.",
      narration: "제품을 고를 때는 오류율, 안전성, 새 질문 대응, 근거 제시 같은 관찰 성능이 중요하다.",
      mentions: ["관찰 성능"],
    },
    {
      label: "책임",
      title: "의식을 정하지 않고도 기준을 세운다",
      subtitle: "비교와 책임",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "의식 판정 먼저?", 0, 0, "accent"), N("perf", "관찰 성능", "오류율·안전", 1, 0, "base"), N("duty", "책임 기준", "의식 판단 없이", 0, 1, "accent")],
        edges: [{ from: "claim", to: "duty", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "duty", kind: "request" }],
        highlight: ["duty"],
      },
      takeaway: "의식 결론 없이도 **책임 기준**은 세운다.",
      narration: "의식이 있는지 결론을 내리지 않아도 시스템을 견주고 책임 기준을 세울 수 있다.",
      mentions: ["책임 기준"],
    },
    {
      label: "마음",
      title: "마음 이론은 다른 것을 묻는다",
      subtitle: "뜻과 경험",
      diagram: {
        nodes: [N("claim", "주장 한 줄", "왜 뜻이 되나", 0, 0, "accent"), N("perf", "관찰 성능", "제품의 물음", 1, 0, "store"), N("duty", "책임 기준", "비교 뒤에", 0, 1, "base"), N("mind", "마음 이론", "뜻·경험", 1, 1, "warn")],
        edges: [{ from: "claim", to: "mind", dashed: true, dir: "none" }],
        pulses: [{ from: "claim", to: "mind", kind: "request" }],
        highlight: ["mind"],
      },
      takeaway: "제품 시험이 **마음 이론**의 물음을 풀지는 않는다.",
      narration: "마음 이론은 기호가 왜 세계의 대상을 뜻하는지, 경험이 계산과 어떤 관계인지 묻는다. 관찰 성능을 재는 시험이 이를 저절로 풀지는 않는다.",
      mentions: ["마음 이론", "관찰 성능"],
    },
  ],
};
