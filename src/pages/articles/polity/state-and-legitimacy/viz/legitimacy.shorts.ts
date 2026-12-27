import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const all: ShortNode = { id: "all", label: "모든 사람", role: "규칙 적용", x: (C[0] + C[1]) / 2, y: R[0] };
const own: ShortNode = { id: "own", label: "스스로 따름", role: "비율 p", x: C[0], y: R[1], tone: "store" };
const force: ShortNode = { id: "force", label: "강제 대상", role: "비율 1−p", x: C[1], y: R[1], tone: "warn" };
const why: ShortNode = { id: "why", label: "따르는 근거", role: "전통·믿음·절차", x: C[0], y: R[2] };
const fact: ShortNode = { id: "fact", label: "받아들여짐", role: "사실 기술", x: C[0], y: R[3], tone: "accent" };
const right: ShortNode = { id: "right", label: "옳다는 평가", role: "다른 층위", x: C[1], y: R[3], tone: "muted" };
const split = [{ from: "all", to: "own" }, { from: "all", to: "force" }];

export const LEGITIMACY_SHORT: ShortExplainerSpec = {
  id: "pl-sl-accept",
  tag: "정당성",
  question: "왜 시키지 않아도 따를까?",
  scenes: [
    {
      label: "감시",
      title: "전부 강제할 수는 없다",
      subtitle: "감시하는 사람도 감시해야 한다",
      diagram: { nodes: [all, force], edges: [{ from: "all", to: "force" }] },
      takeaway: "**모든 사람**을 감시하는 비용은 감당되지 않는다.",
      narration: "강제만으로 통치하려면 모든 사람을 감시하고 위반을 빠짐없이 적발해야 한다. 그 일을 하는 사람도 다시 감시해야 한다.",
      mentions: ["모든 사람"],
    },
    {
      label: "순응",
      title: "대부분이 스스로 따른다",
      subtitle: "강제는 나머지를 다룬다",
      diagram: { nodes: [all, own, force], edges: split, highlight: ["own"] },
      takeaway: "**스스로 따름**이 늘면 강제 대상이 준다.",
      narration: "스스로 따름의 비율이 p라면 강제 대상은 1−p다. 인구 1,000만, 강제 비용 1, 가용 자원 50만인 예에서는 p가 95% 이상이어야 유지된다.",
      mentions: ["스스로 따름", "강제 대상", "1−p"],
    },
    {
      label: "근거",
      title: "마땅하다고 여기는 이유",
      subtitle: "근거는 여러 가지",
      diagram: { nodes: [all, own, force, why], edges: [...split, { from: "why", to: "own" }], highlight: ["why"] },
      takeaway: "**따르는 근거**는 하나가 아니다.",
      narration: "늘 그래 왔다는 전통, 지도자 개인에 대한 믿음, 정해진 절차가 저마다 따르는 근거가 된다.",
      mentions: ["따르는 근거", "전통", "믿음", "절차"],
    },
    {
      label: "구분",
      title: "받아들여짐과 옳음",
      subtitle: "평가가 아니라 사실",
      diagram: { nodes: [all, own, force, why, fact, right], edges: [...split, { from: "why", to: "own" }, { from: "why", to: "fact" }], highlight: ["fact"] },
      takeaway: "**받아들여짐**이 곧 옳다는 평가는 아니다.",
      narration: "정당성은 받아들여짐이라는 사실 기술이지 옳다는 평가가 아니다. 나쁜 체제도 가질 수 있고 좋은 제도도 잃을 수 있다.",
      mentions: ["받아들여짐", "옳다는 평가"],
    },
  ],
};
