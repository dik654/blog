// 장면 1 overview, 장면 2 quorum-phase, 장면 3 recovery, 장면 4 release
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
    zoom: { path: ["1권 합의", "2부 의견 모으기", "5장 대기와 재개"], origin: { x: 222, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc99",
  tag: "메시지 수신",
  question: "받은 표로 결정해도 될까?",
  scenes: [
    {
      label: "수신",
      title: "A가 X를 지지한다는 메시지를 보냈다",
      subtitle: "Gossip으로 받은 QUALITY 표 한 건",
      diagram: trace([["받은 응답", "A의 X 지지"], ["서명 검증", "네트워크 이름"], ["단계 확인", "QUALITY"], ["투표권 확인", "A는 45"], ["현재 합계", "45로 부족"]]),
      takeaway: "**받은 응답**은 검증을 마쳐야 표로 셀 수 있다",
      narration: "받은 응답에서 A가 어떤 값에 투표했는지 본다. 서명 검증과 단계 확인을 마치고 위원회에서 A의 투표권을 찾는다. 현재 합계는 45다.",
      mentions: ["받은 응답", "서명 검증", "단계 확인", "현재 합계"],
    },
    {
      label: "집계",
      title: "전체 투표권 120에서 79와 94를 비교한다",
      subtitle: "강한 정족수는 120의 2/3인 80",
      diagram: trace([["A와 B", "45+34=79"], ["기준 80", "1만큼 부족"], ["D의 표", "15 추가"], ["합계 94", "QUALITY 통과"], ["다음 단계", "PREPARE"]]),
      takeaway: "**합계 94**로 X가 후보에 들어가도 다음 단계의 표는 새로 모은다",
      narration: "A와 B의 지지로는 기준 80에 못 미친다. D의 표를 더하면 합계 94가 되어 X가 후보에 들어간다. 다음 단계인 PREPARE에서는 새로 서명한 표를 모은다.",
      mentions: ["A와 B", "기준 80", "D의 표", "합계 94"],
    },
    {
      label: "복구",
      title: "다른 예에서 X에 준비 표가 모자랐다",
      subtitle: "라운드 0에서 결정을 미룬 뒤 재시도",
      diagram: trace([["PREPARE", "X 근거 부족"], ["COMMIT", "⊥로 정족수"], ["라운드 1", "기존 제안 보존"], ["CONVERGE", "Y의 근거 확인"], ["새 후보 Y", "다시 투표"]]),
      takeaway: "**라운드 1**을 열어도 Y가 허용된 후보인지 확인해야 한다",
      narration: "PREPARE에서 X의 지지가 부족하면 이번에는 결정하지 않겠다는 뜻으로 COMMIT에 ⊥를 보낸다. 이 표로 정족수를 채워 라운드 1에 들어가면 CONVERGE에서 허용된 후보를 비교한다.",
      mentions: ["PREPARE", "COMMIT", "라운드 1", "CONVERGE"],
    },
    {
      label: "판정",
      title: "통신이 돌아온 뒤 Y가 결정됐다",
      subtitle: "앞 단계를 통과한 Y의 결정 근거",
      diagram: trace([["통신 단절", "충돌 결정 0"], ["통신 회복", "근거 재전파"], ["Y의 지지", "COMMIT 통과"], ["DECIDE", "다시 정족수"], ["결정 인증서", "하나 반환"], ["앱의 실행", "별도로 확인"]]),
      takeaway: "**결정 인증서**를 확인한 뒤 앱의 실행 여부도 따로 본다",
      narration: "통신 단절 중에는 충돌하는 결정이 없어야 한다. 통신 회복 뒤 Y의 지지가 충분해 DECIDE 표도 정족수를 채우면 결정 인증서가 나온다.",
      mentions: ["통신 단절", "통신 회복", "Y의 지지", "DECIDE", "결정 인증서"],
    },
  ],
};
