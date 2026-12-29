// 장면 1 overview, 장면 2 wave-anchor, 장면 3 ordering, 장면 4 release
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

type Step = readonly [label: string, role: string];
const path = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

function trace(steps: readonly Step[]): ShortDiagram {
  const nodes: ShortNode[] = steps.map(([label, role], i) => ({
    id: "s" + i, label, role, x: C[path[i][0]], y: R[path[i][1]],
    tone: i === 0 ? "accent" : i === steps.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    zoom: { path: ["1권 합의", "2부 의견 모으기", "4장 병렬 전파"], origin: { x: 66, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc93",
  tag: "기준 묶음",
  question: "보류한 L2는 언제 넣을까?",
  scenes: [
    {
      label: "보류",
      title: "L2에 표가 하나만 왔다",
      subtitle: "n=4, f=1 · 부분 동기식 예",
      diagram: trace([["보관한 증거", "L2 인증서"], ["다음 라운드", "한 표만 확인"], ["직접 확정", "두 표 필요"], ["L2 보류", "기록은 유지"], ["새 앵커", "L4 지지 확인"]]),
      takeaway: "**L2 보류** 뒤 새 앵커가 결정되면 이전 앵커까지 닿는지 확인한다",
      narration: "보관한 증거만으로 L2를 확정할 수는 없다. 한 표로는 부족하므로 L2 보류 상태에서 새 앵커 L4가 얻는 지지를 살핀다.",
      mentions: ["보관한 증거", "L2 보류", "새 앵커"],
    },
    {
      label: "지지",
      title: "B5와 C5가 L4를 부모로 가리킨다",
      subtitle: "같은 지분을 가진 검증자 네 명",
      diagram: trace([["B5의 지지", "한 표"], ["C5의 지지", "한 표"], ["합계 2", "f+1 충족"], ["L4 결정", "L2로 가는 길 확인"], ["앵커 순서", "L2 다음 L4"]]),
      takeaway: "**L4 결정** 뒤 L2까지 닿으면 앵커 순서에서 L2가 앞으로 온다",
      narration: "B5의 지지와 C5의 지지를 합하면 두 표라서 L4 결정 조건을 채운다. L4에서 3라운드 인증서를 거쳐 L2에 닿으면 오래된 L2를 먼저 처리한다.",
      mentions: ["B5의 지지", "C5의 지지", "L4 결정"],
    },
    {
      label: "정렬",
      title: "L4에서 L2의 인증서를 다시 만나면?",
      subtitle: "부모 요약값 순서를 가정한 예",
      diagram: trace([["L2의 묶음", "네 개 출력"], ["작성자 기록", "A는 2라운드"], ["L4의 탐색", "중복 네 개 제외"], ["새 인증서", "D1을 포함한 여덟"], ["인증서 순서", "12개를 한 번씩"]]),
      takeaway: "**L2의 묶음**에 없던 D1은 새 인증서에 포함한다",
      narration: "L2의 묶음 네 개는 이미 출력했다. L4의 탐색 중 같은 인증서 네 개를 건너뛰고 D1을 포함한 새 인증서 여덟 개에 5번부터 12번까지 번호를 붙인다. 실제 거래를 실행했는지는 따로 확인한다.",
      mentions: ["L2의 묶음", "L4의 탐색", "새 인증서"],
    },
    {
      label: "재시작",
      title: "재시작한 뒤 어디서부터 이어갈까?",
      subtitle: "보관된 e67f915의 구현",
      diagram: trace([["저장한 상태", "작성자별 라운드"], ["합의 인덱스", "다음 번호 확인"], ["DAG 복구", "GC 범위 안에서"], ["원문 확인", "누락 시 대기"], ["실행 결과", "검증 후 기록"]]),
      takeaway: "**DAG 복구**를 마쳐도 원문 확인과 거래 실행이 남는다",
      narration: "합의 인덱스와 마지막 확정 기록을 읽고 보관 범위 안에서 DAG 복구를 진행한다. 원문 확인 중 빠진 묶음이 보이면 실행을 멈춘다. 인증서에 붙인 번호만으로 거래 성공을 알릴 수는 없다.",
      mentions: ["합의 인덱스", "DAG 복구", "원문 확인"],
    },
  ],
};
