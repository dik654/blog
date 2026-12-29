// 장면 1 overview, 장면 2 selector, 장면 3 snapshot, 장면 4 overlay, 장면 5 history, 장면 6 code, 장면 7 evidence, 장면 8 review
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];
const points = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2]] as const;

function draw(cells: Cell[]): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([label, role], i) => ({
    id: "slot" + i, x: C[points[i][0]], y: R[points[i][1]], label, role,
    tone: i === 0 ? "accent" : i === cells.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

const zoom = { path: ["3권 실행 노드", "2부 블록 처리", "4장 상태 읽기"], origin: { x: 222, y: 25 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc44-main", tag: "한 블록 고정", question: "왜 디스크의 잔액 10을 쓰지 않을까?",
  scenes: [
    {
      label: "시작", title: "실행 뒤 잔액은 7이다", subtitle: "같은 시점의 답을 어떻게 얻을까?",
      diagram: { ...draw([["조회 기준", "H1000"], ["디스크 기록", "995까지"], ["실행 뒤", "잔액 7"], ["같은 기준", "A=7·K=5"]]), zoom },
      takeaway: "같은 기준은 H1000이다",
      narration: "디스크 기록에서 찾은 A의 잔액은 10이다. 996부터 1,000까지는 메모리에 남아 있다. K는 이 구간에서 바뀌지 않았다. 같은 시점으로 조회해 5를 얻는다. 두 값 모두 H1000을 가리킨다.",
      mentions: ["H1000", "디스크 기록", "같은 기준"],
    },
    {
      label: "선택", title: "재실행할 때 999를 고른다", subtitle: "1,000을 다시 실행하려면?",
      diagram: { ...draw([["블록 번호", "1,000"], ["부모 상태", "999 뒤"], ["재실행", "1,000"], ["조회할 때", "1,000 뒤"]]), zoom },
      takeaway: "조회할 때는 결과를 고른다",
      narration: "부모 상태는 999를 실행하고 난 뒤의 결과다. 1,000을 실행하고 난 뒤를 조회할 때는 H1000을 고른다. 입력과 결과는 한 블록 차이다.",
      mentions: ["1,000", "부모 상태", "조회할 때"],
    },
    {
      label: "순서", title: "겹치는 곳이 세 블록이다", subtitle: "996부터 998까지가 사라질까?",
      diagram: { ...draw([["기록 완료", "995"], ["먼저 확보", "996부터"], ["겹치는 곳", "세 블록"], ["조회 범위", "995→1000"]]), zoom },
      takeaway: "조회 범위에 빈칸이 없다",
      narration: "메모리의 996부터 1,000까지 먼저 확보한다. 그 뒤 996부터 998까지 디스크로 옮긴다. 먼저 잡아 둔 메모리에 세 블록이 남아 있다. 디스크와 합쳐도 조회 범위에서 빠진 블록은 없다.",
      mentions: ["먼저 확보", "996부터", "세 블록", "조회 범위"],
    },
    {
      label: "변경분", title: "저장 칸 K는 바뀌지 않았다", subtitle: "A와 K의 답은 어디서 갈릴까?",
      diagram: { ...draw([["실행 기록", "H1000"], ["계정 A", "7"], ["저장 칸 K", "변경 없음"], ["최종 답", "7과 5"]]), zoom },
      takeaway: "최종 답은 7과 5다",
      narration: "계정 A의 변경분이 7이다. 디스크에 있던 10을 읽을 필요가 없다. 최종 답에서 두 값의 출처는 달라도 기준은 H1000으로 같다. 계정이 삭제된 경우에도 옛 값을 다시 꺼내지 않는다.",
      mentions: ["H1000", "계정 A", "7", "최종 답", "7과 5"],
    },
    {
      label: "이력", title: "변경 이력으로 이전 값을 찾는다", subtitle: "원래 없던 값과 오류의 차이는?",
      diagram: { ...draw([["실행 내역", "기록 없음"], ["생성 전", "값 없음"], ["변경 이력", "이전 값"], ["필수 자료", "누락 오류"]]), zoom },
      takeaway: "필수 자료가 없으면 오류다",
      narration: "조회 시점이 생성 전이라면 원래 값이 없는 경우다. 필수 자료를 이미 지운 경우와 있어야 할 행이 빠진 경우는 원인이 다르다. 둘 다 정상적인 값으로 돌려주지 않는다.",
      mentions: ["생성 전", "필수 자료"],
    },
    {
      label: "코드", title: "계정 찾기는 변경분부터다", subtitle: "해시부터 찾는 이유는?",
      diagram: { ...draw([["첫 요청", "H1000"], ["블록 찾기", "메모리부터"], ["계정 찾기", "변경분부터"], ["삭제 표시", "None"]]), zoom },
      takeaway: "삭제 표시가 있으면 끝이다",
      narration: "블록 찾기에서는 H1000을 메모리와 과거 자료, 대기 중인 블록 순서로 확인한다. 삭제 표시가 있으면 계정이 없다는 답으로 끝난다. 저장소에 남은 잔액 10을 답으로 쓰지 않는다.",
      mentions: ["H1000", "블록 찾기", "삭제 표시"],
    },
    {
      label: "근거", title: "자료 선택 순서를 확인한다", subtitle: "한 시점에 고정되는 것은?",
      diagram: { ...draw([["소스 판본", "v2.8.1"], ["상태 규칙", "실행 뒤"], ["자료 선택", "메모리 우선"], ["별도 표시", "변동 가능"]]), zoom },
      takeaway: "별도 표시는 바뀔 수 있다",
      narration: "상태 규칙에서 블록을 선택하면 그 블록을 실행한 뒤의 값을 읽는다고 정한다. 안전하다고 본 지점과 확정 지점, 대기 중인 블록의 별도 표시는 조회 도중에도 바뀔 수 있다.",
      mentions: ["상태 규칙", "별도 표시"],
    },
    {
      label: "복습", title: "저장 칸에서는 5를 읽는다", subtitle: "어떤 값까지 한 답으로 묶을까?",
      diagram: { ...draw([["기준 해시", "H1000"], ["이전 잔액", "10"], ["저장 칸", "5"], ["한 번의 답", "A=7·K=5"]]), zoom },
      takeaway: "한 번의 답에 두 값을 담는다",
      narration: "이전 잔액 10과 변경된 잔액 7 중에서 H1000의 답은 7이다. 같은 블록을 고른 두 값만 한 번의 답으로 묶는다. 필요한 이력이 사라졌다면 0으로 채우지 않는다.",
      mentions: ["H1000", "이전 잔액", "10", "한 번의 답"],
    },
  ],
};
