import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

// 본문 대응: #what-binds. 판결문에서 다음 사건으로 넘어가는 층을 가른다. 사건과 판단은 가정 사례다.
const node = (id: string, col: 0 | 1, row: 0 | 1 | 2 | 3, label: string, role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({
  id, x: C[col], y: R[row], label, role, tone,
});

const CASE = node("case", 0, 0, "사건 한 건", "킥보드 판결");
const RESULT = node("result", 1, 0, "결론", "출입 제한 적법");
const ASK = node("ask", 1, 1, "법적 질문", "금지 대상인가");
const FACT = node("fact", 0, 1, "중요한 사실", "보행자 충돌");
const REASON = node("reason", 1, 2, "필요한 이유", "목적과 연결");
const ASIDE = node("aside", 0, 2, "곁들인 말", "모두 금지", "muted");
const NEXT = node("next", 1, 3, "다음 사건", "구급차");

const accent = (item: ShortNode): ShortNode => ({ ...item, tone: "accent" });

const diagram = (
  nodes: readonly ShortNode[],
  links: readonly (readonly [string, string])[],
  highlight: readonly string[],
): ShortScene["diagram"] => {
  const [from, to] = links[links.length - 1];
  return {
    nodes: nodes.map((item) => (highlight.includes(item.id) ? accent(item) : item)),
    edges: links.map(([a, b]) => ({ from: a, to: b, dashed: a === "aside" })),
    pulses: [{ from, to, kind: "request" }],
    highlight,
  };
};

export const WHAT_BINDS_SHORT: ShortExplainerSpec = {
  id: "pl-law-prec-bind",
  tag: "판결문 읽기",
  question: "무엇이 다음 사건으로 갈까?",
  scenes: [
    {
      label: "결론",
      title: "결론만으로는 범위를 알 수 없다",
      subtitle: "(가정) 전동 킥보드 사건",
      diagram: diagram([CASE, RESULT, NEXT], [["case", "result"], ["result", "next"]], ["result"]),
      takeaway: "**결론**은 그 사건에서 누가 무엇을 얻고 잃었는지를 말한다",
      narration: "전동 킥보드 운전자에 대한 출입 제한이 적법하다는 결론이 나왔다고 하자. 이 결론만 다음 사건에 그대로 붙일 수는 없다.",
      mentions: ["결론"],
    },
    {
      label: "질문과 사실",
      title: "무엇을 물었고 무엇이 중요했나",
      subtitle: "결론을 뒤에서 받치는 것",
      diagram: diagram([CASE, RESULT, NEXT, ASK, FACT], [["case", "result"], ["result", "ask"], ["ask", "fact"]], ["ask", "fact"]),
      takeaway: "**법적 질문**과 **중요한 사실**을 함께 읽는다",
      narration: "법원이 답한 법적 질문은 무엇이었고, 그 답에 어떤 중요한 사실이 필요했는지를 함께 본다.",
      mentions: ["법적 질문", "중요한 사실"],
    },
    {
      label: "필요한 이유",
      title: "결론을 지탱한 이유를 꺼낸다",
      subtitle: "영미법의 판결 이유 설명",
      diagram: diagram([CASE, RESULT, NEXT, ASK, FACT, REASON], [["case", "result"], ["result", "ask"], ["ask", "fact"], ["ask", "reason"]], ["reason"]),
      takeaway: "넘어갈 후보는 **필요한 이유**다",
      narration: "개인 이동용 동력 장치가 보행자 충돌 위험을 만든다는 점이 금지 목적과 연결됐다. 이 필요한 이유의 넓이는 뒤 사건에서 다시 다툴 수 있다.",
      mentions: ["필요한 이유", "보행자 충돌"],
    },
    {
      label: "곁들인 말",
      title: "넓은 말은 같은 힘을 갖지 않는다",
      subtitle: "방론은 설득할 수는 있다",
      diagram: diagram(
        [CASE, RESULT, ASK, FACT, REASON, ASIDE, NEXT],
        [["case", "result"], ["result", "ask"], ["ask", "fact"], ["ask", "reason"], ["aside", "next"], ["reason", "next"]],
        ["aside", "next"],
      ),
      takeaway: "**곁들인 말**은 구속하는 이유와 가려 읽는다",
      narration: "동력 장치는 모두 안 된다는 넓은 언급은 결론에 없어도 되었던 곁들인 말이다. 다음 사건의 법원을 설득할 수는 있어도 구속력은 같지 않다. 둘의 경계는 판결문에 표시돼 있지 않다.",
      mentions: ["곁들인 말", "다음 사건"],
    },
  ],
};
