// 장면 1 overview, 장면 2 old-new, 장면 3 reinsert, 장면 4 missing-sidecar, 장면 5 update-order, 장면 6 finality, 장면 7 failure-boundaries, 장면 8 source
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

const zoom = { path: ["3권 실행 노드", "3부 전파와 조립", "8장 블롭"], origin: { x: 222, y: 173 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc61-main", tag: "블록 교체", question: "블록 100에서 빠진 T₀는?",
  scenes: [
    {
      label: "교체", title: "새 블록에는 T₀가 없다", subtitle: "높이 100에 무슨 일이 생겼을까?",
      diagram: { ...draw([["빠진 거래", "T₀"], ["이전 블록", "100"], ["새 블록", "100′"], ["남겨 둔 첨부", "S₀"]]), zoom },
      takeaway: "남겨 둔 첨부 자료를 다시 찾는다",
      narration: "이전 블록 100에 들어간 T₀는 대기열을 떠났다. 블록이 확정되지 않아 첨부 자료 S₀는 남아 있다. 남겨 둔 첨부 자료 S₀를 찾으면 T₀를 대기열에 다시 넣을 후보로 만들 수 있다.",
      mentions: ["T₀", "이전 블록", "100", "남겨 둔 첨부", "S₀"],
    },
    {
      label: "후보 선택", title: "새 목록에는 H₀가 없다", subtitle: "어떤 거래가 빠졌을까?",
      diagram: { ...draw([["알림", "두 갈래"], ["예전 목록", "H₀"], ["새 목록", "빈 집합"], ["차집합", "H₀만 남음"]]), zoom },
      takeaway: "차집합으로 후보를 고른다",
      narration: "예전 목록에 있는 H₀는 거래 T₀의 해시다. 두 갈래에서 이 값을 비교한다. 차집합에 남는 H₀가 다시 검사할 대상이다. 이 단계에서는 대기열에 넣을지 정하지 않는다.",
      mentions: ["두 갈래", "예전 목록", "H₀", "차집합"],
    },
    {
      label: "결합", title: "조회 키로 H₀를 쓴다", subtitle: "거래 본문만으로 충분할까?",
      diagram: { ...draw([["거래 본문", "T₀"], ["보낸 사람", "서명한 거래"], ["조회 키", "H₀"], ["등록 후보", "T₀와 S₀"]]), zoom },
      takeaway: "등록 후보를 다시 만든다",
      narration: "예전 블록에서 T₀와 보낸 사람을 찾는다. 블롭의 바이트는 블록 본문에 없다. T₀와 S₀를 묶어 등록 후보 하나를 만든다. 원래 이 노드에서 보냈는지 알 수 없어 외부 거래로 다룬다.",
      mentions: ["T₀", "보낸 사람", "등록 후보", "T₀와 S₀"],
    },
    {
      label: "누락", title: "후보 목록에 T₀가 없다", subtitle: "파일이 없거나 읽지 못하면?",
      diagram: { ...draw([["자료 요청", "H₀"], ["조회 결과", "없음·오류"], ["후보 목록", "자료 없음"], ["추가 요청", "없음"]]), zoom },
      takeaway: "이 함수에는 추가 요청이 없다",
      narration: "조회 결과가 비어 있거나 읽기 오류가 났다. 어느 쪽도 S₀를 돌려주지 못한다. 기준 체인의 변경을 처리하는 이 함수는 다른 노드에 자료를 달라고 추가 요청을 보내지 않는다.",
      mentions: ["조회 결과", "추가 요청"],
    },
    {
      label: "등록 순서", title: "거래 재검사에 새 조건을 쓴다", subtitle: "먼저 바꿔야 하는 기록은?",
      diagram: { ...draw([["기준 변경", "100→100′"], ["상태 갱신", "계정과 요금"], ["거래 재검사", "외부 거래"], ["추적 기록", "100→[]"]]), zoom },
      takeaway: "추적 기록에서 H₀를 뺀다",
      narration: "상태 갱신으로 새 갈래의 끝 블록과 수수료, 바뀐 계정과 이미 들어간 거래를 반영한다. 추적 기록에서 높이 100에 남은 H₀를 빈 목록으로 바꾼다. 100′을 확정해도 S₀를 지우지 않는다.",
      mentions: ["상태 갱신", "추적 기록"],
    },
    {
      label: "확정", title: "확정 높이가 101에 이른다", subtitle: "S₀를 지울 시점은 언제일까?",
      diagram: { ...draw([["대기 거래", "T₀"], ["다시 포함", "101"], ["확정 높이", "101 도달"], ["자료 정리", "S₀ 삭제"]]), zoom },
      takeaway: "자료 정리를 요청한다",
      narration: "T₀가 다시 포함되면 높이 101에 H₀를 기록한다. 확정 전에는 S₀를 보관한다. 자료 정리를 요청하면 디스크 방식에서는 별도 작업이 파일을 지운다. 계속 대기만 한 거래는 오래된 거래를 빼는 절차를 따른다.",
      mentions: ["T₀", "다시 포함", "101", "자료 정리"],
    },
    {
      label: "건수", title: "새 계정 상태를 확인한다", subtitle: "후보 한 건이면 등록도 한 건일까?",
      diagram: { ...draw([["결합 성공", "한 건"], ["후보 집계", "1"], ["새 계정", "순번과 잔액"], ["접수 결과", "0건 가능"]]), zoom },
      takeaway: "접수 결과는 0건일 수도 있다",
      narration: "후보 집계는 자료를 붙여 다시 만든 거래 수를 센다. 등록 여부는 아직 모른다. 접수 결과가 거절이면 이 후보의 등록 건수는 0이다. 후보 수와 따로 확인해야 한다.",
      mentions: ["후보 집계", "접수 결과"],
    },
    {
      label: "근거", title: "확정 처리는 추적기에서 확인한다", subtitle: "코드와 관측값은 어떻게 다를까?",
      diagram: { ...draw([["구현 버전", "v2.8.1"], ["처리 순서", "조회와 등록"], ["확정 처리", "높이별 정리"], ["별도 측정", "시간과 비율"]]), zoom },
      takeaway: "실제 시간과 비율은 별도 측정한다",
      narration: "처리 순서는 Reth의 대기열 관리 코드에서 읽는다. 자료를 찾고 현재 상태를 적용한 뒤 등록을 시도한다. 별도 측정이 필요한 값은 체인 변경 빈도, 자료를 찾는 시간, 등록 성공률과 정리에 걸린 시간이다.",
      mentions: ["처리 순서", "별도 측정", "시간과 비율"],
    },
  ],
};
