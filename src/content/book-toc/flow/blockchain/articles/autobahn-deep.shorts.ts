// 장면 1 overview, 장면 2 lanes-cut, 장면 3 commit-recovery, 장면 4 release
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
    zoom: { path: ["1권 합의", "2부 의견 모으기", "5장 대기와 재개"], origin: { x: 222, y: 25 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc97",
  tag: "밀린 거래",
  question: "어디까지 따라잡을까?",
  scenes: [
    {
      label: "전파",
      title: "합의가 멈춰도 거래를 보낸다",
      subtitle: "A·B·C·D 네 차선의 끝점 추적",
      diagram: trace([["멈춘 결정", "지난번은 1씩"], ["거래 묶음", "Alice→Bob"], ["자동차 A2", "A1 참조"], ["인증된 끝점", "A2·B2·C2·D3"], ["목록 후보", "[2,2,2,3]"]]),
      takeaway: "**목록 후보**에는 거래 원문을 다시 싣지 않아도 된다",
      narration: "멈춘 결정을 기다리는 동안에도 거래 묶음을 보낼 수 있다. 자동차 A2가 인증받고 다른 차선도 자라면 인증된 끝점 넷이 새 목록 후보에 들어간다.",
      mentions: ["멈춘 결정", "거래 묶음", "자동차 A2", "목록 후보"],
    },
    {
      label: "인증",
      title: "A2를 보관한 곳을 찾는다",
      subtitle: "복제본 4곳 중 비잔틴 장애는 최대 1곳",
      diagram: trace([["같은 A2", "요약값 일치"], ["서로 다른 표", "2개로 PoA"], ["정상 보유자", "최소 한 곳"], ["같은 위치", "다른 PoA 가능"], ["끝점 선택", "합의 필요"]]),
      takeaway: "**정상 보유자**가 남아도 같은 위치에 다른 자동차가 있을 수 있다",
      narration: "같은 A2에 서로 다른 표 두 개를 모으면 정상 보유자가 적어도 한 곳 남는다. 같은 위치에 다른 PoA도 생길 수 있어 끝점 선택은 합의를 거친다.",
      mentions: ["같은 A2", "서로 다른 표", "정상 보유자", "끝점 선택"],
    },
    {
      label: "확정",
      title: "느린 경로에서 목록을 확정한다",
      subtitle: "준비 표가 4개면 확인 단계를 생략할 수 있다",
      diagram: trace([["끝점 제안", "[2,2,2,3]"], ["준비 표", "3개"], ["PrepareQC", "준비 완료"], ["확인 응답", "3개"], ["CommitQC", "목록 확정"]]),
      takeaway: "느린 경로의 **확인 응답**은 준비 표와 구분해서 센다",
      narration: "주 노드는 준비 표 세 개를 모아 PrepareQC를 알린다. 확인 응답 세 개가 돌아오면 느린 경로의 CommitQC가 생긴다.",
      mentions: ["준비 표", "PrepareQC", "확인 응답", "CommitQC"],
    },
    {
      label: "회복",
      title: "목록에 든 거래를 모두 처리하려면?",
      subtitle: "다른 예 · 합의가 3초 멈췄을 때",
      diagram: trace([["네 차선", "20대씩 증가"], ["끝점 4개", "목록 하나 확정"], ["밀린 작업", "80대"], ["초당 유입", "20대"], ["초당 처리", "40대"], ["따라잡은 때", "회복 4초 뒤"]]),
      takeaway: "**밀린 작업**이 1초에 20대씩 줄어도 80대를 따라잡으려면 4초가 걸린다",
      narration: "네 차선에서 끝점 4개를 확정한 뒤에도 밀린 작업은 80대다. 초당 유입 20대보다 초당 처리 용량이 20대 많다면 4초 뒤 모두 따라잡는다.",
      mentions: ["네 차선", "끝점 4개", "밀린 작업", "초당 유입", "초당 처리"],
    },
  ],
};
