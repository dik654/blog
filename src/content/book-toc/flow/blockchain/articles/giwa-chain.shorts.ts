// 장면 1 overview, 장면 2 node-envelope, 장면 3 derivation-heads, 장면 4 head-policy, 장면 5 application-boundary, 장면 6 release-gate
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
    zoom: { path: ["7권 거래 결과", "1부 교환 정산", "1장 주문 처리"], origin: { x: 66, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc165",
  tag: "체인 확정",
  question: "블록 120은 확정됐을까?",
  scenes: [
    {
      label: "관측",
      title: "거래 T가 먼저 화면에 나타났다",
      subtitle: "GIWA Sepolia의 블록 높이 예시",
      diagram: trace([["보낸 주문", "받은 블록"], ["거래 T", "120에 표시"], ["unsafe", "120"], ["safe", "118"], ["finalized", "115"]]),
      takeaway: "**120**에 보인 T는 아직 확정되지 않았다",
      narration: "거래 T는 시퀀서가 만든 120에 보인다. L1에서 재구성한 위치는 118이고 기준 L1 블록까지 확정된 위치는 115다.",
      mentions: ["거래 T", "120", "118", "115"],
    },
    {
      label: "구성",
      title: "노드의 실행 조건을 맞춘다",
      subtitle: "GIWA 노드 v0.6.1 기준",
      diagram: trace([["보낸 주문", "받은 블록"], ["체인 ID", "91342"], ["초기 상태", "롤업 설정"], ["L1 출처", "Sepolia"], ["op-node", "v1.19.5"], ["op-reth", "v2.3.3"], ["실행 세대", "함께 비교"]]),
      takeaway: "**체인 ID**가 같아도 실행 조건은 다를 수 있다",
      narration: "체인 ID 91342와 초기 상태, 롤업 설정, L1 출처를 확인한다. op-node와 op-reth 버전까지 같아야 같은 실행 세대다.",
      mentions: ["체인 ID", "91342", "초기 상태", "롤업 설정"],
    },
    {
      label: "재현",
      title: "직전 상태에서 거래를 실행한다",
      subtitle: "블록 119에서 120으로",
      diagram: trace([["보낸 주문", "받은 블록"], ["L1 기록", "거래 묶음"], ["op-node", "입력 재구성"], ["직전 상태", "119"], ["op-reth", "120 실행"], ["결과 비교", "영수증·루트"]]),
      takeaway: "**영수증**과 상태 루트도 일치해야 한다",
      narration: "op-node가 L1 입력을 읽고 거래를 재구성한다. op-reth는 직전 상태인 119에서 실행해 영수증과 상태 루트를 기준 노드에 대조한다.",
      mentions: ["op-node", "직전 상태", "119", "op-reth"],
    },
    {
      label: "위치",
      title: "같은 갈래에서 두 위치가 따라온다",
      subtitle: "시퀀서의 최신 블록을 120에 고정",
      diagram: trace([["보낸 주문", "받은 블록"], ["unsafe", "120"], ["safe", "118 → 120"], ["기준 블록", "L1 확정"], ["finalized", "115 → 120"], ["확정된 범위", "T까지 포함"]]),
      takeaway: "**115**에 머물던 확정 범위가 T까지 온다",
      narration: "처음에는 115까지만 확정됐다. 같은 갈래에서 safe가 120에 닿고 기준 L1 블록까지 확정되면 finalized도 120에 닿는다.",
      mentions: ["120", "safe", "finalized"],
    },
    {
      label: "지급",
      title: "거래가 먼저 사라지면 지급은 어떻게 될까?",
      subtitle: "입금 T의 갈래가 바뀌는 가정",
      diagram: trace([["보낸 주문", "받은 블록"], ["unsafe", "T 먼저 관측"], ["바로 지급", "외부로 전송"], ["갈래 교체", "T 사라짐"], ["체인 잔액", "원상 복귀"], ["외부 지급", "회수 안 됨"]]),
      takeaway: "이미 보낸 **외부 지급**은 자동으로 취소되지 않는다",
      narration: "unsafe 상태에서 T를 보고 바로 지급하면 체인 잔액이 돌아와도 이미 보낸 돈은 돌아오지 않는다. 앱은 확인 단계와 중복 방지를 따로 검사한다.",
      mentions: ["unsafe", "바로 지급", "체인 잔액"],
    },
    {
      label: "배포",
      title: "장애 뒤에도 같은 결과가 나올까?",
      subtitle: "시험 배포에서 확인할 항목",
      diagram: trace([["보낸 주문", "받은 블록"], ["배포 조건", "버전 고정"], ["같은 L1", "결과 대조"], ["갈래 교체", "공통 조상"], ["다시 실행", "상태 비교"], ["불일치", "배포 중단"], ["복구 대상", "직전 호환판"]]),
      takeaway: "**같은 L1** 입력으로 결과를 재현해야 한다",
      narration: "같은 L1 입력에서 기준 노드와 비교한 뒤 갈래 교체와 재시작도 시험한다. 불일치가 남으면 배포를 중단하고 직전 호환판으로 돌아간다.",
      mentions: ["같은 L1", "갈래 교체", "불일치", "직전 호환판"],
    },
  ],
};
