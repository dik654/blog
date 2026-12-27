// 절 머리 그림: elections/electoral-systems #boundary. 어느 제도가 옳은지는 그림에서도 정하지 않는다.
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const major: ShortNode = { id: "major", x: C[0], y: R[0], label: "다수제", role: "과반↑ 빠진 표" };
const prop: ShortNode = { id: "prop", x: C[0], y: R[1], label: "비례제", role: "반영↑ 협상↑" };
const voter: ShortNode = { id: "voter", x: C[1], y: R[1], label: "유권자", role: "표를 다르게 씀" };
const next: ShortNode = { id: "next", x: C[1], y: R[0], label: "집계의 한계", role: "다음 글" };
const on = (node: ShortNode): ShortNode => ({ ...node, tone: "accent" });

export const BOUNDARY_FLOW: ShortExplainerSpec = {
  id: "pl-es-boundary",
  tag: "남는 질문",
  question: "어느 제도가 옳을까?",
  scenes: [
    {
      label: "두 제도",
      title: "두 제도는 얻는 것과 버리는 것이 다르다",
      subtitle: "기준 하나로는 못 정한다",
      diagram: { nodes: [on(major), on(prop)], edges: [{ from: "major", to: "prop", dir: "none" }], highlight: ["major", "prop"] },
      takeaway: "**다수제**와 **비례제**는 버리는 것이 다르다.",
      narration: "다수제는 단독 과반이 나올 가능성을 높이는 대신 많은 표를 의석으로 못 바꿀 수 있다. 비례제는 더 많은 표를 반영하지만 정부 구성 협상이 늘 수 있다.",
      mentions: ["다수제", "비례제"],
    },
    {
      label: "가정",
      title: "득표율도 제도의 영향을 받는다",
      subtitle: "선호 고정은 계산의 가정",
      diagram: { nodes: [major, prop, on(voter)], edges: [{ from: "major", to: "prop", dir: "none" }, { from: "prop", to: "voter" }], pulses: [{ from: "prop", to: "voter", kind: "request" }], highlight: ["voter"] },
      takeaway: "**유권자**는 규칙을 보고 표를 다르게 쓴다.",
      narration: "앞의 계산은 선호가 고정되어 있고 제도는 세는 방법만 바꾼다고 가정했다. 실제로는 유권자도 규칙을 보므로 득표율 자체가 달라진다.",
      mentions: ["유권자"],
    },
    {
      label: "다음",
      title: "셈 자체가 뜻을 담을 수 있는가",
      subtitle: "선택지가 셋 이상일 때",
      diagram: { nodes: [major, prop, voter, on(next)], edges: [{ from: "major", to: "prop", dir: "none" }, { from: "prop", to: "voter" }, { from: "voter", to: "next" }], pulses: [{ from: "voter", to: "next", kind: "request" }], highlight: ["next"] },
      takeaway: "**집계의 한계**는 다음 글에서 따진다.",
      narration: "선택지가 셋 이상이면 어떤 집계 규칙도 피하지 못하는 이상한 일들이 생긴다. 집계의 한계는 다음 글의 몫이다.",
      mentions: ["집계의 한계"],
    },
  ],
};
