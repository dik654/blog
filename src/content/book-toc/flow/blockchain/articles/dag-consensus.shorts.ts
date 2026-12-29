// 장면 1 overview, 장면 2 narwhal, 장면 3 bullshark, 장면 4 linearization, 장면 5 comparison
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
    zoom: { path: ["1권 합의", "2부 의견 모으기", "4장 병렬 전파"], origin: { x: 222, y: 25 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc91",
  tag: "참조 관계",
  question: "T1은 언제 실행할까?",
  scenes: [
    {
      label: "전파",
      title: "네 검증자가 동시에 거래를 퍼뜨린다",
      subtitle: "Alice의 거래 T1이 A에 도착",
      diagram: trace([["병렬로 온 묶음", "A와 B가 수신"], ["거래 T1", "A1에 포함"], ["인증서", "원문 회수 근거"], ["앵커 A2", "기준 블록"], ["연결한 순서", "T1의 위치 결정"]]),
      takeaway: "**거래 T1**을 담은 A1이 인증돼도 앵커 A2와 정렬 규칙이 더 필요하다",
      narration: "거래 T1은 A1에 들어간다. 인증서로는 원문을 다시 받을 수 있다는 사실을 확인한다. 앵커 A2를 정한 뒤 과거 기록을 같은 규칙으로 펼쳐야 T1의 차례가 정해진다.",
      mentions: ["거래 T1", "인증서", "앵커 A2"],
    },
    {
      label: "부모",
      title: "서로 고른 부모가 얼마나 겹칠까?",
      subtitle: "검증자 4명 · 최대 1명 장애",
      diagram: trace([["A2의 부모", "A1·B1·C1"], ["B2의 부모", "B1·C1·D1"], ["여섯 참조", "후보는 네 개"], ["공통 부모", "B1과 C1"], ["남은 문제", "A1과 D1의 순서"]]),
      takeaway: "**공통 부모**가 둘이어도 A1과 D1의 차례는 정해지지 않았다",
      narration: "A2의 부모와 B2의 부모를 합쳐 세면 참조가 여섯 개다. 후보가 넷뿐이므로 공통 부모는 적어도 둘이다. 이 연결만으로 A1과 D1 중 무엇을 먼저 실행할지 알 수 없다.",
      mentions: ["A2의 부모", "B2의 부모", "공통 부모"],
    },
    {
      label: "앵커",
      title: "A2를 직접 확정할 수 있을까?",
      subtitle: "부분 동기식 Bullshark",
      diagram: trace([["앵커 A2", "짝수 라운드"], ["B3의 참조", "한 표"], ["C3의 참조", "두 번째 표"], ["두 작성자", "f+1 충족"], ["A2 확정", "과거 기록 확인"]]),
      takeaway: "**B3의 참조**와 C3의 참조가 모이면 A2를 확정할 수 있다",
      narration: "앵커 A2를 가리키는 B3의 참조와 C3의 참조를 한 표씩 센다. 서로 다른 작성자가 두 명이므로 이 예의 직접 확정 기준인 f+1표를 채웠다.",
      mentions: ["B3의 참조", "C3의 참조"],
    },
    {
      label: "정렬",
      title: "거래를 받은 차례로 처리하면 결과가 갈린다",
      subtitle: "별도 예 · 잔액 0, 더하기 10과 두 배",
      diagram: trace([["A가 받은 순서", "더한 뒤 두 배"], ["A의 결과", "20"], ["B가 받은 순서", "두 배 뒤 더하기"], ["B의 결과", "10"], ["공통 규칙", "실행 순서 통일"]]),
      takeaway: "**A의 결과**와 B의 결과가 다르므로 모두 같은 규칙으로 정렬해야 한다",
      narration: "각자 받은 순서대로 계산하면 A의 결과는 20이고 B의 결과는 10이다. 같은 거래를 같은 차례로 실행하려면 모두가 검증할 수 있는 공통 규칙이 필요하다.",
      mentions: ["A의 결과", "B의 결과", "공통 규칙"],
    },
    {
      label: "실행",
      title: "T1의 자리가 정해졌는데 원문이 없다",
      subtitle: "다시 A1과 앵커 A2의 예",
      diagram: trace([["순서 결정", "A1·B1·C1·A2"], ["빠진 원문", "A1의 거래 묶음"], ["인증서 서명자", "원문 요청과 검증"], ["T1 실행", "정해진 위치"], ["실행 결과", "새 상태 루트"]]),
      takeaway: "**빠진 원문**을 받아야 정해진 위치에서 T1 실행을 마칠 수 있다",
      narration: "순서 결정 뒤에 빠진 원문이 보이면 인증서 서명자에게 요청한다. 원문을 검증하고 T1 실행을 마쳐야 실행 결과를 확인할 수 있다.",
      mentions: ["빠진 원문", "T1 실행", "실행 결과"],
    },
  ],
};
