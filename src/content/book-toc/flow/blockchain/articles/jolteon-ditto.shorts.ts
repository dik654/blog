// 장면 1 overview, 장면 2 jolteon-path, 장면 3 timeout-path, 장면 4 ditto-fallback, 장면 5 release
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
    zoom: { path: ["1권 합의", "2부 의견 모으기", "3장 제안과 투표"], origin: { x: 222, y: 173 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc89",
  tag: "응답 지연",
  question: "언제 합의를 재개할까?",
  scenes: [
    {
      label: "선택",
      title: "주 노드의 제안이 오지 않았다",
      subtitle: "복제본 4대 중 최대 1대가 잘못 동작",
      diagram: trace([["멈춘 라운드", "11라운드"], ["시간 초과", "세 복제본의 보고"], ["잠금 확인", "가장 높은 QC"], ["다음 선택", "안전한 제안"], ["재개할 경로", "지연 상황별 비교"]]),
      takeaway: "**시간 초과**를 모아도 블록을 확정할 수 없다. 다음 선택을 위한 증거가 생긴다",
      narration: "멈춘 라운드에서 복제본 셋이 시간 초과를 알린다. Jolteon은 이 증거로 다음 선택의 기준을 정한다. 정상적으로 제안이 온 경우와 지연이 길어진 경우를 차례로 살펴보자.",
      mentions: ["멈춘 라운드", "시간 초과", "다음 선택"],
    },
    {
      label: "정상",
      title: "11라운드에 B11이 제때 왔다면?",
      subtitle: "Alice의 요청이 든 B10",
      diagram: trace([["10라운드", "B10에 3표"], ["QC10", "B10 인증"], ["11라운드", "B11이 직접 이음"], ["QC11", "B11에도 3표"], ["두 블록 확인", "연속 라운드"], ["B10 확정", "조상도 함께 확정"]]),
      takeaway: "**QC10**과 QC11이 인증한 블록은 부모와 자식이고 라운드가 연속이다",
      narration: "QC10만 받았을 때는 B10을 아직 확정할 수 없다. B11이 B10을 직접 잇고 라운드도 이어졌으므로 QC11까지 받으면 B10 확정 조건을 채운다.",
      mentions: ["QC10", "QC11", "B10 확정"],
    },
    {
      label: "기준",
      title: "이번에는 21라운드에 주 노드가 멈췄다",
      subtitle: "Jolteon · 시간 초과 인증서 TC",
      diagram: trace([["세 보고", "QC18·20·19"], ["TC의 하한", "가장 높은 QC20"], ["낮은 QC18", "제안 거절"], ["부모 QC20", "B20을 선택"], ["B22 제안", "투표 조건 확인"]]),
      takeaway: "**세 보고**로 정한 하한을 지켜도 B22 제안만으로 B20을 확정할 수 없다",
      narration: "세 보고에서 가장 높은 QC20을 찾았다. B22 제안이 이 증서로 B20을 잇더라도 20과 22는 연속 라운드가 아니므로 이 두 블록으로 확정할 수 없다.",
      mentions: ["세 보고", "B22 제안"],
    },
    {
      label: "대체",
      title: "통신이 오래 불안정하면 어떻게 할까?",
      subtitle: "Ditto · 비동기 경로",
      diagram: trace([["시간 초과", "같은 뷰에서 3개"], ["잠금 증거", "각자 전파"], ["후보 검사", "현재 상태 반영"], ["MVBA 결정", "블록 B"], ["B의 재인증", "표 다시 수집"], ["정상 경로", "인증 뒤 복귀"]]),
      takeaway: "**MVBA 결정** 뒤 B의 재인증을 거쳐 정상 경로로 돌아간다",
      narration: "시간 초과 보고 세 개를 받아도 곧바로 합의를 시작하지 않는다. 잠금 증거와 후보를 확인한 뒤 MVBA 결정을 얻는다. B의 재인증을 마친 뒤 정상 경로로 돌아간다.",
      mentions: ["시간 초과", "MVBA 결정", "B의 재인증"],
    },
    {
      label: "검증",
      title: "논문의 어느 절차가 제품에도 있을까?",
      subtitle: "비교용 Aptos v1.48.6",
      diagram: trace([["논문 설명", "Ditto 대체 경로"], ["고정한 코드", "라운드 관리"], ["메시지 처리", "제안과 투표"], ["확인한 범위", "해당 버전의 경로"]]),
      takeaway: "**메시지 처리**만으로 논문 설명과 제품 구현이 같다고 결론 내릴 수 없다",
      narration: "고정한 코드에서 제안과 투표를 비롯한 메시지 처리 경로를 찾았다. 이 사실만으로 논문 설명과 같은 MVBA 대체 경로를 쓴다고 볼 수는 없다.",
      mentions: ["메시지 처리", "논문 설명"],
    },
  ],
};
