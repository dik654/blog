// 장면 1 overview, 장면 2 total-order, 장면 3 log-replication, 장면 4 paxos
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
    zoom: { path: ["1권 합의", "1부 거래 순서", "1장 복제"], origin: { x: 66, y: 173 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc03",
  tag: "같은 실행",
  question: "답장이 없으면 또 뺄까?",
  scenes: [
    {
      label: "재시도",
      title: "출금 3을 한 번만 적용한다",
      subtitle: "세 복제본의 시작 잔액 10",
      diagram: trace([["합의한 순서", "42번에 r-17"], ["출금 3", "10 − 3 = 7"], ["처리 기록", "r-17 → 7"], ["응답 유실", "같은 요청 재시도"], ["같은 처리 결과", "7을 다시 답함"]]),
      takeaway: "**처리 기록**이 남아 있으면 응답을 잃고 다시 요청해도 7을 돌려준다",
      narration: "합의한 순서에 따라 세 복제본이 출금 3을 적용한다. 요청 식별자와 결과 7을 함께 저장했다. 다시 요청을 받아도 처리 기록을 찾아 7을 답하면 된다.",
      mentions: ["합의한 순서", "출금 3", "처리 기록"],
    },
    {
      label: "전달",
      title: "입금과 출금은 어느 쪽이 먼저일까?",
      subtitle: "다른 예시도 잔액 10에서 출발",
      diagram: trace([["입금 A", "3을 더함"], ["출금 B", "1을 뺌"], ["도착 순서", "A부터 또는 B부터"], ["전달 순서", "모두 A 다음 B"], ["중간 잔액", "모두 13"], ["마지막 잔액", "모두 12"]]),
      takeaway: "**전달 순서**를 맞추면 중간 잔액까지 같다",
      narration: "도착 순서대로 적용하면 입금 A를 마쳤을 때 한쪽은 13, 다른 쪽은 12를 답할 수 있다. 전달 순서를 A 다음 B로 정하면 중간 잔액도 모두 13이다.",
      mentions: ["도착 순서", "전달 순서", "중간 잔액"],
    },
    {
      label: "확정",
      title: "다섯 대 중 세 대가 저장했다",
      subtitle: "Raft의 현재 임기 3",
      diagram: trace([["3번 항목", "이전 임기 2"], ["세 대가 저장", "이것만으론 부족"], ["4번 항목", "현재 임기 3"], ["과반 확인", "S1과 S2와 S3"], ["4번까지 확정", "3번도 포함"]]),
      takeaway: "**4번 항목**이 현재 임기의 과반을 채워야 앞의 3번 항목도 함께 확정된다",
      narration: "3번 항목은 이전 임기의 기록이다. 현재 임기의 4번 항목을 세 대가 저장했다는 증거를 얻으면 리더는 4번까지 확정하고 앞의 3번도 함께 보존한다.",
      mentions: ["3번 항목", "4번 항목", "4번까지 확정"],
    },
    {
      label: "계승",
      title: "새 제안자가 고를 수 있는 값을 찾는다",
      subtitle: "Paxos의 다섯 수락자",
      diagram: trace([["제안 1", "값 v를 수락"], ["이전 정족수", "A1과 A2와 A3"], ["새 준비 요청", "A3과 A4와 A5"], ["A3의 기록", "번호 1과 값 v"], ["제안 2", "같은 값 v"]]),
      takeaway: "**A3의 기록**을 본 새 제안자도 v를 제안한다",
      narration: "이전 정족수와 새 준비 요청에 답한 쪽에는 A3이 함께 있다. 수락한 가장 높은 번호를 알려 주는 A3의 기록 덕분에 새 제안도 같은 값 v를 이어받는다.",
      mentions: ["이전 정족수", "새 준비 요청", "A3의 기록"],
    },
  ],
};
