// 장면 1 overview, 장면 2 responsibility, 장면 3 two-paths, 장면 4 trace, 장면 5 view, 장면 6 reorg, 장면 7 routes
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

const zoom = { path: ["3권 실행 노드", "1부 노드 시작", "1장 실행 준비"], origin: { x: 222, y: 25 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc11-main", tag: "노드의 구성", question: "블록 하나가 조회 결과가 되려면?",
  scenes: [
    {
      label: "요청", title: "거래 실행으로 S₁을 얻는다", subtitle: "어느 블록의 잔액을 읽을까?",
      diagram: { ...draw([["실행 요청", "0x6a…"], ["부모 상태", "S₀"], ["거래 실행", "S₀ → S₁"], ["잔액 조회", "S₁ 기준"]]), zoom },
      takeaway: "잔액 조회에도 S₁을 쓴다",
      narration: "실행 요청을 받은 노드는 블록 0x6a…의 부모 상태 S₀를 찾는다. 이 블록을 정식 기록으로 채택하고 상태 S₁을 저장한 경우를 보자. 잔액 조회도 이 블록에 맞춰야 한다.",
      mentions: ["실행 요청", "0x6a…", "부모 상태", "S₀", "잔액 조회"],
    },
    {
      label: "역할", title: "결과 보고는 유효성에 관한 답이다", subtitle: "계산이 끝나면 체인도 정해질까?",
      diagram: { ...draw([["실행 요청", "블록 후보"], ["실행 쪽", "규칙 확인"], ["결과 보고", "유효 여부"], ["합의 쪽", "분기 선택"]]), zoom },
      takeaway: "합의 쪽이 분기를 고른다",
      narration: "실행 쪽은 부모 블록이 남긴 상태에서 거래를 실행하고 계산 결과가 블록에 적힌 값과 맞는지 확인한다. 합의 쪽에서 어느 분기를 따를지 정하고 노드에 그 분기의 끝을 알린다.",
      mentions: ["실행 쪽", "합의 쪽"],
    },
    {
      label: "경로", title: "같은 규칙을 적용한다", subtitle: "두 곳에서 같은 블록을 받으면?",
      diagram: { ...draw([["실행 요청", "같은 블록"], ["과거 구간", "단계별 동기화"], ["같은 규칙", "같은 S₀"], ["대조 결과", "S₁과 R₁"]]), zoom },
      takeaway: "대조 결과가 같아야 한다",
      narration: "과거 구간은 이웃에게서 블록을 받아 채운다. 최신 블록은 합의 클라이언트가 보낼 수 있다. 블록의 바이트와 부모 블록이 남긴 상태, 적용 규칙이 모두 같으면 대조 결과도 같아야 한다. 상태 S₁과 영수증 R₁을 비교한다.",
      mentions: ["과거 구간", "대조 결과"],
    },
    {
      label: "기록", title: "실행 완료로 영수증 R₁이 생긴다", subtitle: "실행이 끝나면 어디까지 왔을까?",
      diagram: { ...draw([["실행 요청", "0x6a…"], ["수신", "검증 대기"], ["실행 완료", "영수증 R₁"], ["저장 지점", "기록한 위치"]]), zoom },
      takeaway: "저장 지점을 따로 남긴다",
      narration: "블록을 수신한 시점에는 아직 규칙에 맞는지 알 수 없다. 이 분기를 채택한 뒤에도 저장 지점을 따로 기록한다. 노드가 멈추면 이 기록으로 재개할 단계를 찾는다.",
      mentions: ["수신", "저장 지점"],
    },
    {
      label: "조회", title: "조회 기준을 한 블록에 둔다", subtitle: "읽는 사이에 분기가 바뀐다면?",
      diagram: { ...draw([["실행 요청", "잔액 한 건"], ["머리글", "이전 분기"], ["조회 기준", "블록과 상태"], ["다시 읽기", "새 분기"]]), zoom },
      takeaway: "다시 읽기는 처음부터 한다",
      narration: "요청을 처리하려고 머리글을 읽은 뒤에 분기가 바뀔 수 있다. 처음 정한 상태에서 끝까지 읽을 수 없다면 다시 읽기는 새 분기에서 시작한다. 두 분기의 값을 섞지 않는다.",
      mentions: ["머리글", "다시 읽기", "새 분기"],
    },
    {
      label: "재편", title: "되돌리기는 C부터다", subtitle: "새 분기를 따를 때 무엇을 되돌릴까?",
      diagram: { ...draw([["실행 요청", "A-B-C"], ["공통 조상", "B"], ["되돌리기", "C의 변경분"], ["새 분기", "D와 E"]]), zoom },
      takeaway: "새 분기의 D와 E를 실행한다",
      narration: "A-B-C 대신 A-B-D-E를 따른다고 하자. 두 분기의 공통 조상은 B다. C가 남긴 변경을 되돌리고 새 분기의 D와 E를 차례로 실행한다. 조회 시점도 E에 맞춘다.",
      mentions: ["A-B-C", "공통 조상", "B", "새 분기", "D와 E"],
    },
    {
      label: "구성", title: "입력 경로에서 자료를 받는다", subtitle: "이 과정을 소스에서 찾으려면?",
      diagram: { ...draw([["실행 요청", "블록 한 건"], ["시작 설정", "체인과 규칙"], ["입력 경로", "수신과 동기화"], ["저장과 조회", "같은 블록"]]), zoom },
      takeaway: "저장과 조회의 기준을 맞춘다",
      narration: "시작 설정에서 어떤 체인의 규칙을 적용할지 확인한다. 거래를 실행한 뒤에는 저장과 조회가 같은 블록을 가리키는지 확인한다. 실행 확장도 이 기준으로 살펴본다.",
      mentions: ["시작 설정", "저장과 조회", "같은 블록"],
    },
  ],
};
