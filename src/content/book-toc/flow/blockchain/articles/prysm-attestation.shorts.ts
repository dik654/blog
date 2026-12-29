// 장면 1 overview, 장면 2 attestation-creation, 장면 3 aggregation, 장면 4 pool-inclusion
// validator 17·slot 352·B352·subnet 2는 본문이 설명용으로 둔 값이다.
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

type Box = readonly [label: string, role: string, column: 0 | 1, row: 0 | 1 | 2 | 3, from?: number];

// 첫 상자는 장 흐름 그림에서 이어받은 "내가 본 블록"이다. 모든 장면에서 같은 자리와 색을 지킨다.
function view(count: number, added: number): ShortDiagram {
  const all: readonly Box[] = [
    ["내가 본 블록", "B352", 0, 0],
    ["서명한 표", "validator 17", 0, 1, 0],
    ["맡은 임무", "slot 352", 1, 0, 0],
    ["충돌 확인", "제출 전", 1, 1, 1],
    ["subnet 2", "전파 통로", 1, 2, 3],
    ["모인 표", "같은 내용", 0, 2, 4],
    ["후보 pool", "포함 대기", 0, 3, 5],
    ["블록 본문", "합의 입력", 1, 3, 6],
  ];
  const shown = all.slice(0, count);
  const nodes: ShortNode[] = shown.map(([label, role, column, row], i) => ({
    id: "n" + i, label, role, x: C[column], y: R[row], tone: i === 0 ? "accent" : "base",
  }));
  const edges = shown.flatMap(([, , , , from], i) => (from === undefined ? [] : [{ from: "n" + from, to: "n" + i }]));
  return {
    zoom: { path: ["4권 합의 노드", "2부 제안과 표", "3장 검증자 업무"], origin: { x: 66, y: 99 } },
    nodes, edges,
    pulses: edges.slice(-added).map((edge, i) => ({ ...edge, kind: "payload" as const, delay: i * 0.18 })),
    highlight: nodes.slice(count - added).map((node) => node.id),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc134",
  tag: "투표 전파",
  question: "내 표는 어디로 갈까?",
  scenes: [
    {
      label: "한 표",
      title: "내가 본 블록을 표에 담는다",
      subtitle: "내가 본 블록 → 서명한 표",
      diagram: view(2, 1),
      takeaway: "**내가 본 블록**이 서명한 표 안에 들어간다",
      narration: "validator 17은 블록 B352를 보고 표를 만들어 서명한다. 서명했다고 곧바로 chain에 반영되지는 않는다.",
      mentions: ["내가 본 블록", "서명한 표", "B352", "validator 17"],
    },
    {
      label: "서명",
      title: "임무를 확인하고 충돌을 막는다",
      subtitle: "slot 352 → 제출 전 확인",
      diagram: view(4, 2),
      takeaway: "**충돌 확인**을 거친 표만 내보낸다",
      narration: "slot 352의 맡은 임무를 확인하고, 과거 서명과 부딪치지 않는지 충돌 확인을 거쳐 표를 제출한다.",
      mentions: ["맡은 임무", "충돌 확인", "slot 352"],
    },
    {
      label: "집계",
      title: "나눠 보낸 표를 다시 모은다",
      subtitle: "subnet 2 → 모인 표",
      diagram: view(6, 2),
      takeaway: "**모인 표**는 같은 내용의 서명만 합친다",
      narration: "표는 전파 통로 subnet 2로 가고, 집계 담당이 내용이 같은 표들을 하나의 모인 표로 합친다.",
      mentions: ["subnet 2", "모인 표"],
    },
    {
      label: "포함",
      title: "블록에 실려야 합의에 쓰인다",
      subtitle: "후보 pool → 블록 본문",
      diagram: view(8, 2),
      takeaway: "**블록 본문**에 들어가야 합의의 입력이 된다",
      narration: "모인 표는 후보 pool에서 기다리고, 제안자가 골라 블록 본문에 실으면 합의의 입력이 된다.",
      mentions: ["모인 표", "후보 pool", "블록 본문"],
    },
  ],
};
