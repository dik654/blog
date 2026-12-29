// 장면 1 overview, 장면 2 evidence, 장면 3 security, 장면 4 performance, 장면 5 use-cases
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
    zoom: { path: ["1권 합의", "2부 의견 모으기", "5장 대기와 재개"], origin: { x: 66, y: 173 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc-consensus-comparison",
  tag: "비교 기준",
  question: "10을 보낸 뒤 언제 완료라고 할까?",
  scenes: [
    {
      label: "접수",
      title: "송금을 접수해도 처리 순서는 아직 모른다",
      subtitle: "네 방식에서 같은 요청을 따라간다",
      diagram: trace([["비교 기준", "송금액 10"], ["요청 접수", "순서 미정"], ["합의 방식", "네 가지"], ["완료 근거", "각각 다름"], ["실행", "잔액에 반영"], ["사용자", "영수증 확인"]]),
      takeaway: "**요청 접수**와 실행 뒤 받은 영수증을 구분한다.",
      narration: "사용자가 잔액에서 10을 보낸다. 요청 접수만으로는 송금 순서가 정해지지 않는다. 각 합의 방식에서 완료 근거를 확인하고 실행 결과가 영수증에 남았는지 따로 본다.",
      mentions: ["요청 접수", "완료 근거", "실행"],
    },
    {
      label: "근거",
      title: "다섯 곳 중 네 곳 이상이 동의한 횟수를 센다",
      subtitle: "네 방식 중 표본 조사 예시",
      diagram: trace([["비교 기준", "송금액 10"], ["조사 1", "4/5 · 연속 1"], ["조사 2", "5/5 · 연속 2"], ["조사 3", "3/5 · 연속 0"], ["조사 4~5", "다시 연속 2"], ["조사 6", "4/5 · 연속 3"], ["개별 노드", "A 선택"]]),
      takeaway: "**조사 3**에서 연속 횟수가 0으로 돌아가고 조사 6에서 3이 된다.",
      narration: "다섯 곳 중 네 곳 이상이 A를 택해야 성공이라고 하자. 조사 3에서는 세 곳만 동의했다. 이후 세 번 연속 성공해 조사 6에서 개별 노드가 A를 고른다.",
      mentions: ["조사 3", "조사 6", "개별 노드"],
    },
    {
      label: "복구",
      title: "연결이 돌아오면 송금이 남았는지 확인한다",
      subtitle: "블록마다 작업량이 1인 예시",
      diagram: trace([["비교 기준", "송금액 10"], ["공통 블록", "1~3"], ["통신 단절", "4b에 송금"], ["연결 복구", "A 5 · B 4"], ["선택한 쪽", "A의 4a·5a"], ["송금 기록", "다시 확인"]]),
      takeaway: "**연결 복구** 뒤 A를 고르면 B의 4b에 있던 송금 기록은 빠진다.",
      narration: "통신 단절 중에 송금이 B의 4b에 들어갔다. 연결 복구 뒤 누적 작업량이 5인 A를 고르면 작업량이 4인 B의 4b가 빠진다. 송금 기록이 다시 들어갔는지 확인한다.",
      mentions: ["통신 단절", "연결 복구", "송금 기록"],
    },
    {
      label: "대기",
      title: "두 후보가 모두 240ms 걸렸다",
      subtitle: "작업을 순서대로 처리한 예시",
      diagram: trace([["비교 기준", "송금액 10"], ["묶음 대기", "A 10 · B 60"], ["자료 전달", "120 · 50"], ["순서 결정", "80 · 120"], ["실행", "30 · 10"], ["합계", "각 240ms"]]),
      takeaway: "가장 긴 120ms가 A에서는 **자료 전달**, B에서는 순서 결정이다.",
      narration: "앞 숫자는 A, 뒤 숫자는 B의 시간으로 단위는 ms다. 묶음 대기부터 실행까지 순서대로 더하면 합계는 같다. A는 자료 전달에, B는 순서 결정에 120ms가 걸린다.",
      mentions: ["묶음 대기", "자료 전달", "순서 결정", "실행"],
    },
    {
      label: "선택",
      title: "속도를 비교하기 전에 같은 결과가 났는지 본다",
      subtitle: "같은 부하와 통신 조건에서 비교",
      diagram: trace([["비교 기준", "송금액 10"], ["부하", "같은 기록"], ["결정 충돌", "0건 확인"], ["노드 상태", "일치 확인"], ["대기 시간", "p99 비교"], ["처리량", "유효량 비교"]]),
      takeaway: "**결정 충돌**이 0건이고 노드 상태가 일치해야 성능을 비교한다.",
      narration: "같은 요청과 부하에서 결정 충돌이 없고 정상 노드의 상태가 일치하는지 확인한다. 조건을 충족한 후보끼리 대기 시간 p99와 초당 확정한 유효 바이트 수, 복구 시간을 비교한다.",
      mentions: ["결정 충돌", "노드 상태", "대기 시간"],
    },
  ],
};
