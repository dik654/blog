// 장면 1 overview, 장면 2 validation, 장면 3 classification, 장면 4 ordering, 장면 5 canonical-update, 장면 6 evidence, 장면 7 review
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

const zoom = { path: ["3권 실행 노드", "3부 전파와 조립", "7장 거래 대기"], origin: { x: 66, y: 99 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc53-main", tag: "거래 대기열", question: "먼저 도착한 거래가 왜 기다릴까?",
  scenes: [
    {
      label: "접수", title: "뒤의 T8도 기다린다", subtitle: "두 거래는 왜 다른 줄에 설까?",
      diagram: { ...draw([["도착한 거래", "T7과 T8"], ["먼저 온 T7", "한도 40"], ["뒤의 T8", "순서 대기"], ["다른 사람", "Bob의 T4"]]), zoom },
      takeaway: "다른 사람의 거래는 나갈 수 있다",
      narration: "먼저 온 T7의 가스당 한도는 40 gwei다. 다음 블록의 기본 수수료 42 gwei를 감당하지 못한다. 다른 사람인 Bob의 T4가 조건을 모두 충족한다면 먼저 후보가 될 수 있다.",
      mentions: ["먼저 온 T7", "다른 사람", "Bob의 T4"],
    },
    {
      label: "검증", title: "계정 조회가 필요하다", subtitle: "거래가 틀렸을까, 조회가 막혔을까?",
      diagram: { ...draw([["거래 입력", "T7"], ["형식 검사", "유형과 규칙"], ["계정 조회", "잔액과 순번"], ["검사 통과", "분류 대상"]]), zoom },
      takeaway: "검사 통과 뒤 분류한다",
      narration: "형식 검사에서 종류와 크기, 가스 한도와 체인 식별자가 규칙에 맞는지 본다. 검사 통과는 분류할 수 있다는 뜻이다. 지금 보낼 수 있는지는 아직 정해지지 않았다.",
      mentions: ["형식 검사", "검사 통과"],
    },
    {
      label: "분류", title: "조건 변화로 T7이 이동한다", subtitle: "기본 수수료가 내려가면?",
      diagram: { ...draw([["T7 한도", "40 gwei"], ["비용 부족", "40＜42"], ["조건 변화", "42→40"], ["T8 재검사", "잔액과 한도"]]), zoom },
      takeaway: "T8 재검사는 별개다",
      narration: "T7은 비용 부족으로 BaseFee에 들어간다. 앞 거래를 기다리는 T8은 Queued에 들어간다. T8 재검사에서는 이 거래까지 감당할 수 있는지 본다. 블롭 거래에 별도의 수수료가 부족하면 Blob에서 기다린다.",
      mentions: ["비용 부족", "T8 재검사"],
    },
    {
      label: "선택", title: "유효 팁이 큰 쪽을 고른다", subtitle: "T8의 팁이 더 크면 먼저 나갈까?",
      diagram: { ...draw([["후보 목록", "두 사람"], ["첫 후보", "T7과 T4"], ["유효 팁", "T7 우선 예"], ["다음 후보", "T8과 T4"]]), zoom },
      takeaway: "다음 후보에 T8이 들어온다",
      narration: "첫 후보는 Alice의 T7과 Bob의 T4다. T8은 팁이 커도 아직 비교하지 않는다. T7을 내보낸 뒤에야 다음 후보에 T8이 들어온다. T7이 거절되면 T8도 건너뛴다.",
      mentions: ["첫 후보", "다음 후보"],
    },
    {
      label: "새 갈래", title: "빠진 거래는 T7이다", subtitle: "어떤 거래가 대기열로 돌아올까?",
      diagram: { ...draw([["이전 갈래", "T7과 X"], ["새 블록", "X 포함"], ["빠진 거래", "T7"], ["재접수", "현재 기준"]]), zoom },
      takeaway: "재접수할 때 다시 검사한다",
      narration: "기준 체인이 바뀌었다. 새 블록에 남은 X는 다시 넣지 않는다. 재접수할 때는 새 갈래의 계정 순번과 잔액, 수수료 조건을 적용한다. 예전 분류를 그대로 복사하지 않는다.",
      mentions: ["새 블록", "재접수"],
    },
    {
      label: "근거", title: "상태 비트로 위치를 고른다", subtitle: "어디서 순서와 비용을 나눌까?",
      diagram: { ...draw([["기준 코드", "v2.8.1"], ["검증 코드", "입력과 상태"], ["상태 비트", "네 분류"], ["후보 선택", "순번 유지"]]), zoom },
      takeaway: "후보 선택에 순번을 반영한다",
      narration: "검증 코드는 거래 자체와 계정 상태를 차례로 확인한다. 후보 선택 코드는 보낸 사람별로 순번을 지킨다. 실제 블록에 거래가 들어갈지는 따로 결정한다.",
      mentions: ["검증 코드", "후보 선택"],
    },
    {
      label: "복습", title: "T7 포함 뒤 순번은 8이 된다", subtitle: "T7이 나가면 T8은 어떻게 될까?",
      diagram: { ...draw([["발신자", "순번 7"], ["대기 사유", "비용과 순서"], ["T7 포함", "순번 8"], ["체인 변경", "다시 분류"]]), zoom },
      takeaway: "체인 변경 뒤에는 다시 분류한다",
      narration: "T7과 T8의 대기 사유는 각각 낮은 수수료 한도와 앞 거래의 지연이다. 체인 변경으로 T7이 빠지면 새 갈래에서 두 거래의 순번과 비용을 다시 본다.",
      mentions: ["대기 사유", "체인 변경", "다시 분류"],
    },
  ],
};
