// 장면 1 overview, 장면 2 two-phase, 장면 3 view-sync, 장면 4 release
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
    zoom: { path: ["1권 합의", "2부 의견 모으기", "3장 제안과 투표"], origin: { x: 66, y: 173 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc88",
  tag: "두 단계",
  question: "언제 기다림을 줄일까?",
  scenes: [
    {
      label: "제안",
      title: "B20에 담긴 송금을 언제 확정할까?",
      subtitle: "뷰 20 · Alice가 Bob에게 10",
      diagram: trace([["이어진 제안", "B19의 인증서"], ["B20", "송금 요청"], ["첫 표 세 개", "블록 인증"], ["두 번째 표", "인증서 확인"], ["이중 인증서", "다음 뷰로"], ["B21 제안", "B20 확정"]]),
      takeaway: "**첫 표 세 개**로 B20을 인증하고 다음 뷰에 이중 인증서를 넘긴다",
      narration: "B20에 담긴 요청은 Alice가 Bob에게 10을 보내는 일이다. 첫 표 세 개로 블록을 인증하고 두 번째 표 세 개로 이중 인증서를 만든다. 다음 뷰에서 그 증거를 담은 B21 제안을 확인하면 B20을 확정한다.",
      mentions: ["첫 표 세 개", "두 번째 표", "이중 인증서"],
    },
    {
      label: "표",
      title: "두 묶음에 모두 들어간 표는 누구 것일까?",
      subtitle: "복제본 4대 · 최대 1대가 잘못 동작",
      diagram: trace([["첫 표", "R0·R1·R2"], ["뷰 20 주 노드", "B20 인증서"], ["두 번째 표", "R1·R2·R3"], ["뷰 21 주 노드", "이중 인증서"], ["겹친 복제본", "R1·R2"], ["정상 복제본", "적어도 한 대"]]),
      takeaway: "**겹친 복제본** 두 대 중 적어도 한 대가 정상이다",
      narration: "첫 표는 뷰 20 주 노드에게 가고 두 번째 표는 뷰 21 주 노드에게 간다. 겹친 복제본 R1과 R2 가운데 잘못 동작할 수 있는 복제본은 최대 한 대다.",
      mentions: ["첫 표", "두 번째 표", "겹친 복제본"],
    },
    {
      label: "지연",
      title: "뷰 22에서 직전 이중 인증서가 빠졌다",
      subtitle: "GST 뒤 · 진입 차이 2Δ와 지연 Δ",
      diagram: trace([["먼저 온 보고", "1.4Δ에 세 개"], ["C20", "지금까지 최고"], ["R3 진입", "2Δ에 도착"], ["R3의 보고", "3Δ 안에 도착"], ["C21 선택", "더 높은 잠금"]]),
      takeaway: "**먼저 온 보고**에 없던 더 높은 잠금을 R3의 보고에서 찾는다",
      narration: "먼저 온 보고 세 개만 보면 C20이 가장 높다. R3의 보고는 3Δ 안에 도착하며 더 높은 C21을 담고 있다. 주 노드는 그중 가장 높은 인증서 하나만 제안에 붙인다.",
      mentions: ["먼저 온 보고", "R3의 보고"],
    },
    {
      label: "실행",
      title: "인증서만 남아도 결과를 보낼 수 있을까?",
      subtitle: "복제본을 다시 시작한 뒤",
      diagram: trace([["보관한 증거", "인증서와 잠금"], ["마지막 위치", "어디까지 실행했나"], ["빠진 본문", "B20과 부모 수신"], ["같은 순서", "상태 전이 확인"], ["필요한 응답", "같은 결과"]]),
      takeaway: "**빠진 본문**을 받은 뒤 같은 순서로 실행해 결과를 대조한다",
      narration: "보관한 증거만으로는 송금을 실행할 수 없다. 빠진 본문과 부모 블록을 받아 같은 순서로 처리했을 때 결과도 같은지 확인한다.",
      mentions: ["보관한 증거", "빠진 본문", "같은 순서"],
    },
  ],
};
