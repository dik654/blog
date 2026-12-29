// 장면 1 overview, 장면 2 normal-case, 장면 3 view-recovery, 장면 4 release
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
    zoom: { path: ["1권 합의", "2부 의견 모으기", "3장 제안과 투표"], origin: { x: 222, y: 25 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc85",
  tag: "PBFT",
  question: "송금 10은 언제 성공할까?",
  scenes: [
    {
      label: "요청",
      title: "Alice가 Bob에게 10을 보낸다",
      subtitle: "복제본 4대 중 최대 1대 고장",
      diagram: trace([["거래 제안", "타임스탬프 71"], ["주 노드 R0", "뷰 0에서 제안"], ["순번 42", "요청 해시 dA"], ["준비와 확정", "단계별 증거"], ["실행 결과", "Bob에게 10"]]),
      takeaway: "**주 노드 R0**가 순번 42를 정한 뒤에도 준비와 확정에 쓸 증거를 더 모아야 한다",
      narration: "주 노드 R0가 Alice의 요청을 순번 42에 놓았다. 준비와 확정에 필요한 표를 모아도 앞의 41번까지 실행해야 Bob에게 10을 더할 수 있다.",
      mentions: ["주 노드 R0", "순번 42", "준비와 확정"],
    },
    {
      label: "증거",
      title: "42번에 무슨 요청이 들어갈까?",
      subtitle: "정상 처리 · 뷰 0에서 dA 승인",
      diagram: trace([["제안 확인", "요청과 dA 일치"], ["백업 둘", "R1과 R2"], ["준비 표", "PREPARE 2개"], ["준비 완료", "prepared"], ["확정 표", "COMMIT 3개"], ["복제본의 판정", "실행 조건 충족"]]),
      takeaway: "**준비 표**로 제안을 확인한 복제본에 확정 표도 세 개 있어야 한다",
      narration: "서로 다른 백업 둘이 같은 요청에 준비 표를 보냈다. 요청 본문과 주 노드의 제안까지 확인해 준비를 마쳤다면 확정 표 세 개로 실행 조건을 채운다. 확정 표만으로는 부족하다.",
      mentions: ["백업 둘", "준비 표", "확정 표"],
    },
    {
      label: "교체",
      title: "R0가 멈춘 뒤 R1이 순번표를 다시 만든다",
      subtitle: "정지한 경우 · 1999년판",
      diagram: trace([["이전 증거", "뷰 0의 dA"], ["교체 요청", "세 대가 보냄"], ["새 대표 R1", "뷰 1을 시작"], ["42번 dA", "준비한 값 보존"], ["43번 null", "빈자리 채움"], ["백업 확인", "같은 표를 재구성"]]),
      takeaway: "**새 대표 R1**은 이전 증거를 보고 42번 dA를 보존한다",
      narration: "새 대표 R1이 자기 것을 포함해 교체 요청 세 개를 모은다. 이전 증거가 남은 42번 dA는 지키고 빈 43번에는 아무 일도 하지 않는 요청을 넣는다. 백업도 그 결과를 다시 계산한다.",
      mentions: ["새 대표 R1", "이전 증거", "42번 dA"],
    },
    {
      label: "응답",
      title: "같은 결과를 몇 곳에서 받아야 할까?",
      subtitle: "정상 처리 · n = 4, f = 1",
      diagram: trace([["실행 허용", "앞 순번까지 확인"], ["송금 적용", "Bob에게 10"], ["R0의 응답", "시각 71과 성공"], ["R1의 응답", "시각 71과 성공"], ["고객의 판단", "같은 결과 두 개"]]),
      takeaway: "**고객의 판단**에는 R0의 응답과 R1의 응답처럼 일치하는 결과 둘이 필요하다",
      narration: "R0가 멈추지 않은 경우로 돌아가자. 복제본 한 대의 실행 허용과 고객의 판단은 다르다. R0의 응답과 R1의 응답이 같은 타임스탬프와 결과를 담았다면 적어도 하나는 정상 복제본이 보낸 답이다.",
      mentions: ["고객의 판단", "R0의 응답", "R1의 응답"],
    },
  ],
};
