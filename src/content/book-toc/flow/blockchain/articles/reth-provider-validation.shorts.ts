// 장면 1 overview, 장면 2 environment, 장면 3 ownership, 장면 4 baseline, 장면 5 experiment, 장면 6 recovery, 장면 7 metrics, 장면 8 decision, 장면 9 evidence
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];
const points = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2]] as const;

function draw(cells: Cell[]): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([label, role], i) => ({
    id: "slot" + i, x: C[points[i][0]], y: R[points[i][1]], label, role,
    tone: i === 0 ? "accent" : i === cells.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

const zoom = { path: ["3권 실행 노드", "2부 블록 처리", "4장 상태 읽기"], origin: { x: 222, y: 99 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc45-main", tag: "조회 일관성", question: "기준 체인이 바뀌면 1,000은 어디일까?",
  scenes: [
    {
      label: "시작", title: "새 갈래는 해시가 다르다", subtitle: "두 조회가 같은 블록을 찾을까?",
      diagram: { ...draw([["달라진 기록", "1,000번"], ["기존 갈래", "H1000"], ["새 갈래", "H1000′"], ["별도 요청", "H1000"]]), zoom },
      takeaway: "별도 요청의 답을 확인한다",
      narration: "기존 갈래에서 번호 1,000과 해시 H1000은 같은 블록을 가리킨다. 해시 H1000을 지정한 별도 요청이 새 갈래의 값으로 바뀌면 안 된다. 보관 범위에 맞는 값이나 오류가 나와야 한다.",
      mentions: ["기존 갈래", "H1000", "새 갈래", "별도 요청"],
    },
    {
      label: "조건", title: "저장 조건도 고정한다", subtitle: "무엇을 맞춰야 비교할까?",
      diagram: { ...draw([["실험", "한 번호"], ["프로그램", "v2.8.1"], ["저장 조건", "메모리 범위"], ["같은 입력", "블록 해시"]]), zoom },
      takeaway: "같은 입력을 두 번 쓴다",
      narration: "프로그램의 소스와 빌드 옵션, 저장 버전을 한데 적는다. 같은 입력을 두 구현에 차례로 넣는다. 운영체제와 장치, 동시에 처리하는 요청 수도 맞춘다.",
      mentions: ["프로그램", "같은 입력"],
    },
    {
      label: "담당", title: "저장 담당이 진행을 남긴다", subtitle: "조회 도구가 상태까지 바꿀까?",
      diagram: { ...draw([["상태 하나", "담당 하나"], ["체인 선택", "메모리"], ["저장 담당", "처리 지점"], ["관찰", "읽기 전용"]]), zoom },
      takeaway: "관찰 도구는 읽기만 한다",
      narration: "체인 선택 결과로 메모리에 어떤 블록이 남았는지 확인한다. 관찰 도구는 어떤 상태를 골랐는지 읽어서 남긴다. 직접 기록을 바꾸면 결과가 달라질 수 있다.",
      mentions: ["체인 선택", "메모리", "관찰"],
    },
    {
      label: "기준", title: "과거 상태도 보관 범위에서 찾는다", subtitle: "같은 질문을 몇 가지로 나눌까?",
      diagram: { ...draw([["질문", "블록 상태"], ["최신 상태", "현재의 끝"], ["과거 상태", "H900"], ["대기 상태", "한 블록 뒤"]]), zoom },
      takeaway: "대기 상태까지 네 경우다",
      narration: "최신 상태와 메모리에 남은 H1000을 조회한다. 마지막 블록이 바뀌면 두 대상이 다를 수 있다. 대기 상태도 본다. 네 경우 모두 해시와 상태 루트, 값과 오류를 함께 적는다.",
      mentions: ["최신 상태", "대기 상태"],
    },
    {
      label: "실험", title: "번호 조회는 새 블록을 본다", subtitle: "번호가 같으면 답도 같아야 할까?",
      diagram: { ...draw([["체인 변경", "999 위"], ["기존 블록", "H1000"], ["번호 조회", "H1000′"], ["이전 해시", "값이나 오류"]]), zoom },
      takeaway: "이전 해시의 답은 따로 본다",
      narration: "기존 블록 H1000과 같은 높이에 새 블록이 생긴다고 가정한다. 이전 해시 H1000의 자료가 남아 있는지에 따라 응답이 달라질 수 있다. 기준 구현의 값이나 오류와 비교한다.",
      mentions: ["기존 블록", "H1000", "이전 해시", "값이나 오류"],
    },
    {
      label: "복구", title: "변경 범위에 맞춰 복구한다", subtitle: "다른 값이 섞인 경우라면?",
      diagram: { ...draw([["확인 결과", "해시 불일치"], ["격리", "요청 중지"], ["변경 범위", "코드와 자료"], ["재개", "일부 요청"]]), zoom },
      takeaway: "재개 전 모든 값을 맞춘다",
      narration: "시험 대상을 격리한다. 메모리와 디스크의 진행 지점, 로그를 보존한다. 재개 전에 모든 조회 결과를 대조한다. 그 뒤에 일부 요청부터 받는다.",
      mentions: ["격리", "재개", "일부 요청"],
    },
    {
      label: "비용", title: "응답 시간을 비교한다", subtitle: "빠르게 틀린 답을 주면?",
      diagram: { ...draw([["첫 검사", "정확성"], ["다른 답", "비교 제외"], ["응답 시간", "p95·p99"], ["자원 사용", "CPU와 입출력"]]), zoom },
      takeaway: "자원 사용도 함께 비교한다",
      narration: "다른 답이 나오는 구현은 시간을 비교할 수 없다. 오류의 종류와 복구까지 먼저 확인한다. 자원 사용은 CPU와 메모리, 저장 장치의 입출력으로 비교한다. 현재 측정값은 없다.",
      mentions: ["다른 답", "자원 사용"],
    },
    {
      label: "채택", title: "응답 차이가 한 건이다", subtitle: "오류를 값 없음으로 답하면?",
      diagram: { ...draw([["시험 결과", "한 건 차이"], ["지운 이력", "오류 예상"], ["응답 차이", "None"], ["기각", "한 건도 문제"]]), zoom },
      takeaway: "기각하고 다시 점검한다",
      narration: "지운 이력이 있어야 답할 수 있는 요청은 오류를 예상한다. 한 건이라도 결과가 섞이거나 오류가 숨겨지면 기각한다. 저장 방식과 판본이 달라지면 다시 시험한다.",
      mentions: ["지운 이력", "기각"],
    },
    {
      label: "근거", title: "검토 대상의 소스를 고정한다", subtitle: "지난 시험을 써도 될까?",
      diagram: { ...draw([["이전 시험", "v2.2.0"], ["부분 저장", "v2.6.0"], ["검토 대상", "v2.8.1"], ["새 시험", "별도 측정"]]), zoom },
      takeaway: "새 시험에서 확인한다",
      narration: "v2.6.0부터 부분 저장이 기본이 됐다. 실행 결과를 보관하는 방식도 바뀌었다. 예전 측정값을 가져오지 않는다. 새 시험에서 장비와 저장 설정에 맞춰 조회와 복구 시간을 잰다.",
      mentions: ["부분 저장", "v2.6.0", "새 시험"],
    },
  ],
};
