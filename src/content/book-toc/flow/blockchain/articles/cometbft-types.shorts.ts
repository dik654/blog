// 장면 1 overview, 장면 2 block-header, 장면 3 vote-commit, 장면 4 validator-set
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const positions = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

function trace(cells: readonly Cell[]): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([label, role, tone], i) => ({
    id: "step" + i, x: C[positions[i][0]], y: R[positions[i][1]], label, role,
    tone: tone ?? (i === 0 ? "accent" : "base"),
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    zoom: { path: ["5권 앱과 합의", "1부 블록 전달", "1장 역할 구분"], origin: { x: 66, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.slice(-1).map((edge) => ({ ...edge, kind: "request" as const })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc-cbft-types",
  tag: "블록과 표",
  question: "이 표는 어느 블록의 표?",
  scenes: [
    {
      label: "표 모으기",
      title: "블록 B41에 표가 모이다",
      subtitle: "높이 41에서 A는 40, B는 35, C는 25를 가진다.",
      diagram: trace([["블록과 표", "블록 B41"], ["검증자 명단", "40·35·25"], ["A와 B의 표", "합쳐서 75"], ["결정 증거", "Commit", "store"]]),
      takeaway: "**A와 B의 표**가 같은 블록을 가리키면 75가 모인다.",
      narration: "블록과 표를 짝지어 읽는다. 검증자 명단에서 각자의 voting power를 찾고, 결정 증거가 무엇을 묶는지 따라간다.",
      mentions: ["블록과 표", "검증자 명단", "결정 증거"],
    },
    {
      label: "블록 이름",
      title: "Header hash가 블록의 이름이 되다",
      subtitle: "B41 → Header hash HB41",
      diagram: trace([["블록과 표", "블록 B41"], ["네 부분", "Header 등"], ["Header 칸", "정한 순서"], ["블록 ID", "HB41", "store"]]),
      takeaway: "**Header 칸**의 값이 달라지면 **HB41**도 달라진다.",
      narration: "B41의 네 부분 가운데 Header를 골라 칸의 값을 정한 순서대로 묶는다. 그 결과가 블록 ID다.",
      mentions: ["Header 칸", "HB41", "블록 ID", "네 부분"],
    },
    {
      label: "표 세기",
      title: "같은 블록에 낸 표만 더하다",
      subtitle: "A 40 + B 35 = 75",
      diagram: trace([["블록과 표", "블록 B41"], ["서명한 내용", "HB41 등"], ["A의 표", "power 40"], ["B의 표", "power 35"], ["모인 power", "75/100"], ["Commit", "2/3 초과", "store"]]),
      takeaway: "**75/100**은 2/3를 넘으므로 **Commit**이 성립한다.",
      narration: "서명한 내용이 같은지 확인한 뒤 A의 표와 B의 표를 검증자마다 한 번씩 더한다.",
      mentions: ["서명한 내용", "A의 표", "B의 표", "75/100", "Commit"],
    },
    {
      label: "명단",
      title: "세는 값과 고르는 값을 나누다",
      subtitle: "당시 명단은 검증에, priority는 다음 제안자에 쓴다.",
      diagram: trace([["블록과 표", "블록 B41"], ["당시 명단", "높이 41"], ["표의 무게", "power 75"], ["다음 제안자", "priority"], ["상충한 표", "같은 차례"], ["확인된 증거", "앱에 전달", "store"]]),
      takeaway: "**당시 명단**으로 표를 세고 **priority**로는 제안자를 고른다.",
      narration: "다음 제안자를 고르는 값은 표의 무게와 다르다. 상충한 표는 검증을 거쳐 확인된 증거가 된 뒤 앱에 전달된다.",
      mentions: ["당시 명단", "priority", "다음 제안자", "표의 무게", "상충한 표", "확인된 증거"],
    },
  ],
};
