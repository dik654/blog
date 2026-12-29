// 장면 1 overview, 장면 2 state-ledger, 장면 3 excess-update, 장면 4 integer-fee, 장면 5 schedule, 장면 6 source, 장면 7 failure-boundaries, 장면 8 paper-eip4844-fee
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

const zoom = { path: ["3권 실행 노드", "3부 전파와 조립", "8장 블롭"], origin: { x: 66, y: 173 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc60-main", tag: "블롭 가격", question: "블롭 18개를 쓰면 가격은?",
  scenes: [
    {
      label: "다음 가격", title: "다음 초과분은 8개분이다", subtitle: "사용량은 언제 가격에 반영될까?",
      diagram: { ...draw([["누적 사용량", "초과 2개분"], ["부모 사용량", "18개분"], ["다음 초과분", "8개분"], ["블롭 기본료", "1 wei"]]), zoom },
      takeaway: "블롭 기본료는 아직 1 wei다",
      narration: "부모 사용량이 18개분이다. 기록해 둔 초과분 2개분과 실행 기본료 1 Gwei, 다음 블록의 설정을 함께 읽는다. 초과분이 늘어도 자식의 블롭 기본료는 블롭 가스 한 단위에 1 wei다. 정수 가격이 오르는 지점까지는 아직 남았다.",
      mentions: ["부모 사용량", "18개분", "8개분", "블롭 기본료", "1 wei"],
    },
    {
      label: "두 기록", title: "이번 사용량은 18개분이다", subtitle: "초과분 2는 어떤 값일까?",
      diagram: { ...draw([["블롭 하나", "131,072"], ["이전 초과분", "262,144"], ["이번 사용량", "2,359,296"], ["목표와 한도", "14와 21"]]), zoom },
      takeaway: "목표와 한도 사이에 있다",
      narration: "이전 초과분은 가격 계산에 쓰는 값이다. 2개분을 블롭 가스로 바꾸면 262,144다. 목표와 한도는 각각 14와 21이다. 18은 목표를 넘었지만 이 사용량만으로 블록이 무효가 되지는 않는다.",
      mentions: ["이전 초과분", "262,144", "목표와 한도", "14와 21"],
    },
    {
      label: "초과분", title: "실행 기준이 블롭 가격보다 크다", subtitle: "왜 14를 바로 빼지 않을까?",
      diagram: { ...draw([["부모 합계", "2+18=20"], ["첫 비교", "20≥14"], ["실행 기준", "1 Gwei"], ["추가할 양", "18×7÷21"], ["자식 결과", "2+6=8"]]), zoom },
      takeaway: "자식 결과는 8개분이다",
      narration: "첫 비교에서 합계가 14보다 작으면 0이다. 20이면 실행 비용과 블롭 가격을 더 살펴야 한다. 자식 결과는 2에 6을 더한 8개분이다. 부모 실행 기본료가 1 wei라면 다른 계산을 써서 20에서 14를 뺀 6개분이 된다.",
      mentions: ["첫 비교", "자식 결과"],
    },
    {
      label: "정수 계산", title: "나눌 값보다 조금 크다", subtitle: "언제 가격이 2 wei가 될까?",
      diagram: { ...draw([["계산 입력", "1,048,576"], ["항의 합", "12,781,734"], ["나눌 값", "11,684,671"], ["가격 경계", "61→62"]]), zoom },
      takeaway: "가격 경계는 62개분이다",
      narration: "8개분에 해당하는 블롭 가스 1,048,576으로 계산한 항의 합은 12,781,734다. 이 설정에서 첫 가격 경계는 62개분이다. 61개분까지 블롭 가스당 1 wei이고 62개분부터 2 wei가 된다.",
      mentions: ["1,048,576", "항의 합", "12,781,734", "가격 경계"],
    },
    {
      label: "설정", title: "BPO1에서 목표가 10이 됐다", subtitle: "목표는 처음부터 14였을까?",
      diagram: { ...draw([["도입 당시", "칸쿤"], ["최초 설정", "3과 6"], ["BPO1", "10과 15"], ["BPO2", "14와 21"]]), zoom },
      takeaway: "BPO2에서는 한도가 21이다",
      narration: "칸쿤의 최초 설정은 목표 3, 한도 6이다. 프라하에서 목표 6, 한도 9가 됐다. BPO2는 목표 14와 한도 21을 쓴다. 전환 직후에는 계산 대상 블록의 시각으로 새 값을 골라야 한다.",
      mentions: ["칸쿤", "최초 설정", "BPO2"],
    },
    {
      label: "코드", title: "계산값으로 기본료를 구한다", subtitle: "같은 초과분을 어떻게 확인할까?",
      diagram: { ...draw([["고정 코드", "v1.17.10"], ["설정 선택", "자식 시각"], ["계산값", "1,048,576"], ["헤더 검증", "초과분 일치"]]), zoom },
      takeaway: "헤더 검증에서 값을 대조한다",
      narration: "Geth는 설정 선택에 자식의 시각을 쓴다. 초과분과 사용량은 부모의 헤더에서 읽는다. 헤더 검증에서 초과분이 다시 계산한 값과 다르면 거절한다. 사용량이 블롭 단위에 맞고 한도 안인지도 확인한다.",
      mentions: ["설정 선택", "헤더 검증"],
    },
    {
      label: "정산", title: "요금 계산에 단가 1을 쓴다", subtitle: "실행에 실패하면 돌려받을까?",
      diagram: { ...draw([["블롭 수", "1개"], ["가스 단위", "131,072"], ["요금 계산", "131,072"], ["차감 시점", "실행 전"]]), zoom },
      takeaway: "차감 시점은 실행 전이다",
      narration: "블롭 1개를 가스 단위로 바꾸면 131,072다. 실행에 쓰는 가스와 분리해서 센다. 블롭 요금의 차감 시점은 실행 전이다. 이때 요금을 소각한다. 실행이 실패해도 이 요금은 돌려주지 않는다.",
      mentions: ["1개", "가스 단위", "131,072", "차감 시점", "실행 전"],
    },
    {
      label: "근거", title: "고정 설정은 BPO2다", subtitle: "어떤 수치를 검산했을까?",
      diagram: { ...draw([["기본 규칙", "EIP-4844"], ["가격 조건", "EIP-7918"], ["고정 설정", "EIP-8135"], ["검산 결과", "1→2→3"]]), zoom },
      takeaway: "검산 결과를 비교한다",
      narration: "가격 조건이 두 가지 계산을 가른다. 실행 기본료를 달리해 8개분과 6개분이 되는 예를 비교한다. 8개분과 62개분, 98개분의 검산 결과는 1, 2, 3 wei다. 실제 블록의 수요와 가격은 별도 자료로 확인한다.",
      mentions: ["가격 조건", "검산 결과"],
    },
  ],
};
