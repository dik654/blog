// 장면 1 overview, 장면 2 forkhash, 장면 3 validation, 장면 4 release
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];
const positions = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

function trace(cells: readonly Cell[]): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([label, role], i) => ({
    id: "step" + i, x: C[positions[i][0]], y: R[positions[i][1]], label, role,
    tone: i === 0 ? "accent" : i === cells.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    zoom: { path: ["2권 이더리움", "1부 실행 규칙", "1장 명령 실행"], origin: { x: 222, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc06",
  tag: "규칙 대조",
  question: "높이가 달라도 연결할까?",
  scenes: [
    {
      label: "연결 후보",
      title: "두 노드의 높이가 다르다",
      subtitle: "이웃의 주소를 찾으면 서로의 일정을 대조한다",
      diagram: trace([["명령과 주소", "이웃의 표시"], ["내 높이", "12"], ["상대 높이", "9"], ["변경 일정", "5와 10"], ["첫 블록", "같은 출발"], ["대조 대상", "두 식별자"]]),
      takeaway: "**내 높이**와 상대 높이만으로는 체인이 갈라졌는지 알 수 없다.",
      narration: "내 높이는 12이고 상대 높이는 9다. 두 식별자를 교환해 어디까지 같은 변경을 거쳤는지 확인한다.",
      mentions: ["내 높이", "12", "상대 높이", "두 식별자"],
    },
    {
      label: "두 값",
      title: "상대의 높이 9를 따라간다",
      subtitle: "계산에 쓸 번호와 따로 알릴 번호를 가른다",
      diagram: trace([["명령과 주소", "상대 높이"], ["높이 9", "현재 위치"], ["첫 해시", "검사값 G"], ["지난 변경", "5"], ["누적값", "H₅"], ["다음 번호", "10"], ["보낼 값", "H₅와 10"]]),
      takeaway: "**다음 번호** 10은 아직 검사값에 넣지 않는다.",
      narration: "높이 9에서 지난 변경은 5뿐이다. H₅와 10을 묶으면 상대가 보낼 값이 된다.",
      mentions: ["높이 9", "지난 변경", "H₅", "10"],
    },
    {
      label: "판정",
      title: "내 이력에서 상대의 값을 찾는다",
      subtitle: "내 높이 12에서는 10까지 반영했다",
      diagram: trace([["명령과 주소", "상대의 표시"], ["받은 값", "H₅와 10"], ["내 현재 값", "H₁₀과 0"], ["내 과거 값", "H₅"], ["당시 일정", "다음은 10"], ["판단", "상대가 뒤처짐"], ["연결 유지", "동기화 계속"]]),
      takeaway: "과거의 값과 **당시 일정**이 모두 맞아 연결을 유지한다.",
      narration: "내 과거 값이 H₅였을 때 다음은 10이었다. 상대가 보낸 두 값이 모두 맞으므로 연결 유지 쪽으로 판단한다.",
      mentions: ["내 과거 값", "H₅", "다음은 10", "판단"],
    },
    {
      label: "경계",
      title: "10에 이르면 두 값이 바뀐다",
      subtitle: "블록 번호 기준과 시간 기준을 구분한다",
      diagram: trace([["명령과 주소", "변경 일정"], ["높이 4", "G와 5"], ["높이 5", "H₅와 10"], ["높이 9", "H₅와 10"], ["높이 10", "H₁₀과 0"], ["시간 기준", "시각도 대조"], ["연결 판단", "규칙은 별도"]]),
      takeaway: "**높이 10**에서 다음에 알릴 숫자가 0이 된다. 같은 번호라도 규칙은 다를 수 있다.",
      narration: "높이 9에서 높이 10으로 가면 두 값이 모두 바뀐다. 시간 기준으로 변경하는 체인에서는 시각도 대조한다.",
      mentions: ["높이 9", "높이 10", "시간 기준", "시각도 대조"],
    },
  ],
};
