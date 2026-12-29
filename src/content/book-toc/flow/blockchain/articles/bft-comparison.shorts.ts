// 장면 1 overview, 장면 2 pbft, 장면 3 hotstuff, 장면 4 autobahn, 장면 5 comparison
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
    zoom: { path: ["1권 합의", "2부 의견 모으기", "5장 대기와 재개"], origin: { x: 66, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc90",
  tag: "같은 장애",
  question: "멈춘 제안을 어떻게 이을까?",
  scenes: [
    {
      label: "비교",
      title: "T1을 받은 뒤 다음 제안이 늦어졌다",
      subtitle: "세 방식 모두 복제본 네 대 중 장애는 최대 한 대",
      diagram: trace([["요청 T1", "Alice가 보냄"], ["첫 제안", "주 노드 담당"], ["표 수집", "방식마다 다름"], ["지연된 제안", "주 노드 정지"], ["다음 주 노드", "이전 근거 확인"]]),
      takeaway: "**다음 주 노드**는 앞서 확정했을 수 있는 값을 보존해야 한다",
      narration: "요청 T1을 받고 첫 제안을 처리하다가 주 노드가 멈췄다. 다음 주 노드가 어떤 근거를 넘겨받는지 세 방식에서 비교한다.",
      mentions: ["요청 T1", "첫 제안", "다음 주 노드"],
    },
    {
      label: "순번",
      title: "PBFT에서 T1에 순번 42를 붙였다",
      subtitle: "뷰 7에서 준비를 마친 뒤 주 노드 정지",
      diagram: trace([["PRE-PREPARE", "순번 42 지정"], ["PREPARE", "일치하는 2개"], ["준비 인증서", "T1의 해시"], ["뷰 변경", "보고 3개"], ["순번 42", "T1을 보존"]]),
      takeaway: "새 뷰에서 **순번 42**에 들어갈 요청은 이전 증거를 따른다",
      narration: "PRE-PREPARE와 일치하는 PREPARE 두 개를 모으면 준비 인증서가 생긴다. 뷰 변경 보고 세 개에 담긴 증거를 살펴 순번 42에 들어갈 요청을 이어받는다.",
      mentions: ["PREPARE", "준비 인증서", "뷰 변경", "순번 42"],
    },
    {
      label: "사슬",
      title: "HotStuff는 블록을 잇는다",
      subtitle: "B12 제안 뒤 정지한 경우 · 가장 높은 유효 QC는 QC11",
      diagram: trace([["블록 B10", "T1을 담음"], ["QC10", "세 표로 인증"], ["블록 B11", "B10을 참조"], ["QC11", "다음 부모 증거"], ["새 주 노드", "B11을 이음"], ["각 복제본", "잠금 확인"]]),
      takeaway: "**QC11**이 가리키는 가지를 이어도 각 복제본은 투표 조건을 확인한다",
      narration: "블록 B10의 QC10을 블록 B11에 싣는다. 다음 제안이 멈추면 새 주 노드는 보고를 모아 QC11이 가리키는 가지를 잇는다.",
      mentions: ["블록 B10", "QC10", "블록 B11", "새 주 노드", "QC11"],
    },
    {
      label: "차선",
      title: "Autobahn은 새로 쌓인 거래를 함께 가리킨다",
      subtitle: "앞서 확정됐을 수 있는 목록은 먼저 보존",
      diagram: trace([["차선 A7", "T1을 담음"], ["차선 네 개", "각각 3개 증가"], ["밀린 자동차", "12개"], ["인증 끝점", "A10 B8 C11 D9"], ["목록 하나", "위치 네 개"], ["빠진 원문", "따로 수신"]]),
      takeaway: "**목록 하나**로 12개를 가리켜도 빠진 원문은 받아야 한다",
      narration: "차선 네 개에서 밀린 자동차 12개의 위치를 인증 끝점 네 개로 나타낸다. 목록 하나를 확정해도 실행하려면 빠진 원문을 따로 받아야 한다.",
      mentions: ["차선 네 개", "밀린 자동차", "인증 끝점", "목록 하나"],
    },
    {
      label: "선택",
      title: "평소 빠른 쪽이 장애 뒤에도 빠를까?",
      subtitle: "설명용 후보 둘 · 같은 환경에서 측정",
      diagram: trace([["충돌 확인", "0건만 통과"], ["후보 하나", "평소 100ms"], ["첫 회복 시간", "8초"], ["다른 후보", "평소 140ms"], ["둘째 회복 시간", "0.8초"], ["선택 조건", "장애 빈도와 한도"]]),
      takeaway: "**첫 회복 시간**이 더 길어 평소 지연만으로는 고를 수 없다",
      narration: "충돌 확인 뒤에 남은 두 후보의 속도를 잰다. 평소 100ms인 후보의 첫 회복 시간은 8초인 반면 다른 후보는 평소 140ms에 회복이 0.8초다.",
      mentions: ["충돌 확인", "첫 회복 시간", "다른 후보"],
    },
  ],
};
