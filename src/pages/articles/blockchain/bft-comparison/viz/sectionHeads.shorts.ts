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
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const PBFT: ShortExplainerSpec = {
  id: "bc90-spbft",
  tag: "준비 인증서",
  question: "순번 42를 이어받으려면?",
  scenes: [
    {
      label: "준비",
      title: "뷰 7에서 요청 T1에 순번을 붙인다",
      subtitle: "복제본 4대 · 비잔틴 장애 최대 1대",
      diagram: trace([["주 노드", "순번 42"], ["PRE-PREPARE", "T1 해시"], ["보조 노드", "일치 여부 확인"], ["PREPARE", "서로 다른 2개"], ["준비 완료", "증거 보관"]]),
      takeaway: "같은 **PRE-PREPARE**에 일치하는 준비 표 두 개가 있어야 한다",
      narration: "주 노드가 PRE-PREPARE를 보내면 보조 노드가 확인한다. 한 복제본이 일치하는 PREPARE 두 개를 모으면 준비 완료 상태가 된다.",
      mentions: ["주 노드", "PRE-PREPARE", "보조 노드", "준비 완료"],
    },
    {
      label: "확정",
      title: "준비된 요청에 표를 다시 모은다",
      subtitle: "이번에는 같은 뷰와 순번, 요청 해시의 COMMIT을 집계",
      diagram: trace([["준비 완료", "뷰 7과 순번 42"], ["COMMIT", "다시 집계"], ["세 표 확인", "2f+1 충족"], ["해당 복제본", "T1 확정"], ["실행과 응답", "따로 확인"]]),
      takeaway: "**세 표 확인** 뒤에도 실행과 응답을 따로 살핀다",
      narration: "준비 완료 상태에서 COMMIT을 집계한다. 세 표 확인 뒤 해당 복제본이 T1을 확정한다. 실행과 응답은 그다음에 확인한다.",
      mentions: ["준비 완료", "COMMIT", "세 표 확인", "해당 복제본"],
    },
    {
      label: "복구",
      title: "주 노드가 멈췄을 때 보낸 증거를 읽는다",
      subtitle: "기준점 뒤의 순번별 준비 기록을 포함",
      diagram: trace([["안정된 기준점", "체크포인트"], ["준비 인증서", "순번 42와 T1"], ["VIEW-CHANGE", "복제본마다 보냄"], ["새 주 노드", "보고 3개 검토"], ["NEW-VIEW", "순번표를 입증"]]),
      takeaway: "**새 주 노드**는 들어온 보고를 근거로 어떤 요청이 안전한지 가린다",
      narration: "안정된 기준점 뒤의 준비 인증서를 VIEW-CHANGE에 담는다. 새 주 노드가 보고 세 개로 안전한 순번표를 만든 뒤 NEW-VIEW로 증명한다.",
      mentions: ["안정된 기준점", "준비 인증서", "새 주 노드", "NEW-VIEW"],
    },
  ],
};
