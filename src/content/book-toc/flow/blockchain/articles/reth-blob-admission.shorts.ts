// 장면 1 overview, 장면 2 cheap-checks, 장면 3 state-kzg, 장면 4 outcomes, 장면 5 pool-insertion, 장면 6 paper-reth-blob-validation, 장면 7 review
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

const zoom = { path: ["3권 실행 노드", "3부 전파와 조립", "8장 블롭"], origin: { x: 222, y: 99 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc58-main", tag: "접수 시점", question: "검증이 끝나면 등록도 끝날까?",
  scenes: [
    {
      label: "거래 한 건", title: "검증 통과 뒤 후보가 된다", subtitle: "T₀에는 무엇이 들어 있을까?",
      diagram: { ...draw([["도착한 자료", "T₀ 한 건"], ["거래 본문", "유형 3"], ["검증 통과", "등록 후보"], ["대기열 등록", "용량 확인"]]), zoom },
      takeaway: "대기열 등록 뒤에도 빠질 수 있다",
      narration: "거래 본문은 블롭 하나를 가리킨다. 내용과 검증에 쓰는 자료는 별도로 함께 받는다. 대기열 등록에 성공해도 용량이 부족하면 방금 받은 거래를 뺄 수 있다.",
      mentions: ["거래 본문", "대기열 등록"],
    },
    {
      label: "형식", title: "가스와 크기를 검사한다", subtitle: "계정을 읽기 전에 무엇을 볼까?",
      diagram: { ...draw([["해석한 T₀", "유형 3"], ["포크 확인", "칸쿤"], ["가스와 크기", "거래 입력"], ["블롭 개수", "1개"]]), zoom },
      takeaway: "블롭 개수도 범위에 맞는다",
      narration: "포크 확인에서는 유형 3 거래와 블롭을 쓸 수 있는 시점인지 살핀다. T₀의 블롭 개수는 하나다. 이 값이 적용 중인 한도 안에 있어야 계정을 읽는다.",
      mentions: ["유형 3", "포크 확인", "블롭 개수"],
    },
    {
      label: "계정", title: "잔액 비교도 통과해야 한다", subtitle: "순번이 모두 7이면 통과할까?",
      diagram: { ...draw([["기준 블록", "H"], ["계정 조회", "순번 7"], ["잔액 비교", "비용 이상"], ["부속 자료", "v0 한 묶음"]]), zoom },
      takeaway: "부속 자료도 거래와 맞아야 한다",
      narration: "계정 조회가 끝나면 거래와 계정의 순번 7을 비교한다. 보낸 사람의 코드도 확인한다. 부속 자료 v0을 허용하는 시점이라고 하자. 새 자료는 거래와 맞는지 확인하고 검증 함수의 성공 여부까지 본다.",
      mentions: ["계정 조회", "순번 7", "부속 자료"],
    },
    {
      label: "판정", title: "규칙 위반은 거래 쪽 문제다", subtitle: "실패한 두 경우를 어떻게 가릴까?",
      diagram: { ...draw([["검사 결과", "세 가지"], ["조회 실패", "Error"], ["규칙 위반", "Invalid"], ["모두 통과", "Valid"]]), zoom },
      takeaway: "모두 통과하면 등록을 시도한다",
      narration: "조회 실패로 계정 검사를 끝내지 못했다. 거래에 문제가 있다고 단정할 수 없다. 검사를 모두 통과한 거래는 딸려 온 자료와 함께 넘어간다. 실제로 남을지는 다음 단계에서 결정한다.",
      mentions: ["조회 실패", "모두 통과"],
    },
    {
      label: "용량", title: "제거 대상은 T₀일 수도 있다", subtitle: "네 칸에 다섯 건이 모이면?",
      diagram: { ...draw([["기존 후보", "A부터 D"], ["추가 접수", "T₀"], ["제거 대상", "C 또는 T₀"], ["보관소 정리", "저장 후 삭제"]]), zoom },
      takeaway: "보관소 정리 순서도 중요하다",
      narration: "네 칸이 찬 상태에서 T₀를 추가 접수했다. 다섯 건 가운데 한 건을 빼야 한다. 보관소 정리 때는 잠금을 푼 뒤 새로 받은 자료를 저장하고 빠진 거래의 자료를 지운다. T₀가 빠졌다면 그 자료도 지운다.",
      mentions: ["추가 접수", "T₀", "보관소 정리"],
    },
    {
      label: "근거", title: "검사 순서는 코드에서 확인한다", subtitle: "표준이 대기 순서를 정할까?",
      diagram: { ...draw([["표준 규칙", "EIP-4844"], ["자료 형식", "블롭과 거래"], ["검사 순서", "Reth"], ["노드 설정", "용량 한도"]]), zoom },
      takeaway: "노드 설정에 따라 한도가 다르다",
      narration: "자료 형식과 거래가 가리키는 값은 EIP-4844에서 확인한다. 노드 설정에 따라 대기열의 한도가 다르다. 표준은 각 노드에서 어떤 거래를 먼저 뺄지 정하지 않는다.",
      mentions: ["EIP-4844", "자료 형식", "노드 설정"],
    },
    {
      label: "복습", title: "정상 판정은 등록할 기회다", subtitle: "T₀가 남으려면 무엇이 필요할까?",
      diagram: { ...draw([["새 거래", "순번 7"], ["입력 확인", "유형과 개수"], ["정상 판정", "등록 시도"], ["최종 목록", "네 건"]]), zoom },
      takeaway: "최종 목록은 네 건이다",
      narration: "입력 확인을 마치면 같은 시점의 계정을 읽는다. 거래에 딸린 자료도 검사한다. 한도가 네 칸인 예에서 최종 목록에 T₀가 남으려면 다른 후보가 빠져야 한다.",
      mentions: ["입력 확인", "최종 목록", "네 건"],
    },
  ],
};
