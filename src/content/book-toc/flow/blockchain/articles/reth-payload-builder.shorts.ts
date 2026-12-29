// 장면 1 overview, 장면 2 request, 장면 3 identity, 장면 4 job, 장면 5 selection, 장면 6 candidate, 장면 7 resolve, 장면 8 failure-boundaries, 장면 9 source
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

const zoom = { path: ["3권 실행 노드", "3부 전파와 조립", "9장 후보 조립"], origin: { x: 222, y: 25 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc62-main", tag: "블록 조립", question: "후보 블록은 언제 바뀔까?",
  scenes: [
    {
      label: "조회", title: "다음 시도에 C가 들어간다", subtitle: "거래 C가 늦게 도착하면?",
      diagram: { ...draw([["조립 요청", "부모와 조건"], ["첫 시도", "A와 B"], ["다음 시도", "A와 B와 C"], ["후보 블록", "세 거래"]]), zoom },
      takeaway: "같은 번호로 후보 블록을 찾는다",
      narration: "첫 시도에는 대기열에서 A와 B를 읽어 후보를 만든다. 다음 시도 전에 C가 도착한다. 세 거래가 내는 팁의 합이 더 크면 후보 블록을 바꾼다. 조회할 때는 처음에 받은 번호를 그대로 쓴다.",
      mentions: ["첫 시도", "A와 B", "다음 시도", "후보 블록", "세 거래"],
    },
    {
      label: "검사", title: "시각 비교에서 걸린다", subtitle: "블록 시각이 같아도 될까?",
      diagram: { ...draw([["요청 조건", "다음 시각"], ["규격 검사", "버전과 포크"], ["시각 비교", "부모와 같음"], ["조립 시작", "보류"]]), zoom },
      takeaway: "조립 시작 조건을 충족하지 못한다",
      narration: "규격 검사에서는 요청에 든 값이 API 버전과 현재 적용하는 포크에 맞는지 확인한다. 이 경우 조립 시작 요청은 보내지 않는다. 이미 적용한 기준 체인 변경은 유지한다.",
      mentions: ["규격 검사", "조립 시작"],
    },
    {
      label: "번호", title: "추가 속성은 포크에 따라 정한다", subtitle: "어떤 값이 번호를 정할까?",
      diagram: { ...draw([["부모 해시", "같은 부모"], ["공통 속성", "시각과 수취인"], ["추가 속성", "인출 등"], ["조회 번호", "앞 8바이트"]]), zoom },
      takeaway: "조회 번호는 앞 8바이트다",
      narration: "공통 속성에는 시각과 수수료를 받을 주소, 난수 값이 있다. 부모 해시와 함께 쓴다. SHA-256 결과의 앞 8바이트를 조회 번호로 쓴다. 어떤 블록을 채택했는지는 알 수 없다.",
      mentions: ["부모 해시", "공통 속성", "조회 번호", "앞 8바이트"],
    },
    {
      label: "시작", title: "종료 시점을 정한다", subtitle: "작업을 만들 때 무엇이 필요할까?",
      diagram: { ...draw([["등록 요청", "부모 해시"], ["헤더 조회", "부모 확인"], ["종료 시점", "시각 기준"], ["첫 실행", "즉시"]]), zoom },
      takeaway: "첫 실행은 바로 시작한다",
      narration: "헤더 조회에 실패하면 작업을 만들 수 없다. 여기서는 부모를 찾았다. 아직 후보가 없어도 첫 실행을 바로 시작한다. 주기 하나가 다 지날 때까지 기다리지 않는다.",
      mentions: ["헤더 조회", "첫 실행"],
    },
    {
      label: "공간", title: "거래 X는 한도를 넘는다", subtitle: "가스 39,000에 X가 들어갈까?",
      diagram: { ...draw([["블록 한도", "100,000"], ["두 건 사용", "61,000"], ["거래 X", "50,000"], ["거래 C", "30,000"]]), zoom },
      takeaway: "거래 C까지 합쳐 91,000을 쓴다",
      narration: "두 건 사용량은 21,000과 40,000이다. 남은 가스는 39,000이다. 거래 C는 30,000이 필요하다. 블롭 수와 첨부 자료, 블록 크기 검사도 통과하면 후보에 넣을 수 있다.",
      mentions: ["두 건 사용", "거래 C", "30,000"],
    },
    {
      label: "팁", title: "거래 B까지 합하면 143,000이다", subtitle: "유효한 거래 세 건의 팁 합은?",
      diagram: { ...draw([["단위", "gwei"], ["거래 A", "63,000"], ["거래 B", "80,000"], ["거래 C", "120,000"]]), zoom },
      takeaway: "거래 C까지 더해 263,000이 된다",
      narration: "거래 A는 가스당 팁 3에 실제 사용량 21,000을 곱해 63,000 gwei를 낸다. 거래 C가 4에 30,000을 곱한 120,000 gwei를 더한다. 이 합계는 예시에서 후보를 비교하는 값이다.",
      mentions: ["gwei", "거래 A", "63,000", "거래 C", "120,000"],
    },
    {
      label: "교체", title: "기존 결과를 그대로 둔다", subtitle: "다시 계산한 값이 같으면?",
      diagram: { ...draw([["현재 후보", "263,000"], ["재계산", "263,000"], ["기존 결과", "유지"], ["응답", "현재 최선"]]), zoom },
      takeaway: "응답에는 현재 최선의 후보가 담긴다",
      narration: "재계산 결과도 263,000 gwei다. 더 나은 후보를 만들지 못했다. 이 예에서는 요청한 번호와 버전을 확인한 뒤 이미 만든 후보를 응답에 담는다. 아직 후보가 없을 때는 별도 정책을 따른다.",
      mentions: ["263,000", "재계산", "응답", "현재 최선"],
    },
    {
      label: "실패", title: "진행 작업에서도 못 찾는다", subtitle: "작업이 사라진 뒤 조회하면?",
      diagram: { ...draw([["이전 번호", "재시작 전"], ["임시 기록", "없음"], ["진행 작업", "없음"], ["조회 결과", "번호 불명"]]), zoom },
      takeaway: "조회 결과는 번호 불명이다",
      narration: "저장해 둔 결과가 없는 상황을 보자. 재시작으로 메모리의 임시 기록도 사라졌다. 조회 결과로 UnknownPayload가 돌아온다. 최신 작업의 후보를 대신 주지 않는다.",
      mentions: ["임시 기록", "조회 결과", "번호 불명"],
    },
    {
      label: "근거", title: "조립 코드에서 탐색 순서를 읽는다", subtitle: "거래를 고르는 순서는 누가 정할까?",
      diagram: { ...draw([["구현", "v2.8.1"], ["엔진 규격", "요청과 응답"], ["조립 코드", "거래 탐색"], ["실측 대상", "소요 시간"]]), zoom },
      takeaway: "실제 조립 시간은 실측 대상이다",
      narration: "엔진 규격에는 합의 클라이언트와 실행 노드가 어떤 요청과 응답을 주고받을지 나온다. 노드가 후보 하나를 만드는 데 드는 시간은 실측 대상이다. 이 코드만으로 제안자가 어떤 후보를 택할지도 알 수 없다.",
      mentions: ["엔진 규격", "요청과 응답", "실측 대상"],
    },
  ],
};
