// 장면 1 overview, 장면 2 architecture, 장면 3 memory-lifecycle, 장면 4 measurement-attestation, 장면 5 release-gate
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
    zoom: { path: ["2권 장치", "3장 격리"], origin: { x: 66, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "te09",
  tag: "게스트 보호",
  question: "페이지 A는 누구 것일까?",
  scenes: [
    {
      label: "한 페이지",
      title: "급여 가상 머신의 전용 페이지를 정한다",
      subtitle: "AMD SEV-SNP의 예",
      diagram: trace([["가상 머신", "급여 계산"], ["페이지 A", "전용 영역"], ["소유자", "급여 VM"], ["게스트 주소", "g1"]]),
      takeaway: "**페이지 A**가 속한 가상 머신과 주소를 기록한다",
      narration: "급여 계산용 가상 머신에 페이지 A를 배정한다. 소유자는 급여 VM이고 게스트 주소는 g1이다.",
      mentions: ["가상 머신", "페이지 A", "소유자", "게스트 주소"],
    },
    {
      label: "수락",
      title: "배정 뒤 게스트가 연결을 수락한다",
      subtitle: "두 표의 역할이 다르다",
      diagram: trace([["중첩 표", "g1에서 A"], ["역방향 표", "A의 소유자"], ["PVALIDATE", "게스트 수락"], ["검증 상태", "예"]]),
      takeaway: "**PVALIDATE**로 게스트가 현재 연결을 수락한다",
      narration: "중첩 표는 g1을 A에 연결하고 역방향 표는 A의 소유자와 주소를 기록한다. PVALIDATE로 게스트가 수락하면 검증 상태가 ‘예’로 바뀐다.",
      mentions: ["중첩 표", "역방향 표", "PVALIDATE", "검증 상태"],
    },
    {
      label: "확인",
      title: "같은 페이지에 다른 주소로 접근한다",
      subtitle: "소유자가 맞아도 주소를 대조한다",
      diagram: trace([["접근 요청", "g2"], ["페이지 A", "기록은 g1"], ["주소 비교", "불일치"], ["상태 확정", "0회"]]),
      takeaway: "**주소 비교**에 실패하면 결과를 반영하지 않는다",
      narration: "g2로 접근 요청을 보냈는데 페이지 A에 기록된 주소는 g1이다. 주소 비교에서 불일치가 나와 상태 확정은 0회다.",
      mentions: ["접근 요청", "페이지 A", "주소 비교", "상태 확정"],
    },
    {
      label: "증명",
      title: "게스트에 급여 키를 줄지 판단한다",
      subtitle: "네 조건이 모두 맞는 예",
      diagram: trace([["인증 경로", "확인"], ["초기 측정값", "정책 일치"], ["TCB", "최소 이상"], ["REPORT_DATA", "요청과 키 일치"], ["키 지급", "4개 통과"]]),
      takeaway: "**REPORT_DATA**까지 대조해 이번 요청과 수신자를 확인한다",
      narration: "인증 경로와 초기 측정값을 확인했다. TCB는 최소 기준 이상이고 REPORT_DATA가 요청과 수신자 키에 맞는다. 네 조건을 통과해 키 지급을 허용한다.",
      mentions: ["인증 경로", "초기 측정값", "TCB", "REPORT_DATA", "키 지급"],
    },
    {
      label: "중단",
      title: "페이지 전환 중 멈췄다",
      subtitle: "작업 번호 7의 기록으로 복구한다",
      diagram: trace([["작업 7", "세대 3"], ["현재 페이지", "세대 4"], ["재사용", "보류"], ["게스트 상태", "기록과 대조"]]),
      takeaway: "**게스트 상태**를 대조하기 전에는 페이지를 다시 쓰지 않는다",
      narration: "작업 7의 기록에는 세대 3, 현재 페이지에는 세대 4가 적혀 있다. 재사용을 보류한 뒤 게스트 상태와 전환 기록을 대조한다.",
      mentions: ["작업 7", "현재 페이지", "재사용", "게스트 상태"],
    },
  ],
};
