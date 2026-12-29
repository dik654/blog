import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];
const positions = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

// 왼쪽 위에서 시작해 줄마다 방향을 바꾼다. 마지막 칸이 이번 장면에서 더한 것이다.
function trace(...cells: Cell[]): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([label, role], i) => ({
    id: "step" + i, x: C[positions[i][0]], y: R[positions[i][1]], label, role,
    tone: i === cells.length - 1 ? "accent" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id, dashed: true }));
  return {
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ from: edge.from, to: edge.to, kind: "request" as const, delay: i * 0.18 })),
  };
}

const app: Cell = ["앱의 상태", "h42"];
const block: Cell = ["보관한 블록", "B42"];
const state: Cell = ["기준 상태", "아직 h41"];
const guard: Cell = ["범위 검사", "한 칸 차이"];
const mock: Cell = ["mock 앱", "저장한 F42"];

export const STATE_REPLAY: ShortExplainerSpec = {
  id: "bc-state-replay",
  tag: "재시작 복구",
  question: "B42를 누가 다시 돌릴까?",
  scenes: [
    {
      label: "읽기",
      title: "세 높이를 따로 읽는다",
      subtitle: "Info · BlockStore · State",
      diagram: trace(app, block, state),
      takeaway: "**앱의 상태**와 **보관한 블록**은 h42인데 **기준 상태**만 h41이다.",
      narration: "Info 응답에서 앱의 상태 h42를 읽고, 보관한 블록과 기준 상태의 높이를 따로 읽는다.",
      mentions: ["앱의 상태", "h42", "보관한 블록", "기준 상태", "h41"],
    },
    {
      label: "검사",
      title: "있을 수 있는 조합인지 본다",
      subtitle: "H_s ≤ H_b ≤ H_s+1",
      diagram: trace(app, block, state, guard),
      takeaway: "**범위 검사**를 벗어나면 높은 쪽을 고르지 않고 멈춘다.",
      narration: "범위 검사에서 기준 상태는 블록과 같거나 한 칸 뒤여야 하고, 앱은 블록보다 앞설 수 없다.",
      mentions: ["범위 검사", "기준 상태"],
    },
    {
      label: "복구",
      title: "저장한 응답으로 상태만 만든다",
      subtitle: "F42 → mock 앱 → S42",
      diagram: trace(app, block, state, guard, mock),
      takeaway: "**mock 앱**이 F42를 돌려주므로 실제 앱은 다시 실행하지 않는다.",
      narration: "앱은 이미 h42이므로 저장한 F42를 돌려주는 mock 앱으로 S42를 만든다.",
      mentions: ["mock 앱", "F42", "h42"],
    },
    {
      label: "대조",
      title: "마지막에 AppHash를 맞춰 본다",
      subtitle: "같을 때만 높이 43으로",
      diagram: trace(app, block, ["기준 상태", "S42 · X42"], guard, mock, ["AppHash", "X42 대조"]),
      takeaway: "**AppHash**가 같아야 합의를 높이 43에서 이어 간다.",
      narration: "새로 만든 기준 상태의 AppHash와 앱이 보고한 X42를 대조한다. 높이가 같다는 것만으로는 부족하다.",
      mentions: ["기준 상태", "AppHash", "X42"],
    },
  ],
};

const fresh: Cell = ["새 node", "기록 없음"];
const trust: Cell = ["신뢰 기준", "hash·기간"];
const client: Cell = ["light client", "바깥 확인"];
const header: Cell = ["header 검증", "h·h+1·h+2"];
const chunk: Cell = ["snapshot", "chunk 적용"];
const compare: Cell = ["결과 대조", "AppHash"];

export const STATE_SYNC: ShortExplainerSpec = {
  id: "bc-state-sync",
  tag: "state sync",
  question: "새 node는 어디서 시작?",
  scenes: [
    {
      label: "신뢰",
      title: "믿을 기준부터 세운다",
      subtitle: "trust height·hash·period",
      diagram: trace(fresh, trust, client),
      takeaway: "바깥 자료를 받기 전에 **신뢰 기준**이 먼저다.",
      narration: "genesis부터 실행하지 않는 새 node는 trust height, hash, period로 신뢰 기준을 세워 light client를 시작한다.",
      mentions: ["새 node", "신뢰 기준", "light client"],
    },
    {
      label: "header",
      title: "세 높이의 header를 확인한다",
      subtitle: "Last · Current · Next 명부",
      diagram: trace(fresh, trust, client, header),
      takeaway: "**header 검증**으로 세 validator 명부를 구성한다.",
      narration: "header 검증은 h, h+1, h+2의 light block을 읽어 Last, Current, Next validator set을 만든다.",
      mentions: ["header 검증", "h+1", "h+2"],
    },
    {
      label: "적용",
      title: "앱에 snapshot을 넣는다",
      subtitle: "chunk를 차례로 적용",
      diagram: trace(fresh, trust, client, header, chunk),
      takeaway: "**snapshot**을 다 넣었다는 응답만으로는 끝나지 않는다.",
      narration: "application이 snapshot의 chunk를 모두 적용해도 아직 시작점으로 삼지 않는다.",
      mentions: ["snapshot"],
    },
    {
      label: "대조",
      title: "맞으면 저장하고 이어 간다",
      subtitle: "Bootstrap → block sync",
      diagram: trace(fresh, trust, client, header, chunk, compare, ["Bootstrap", "State 저장"]),
      takeaway: "**결과 대조**를 통과해야 **Bootstrap**이 State를 저장한다.",
      narration: "결과 대조에서 height, AppHash, app version이 모두 맞으면 Bootstrap이 State와 seen commit을 저장하고 block sync로 넘어간다.",
      mentions: ["결과 대조", "AppHash", "Bootstrap"],
    },
  ],
};
