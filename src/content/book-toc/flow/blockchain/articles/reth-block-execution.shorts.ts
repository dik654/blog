// 장면 1 overview, 장면 2 input, 장면 3 evm-config, 장면 4 execution, 장면 5 bundle, 장면 6 validation-boundary, 장면 7 failure-boundaries, 장면 8 source, 장면 9 self-check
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

const zoom = { path: ["3권 실행 노드", "2부 블록 처리", "5장 단계 실행"], origin: { x: 66, y: 99 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc49-main", tag: "블록 실행", question: "잔액이 0인데 2 ETH를 보낼 수 있을까?",
  scenes: [
    {
      label: "두 송금", title: "첫 입금 뒤 잔액이 3 ETH가 된다", subtitle: "Bob이 돈을 보내는 시점은?",
      diagram: { ...draw([["정렬된 거래", "송금 두 건"], ["시작 잔액", "Bob 0"], ["첫 입금", "3 ETH"], ["두 번째", "2 ETH"]]), zoom },
      takeaway: "두 번째로 Carol에게 보낸다",
      narration: "Bob의 시작 잔액은 0 ETH다. 블록 본문에 Alice가 먼저 3 ETH를 보내는 거래가 있다. 두 번째 거래에서 Bob은 Carol에게 2 ETH를 보낸다. 수수료까지 내면 0.999979 ETH가 남는다.",
      mentions: ["시작 잔액", "3 ETH", "두 번째", "2 ETH"],
    },
    {
      label: "입력", title: "다음 거래가 앞의 결과를 읽는다", subtitle: "순서를 뒤집으면 어떻게 될까?",
      diagram: { ...draw([["부모 상태", "10·0·0"], ["원래 순서", "Alice 먼저"], ["다음 거래", "Bob 송금"], ["반대 순서", "잔액 부족"]]), zoom },
      takeaway: "반대 순서로는 첫 거래부터 막힌다",
      narration: "원래 순서로는 Alice가 가진 10 ETH 중 3 ETH를 Bob에게 먼저 보낸다. 반대 순서라면 Bob이 가진 돈은 여전히 0이다. 거래가 같아도 본문의 순서가 달라지면 결과가 달라진다.",
      mentions: ["원래 순서", "반대 순서"],
    },
    {
      label: "환경", title: "기본 요금은 1 gwei로 둔다", subtitle: "어느 시점의 규칙을 쓸까?",
      diagram: { ...draw([["블록 헤더", "번호와 시각"], ["체인 설정", "적용 규칙"], ["기본 요금", "1 gwei"], ["실행 환경", "당시 기준"]]), zoom },
      takeaway: "실행 환경은 당시 규칙을 따른다",
      narration: "헤더에 적힌 번호와 시각을 체인 설정에 대입한다. 그때 효력이 있던 규칙을 고른다. 실행 환경에 수수료와 적용 규칙을 넣는다. 최신 규칙을 과거 블록에 그대로 적용하면 결과가 달라질 수 있다.",
      mentions: ["번호와 시각", "체인 설정", "적용 규칙", "실행 환경"],
    },
    {
      label: "계산", title: "받은 쪽은 받은 3 ETH에서 지불한다", subtitle: "수수료를 내면 얼마가 남을까?",
      diagram: { ...draw([["건별 가스", "21,000씩"], ["보낸 쪽", "6.999979"], ["받은 쪽", "0.999979"], ["누적 가스", "42,000"]]), zoom },
      takeaway: "누적 가스는 42,000이다",
      narration: "Alice가 3 ETH와 0.000021 ETH를 내면 6.999979 ETH가 남는다. 한 건에 21,000씩 두 건이다. 누적 가스는 42,000이고 기본 수수료 0.000042 ETH가 소각된다.",
      mentions: ["21,000씩", "6.999979", "누적 가스", "42,000"],
    },
    {
      label: "반환", title: "다시 읽기에서는 3을 찾는다", subtitle: "어떤 잔액을 다시 읽을까?",
      diagram: { ...draw([["잔액 조회", "세 사람"], ["처음 읽기", "저장소"], ["다시 읽기", "캐시의 3"], ["변경 묶음", "처음과 끝"]]), zoom },
      takeaway: "변경 묶음에는 두 시점의 값이 있다",
      narration: "캐시가 비어 있다고 하자. 처음 읽기에서는 Alice와 Bob의 계정을 저장소에서 가져온다. 변경 묶음에 바뀐 계정의 이전 값과 현재 값, 되돌릴 기록을 둔다. 거래 순서대로 모은 영수증은 따로 담는다.",
      mentions: ["처음 읽기", "저장소", "변경 묶음"],
    },
    {
      label: "검사", title: "추가 대조에 영수증도 포함한다", subtitle: "실행이 끝나면 블록을 받을까?",
      diagram: { ...draw([["실행 반환", "영수증 2건"], ["계산한 값", "42,000"], ["추가 대조", "영수증 등"], ["상태 루트", "불일치 거절"]]), zoom },
      takeaway: "상태 루트도 일치해야 한다",
      narration: "두 송금에서 쓴 가스를 합쳐 계산한 값은 42,000이다. 헤더의 수치와 비교한다. 실행 뒤 상태 루트도 따로 비교한다. 하나라도 다르면 블록을 거절한다.",
      mentions: ["계산한 값", "42,000", "상태 루트"],
    },
    {
      label: "실패", title: "거래 규칙 위반은 블록 거절이다", subtitle: "무엇이 틀렸는지에 따라 다를까?",
      diagram: { ...draw([["판단 대상", "블록 하나"], ["내부 실패", "영수증 남음"], ["거래 규칙", "논스 오류"], ["자료 오류", "판단 보류"]]), zoom },
      takeaway: "자료 오류는 따로 처리한다",
      narration: "거래 내부 실패로 변경을 되돌려도 가스와 실패 영수증은 남는다. 블록은 유효할 수 있다. 저장소를 읽지 못하는 자료 오류라면 실행을 끝낼 수 없다. 그 사실만으로 블록 자체가 틀렸다고 판단하지 않는다.",
      mentions: ["내부 실패", "자료 오류"],
    },
    {
      label: "코드", title: "본문대로 순서가 이어진다", subtitle: "실행기에서 볼 수 있는 것은?",
      diagram: { ...draw([["Reth", "v2.8.1"], ["거래 전", "사전 처리"], ["본문대로", "두 건 실행"], ["검증 코드", "별도 비교"]]), zoom },
      takeaway: "검증 코드는 따로 읽는다",
      narration: "실행기는 첫 거래 전에 해당 규칙이 요구하는 사전 처리를 한다. 실행 결과를 돌려주는 곳과 헤더를 비교하는 검증 코드는 서로 다른 함수다.",
      mentions: ["거래 전", "사전 처리", "검증 코드"],
    },
    {
      label: "복습", title: "캐시 조회 실패 뒤 저장소를 본다", subtitle: "잔액과 판정을 다시 짚어 볼까?",
      diagram: { ...draw([["Bob 계정", "0 ETH"], ["입금 뒤", "3 ETH"], ["조회 실패", "저장소 확인"], ["헤더 불일치", "블록 거절"]]), zoom },
      takeaway: "헤더 불일치로 블록을 거절한다",
      narration: "입금 뒤 Bob에게 생긴 3 ETH는 같은 블록의 다음 송금에서 바로 쓸 수 있다. 실패 영수증이 있는 블록도 유효할 수 있다. 실행 결과가 헤더와 다르면 블록을 거절한다.",
      mentions: ["입금 뒤", "3 ETH", "헤더 불일치"],
    },
  ],
};
